// Cache headers on static hosts differ. Accept a decoded response or gzip bytes.
export async function unpackPacket(packet) {
  const bytes=packet instanceof ArrayBuffer ? packet : await new Response(packet).arrayBuffer();
  const signature=new Uint8Array(bytes,0,Math.min(2,bytes.byteLength));
  if(signature[0]!==0x1f || signature[1]!==0x8b)return bytes;
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
