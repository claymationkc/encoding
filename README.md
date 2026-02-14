# Encoding Explorer

Step-by-step exploration of how text becomes bytes — from binary fundamentals through ASCII and hex to UTF-8.

Every module is written to be **debugged, not just read**. Set breakpoints, step through, and watch bits get packed into bytes.

## Setup

```bash
npm install
```

## Modules

Run in order, each builds on the previous:

| # | Module | Run | What You'll Learn |
|---|--------|-----|-------------------|
| 1 | Binary Fundamentals | `npm run 1:binary` | Bits, bytes, powers of 2, bitwise AND/OR/XOR |
| 2 | ASCII Encoding | `npm run 2:ascii` | Character ↔ number mapping, the uppercase/lowercase bit trick |
| 3 | Hex Representation | `npm run 3:hex` | Why hex exists — each hex digit = 4 bits (a nibble) |
| 4 | UTF-8 Encoding | `npm run 4:utf8` | Variable-length encoding, manual encode/decode, byte patterns |
| 5 | Interactive Explorer | `npm run 5:explore` | Full decomposition of any string into code points → bytes → binary |

## Debugging (Recommended)

The real value is stepping through the code:

1. Open any module in VSCode
2. Set breakpoints on lines marked `// BREAKPOINT HERE`
3. Open Run & Debug (Cmd+Shift+D)
4. Select the module from the dropdown
5. Press F5 — step with F10 (over) / F11 (into)

Key variables to watch in the debugger:
- **Module 1**: `remaining`, `bits`, `result` — watch binary digits get extracted one at a time
- **Module 2**: `code`, `binary`, `decoded` — watch characters become numbers and back
- **Module 3**: `highNibble`, `lowNibble` — see how a byte splits cleanly into two hex digits
- **Module 4**: `dataBits`, `byte1`–`byte4`, `codePoint` — watch UTF-8 bit packing in action
- **Module 5**: `analysis` — the full breakdown of any character

## Key Concepts

**Binary** → Numbers as 0s and 1s. 8 bits = 1 byte = values 0–255.

**ASCII** → Maps 128 characters to numbers 0–127. Each character = 1 byte. Only covers English.

**Hex** → Base-16 (0–F). Two hex digits = 1 byte. Compact way to write binary.

**UTF-8** → Variable-length encoding for all Unicode characters (1–4 bytes per character):
```
1 byte:  0xxxxxxx                            (ASCII, 0–127)
2 bytes: 110xxxxx 10xxxxxx                    (128–2047)
3 bytes: 1110xxxx 10xxxxxx 10xxxxxx           (2048–65535)
4 bytes: 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx  (65536–1114111)
```
The leading bits of the first byte tell you how many bytes the character uses. UTF-8 is backwards-compatible with ASCII — all ASCII text is valid UTF-8.
