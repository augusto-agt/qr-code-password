const prompt = require("prompt-sync")();
const { generatePassword } = require("./password");
const { generateQRCode } = require("./qrcode");

async function main() {
  console.log("=== MENU ===");
  console.log("1 - Generate password");
  console.log("2 - Generate QR Code");

  const option = prompt("Choose an option: ");

  if (option === "1") {
    const password = generatePassword();
    console.log("\nGenerated password:", password);
  } 
  
  else if (option === "2") {
    const text = prompt("Enter the content of the QR Code: ");
    await generateQRCode(text);
  } 
  
  else {
    console.log("Invalid option.");
  }
}

main();