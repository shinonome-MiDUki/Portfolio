// teleport.miduki.design のトップは連絡先ページを返し、それ以外は静的ファイルをそのまま配信する
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'teleport.miduki.design' && url.pathname === '/') {
      url.pathname = '/teleport/';
    }
    return env.ASSETS.fetch(new Request(url, request));
  }
};
