const { Buffer, constants } = require("buffer");

const b = Buffer.alloc(1e9); //1,000,000,000 bytes / 1GB

// setInterval(() => {
//   b.fill(0x33);
// }, 5000);

console.log(constants.MAX_STRING_LENGTH);
