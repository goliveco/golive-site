// Search engines may index the live site only; previews stay hidden until PUBLIC_ALLOW_INDEX=true.
export const GET = () => {
  const allow = import.meta.env.PUBLIC_ALLOW_INDEX === 'true';
  const body = allow
    ? 'User-agent: *\nAllow: /\n\nSitemap: https://golive.co.ke/sitemap.xml\n'
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
