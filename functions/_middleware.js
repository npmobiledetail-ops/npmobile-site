// Send every old address (home.npmobile.co, www.npmobile.co) to the main domain with a permanent 301.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  if (host === 'home.npmobile.co' || host === 'www.npmobile.co') {
    url.hostname = 'npmobile.co';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
