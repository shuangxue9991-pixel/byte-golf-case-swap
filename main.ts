import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR;
const output = process.env.MAKEFUN_OUTPUT_DIR;
const name = readdirSync(input)[0];
const bytes = readFileSync(`${input}/${name}`);
for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i] | 32;
  if (byte >= 97 && byte <= 122) bytes[i] ^= 32;
}
writeFileSync(`${output}/${name.replace(/\.in$/, ".out")}`, bytes);
