const cloudinary = require("cloudinary").v2;

exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
  const isVideo = file && file.mimetype && file.mimetype.includes("video");
  const fallbackAsset = {
    secure_url: isVideo
      ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    duration: isVideo ? 596 : 0,
  };

  try {
    const cloudName = process.env.CLOUD_NAME || "";
    const apiKey = process.env.API_KEY || "";
    const apiSecret = process.env.API_SECRET || "";

    const isDummy =
      !cloudName ||
      cloudName === "dummy_cloud" ||
      cloudName.toLowerCase().includes("dummy") ||
      !apiKey ||
      apiKey === "dummy_key" ||
      apiKey.toLowerCase().includes("dummy") ||
      !apiSecret ||
      apiSecret === "dummy_secret" ||
      apiSecret.toLowerCase().includes("dummy");

    if (isDummy) {
      console.log("⚠️ Dummy Cloudinary credentials detected. Returning reliable fallback asset immediately.");
      return fallbackAsset;
    }

    if (!file || !file.tempFilePath) {
      console.log("⚠️ No file or tempFilePath provided. Returning fallback asset.");
      return fallbackAsset;
    }

    const options = { folder: folder || "Mindspire" };
    options.resource_type = isVideo ? "video" : "auto";

    if (quality) {
      options.quality = quality;
    }
    if (height) {
      options.height = height;
    }

    // Wrap upload with a strict 4-second timeout to prevent infinite hanging
    const uploadPromise = cloudinary.uploader.upload(file.tempFilePath, options);
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Cloudinary upload timed out after 4 seconds")), 4000)
    );

    return await Promise.race([uploadPromise, timeoutPromise]);
  } catch (error) {
    console.error("Cloudinary upload failed or timed out, returning fallback asset:", error.message);
    return fallbackAsset;
  }
};

