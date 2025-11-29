Node.js Buffers — Next-Level Exercises & Mini Project

This document contains two sections: 1. Next-Level Buffer Exercises (file reading, hex introspection, byte editing, streaming) 2. Mini Project — Build a tiny TCP chat server that handles real buffer-based message framing

All examples are beginner-friendly and practical.

⸻

## 1. Next-Level Buffer Exercises

Create a folder for these:

buffer-practice/

Add a small binary file (e.g., sample.bin, photo.jpg, etc.).

⸻

### Exercise A — Read a File & Inspect Bytes in Hex

Goal:
Learn to view raw bytes and hex representations.

// exA_read_hex.js
const fs = require('fs');

const buf = fs.readFileSync('sample.bin');
console.log('Bytes:', buf.length);
console.log('First 32 bytes (hex):', buf.slice(0, 32).toString('hex'));
console.log(
'First 32 bytes (hex, spaced):',
Array.from(buf.slice(0, 32))
.map(b => b.toString(16).padStart(2, '0'))
.join(' ')
);

What you learn:
• slice() to inspect regions
• toString('hex') for raw byte dumps

⸻

### Exercise B — Show Printable ASCII vs Binary Bytes

Goal:
See which bytes represent text and which don’t.

// exB_printable_ascii.js
const fs = require('fs');
const buf = fs.readFileSync('sample.bin');

function printable(b) {
return b >= 32 && b <= 126; // visible ASCII range
}

let out = '';
for (let i = 0; i < Math.min(64, buf.length); i++) {
out += printable(buf[i]) ? String.fromCharCode(buf[i]) : '.';
}

console.log(out);

What you learn:
• Recognizing ASCII vs binary bytes
• How editors represent unreadable bytes

⸻

### Exercise C — Modify a Few Bytes & Save the File

Goal:
Understand patching bytes and writing back to disk.

// exC_patch_bytes.js
const fs = require('fs');
const buf = fs.readFileSync('sample.bin');

const copy = Buffer.from(buf); // safe mutable copy
console.log('Original bytes 0..7:', copy.slice(0, 8).toString('hex'));

// overwrite 4 bytes (dangerous for real files)
copy.writeUInt8(0x41, 0); // 'A'
copy.writeUInt8(0x42, 1); // 'B'
copy.writeUInt8(0x43, 2); // 'C'
copy.writeUInt8(0x44, 3); // 'D'

console.log('Patched bytes 0..7:', copy.slice(0, 8).toString('hex'));

fs.writeFileSync('sample-patched.bin', copy);
console.log('Wrote sample-patched.bin');

What you learn:
• Editing bytes
• Writing modified buffers
• Why binary formats break easily

⸻

### Exercise D — Stream a Large File and Compute a Checksum

Goal:
Process data chunk-by-chunk using streams.

// exD_stream_checksum.js
const fs = require('fs');

const stream = fs.createReadStream('sample.bin', {
highWaterMark: 64 \* 1024 // 64 KB chunks
});

let checksum = 0;

stream.on('data', chunk => {
for (let i = 0; i < chunk.length; i++) {
checksum = (checksum + chunk[i]) >>> 0; // 32-bit sum
}
});

stream.on('end', () => {
console.log('Checksum (hex):', checksum.toString(16).padStart(8, '0'));
});

What you learn:
• Streaming large files safely
• Efficient chunk processing
• Working with buffers incrementally

⸻

## 2. Mini Project: Tiny TCP Chat Server (with Buffers)

This simple chat server:
• Accepts multiple clients
• Uses TCP (raw sockets)
• Uses length-prefixed messages to reassemble partial chunks
• Demonstrates real-world buffer handling

⸻

### How Length-Prefixed Messages Work

Each message is sent as:

[4 bytes: length][message bytes]

This lets the receiver reconstruct messages even if TCP splits them into pieces.

⸻

### Server Code — chat-server.js

const net = require('net');

const PORT = 4000;
const clients = new Set();

const server = net.createServer(socket => {
console.log('Client connected:', socket.remoteAddress, socket.remotePort);

socket.buffer = Buffer.alloc(0);
clients.add(socket);

socket.on('data', data => {
socket.buffer = Buffer.concat([socket.buffer, data]);

    // parse as many messages as possible
    while (socket.buffer.length >= 4) {
      const len = socket.buffer.readUInt32BE(0);

      if (socket.buffer.length >= 4 + len) {
        const msgBuf = socket.buffer.slice(4, 4 + len);
        const msg = msgBuf.toString('utf8');
        console.log('Received:', msg);

        // broadcast
        for (const c of clients) {
          if (c !== socket) {
            const out = Buffer.alloc(4 + msgBuf.length);
            out.writeUInt32BE(msgBuf.length, 0);
            msgBuf.copy(out, 4);
            c.write(out);
          }
        }

        socket.buffer = socket.buffer.slice(4 + len);
      } else break;
    }

});

socket.on('close', () => {
console.log('Client disconnected');
clients.delete(socket);
});

socket.on('error', (err) => {
console.error('Socket error:', err.message);
clients.delete(socket);
socket.destroy();
});
});

server.listen(PORT, () => {
console.log('Chat server listening on port', PORT);
});

⸻

### Client Code — chat-client.js

const net = require('net');
const readline = require('readline');

const PORT = 4000;
const HOST = '127.0.0.1';

const socket = net.createConnection({ host: HOST, port: PORT }, () => {
console.log('Connected to server.');
});

socket.buffer = Buffer.alloc(0);

socket.on('data', data => {
socket.buffer = Buffer.concat([socket.buffer, data]);

while (socket.buffer.length >= 4) {
const len = socket.buffer.readUInt32BE(0);
if (socket.buffer.length >= 4 + len) {
const msg = socket.buffer.slice(4, 4 + len).toString('utf8');
console.log('\n<peer> ' + msg);
socket.buffer = socket.buffer.slice(4 + len);
} else break;
}
});

socket.on('close', () => console.log('Disconnected'));

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.on('line', line => {
const msgBuf = Buffer.from(line, 'utf8');
const out = Buffer.alloc(4 + msgBuf.length);
out.writeUInt32BE(msgBuf.length, 0);
msgBuf.copy(out, 4);
socket.write(out);
});

⸻

### How to Run

    1.	Start server:

node chat-server.js

    2.	Open two terminals and run:

node chat-client.js

    3.	Type messages — each client sees the others’ messages.

⸻

## What You Learn From This Project

    •	How real network protocols handle chunked TCP packets
    •	How to accumulate partial messages in a buffer
    •	Encoding and decoding size-prefixed messages
    •	Using readUInt32BE / writeUInt32BE for binary headers
    •	Broadcasting messages to multiple clients

⸻

## Optional Extensions

    •	Add usernames
    •	Add timestamps
    •	Add commands (/quit, /users)
    •	Add JSON-based structured messages
    •	Add message history
    •	Add persistent logs

⸻
