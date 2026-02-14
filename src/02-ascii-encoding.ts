// ============================================================
// MODULE 2: ASCII Encoding
// ============================================================
// ASCII maps 128 characters to numbers 0–127.
// Each character fits in a single byte (7 bits used, 1 unused).
// This is the foundation that UTF-8 builds on.
// ============================================================

function charToAsciiBreakdown(char: string): void {
  const codePoint = char.charCodeAt(0); // the numeric ASCII value
  const binary = codePoint.toString(2).padStart(8, "0");
  const hex = codePoint.toString(16).padStart(2, "0").toUpperCase();

  // BREAKPOINT HERE: inspect how one character maps to number → binary → hex
  console.log(
    `  '${char}' → decimal: ${codePoint.toString().padStart(3)}  binary: ${binary}  hex: 0x${hex}`
  );
}

function stringToAsciiBytes(str: string): void {
  console.log(`\n  String: "${str}"`);
  console.log(`  Length: ${str.length} characters = ${str.length} bytes (in ASCII)\n`);

  const bytes: number[] = [];

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const code = str.charCodeAt(i);
    const binary = code.toString(2).padStart(8, "0");
    const hex = code.toString(16).padStart(2, "0").toUpperCase();

    bytes.push(code);

    // BREAKPOINT HERE: watch each character become a byte
    console.log(`  [${i}] '${char}' → ${code} → ${binary} → 0x${hex}`);
  }

  // Show the raw byte sequence — this is what's actually stored on disk / sent over the wire
  console.log(`\n  Raw bytes (decimal): [${bytes.join(", ")}]`);
  console.log(
    `  Raw bytes (hex):     [${bytes.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")).join(", ")}]`
  );
  console.log(
    `  Raw bytes (binary):  [${bytes.map((b) => b.toString(2).padStart(8, "0")).join(", ")}]`
  );
}

// --- Demo ---

console.log("=== ASCII ENCODING ===\n");

// Step 1: The ASCII table — key ranges
console.log("--- ASCII Table: Key Ranges ---");
console.log("\n  Control characters (0–31): non-printable");
console.log("  Some important ones:");
charToAsciiBreakdown("\t"); // tab = 9
charToAsciiBreakdown("\n"); // newline = 10

console.log("\n  Space and punctuation (32–47, 58–64, 91–96, 123–126):");
charToAsciiBreakdown(" "); // space = 32
charToAsciiBreakdown("!"); // 33
charToAsciiBreakdown(".");  // 46

console.log("\n  Digits '0'–'9' (48–57):");
for (const d of ["0", "1", "5", "9"]) {
  charToAsciiBreakdown(d);
}

console.log("\n  Uppercase 'A'–'Z' (65–90):");
for (const c of ["A", "B", "M", "Z"]) {
  charToAsciiBreakdown(c);
}

console.log("\n  Lowercase 'a'–'z' (97–122):");
for (const c of ["a", "b", "m", "z"]) {
  charToAsciiBreakdown(c);
}

// Step 2: The relationship between upper and lowercase
console.log("\n--- Upper vs Lower Case: The 32 Trick ---");
console.log("  Notice: 'A' = 65, 'a' = 97. Difference = 32.");
console.log("  In binary, the ONLY difference is bit 5 (the 32s place):\n");
for (const c of ["A", "B", "C"]) {
  const upper = c.charCodeAt(0);
  const lower = c.toLowerCase().charCodeAt(0);
  console.log(
    `  '${c}' = ${upper.toString(2).padStart(8, "0")}  (${upper})`
  );
  console.log(
    `  '${c.toLowerCase()}' = ${lower.toString(2).padStart(8, "0")}  (${lower})`
  );
  console.log(`            ↑ bit 5 flipped`);
  console.log();
}
console.log("  To lowercase: set bit 5 →  char | 0b00100000  (OR with 32)");
console.log("  To uppercase: clear bit 5 → char & 0b11011111  (AND with ~32)");

// Step 3: Encoding a full string
console.log("\n--- Encoding a full string to bytes ---");
stringToAsciiBytes("Hello");

// Step 4: Decoding bytes back to a string
console.log("\n--- Decoding bytes back to a string ---");
const encodedBytes = [72, 101, 108, 108, 111];
console.log(`  Input bytes: [${encodedBytes.join(", ")}]`);
let decoded = "";
for (const byte of encodedBytes) {
  const char = String.fromCharCode(byte);
  decoded += char;
  // BREAKPOINT HERE: watch the string build up character by character
  console.log(`  byte ${byte} → '${char}'  (string so far: "${decoded}")`);
}
console.log(`  Decoded string: "${decoded}"`);

// Step 5: Using Node's Buffer — the real-world way
console.log("\n--- Node.js Buffer: Real-world ASCII encoding ---");
const buf = Buffer.from("Hello", "ascii");
console.log(`  Buffer.from("Hello", "ascii"):`);
console.log(`  Buffer contents: <${Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join(" ")}>`);
console.log(`  Buffer length: ${buf.length} bytes`);
console.log(`  Buffer.toString("ascii"): "${buf.toString("ascii")}"`);

// Step 6: ASCII's limitation
console.log("\n--- ASCII's Limitation ---");
console.log("  ASCII only covers 128 characters (7 bits).");
console.log("  It cannot represent: é, ñ, ü, 中, 日, 🎉");
console.log("  That's why we need UTF-8! → See module 04.");
