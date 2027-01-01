export const onRequest = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);

  // Editor query params → clean /editor/ on current origin (strips ?shape=X to eliminate duplicate URLs)
  if (url.pathname.startsWith('/editor') && url.search) {
    return Response.redirect(new URL('/editor/', url.origin).toString(), 301);
  }

  // www → non-www with trailing slash normalization
  if (url.hostname === 'www.changeimageshape.com') {
    let path = url.pathname;
    if (!path.endsWith('/') && !path.includes('.')) {
      path += '/';
    }
    return Response.redirect(
      `https://changeimageshape.com${path}${url.search}`,
      301,
    );
  }

  return next();
};
