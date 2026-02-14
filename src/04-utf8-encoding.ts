// ============================================================
// MODULE 4: UTF-8 Encoding
// ============================================================
// UTF-8 is a variable-length encoding for Unicode.
// It uses 1–4 bytes per character, and is backwards-compatible
// with ASCII (all ASCII chars use the same single byte).
//
// THE KEY IDEA:
// The first few bits of the first byte tell you how many
// bytes this character uses. The rest carry the actual data.
//
// 1 byte:  0xxxxxxx                              (ASCII, 0–127)
// 2 bytes: 110xxxxx 10xxxxxx                      (128–2047)
// 3 bytes: 1110xxxx 10xxxxxx 10xxxxxx             (2048–65535)
// 4 bytes: 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx    (65536–1114111)
//
// "10xxxxxx" bytes are called "continuation bytes".
// ============================================================

function encodeCodePointToUtf8(codePoint: number): number[] {
  // This manually implements UTF-8 encoding from a Unicode code point.
  // Step through this to see exactly how bits are packed into bytes.

  if (codePoint <= 0x7f) {
    // 1-byte: ASCII range. The code point IS the byte.
    // Pattern: 0xxxxxxx
    const byte1 = codePoint;
    console.log(`  Code point U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} (${codePoint}) fits in 1 byte (ASCII)`);
    console.log(`  Pattern: 0xxxxxxx`);
    console.log(`  Byte:    ${byte1.toString(2).padStart(8, "0")} (0x${byte1.toString(16).toUpperCase().padStart(2, "0")})`);
    return [byte1];
  }

  if (codePoint <= 0x7ff) {
    // 2-byte: code points 128–2047
    // Pattern: 110xxxxx 10xxxxxx
    // We need to split 11 data bits across 2 bytes.
    const dataBits = codePoint.toString(2).padStart(11, "0");
    console.log(`  Code point U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} (${codePoint}) needs 2 bytes`);
    console.log(`  Data bits (11): ${dataBits}`);
    console.log(`  Split: [${dataBits.slice(0, 5)}] [${dataBits.slice(5, 11)}]`);

    // Pack into the UTF-8 template
    const byte1 = 0b11000000 | (codePoint >> 6);        // top 5 bits
    const byte2 = 0b10000000 | (codePoint & 0b00111111); // bottom 6 bits

    console.log(`  Byte 1: 110${dataBits.slice(0, 5)} → ${byte1.toString(2).padStart(8, "0")} (0x${byte1.toString(16).toUpperCase().padStart(2, "0")})`);
    console.log(`  Byte 2: 10${dataBits.slice(5, 11)} → ${byte2.toString(2).padStart(8, "0")} (0x${byte2.toString(16).toUpperCase().padStart(2, "0")})`);
    return [byte1, byte2];
  }

  if (codePoint <= 0xffff) {
    // 3-byte: code points 2048–65535
    // Pattern: 1110xxxx 10xxxxxx 10xxxxxx
    // 16 data bits across 3 bytes.
    const dataBits = codePoint.toString(2).padStart(16, "0");
    console.log(`  Code point U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} (${codePoint}) needs 3 bytes`);
    console.log(`  Data bits (16): ${dataBits}`);
    console.log(`  Split: [${dataBits.slice(0, 4)}] [${dataBits.slice(4, 10)}] [${dataBits.slice(10, 16)}]`);

    const byte1 = 0b11100000 | (codePoint >> 12);
    const byte2 = 0b10000000 | ((codePoint >> 6) & 0b00111111);
    const byte3 = 0b10000000 | (codePoint & 0b00111111);

    console.log(`  Byte 1: 1110${dataBits.slice(0, 4)} → ${byte1.toString(2).padStart(8, "0")} (0x${byte1.toString(16).toUpperCase().padStart(2, "0")})`);
    console.log(`  Byte 2: 10${dataBits.slice(4, 10)} → ${byte2.toString(2).padStart(8, "0")} (0x${byte2.toString(16).toUpperCase().padStart(2, "0")})`);
    console.log(`  Byte 3: 10${dataBits.slice(10, 16)} → ${byte3.toString(2).padStart(8, "0")} (0x${byte3.toString(16).toUpperCase().padStart(2, "0")})`);
    return [byte1, byte2, byte3];
  }

  // 4-byte: code points 65536–1114111 (emoji, rare scripts)
  // Pattern: 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
  // 21 data bits across 4 bytes.
  const dataBits = codePoint.toString(2).padStart(21, "0");
  console.log(`  Code point U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} (${codePoint}) needs 4 bytes`);
  console.log(`  Data bits (21): ${dataBits}`);
  console.log(`  Split: [${dataBits.slice(0, 3)}] [${dataBits.slice(3, 9)}] [${dataBits.slice(9, 15)}] [${dataBits.slice(15, 21)}]`);

  const byte1 = 0b11110000 | (codePoint >> 18);
  const byte2 = 0b10000000 | ((codePoint >> 12) & 0b00111111);
  const byte3 = 0b10000000 | ((codePoint >> 6) & 0b00111111);
  const byte4 = 0b10000000 | (codePoint & 0b00111111);

  console.log(`  Byte 1: 11110${dataBits.slice(0, 3)} → ${byte1.toString(2).padStart(8, "0")} (0x${byte1.toString(16).toUpperCase().padStart(2, "0")})`);
  console.log(`  Byte 2: 10${dataBits.slice(3, 9)} → ${byte2.toString(2).padStart(8, "0")} (0x${byte2.toString(16).toUpperCase().padStart(2, "0")})`);
  console.log(`  Byte 3: 10${dataBits.slice(9, 15)} → ${byte3.toString(2).padStart(8, "0")} (0x${byte3.toString(16).toUpperCase().padStart(2, "0")})`);
  console.log(`  Byte 4: 10${dataBits.slice(15, 21)} → ${byte4.toString(2).padStart(8, "0")} (0x${byte4.toString(16).toUpperCase().padStart(2, "0")})`);
  return [byte1, byte2, byte3, byte4];
}

function decodeUtf8Bytes(bytes: number[]): number {
  // Decode UTF-8 bytes back to a Unicode code point.
  // Step through this to see how the decoder reads the first byte
  // to determine the length, then extracts data bits.

  const firstByte = bytes[0];
  let codePoint: number;
  let byteCount: number;

  // Determine byte count from the first byte's leading bits
  if ((firstByte & 0b10000000) === 0) {
    // Starts with 0 → 1-byte (ASCII)
    byteCount = 1;
    codePoint = firstByte; // all 7 bits are data
    console.log(`  First byte ${firstByte.toString(2).padStart(8, "0")} starts with 0 → 1-byte sequence`);
  } else if ((firstByte & 0b11100000) === 0b11000000) {
    // Starts with 110 → 2-byte
    byteCount = 2;
    codePoint = firstByte & 0b00011111; // extract 5 data bits
    console.log(`  First byte ${firstByte.toString(2).padStart(8, "0")} starts with 110 → 2-byte sequence`);
  } else if ((firstByte & 0b11110000) === 0b11100000) {
    // Starts with 1110 → 3-byte
    byteCount = 3;
    codePoint = firstByte & 0b00001111; // extract 4 data bits
    console.log(`  First byte ${firstByte.toString(2).padStart(8, "0")} starts with 1110 → 3-byte sequence`);
  } else {
    // Starts with 11110 → 4-byte
    byteCount = 4;
    codePoint = firstByte & 0b00000111; // extract 3 data bits
    console.log(`  First byte ${firstByte.toString(2).padStart(8, "0")} starts with 11110 → 4-byte sequence`);
  }

  // Process continuation bytes (10xxxxxx) — each contributes 6 data bits
  for (let i = 1; i < byteCount; i++) {
    const contByte = bytes[i];
    const dataBits = contByte & 0b00111111; // mask off the leading 10
    codePoint = (codePoint << 6) | dataBits; // shift and add

    // BREAKPOINT HERE: watch codePoint grow as we process each continuation byte
    console.log(`  Continuation byte[${i}]: ${contByte.toString(2).padStart(8, "0")} → data bits: ${dataBits.toString(2).padStart(6, "0")} → codePoint so far: ${codePoint}`);
  }

  return codePoint;
}

// --- Demo ---

console.log("=== UTF-8 ENCODING ===\n");

// Step 1: The UTF-8 byte patterns
console.log("--- UTF-8 Byte Patterns ---");
console.log("  Bytes  Leading bits  Data bits  Code point range");
console.log("  1      0xxxxxxx      7          U+0000–U+007F   (ASCII)");
console.log("  2      110xxxxx      11         U+0080–U+07FF   (Latin, Greek, etc.)");
console.log("  3      1110xxxx      16         U+0800–U+FFFF   (CJK, most scripts)");
console.log("  4      11110xxx      21         U+10000–U+10FFFF (emoji, rare)");

// Step 2: 1-byte character (ASCII-compatible)
console.log("\n--- 1-byte: 'H' (U+0048) — ASCII-compatible ---");
const bytesH = encodeCodePointToUtf8(0x48);
console.log(`  Result: [${bytesH.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);

// Step 3: 2-byte character
console.log("\n--- 2-byte: 'é' (U+00E9) — Latin Extended ---");
const bytesE = encodeCodePointToUtf8(0xe9);
console.log(`  Result: [${bytesE.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);
console.log(`  Verify with Node: [${Array.from(Buffer.from("é", "utf8")).map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);

// Step 4: 3-byte character
console.log("\n--- 3-byte: '中' (U+4E2D) — CJK ---");
const bytesCJK = encodeCodePointToUtf8(0x4e2d);
console.log(`  Result: [${bytesCJK.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);
console.log(`  Verify with Node: [${Array.from(Buffer.from("中", "utf8")).map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);

// Step 5: 4-byte character
console.log("\n--- 4-byte: '🎉' (U+1F389) — Emoji ---");
const bytesEmoji = encodeCodePointToUtf8(0x1f389);
console.log(`  Result: [${bytesEmoji.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);
console.log(`  Verify with Node: [${Array.from(Buffer.from("🎉", "utf8")).map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);

// Step 6: Decoding back
console.log("\n--- Decoding UTF-8 bytes back to code points ---");

console.log("\n  Decoding [0xC3, 0xA9] (should be 'é', U+00E9):");
const decodedE = decodeUtf8Bytes([0xc3, 0xa9]);
console.log(`  Decoded code point: U+${decodedE.toString(16).toUpperCase().padStart(4, "0")} = '${String.fromCodePoint(decodedE)}'`);

console.log("\n  Decoding [0xE4, 0xB8, 0xAD] (should be '中', U+4E2D):");
const decodedCJK = decodeUtf8Bytes([0xe4, 0xb8, 0xad]);
console.log(`  Decoded code point: U+${decodedCJK.toString(16).toUpperCase().padStart(4, "0")} = '${String.fromCodePoint(decodedCJK)}'`);

console.log("\n  Decoding [0xF0, 0x9F, 0x8E, 0x89] (should be '🎉', U+1F389):");
const decodedEmoji = decodeUtf8Bytes([0xf0, 0x9f, 0x8e, 0x89]);
console.log(`  Decoded code point: U+${decodedEmoji.toString(16).toUpperCase().padStart(4, "0")} = '${String.fromCodePoint(decodedEmoji)}'`);

// Step 7: String length vs byte length
console.log("\n--- String length vs byte length (a common gotcha!) ---");
const testStrings = ["Hello", "café", "中文", "Hello 🌍!"];
for (const s of testStrings) {
  const byteLen = Buffer.byteLength(s, "utf8");
  console.log(`  "${s}"  →  ${s.length} JS chars,  ${byteLen} UTF-8 bytes`);
}
console.log("\n  JS .length counts UTF-16 code units, NOT characters or bytes!");
console.log("  UTF-8 byte count depends on which characters are in the string.");

// Step 8: Full string encoding walkthrough
console.log("\n--- Full string encoding: 'café' byte by byte ---");
const cafeStr = "café";
const cafeBuf = Buffer.from(cafeStr, "utf8");
console.log(`  String: "${cafeStr}"`);
console.log(`  UTF-8 bytes: [${Array.from(cafeBuf).map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`);
console.log(`  That's ${cafeBuf.length} bytes for ${cafeStr.length} characters!\n`);

let byteIndex = 0;
for (const char of cafeStr) {
  const charBuf = Buffer.from(char, "utf8");
  const codePoint = char.codePointAt(0)!;
  const hexBytes = Array.from(charBuf).map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ");
  console.log(`  '${char}' (U+${codePoint.toString(16).toUpperCase().padStart(4, "0")}) → [${hexBytes}]  (${charBuf.length} byte${charBuf.length > 1 ? "s" : ""}, starting at byte index ${byteIndex})`);
  byteIndex += charBuf.length;
}
