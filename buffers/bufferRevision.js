const { Buffer } = require("buffer");

const b = Buffer.from("hello");

// console.log(b.toString("hex"));
console.log(b.toString());

const b2 = Buffer.alloc(8);
b2.write("clowns");

console.log(b2);
console.log(b2.toString("hex"));
console.log(b2.toString());

console.log(Buffer.isBuffer(b2));
console.log(b2.length);
