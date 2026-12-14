import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const myToken = 'my-test-token';

  const reqClone = req.clone({
    setHeaders: {
      'Authorization': 'Bearer '+ myToken
    }
  })

  return next(reqClone);
};
