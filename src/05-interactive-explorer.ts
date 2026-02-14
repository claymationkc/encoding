// ============================================================
// MODULE 5: Interactive Explorer
// ============================================================
// This module ties everything together. Set a breakpoint at
// the `explore()` call at the bottom and step into it to
// watch any string get fully decomposed.
// ============================================================

interface CharAnalysis {
  char: string;
  codePoint: number;
  codePointHex: string;
  utf8Bytes: number[];
  utf8Hex: string[];
  utf8Binary: string[];
  byteCount: number;
  isAscii: boolean;
  category: string;
}

function analyzeChar(char: string): CharAnalysis {
  const codePoint = char.codePointAt(0)!;
  const buf = Buffer.from(char, "utf8");
  const bytes = Array.from(buf);

  let category: string;
  if (codePoint <= 0x7f) category = "ASCII (1 byte)";
  else if (codePoint <= 0x7ff) category = "2-byte UTF-8";
  else if (codePoint <= 0xffff) category = "3-byte UTF-8";
  else category = "4-byte UTF-8";

  // BREAKPOINT HERE: inspect the full analysis of a single character
  return {
    char,
    codePoint,
    codePointHex: "U+" + codePoint.toString(16).toUpperCase().padStart(4, "0"),
    utf8Bytes: bytes,
    utf8Hex: bytes.map((b) => "0x" + b.toString(16).toUpperCase().padStart(2, "0")),
    utf8Binary: bytes.map((b) => b.toString(2).padStart(8, "0")),
    byteCount: bytes.length,
    isAscii: codePoint <= 0x7f,
    category,
  };
}

function explore(input: string): void {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`  EXPLORING: "${input}"`);
  console.log(`${"=".repeat(60)}\n`);

  const totalBytes = Buffer.byteLength(input, "utf8");
  const chars = [...input]; // proper iteration over code points (handles emoji)

  console.log(`  Characters (code points): ${chars.length}`);
  console.log(`  JS .length (UTF-16 units): ${input.length}`);
  console.log(`  UTF-8 byte count: ${totalBytes}`);
  console.log();

  // Analyze each character
  const analyses: CharAnalysis[] = [];
  let byteOffset = 0;

  for (let i = 0; i < chars.length; i++) {
    const analysis = analyzeChar(chars[i]);
    analyses.push(analysis);

    // BREAKPOINT HERE: step through each character's analysis
    console.log(`  [${i}] '${analysis.char}'`);
    console.log(`      Code point:  ${analysis.codePointHex} (decimal: ${analysis.codePoint})`);
    console.log(`      Category:    ${analysis.category}`);
    console.log(`      UTF-8 hex:   [${analysis.utf8Hex.join(", ")}]`);
    console.log(`      UTF-8 binary: ${analysis.utf8Binary.join(" ")}`);
    console.log(`      Byte offset: ${byteOffset}–${byteOffset + analysis.byteCount - 1}`);
    console.log();

    byteOffset += analysis.byteCount;
  }

  // Show the complete byte-level view
  console.log("  --- Complete byte stream ---");
  const fullBuf = Buffer.from(input, "utf8");
  const allBytes = Array.from(fullBuf);

  // Hex dump (like you'd see in a hex editor)
  const hexLine = allBytes.map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
  console.log(`  Hex:    ${hexLine}`);

  // Binary dump
  const binLine = allBytes.map((b) => b.toString(2).padStart(8, "0")).join(" ");
  console.log(`  Binary: ${binLine}`);

  // Decimal dump
  const decLine = allBytes.map((b) => b.toString().padStart(3)).join(" ");
  console.log(`  Decimal: ${decLine}`);

  // Character map — show which bytes belong to which character
  console.log("\n  --- Byte-to-character map ---");
  let mapLine = "  ";
  for (const a of analyses) {
    const width = a.byteCount * 3 - 1; // match hex spacing
    const label = a.char.length <= 1 ? `'${a.char}'` : a.char;
    mapLine += label.padStart(Math.ceil((width + label.length) / 2)).padEnd(width) + " ";
  }
  console.log(mapLine);

  let bracketLine = "  ";
  for (const a of analyses) {
    if (a.byteCount === 1) {
      bracketLine += "── ";
    } else {
      bracketLine += "└" + "──".repeat(a.byteCount - 1) + "┘ ";
    }
  }
  console.log(bracketLine);
}

// --- Demo: explore various strings ---

console.log("=== INTERACTIVE ENCODING EXPLORER ===");

// Pure ASCII
explore("Hello");

// Mix of ASCII and 2-byte
explore("café");

// 3-byte CJK characters
explore("中文");

// 4-byte emoji
explore("🎉🌍🚀");

// Real-world mixed string — ASCII + accented + emoji
explore("Hi José! 👋");

// Edge cases
explore("$¢€𐍈"); // 1-byte, 2-byte, 3-byte, 4-byte — one of each!

// The empty string
explore("");

// ============================================================
// TRY IT YOURSELF!
// ============================================================
// Set a breakpoint on the line below, then change the string
// to anything you want and step through to see how it encodes.
// ============================================================

explore("your string here"); // ← EDIT THIS and debug!
