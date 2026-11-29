const https = require("https");
require("dotenv").config();

const mailSender = async (email, title, body) => {
  try {
    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      console.log("⚠️  BREVO_API_KEY not set in .env — skipping email");
      return null;
    }

    const payload = JSON.stringify({
      sender: {
        name: "MindSpire",
        email: process.env.BREVO_SENDER_EMAIL || "noreply@mindspire.com",
      },
      to: [{ email: email }],
      subject: title,
      htmlContent: body,
    });

    const options = {
      hostname: "api.brevo.com",
      path: "/v3/smtp/email",
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
        "content-length": Buffer.byteLength(payload),
      },
    };

    const info = await new Promise((resolve, reject) => {
      const req = https.request(options, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log("✅ Email sent via Brevo to:", email);
            resolve({ messageId: JSON.parse(data).messageId, to: email });
          } else {
            console.log("❌ Brevo API error:", res.statusCode, data);
            reject(new Error(`Brevo error ${res.statusCode}: ${data}`));
          }
        });
      });

      req.on("error", (err) => {
        console.log("❌ Brevo request failed:", err.message);
        reject(err);
      });

      req.write(payload);
      req.end();
    });

    return info;
  } catch (error) {
    console.log("❌ mailSender error:", error.message);
    return null;
  }
};

module.exports = mailSender;
