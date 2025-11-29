const { Buffer } = require("buffer");

const memoryContainer = Buffer.alloc(4); //4 bytes, 32 bits

memoryContainer[0] = 0xf4;
memoryContainer[1] = 0xef;
memoryContainer[2] = 0xaa;
memoryContainer[3] = 0xcd;

console.log(memoryContainer);
console.log(memoryContainer[0]);
console.log(memoryContainer[1]);
console.log(memoryContainer[2]);
console.log(memoryContainer[3]);

//in hex
console.log(memoryContainer.toString("hex"));

// const buff2 = Buffer.from("string", "utf-8");
// const buff2 = Buffer.from("Hi!", "utf-8");
// const buff2 = Buffer.from("091B", "utf-8");
// console.log("buff2", buff2);

const buff3 = Buffer.from("E0A4A6", "hex");
console.log(buff3.toString("utf-8"));
