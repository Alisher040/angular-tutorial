import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const myToken = sessionStorage.getItem('token')
  console.log(req.url)
  const reqClone = req.clone({
    setHeaders: {
      'Authorization': 'Bearer ' + myToken
    }
  })

  return next(reqClone);
};
