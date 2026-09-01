import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Add the X-Training-User header to all requests
  const authReq = req.clone({
    setHeaders: {
      'X-Training-User': 'student'
    }
  });
  return next(authReq);
};
