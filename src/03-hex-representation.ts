// ============================================================
// MODULE 3: Hexadecimal Representation
// ============================================================
// Hex is base-16: digits 0–9, then A–F.
// It's a compact way to write binary — each hex digit = 4 bits.
// Two hex digits = 1 byte (8 bits). That's why it's everywhere.
// ============================================================

function decimalToHexManual(decimal: number): string {
  // Convert decimal to hex digit by digit, so you can see the process.
  if (decimal === 0) return "00";

  const hexChars = "0123456789ABCDEF";
  const digits: string[] = [];
  let remaining = decimal;

  while (remaining > 0) {
    const remainder = remaining % 16; // 0–15 maps to 0–F
    const hexDigit = hexChars[remainder];
    digits.unshift(hexDigit);
    remaining = Math.floor(remaining / 16);
    // BREAKPOINT HERE: watch `remaining` shrink and `digits` grow
  }

  // Pad to even number of digits (full bytes)
  if (digits.length % 2 !== 0) {
    digits.unshift("0");
  }

  return digits.join("");
}

function hexToDecimalManual(hex: string): number {
  // Convert hex string back to decimal, position by position.
  const hexChars = "0123456789ABCDEF";
  let result = 0;

  for (let i = 0; i < hex.length; i++) {
    const position = hex.length - 1 - i; // power of 16
    const digitValue = hexChars.indexOf(hex[i].toUpperCase());
    const positionValue = Math.pow(16, position);
    const contribution = digitValue * positionValue;

    // BREAKPOINT HERE: watch each hex digit contribute to the total
    console.log(
      `  hex[${i}] = '${hex[i]}' (${digitValue}) × 16^${position} (=${positionValue}) → contributes ${contribution}`
    );

    result += contribution;
  }

  return result;
}

function showBinaryHexMapping(byte: number): void {
  const binary = byte.toString(2).padStart(8, "0");
  const hex = byte.toString(16).toUpperCase().padStart(2, "0");

  // Split the byte into two nibbles (4-bit groups)
  const highNibble = binary.slice(0, 4); // left 4 bits → first hex digit
  const lowNibble = binary.slice(4, 8); // right 4 bits → second hex digit

  const highHex = parseInt(highNibble, 2).toString(16).toUpperCase();
  const lowHex = parseInt(lowNibble, 2).toString(16).toUpperCase();

  // BREAKPOINT HERE: see how binary splits cleanly into hex
  console.log(`  ${binary} → ${highNibble} ${lowNibble} → ${highHex}${lowHex} → 0x${hex}  (decimal: ${byte})`);
}

// --- Demo ---

console.log("=== HEXADECIMAL REPRESENTATION ===\n");

// Step 1: The hex digit table
console.log("--- The 16 hex digits ---");
console.log("  Dec  Hex  Binary");
for (let i = 0; i < 16; i++) {
  const hex = i.toString(16).toUpperCase();
  const bin = i.toString(2).padStart(4, "0");
  console.log(`   ${i.toString().padStart(2)}    ${hex}   ${bin}`);
}
console.log("\n  Key insight: each hex digit = exactly 4 bits (a 'nibble')");
console.log("  So 2 hex digits = 8 bits = 1 byte. That's the magic.");

// Step 2: Why hex is better than binary for humans
console.log("\n--- Why hex? Compare readability ---");
const examples = [0, 15, 72, 127, 200, 255];
console.log("  Decimal  Binary      Hex");
for (const n of examples) {
  const bin = n.toString(2).padStart(8, "0");
  const hex = n.toString(16).toUpperCase().padStart(2, "0");
  console.log(`  ${n.toString().padStart(3)}      ${bin}    0x${hex}`);
}
console.log("\n  Hex is shorter but preserves the byte structure that binary shows.");

// Step 3: The nibble split — how binary maps directly to hex
console.log("\n--- Binary → Hex: The nibble split ---");
console.log("  Each byte splits into 2 nibbles, each nibble → 1 hex digit:\n");
for (const n of [72, 200, 255, 0]) {
  showBinaryHexMapping(n);
}

// Step 4: Manual conversion walkthrough
console.log("\n--- Manual hex → decimal conversion ---");
console.log("  Converting 0x48 to decimal:");
const fromHex = hexToDecimalManual("48");
console.log(`  Result: ${fromHex}\n`);

console.log("  Converting 0xFF to decimal:");
const fromHex2 = hexToDecimalManual("FF");
console.log(`  Result: ${fromHex2}`);

// Step 5: Hex in the real world — string encoding
console.log("\n--- Hex in string encoding ---");
const str = "Hello";
console.log(`  String: "${str}"\n`);
for (let i = 0; i < str.length; i++) {
  const code = str.charCodeAt(i);
  const bin = code.toString(2).padStart(8, "0");
  const hex = code.toString(16).toUpperCase().padStart(2, "0");
  console.log(`  '${str[i]}' → decimal ${code} → binary ${bin} → hex 0x${hex}`);
}

// Step 6: Hex with Node.js Buffer
console.log("\n--- Node.js Buffer hex output ---");
const buf = Buffer.from("Hello");
console.log(`  Buffer.from("Hello"):`);
console.log(`  Hex string: ${buf.toString("hex")}`);
console.log(`  Spaced hex: ${Array.from(buf).map((b) => b.toString(16).padStart(2, "0")).join(" ")}`);
console.log(`  Prefixed:   ${Array.from(buf).map((b) => "0x" + b.toString(16).padStart(2, "0").toUpperCase()).join(", ")}`);

// Step 7: Common hex values to recognize
console.log("\n--- Common hex values you'll see ---");
console.log("  0x00 =   0 — null byte");
console.log("  0x0A =  10 — newline (\\n)");
console.log("  0x0D =  13 — carriage return (\\r)");
console.log("  0x20 =  32 — space");
console.log("  0x30 =  48 — '0' (start of digit range)");
console.log("  0x41 =  65 — 'A' (start of uppercase)");
console.log("  0x61 =  97 — 'a' (start of lowercase)");
console.log("  0x7F = 127 — DEL (last ASCII character)");
console.log("  0xFF = 255 — max byte value");
