import { createBrowserClient } from '@supabase/ssr'

// 浏览器端的数据请求走同源 /supabase-proxy，由服务端转发到 Supabase，
// 这样国内用户只需要能访问本站域名，不必直连被屏蔽的 supabase.co。
function resolveSupabaseUrl() {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/supabase-proxy`
  }
  return process.env.NEXT_PUBLIC_SUPABASE_URL!
}

export function createClient() {
  return createBrowserClient(
    resolveSupabaseUrl(),
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )
}
