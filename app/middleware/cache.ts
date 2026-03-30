import type { MiddlewareFunction } from 'react-router';

const DEFAULT_CACHE_CONTROL = 'max-age=86400';

export const cacheMiddleware: MiddlewareFunction = async (_args, next) => {
  const response = await next();
  // Only set default cache header if route didn't specify one
  if (
    response instanceof Response &&
    !response.headers.has('Cache-Control') &&
    response.ok
  ) {
    response.headers.set('Cache-Control', DEFAULT_CACHE_CONTROL);
    response.headers.set('Surrogate-Control', DEFAULT_CACHE_CONTROL);
  }

  return response;
};
