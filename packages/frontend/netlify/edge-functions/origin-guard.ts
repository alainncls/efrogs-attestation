// Cloudflare sets CF-Worker on Worker subrequests. This is a crawl hint,
// not an access control: the underlying application remains public.
export default async function originGuard(
  request: Request,
  context: { next: () => Promise<Response> },
) {
  const response = await context.next();
  if (
    !response.headers.get('Content-Type')?.toLowerCase().startsWith('text/html')
  ) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.append('Vary', 'CF-Worker');
  if (request.headers.get('CF-Worker')?.toLowerCase() !== 'alainnicolas.fr') {
    headers.set('X-Robots-Tag', 'noindex');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
