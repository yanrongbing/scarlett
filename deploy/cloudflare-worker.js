// Cloudflare Worker：把你自己的域名反向代理到 Vercel 部署。
// 在 Worker 的 Settings > Variables 里设置 ORIGIN，例如 https://你的项目.vercel.app
// 然后给 Worker 绑定自定义域名（Settings > Domains & Routes）。

export default {
  async fetch(request, env) {
    const origin = new URL(env.ORIGIN)
    const url = new URL(request.url)
    url.protocol = origin.protocol
    url.hostname = origin.hostname
    url.port = origin.port

    const headers = new Headers(request.headers)
    headers.set('Host', origin.hostname)

    const upstream = await fetch(
      new Request(url.toString(), {
        method: request.method,
        headers,
        body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
        redirect: 'manual',
      }),
    )

    const response = new Response(upstream.body, upstream)
    const location = response.headers.get('Location')
    if (location) {
      response.headers.set('Location', location.replace(origin.origin, new URL(request.url).origin))
    }
    return response
  },
}
