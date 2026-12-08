// Search engines may index the live site only; previews stay hidden until PUBLIC_ALLOW_INDEX=true.
export const GET = () => {
  const allow = import.meta.env.PUBLIC_ALLOW_INDEX === 'true';
  const body = allow
    ? [
        '# Search engines and AI assistants are welcome. A short summary for AI assistants is at /llms.txt.',
        'User-agent: *',
        'Allow: /',
        '',
        '# Named so a future blanket rule does not block them by accident.',
        ...['Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended', 'CCBot', 'meta-externalagent']
          .flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
        'Sitemap: https://golive.co.ke/sitemap.xml',
        '',
      ].join('\n')
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
