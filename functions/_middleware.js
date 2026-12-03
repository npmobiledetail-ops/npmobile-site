// Send every old address (home.npmobile.co, www.npmobile.co) to the main domain with a permanent 301.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  if (host === 'home.npmobile.co' || host === 'www.npmobile.co') {
    url.hostname = 'npmobile.co';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  // Internal files live in the repo but must not be public
  if (url.pathname.startsWith('/seo/') || url.pathname === '/seo' || url.pathname.toLowerCase().startsWith('/readme')) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain', 'x-robots-tag': 'noindex' } });
  }
  return context.next();
}
