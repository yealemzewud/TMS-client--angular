import { HttpInterceptorFn } from '@angular/common/http';

const mutatingMethods = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isMutatingRequest = mutatingMethods.has(req.method.toUpperCase());
  const xsrfToken = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith('XSRF-TOKEN='))
    ?.split('=')
    .slice(1)
    .join('=');

  const authReq = req.clone({
    withCredentials: true,
    setHeaders:
      isMutatingRequest && xsrfToken
        ? {
            'X-XSRF-TOKEN': xsrfToken,
          }
        : undefined,
  });

  return next(authReq);
};
