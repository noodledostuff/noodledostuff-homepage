// Some hosts apply HTTP gzip decoding before the response reaches JavaScript.
export async function sceneBuffer(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Scene asset failed to load (${response.status})`);
  const data = await response.arrayBuffer();
  const signature = new Uint8Array(data,0,2);
  if (signature[0] !== 0x1f || signature[1] !== 0x8b) return data;
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
