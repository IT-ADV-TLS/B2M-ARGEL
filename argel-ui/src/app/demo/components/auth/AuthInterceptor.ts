import { Injectable } from '@angular/core';
import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import { AuthService } from './auth.service';
import {catchError} from "rxjs/operators";
import {Router} from "@angular/router";
import {GenerixService} from "../../service/generix.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    constructor(private authService: AuthService, private router: Router, private generixService: GenerixService) {
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        if (!req.url.includes('generix')) {
            if (this.authService.isTokenExpiringSoon()) {
                this.authService.refreshToken().subscribe(() => {
                    // Une fois que le token est rafraîchi, renvoie la requête avec le nouveau token
                    const refreshedToken = this.authService.getToken();
                    const authReq = req.clone({
                        setHeaders: {
                            Authorization: `Bearer ${refreshedToken}`
                        }
                    });
                    return next.handle(authReq);
                });
            }

            const token = this.authService.getToken();
            if (token) {
                const authReq = req.clone({
                    setHeaders: {
                        Authorization: `Bearer ${token}`
                    }
                });
                return next.handle(authReq).pipe(
                    catchError((error: HttpErrorResponse) => {
                        if (error.status === 403) {
                            this.authService.refreshToken();
                        } else if (error.status === 401) {
                            this.authService.logout();
                            this.router.navigate(['/auth/login']);
                        }
                        return throwError(error);
                    })
                );
            } else {
                return next.handle(req);
            }
        } else {
            const token = localStorage.getItem('genAccessToken');
            if (token) {
                const authReq = req.clone({
                    setHeaders: {
                        Authorization: `Bearer ${token}`
                    }
                });
                return next.handle(authReq).pipe(
                    catchError((error: HttpErrorResponse) => {
                        if (error.error.JsonFaults[0].HttpStatusCodeDescription === 401) {
                            this.generixService.generixRefreshToken().subscribe(() => {
                                const refreshedToken = localStorage.getItem('genAccessToken');
                                const authReq = req.clone({
                                    setHeaders: {
                                        Authorization: `Bearer ${refreshedToken}`
                                    }
                                });
                                return next.handle(authReq);
                            });
                        } else if (error.error.JsonFaults[0].HttpStatusCodeDescription === 403) {
                            this.generixService.generixLogin();
                        }
                        return throwError(error);
                    })
                );
            } else {
                return next.handle(req);
            }
        }
    }
}
