const { Buffer } = require("buffer");

const b = Buffer.from("Hi!");

//ex1
console.log(b);

for (let i = 0; i < b.length; i++) {
  console.log(i, b[i]);
}

//ex2
console.log(b.toString());

//ex3
const c = Buffer.from("cat");
console.log(c);

c[0]--;

console.log(c.toString());

//ex4

const pre = Buffer.alloc(5);
pre.write("Hi");
console.log(pre.toString("hex"));
console.log(pre.length);

//ex5
const w1 = Buffer.from("hello ");
const w2 = Buffer.from("world");
const w3 = Buffer.concat([w1, w2]);
console.log(w3.toString());

//ex6

const chunk1 = Buffer.from("hel");
const chunk2 = Buffer.from("lo");

const completeMessage = Buffer.concat([chunk1, chunk2]);
console.log(completeMessage);
console.log(completeMessage.toString("hex"));
console.log(completeMessage.toString());
