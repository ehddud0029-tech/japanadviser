// 파일과 정확히 맞는 주소는 Cloudflare가 바로 제공하고, 나머지만 여기로 옵니다.
// "/"처럼 폴더 주소는 index.html을, 없는 주소는 404.html을 보여줍니다.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      const res = await env.ASSETS.fetch(new Request(url, request));
      if (res.status !== 404) return res;
    }
    const lang = url.pathname.match(/^\/(en|ja|zh-hans|zh-hant)\//);
    const nf = await env.ASSETS.fetch(new Request(new URL((lang ? lang[0] : '/') + '404.html', url), request));
    return new Response(nf.body, { status: 404, headers: nf.headers });
  }
};
