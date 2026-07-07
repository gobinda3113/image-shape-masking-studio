export const onRequest = async (context) => {
  const { request, next } = context;
  const url = new URL(request.url);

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
