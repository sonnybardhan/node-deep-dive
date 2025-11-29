//0100 1000 0110 1001 0010 0001

const { Buffer } = require("buffer");

const memContainer = Buffer.alloc(3); //6 bytes / 48 bits

memContainer[0] = 0x48;
memContainer[1] = 0x69;
memContainer[2] = 0x21;

console.log(memContainer);
console.log(memContainer.toString("utf-8"));

const myBuff = Buffer.from([0x48, 0x69, 0x21]);
console.log(myBuff.toString("hex"));
console.log(myBuff.toString("utf-8"));
