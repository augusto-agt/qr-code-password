const QRCode = require("qrcode");

async function generateQRCode(text) {
  try {
    const qr = await QRCode.toString(text, {
      type: "terminal",
    });

    console.log("\nGenerated QR Code:\n");
    console.log(qr);
  } catch (err) {
    console.error("Error generating QR Code:", err);
  }
}

module.exports = { generateQRCode };