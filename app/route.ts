import { buildRunwayHtml } from '@/lib/runway-html';

export const dynamic = 'force-static';

export async function GET(): Promise<Response> {
  const html = buildRunwayHtml();
  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
