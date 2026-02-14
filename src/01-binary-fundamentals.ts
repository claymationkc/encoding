// ============================================================
// MODULE 1: Binary Fundamentals
// ============================================================
// Set breakpoints on any line and step through to watch
// how numbers are represented in binary, one bit at a time.
// ============================================================

// --- What is a bit? ---
// A bit is the smallest unit of data: 0 or 1.
// 8 bits = 1 byte. A byte can represent values 0–255.

function decimalToBinary(decimal: number): string {
  // We'll build the binary string manually so you can see each step.
  // This is what happens under the hood when you call .toString(2).

  if (decimal === 0) return "00000000";

  const bits: number[] = [];
  let remaining = decimal;

  // Each iteration extracts the lowest bit via modulo 2,
  // then shifts the number right by dividing by 2.
  while (remaining > 0) {
    const bit = remaining % 2; // 0 or 1 — the current lowest bit
    bits.unshift(bit); // prepend so MSB (most significant bit) is first
    remaining = Math.floor(remaining / 2); // shift right
    // BREAKPOINT HERE: watch `remaining` shrink and `bits` grow
  }

  // Pad to 8 bits so it always looks like a full byte
  while (bits.length < 8) {
    bits.unshift(0);
  }

  return bits.join("");
}

function binaryToDecimal(binary: string): number {
  // Each position is a power of 2, read left to right.
  // "01001000" = 0×128 + 1×64 + 0×32 + 0×16 + 1×8 + 0×4 + 0×2 + 0×1 = 72
  let result = 0;

  for (let i = 0; i < binary.length; i++) {
    const bitPosition = binary.length - 1 - i; // power of 2 for this position
    const bitValue = parseInt(binary[i]); // 0 or 1
    const positionValue = Math.pow(2, bitPosition); // 128, 64, 32, ...
    const contribution = bitValue * positionValue;

    // BREAKPOINT HERE: watch each bit contribute to the total
    console.log(
      `  bit[${i}] = ${bitValue} × 2^${bitPosition} (=${positionValue}) → contributes ${contribution}`
    );

    result += contribution;
  }

  return result;
}

// --- Demo: Let's convert some numbers ---

console.log("=== BINARY FUNDAMENTALS ===\n");

// Step 1: Small numbers
console.log("--- Small numbers in binary ---");
for (const num of [0, 1, 2, 3, 7, 8, 15, 16]) {
  const binary = decimalToBinary(num);
  console.log(`  ${num.toString().padStart(3)} decimal = ${binary} binary`);
}

// Step 2: Powers of 2 — notice only one bit is set!
console.log("\n--- Powers of 2 (only one bit is 1) ---");
for (let power = 0; power < 8; power++) {
  const num = Math.pow(2, power);
  const binary = decimalToBinary(num);
  console.log(`  2^${power} = ${num.toString().padStart(3)} = ${binary}`);
}

// Step 3: Detailed breakdown of a specific number
console.log("\n--- Detailed breakdown: How does 72 become 01001000? ---");
console.log(`  decimalToBinary(72) = ${decimalToBinary(72)}`);

console.log("\n--- And back: How does 01001000 become 72? ---");
const result = binaryToDecimal("01001000");
console.log(`  binaryToDecimal("01001000") = ${result}`);

// Step 4: Byte boundaries — why 255 is the max for 1 byte
console.log("\n--- Byte boundary ---");
console.log(`  255 = ${decimalToBinary(255)} (all bits on — max value for 1 byte)`);
console.log(`  256 needs 9 bits: ${(256).toString(2)} — no longer fits in 1 byte!`);

// Step 5: Bitwise operations (bonus)
console.log("\n--- Bitwise AND, OR, XOR ---");
const a = 0b11001010; // 202
const b = 0b10110101; // 181
console.log(`  a     = ${decimalToBinary(a)}  (${a})`);
console.log(`  b     = ${decimalToBinary(b)}  (${b})`);
console.log(`  a & b = ${decimalToBinary(a & b)}  (${a & b}) — AND: both bits must be 1`);
console.log(`  a | b = ${decimalToBinary(a | b)}  (${a | b}) — OR: either bit can be 1`);
console.log(`  a ^ b = ${decimalToBinary(a ^ b)}  (${a ^ b}) — XOR: bits must differ`);
