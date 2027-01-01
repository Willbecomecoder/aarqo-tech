/** Minimal uncompressed ZIP writer. Images are already compressed, so storing them loses nothing. */

const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n;
});

function crc32(bytes: Uint8Array) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** Writes [value, byteLength] pairs as little-endian. */
function record(fields: [number, 2 | 4][]) {
  const view = new DataView(new ArrayBuffer(fields.reduce((sum, [, size]) => sum + size, 0)));
  let at = 0;
  for (const [value, size] of fields) {
    if (size === 2) view.setUint16(at, value, true);
    else view.setUint32(at, value, true);
    at += size;
  }
  return view.buffer;
}

export async function createZip(files: { name: string; blob: Blob }[]) {
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const body: BlobPart[] = [];
  const directory: BlobPart[] = [];
  const used = new Set<string>();
  let offset = 0;
  let directorySize = 0;

  for (const file of files) {
    let name = file.name;
    for (let i = 2; used.has(name.toLowerCase()); i++) name = file.name.replace(/(\.\w+)$/, ` (${i})$1`);
    used.add(name.toLowerCase());

    const nameBytes = new TextEncoder().encode(name);
    const crc = crc32(new Uint8Array(await file.blob.arrayBuffer()));
    const size = file.blob.size;
    // Version, UTF-8 names flag, no compression, time, date, checksum, sizes, name length, no extra field.
    const shared: [number, 2 | 4][] = [
      [20, 2], [0x0800, 2], [0, 2], [time, 2], [date, 2], [crc, 4], [size, 4], [size, 4], [nameBytes.length, 2], [0, 2],
    ];
    body.push(record([[0x04034b50, 4], ...shared]), nameBytes, file.blob);
    directory.push(
      record([[0x02014b50, 4], [20, 2], ...shared, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]),
      nameBytes,
    );
    offset += 30 + nameBytes.length + size;
    directorySize += 46 + nameBytes.length;
  }

  const end = record([
    [0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [directorySize, 4], [offset, 4], [0, 2],
  ]);
  return new Blob([...body, ...directory, end], { type: "application/zip" });
}
