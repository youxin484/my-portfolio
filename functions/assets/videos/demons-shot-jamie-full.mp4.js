// Pages 的静态源可能忽略 Range 并返回整部影片。只转发播放器需要的字节。
async function copyRange(body, writable, start, end) {
  const reader = body.getReader();
  const writer = writable.getWriter();
  let offset = 0;
  try {
    while (offset <= end) {
      const { done, value } = await reader.read();
      if (done) throw new Error('视频源提前结束');
      const next = offset + value.byteLength;
      if (next > start) {
        await writer.write(value.subarray(Math.max(0, start - offset), end - offset + 1));
      }
      offset = next;
    }
    await writer.close();
  } catch (error) {
    await writer.abort(error);
  } finally {
    await reader.cancel();
  }
}

export async function onRequest(context) {
  const { request } = context;
  const asset = await context.next();
  if (asset.status !== 200 || !asset.headers.get('Content-Type')?.startsWith('video/mp4')) return asset;

  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('Range') || '');
  const validator = request.headers.get('If-Range');
  if (request.method !== 'GET' || !range || !(range[1] || range[2]) ||
      (validator && validator !== headers.get('ETag') && validator !== headers.get('Last-Modified'))) {
    return new Response(asset.body, { headers });
  }

  // 本地 Wrangler 等静态源有时只返回分块流，缺少长度时才读取完整内容。
  const buffer = headers.has('Content-Length') ? null : new Uint8Array(await asset.arrayBuffer());
  const size = buffer?.length ?? Number(headers.get('Content-Length'));
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
  if (start > end) {
    if (!buffer) await asset.body.cancel();
    headers.set('Content-Range', `bytes */${size}`);
    headers.delete('Content-Length');
    return new Response(null, { status: 416, headers });
  }

  const length = end - start + 1;
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(length));
  if (buffer) return new Response(buffer.subarray(start, end + 1), { status: 206, headers });
  // 首次播放常请求 bytes=0-，直接复用原视频流，避免整片读入内存。
  if (length === size) return new Response(asset.body, { status: 206, headers });
  const { readable, writable } = new FixedLengthStream(length);
  context.waitUntil(copyRange(asset.body, writable, start, end));
  return new Response(readable, { status: 206, headers });
}
