import { PNG } from "pngjs";
import fs from "fs";
import crypto from "crypto";

const HEADER_BITS = 32; // First 32 bits store payload length

/**
 * Embeds a payload into a PNG image using Least Significant Bit (LSB) encoding.
 *
 * Strategy:
 * - First 32 bits (8 RGBA pixels) store the payload length
 * - Remaining bits store the actual payload
 * - Only the LSB of each color channel (R, G, B) is modified; alpha is untouched
 * - 3 bits per pixel (one per RGB channel)
 *
 * @param {string} carrierPath - Path to the carrier PNG image
 * @param {string} payload - The string data to embed
 * @param {string} outputPath - Path for the output stego image
 * @returns {Promise<{outputPath: string, payloadSize: number, imageHash: string}>}
 */
export async function embed(carrierPath, payload, outputPath) {
  return new Promise((resolve, reject) => {
    const carrierData = fs.readFileSync(carrierPath);

    // Use maximum deflate compression so the stego output isn't bloated
    const png = new PNG({ deflateLevel: 9, deflateStrategy: 3 });
    png.parse(carrierData, (err, image) => {
      if (err) return reject(new Error(`Failed to parse PNG: ${err.message}`));

      const payloadBuffer = Buffer.from(payload, "utf8");
      const payloadBits = payloadBuffer.length * 8;
      const totalBitsNeeded = HEADER_BITS + payloadBits;

      // Each pixel gives us 3 usable bits (R, G, B channels)
      const availableBits = image.width * image.height * 3;

      if (totalBitsNeeded > availableBits) {
        return reject(
          new Error(
            `Image too small. Need ${totalBitsNeeded} bits, have ${availableBits}. ` +
              `Max payload: ${Math.floor((availableBits - HEADER_BITS) / 8)} bytes.`
          )
        );
      }

      // Encode payload length as 32-bit big-endian integer
      const lengthBuffer = Buffer.alloc(4);
      lengthBuffer.writeUInt32BE(payloadBuffer.length, 0);
      const fullPayload = Buffer.concat([lengthBuffer, payloadBuffer]);

      let bitIndex = 0;

      for (let i = 0; i < fullPayload.length; i++) {
        const byte = fullPayload[i];
        for (let bit = 7; bit >= 0; bit--) {
          const pixelIndex = Math.floor(bitIndex / 3);
          const channelOffset = bitIndex % 3; // 0=R, 1=G, 2=B
          const dataIndex = pixelIndex * 4 + channelOffset;

          // Clear LSB and set to payload bit
          const payloadBit = (byte >> bit) & 1;
          image.data[dataIndex] = (image.data[dataIndex] & 0xfe) | payloadBit;

          bitIndex++;
        }
      }

      // Write output
      const outStream = fs.createWriteStream(outputPath);
      image.pack().pipe(outStream);

      outStream.on("finish", () => {
        // Compute hash of the output for integrity verification
        const outputData = fs.readFileSync(outputPath);
        const hash = crypto
          .createHash("sha256")
          .update(outputData)
          .digest("hex");

        resolve({
          outputPath,
          payloadSize: payloadBuffer.length,
          imageHash: hash,
        });
      });

      outStream.on("error", reject);
    });
  });
}

/**
 * Extracts a hidden payload from a stego PNG image.
 *
 * @param {string} stegoPath - Path to the stego PNG image
 * @returns {Promise<string>} The extracted payload string
 */
export async function extract(stegoPath) {
  return new Promise((resolve, reject) => {
    const stegoData = fs.readFileSync(stegoPath);

    const png = new PNG();
    png.parse(stegoData, (err, image) => {
      if (err) return reject(new Error(`Failed to parse PNG: ${err.message}`));

      // Step 1: Read the 32-bit length header
      const lengthBits = [];
      for (let i = 0; i < HEADER_BITS; i++) {
        const pixelIndex = Math.floor(i / 3);
        const channelOffset = i % 3;
        const dataIndex = pixelIndex * 4 + channelOffset;
        lengthBits.push(image.data[dataIndex] & 1);
      }

      // Convert length bits to integer
      let payloadLength = 0;
      for (let i = 0; i < 32; i++) {
        payloadLength = (payloadLength << 1) | lengthBits[i];
      }

      // Sanity check
      const maxPayload = Math.floor(
        (image.width * image.height * 3 - HEADER_BITS) / 8
      );
      if (payloadLength <= 0 || payloadLength > maxPayload) {
        return reject(
          new Error("No valid hidden data found or data is corrupted")
        );
      }

      // Step 2: Read payload bits
      const payloadBytes = [];
      const totalBits = HEADER_BITS + payloadLength * 8;
      let currentByte = 0;
      let bitsRead = 0;

      for (let i = HEADER_BITS; i < totalBits; i++) {
        const pixelIndex = Math.floor(i / 3);
        const channelOffset = i % 3;
        const dataIndex = pixelIndex * 4 + channelOffset;

        currentByte = (currentByte << 1) | (image.data[dataIndex] & 1);
        bitsRead++;

        if (bitsRead === 8) {
          payloadBytes.push(currentByte);
          currentByte = 0;
          bitsRead = 0;
        }
      }

      const payload = Buffer.from(payloadBytes).toString("utf8");
      resolve(payload);
    });
  });
}
