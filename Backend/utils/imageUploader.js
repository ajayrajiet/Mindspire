const cloudinary = require("cloudinary").v2;

exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
  try {
    // If Cloudinary credentials are dummy or missing, return a fallback placeholder image
    if (
      !process.env.CLOUD_NAME ||
      process.env.CLOUD_NAME === "dummy_cloud" ||
      !process.env.API_KEY ||
      process.env.API_KEY === "dummy_key"
    ) {
      console.log("⚠️ Dummy Cloudinary credentials detected. Returning placeholder image URL.");
      return {
        secure_url:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
      };
    }

    const options = { folder };
    options.resource_type = "auto";

    if (quality) {
      options.quality = quality;
    }
    if (height) {
      options.height = height;
    }
    return await cloudinary.uploader.upload(file.tempFilePath, options);
  } catch (error) {
    console.error("Cloudinary upload failed, falling back to placeholder:", error.message);
    return {
      secure_url:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    };
  }
};

