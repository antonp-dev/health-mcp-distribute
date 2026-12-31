// Rebuilds the skill ZIPs after editing skills/*/SKILL.md. Run: node build.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { crc32 } from "node:zlib";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

// Minimal uncompressed ZIP holding one file, so no zip tool is needed. Fixed date = same bytes every run.
function zip(name, d) {
    const n = Buffer.from(name), h = Buffer.alloc(26), c = Buffer.alloc(14), e = Buffer.alloc(18);
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x0800, 2); h.writeUInt16LE(0x21, 8);
    h.writeUInt32LE(crc32(d), 10); h.writeUInt32LE(d.length, 14); h.writeUInt32LE(d.length, 18);
    h.writeUInt16LE(n.length, 22);
    const cd = Buffer.concat([Buffer.from("PK\x01\x02"), Buffer.from([20, 0]), h, c, n]);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(1, 6);
    e.writeUInt32LE(cd.length, 8); e.writeUInt32LE(30 + n.length + d.length, 12);
    return Buffer.concat([Buffer.from("PK\x03\x04"), h, n, d, cd, Buffer.from("PK\x05\x06"), e]);
}

for (const skill of readdirSync(`${root}skills`)) {
    const md = readFileSync(`${root}skills/${skill}/SKILL.md`);
    const head = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(md.toString());
    if (head?.[1] !== skill || skill.length > 64 || head[2].length > 1024)
        throw new Error(`${skill}: name must match the folder (max 64), description max 1024 characters`);
    writeFileSync(`${root}${skill}.zip`, zip(`${skill}/SKILL.md`, md));
    console.log(`${skill}.zip`);
}
