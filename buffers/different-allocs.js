const { Buffer } = require("buffer");

const b = Buffer.alloc(4, 0xff);

// console.log(b);

const b2 = Buffer.allocUnsafe(8);
// console.log(b2);

// let existingDataCount = 0;
// for (let i = 0; i < b2.length; i++) {
//   if (b2[i] !== 0) {
//     console.log(`Element at pos ${i} has value: ${b2[i].toString()}`);
//     existingDataCount++;
//   }
// }

// console.log("existingDataCount: ", existingDataCount);

// console.log("Buffer.poolSize", Buffer.poolSize);
// console.log(Buffer.poolSize >>> 1);

const arr = new Uint16Array();
console.log(arr.BYTES_PER_ELEMENT);

console.log(b2.buffer);
