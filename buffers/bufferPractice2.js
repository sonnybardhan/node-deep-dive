// const fs = require("fs");
// const buf = fs.readFileSync("photo.avif");

//ex1
// console.log(buf.length);
// console.log("first 32 bytes in hex: ", buf.slice(0, 32));
// console.log(
//   "first 32 bytes in hex, spaced",
//   Array.from(buf.slice(0, 32))
//     .map((b) => b.toString(16).padStart(2, "0"))
//     .join(" ")
// );

//ex2 ascii range
// function printable(b) {
//   return b >= 32 && b <= 126;
// }

// let out = "";
// for (let i = 0; i < buf.length; i++) {
//   out += printable(buf[i]) ? String.fromCharCode(buf[i]) : ".";
// }

// console.log(out);

const fs = require("fs");
const buf = fs.readFileSync("photo.avif");
const copy = Buffer.from(buf);
console.log("Original bytes 0-7: ", copy.slice(0, 8).toString("hex"));

copy.writeUInt8(0x41, 0);
copy.writeUInt8(0x42, 1);
copy.writeUInt8(0x43, 2);
copy.writeUInt8(0x44, 3);

console.log("patched bytes 0..7", copy.slice(0, 8).toString("hex"));
fs.writeFileSync("sample-patched.avif", copy);
console.log("wronte sample-patched.avif");
