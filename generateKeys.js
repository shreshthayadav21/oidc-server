const { generateKeyPairSync } = require("crypto");
const fs = require("fs");

const { privateKey, publicKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

fs.mkdirSync("cert", { recursive: true });

fs.writeFileSync(
  "cert/private-key.pem",
  privateKey.export({ type: "pkcs1", format: "pem" })
);

fs.writeFileSync(
  "cert/public-key.pem",
  publicKey.export({ type: "pkcs1", format: "pem" })
);

console.log("Keys generated successfully!");