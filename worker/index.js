export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 默认语言：en —— 根路径统一跳转到 /en（英语为首要受众；/es 与 /zh 仍可正常访问，排名不受影响）
    if (url.pathname === '/') {
      return Response.redirect(`${url.origin}/en`, 308);
    }

    // Older clients may still request the retired feeds.
    if (url.pathname === '/api/weather' || url.pathname === '/api/tide') {
      return Response.json({ ok: false }, { status: 410, headers: { 'Cache-Control': 'no-store' } });
    }

    // 其余路径回源静态资产
    if (env.ASSETS) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status === 404) {
        const notFound = await env.ASSETS.fetch(new Request(`${url.origin}/404.html`));
        return new Response(notFound.body, {
          status: 404,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        });
      }
      return asset;
    }

    return new Response('Not Found', { status: 404 });
  },
};
