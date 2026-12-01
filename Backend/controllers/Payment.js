const { instance } = require("../config/razorpay");
const Course = require("../models/Course");
const crypto = require("crypto");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const mongoose = require("mongoose");
const {
  courseEnrollmentEmail,
} = require("../mail/templates/courseEnrollmentEmail");
const {
  paymentSuccessEmail,
} = require("../mail/templates/paymentSuccessEmail");
const CourseProgress = require("../models/CourseProgress");

// Helper to detect dummy/missing Razorpay keys
const isDummyRazorpay = () => {
  const key = process.env.RAZORPAY_KEY || "";
  const secret = process.env.RAZORPAY_SECRET || "";
  return (
    !key ||
    key.toLowerCase().includes("dummy") ||
    !secret ||
    secret.toLowerCase().includes("dummy")
  );
};

// Capture the payment and initiate the Razorpay order
exports.capturePayment = async (req, res) => {
  const { courses } = req.body;
  const userId = req.user.id;

  if (!courses || courses.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Please Provide Course ID" });
  }

  let total_amount = 0;

  for (const course_id of courses) {
    let course;
    try {
      // Find the course by its ID
      course = await Course.findById(course_id);

      // If the course is not found, return an error
      if (!course) {
        return res
          .status(404)
          .json({ success: false, message: "Could not find the Course" });
      }

      // Check if the user is already enrolled in the course
      if (course.studentsEnrolled.some((id) => id.toString() === userId)) {
        return res
          .status(400)
          .json({ success: false, message: "Student is already Enrolled" });
      }

      // Add the price of the course to the total amount
      total_amount += course.price || 0;
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // If Razorpay keys are dummy/unset or course is free, use Demo Payment Mode
  if (isDummyRazorpay() || total_amount === 0) {
    console.log("⚠️ Using Demo Payment Mode for order creation");
    return res.status(200).json({
      success: true,
      isDemoMode: true,
      data: {
        id: `order_demo_${Date.now()}`,
        amount: total_amount * 100,
        currency: "INR",
        receipt: `receipt_demo_${Date.now()}`,
      },
    });
  }

  const options = {
    amount: total_amount * 100,
    currency: "INR",
    receipt: Math.random(Date.now()).toString(),
  };

  try {
    const paymentResponse = await instance.orders.create(options);
    res.json({
      success: true,
      isDemoMode: false,
      data: paymentResponse,
    });
  } catch (error) {
    console.log("Razorpay order creation failed, falling back to Demo Mode:", error.message);
    return res.status(200).json({
      success: true,
      isDemoMode: true,
      data: {
        id: `order_demo_${Date.now()}`,
        amount: total_amount * 100,
        currency: "INR",
        receipt: `receipt_demo_${Date.now()}`,
      },
    });
  }
};

// verify the payment
exports.verifyPayment = async (req, res) => {
  const razorpay_order_id = req.body?.razorpay_order_id;
  const razorpay_payment_id = req.body?.razorpay_payment_id;
  const razorpay_signature = req.body?.razorpay_signature;
  const courses = req.body?.courses;

  const userId = req.user.id;

  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature ||
    !courses ||
    !userId
  ) {
    return res
      .status(400)
      .json({ success: false, message: "Payment Failed: Missing details" });
  }

  const isDemoOrder =
    isDummyRazorpay() &&
    razorpay_order_id.startsWith("order_demo_") &&
    razorpay_signature === "demo_signature";

  let isVerified = isDemoOrder;

  if (!isVerified) {
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET || "dummy_rzp_secret")
      .update(body.toString())
      .digest("hex");

    isVerified = expectedSignature === razorpay_signature;
  }

  if (isVerified) {
    try {
      await enrollStudents(courses, userId);
      return res
        .status(200)
        .json({ success: true, message: "Payment Verified" });
    } catch (error) {
      console.error("Enrollment error during verifyPayment:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Could not enroll student in course",
      });
    }
  }

  return res.status(400).json({ success: false, message: "Payment Failed" });
};

// Send Payment Success Email
exports.sendPaymentSuccessEmail = async (req, res) => {
  const { orderId, paymentId, amount } = req.body;

  const userId = req.user.id;

  if (!orderId || !paymentId || amount === undefined || !userId) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide all the details" });
  }

  try {
    const enrolledStudent = await User.findById(userId);
    if (enrolledStudent) {
      await mailSender(
        enrolledStudent.email,
        `Payment Received`,
        paymentSuccessEmail(
          `${enrolledStudent.firstName} ${enrolledStudent.lastName}`,
          amount / 100,
          orderId,
          paymentId
        )
      );
    }
    return res
      .status(200)
      .json({ success: true, message: "Payment success email processed" });
  } catch (error) {
    console.log("error in sending mail", error);
    return res
      .status(200)
      .json({ success: true, message: "Payment processed (email skipped)" });
  }
};

// enroll the student in the courses
const enrollStudents = async (courses, userId) => {
  if (!courses || !userId) {
    throw new Error("Please Provide Course ID and User ID");
  }

  for (const courseId of courses) {
    // Find the course and enroll the student in it
    const enrolledCourse = await Course.findOneAndUpdate(
      { _id: courseId },
      { $addToSet: { studentsEnrolled: userId } },
      { new: true }
    );

    if (!enrolledCourse) {
      throw new Error("Course not found");
    }

    let courseProgress = await CourseProgress.findOne({
      courseID: courseId,
      userId: userId,
    });

    if (!courseProgress) {
      courseProgress = await CourseProgress.create({
        courseID: courseId,
        userId: userId,
        completedVideos: [],
      });
    }

    // Find the student and add the course to their list of enrolled courses
    const enrolledStudent = await User.findByIdAndUpdate(
      userId,
      {
        $addToSet: {
          courses: courseId,
          courseProgress: courseProgress._id,
        },
      },
      { new: true }
    );

    // Send an email notification to the enrolled student (non-blocking)
    try {
      if (enrolledStudent) {
        const emailResponse = await mailSender(
          enrolledStudent.email,
          `Successfully Enrolled into ${enrolledCourse.courseName}`,
          courseEnrollmentEmail(
            enrolledCourse.courseName,
            `${enrolledStudent.firstName} ${enrolledStudent.lastName}`
          )
        );
        console.log(
          "Email sent successfully:",
          emailResponse?.messageId || emailResponse?.response || "done"
        );
      }
    } catch (emailErr) {
      console.log("Enrollment email failed (non-fatal):", emailErr.message);
    }
  }
};
