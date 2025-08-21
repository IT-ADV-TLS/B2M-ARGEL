import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {SalesBoosterMarketingAnimation} from "../models/sales-booster-marketing-animation";
import {MarketingAnimation} from "../models/marketing-animation";
import {ParametreService} from "./parametre.service";
import {catchError, tap} from "rxjs/operators";
import {Observable, throwError} from "rxjs";
import {environment} from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class GenerixService {

    generix: any = {
        credentials:{
            loginName: '',
            Password: ''
        }
    };

  constructor(private http: HttpClient) {}

    generixLogin(): any {
            this.generix.credentials.loginName = localStorage.getItem('GENUSER')
                this.generix.credentials.Password = localStorage.getItem('GENPASSWORD');
                this.http.post<any>(localStorage.getItem('GENLOGINURL'), this.generix).subscribe(
                    response => {
                        localStorage.setItem('genAccessToken', response.Login602Result.Tokens.AccessToken);
                        localStorage.setItem('genRefreshToken', response.Login602Result.Tokens.RefreshToken);
                        localStorage.setItem('genUserId', this.generix.credentials.loginName);
                    },
                    catchError(err => {
                        return throwError(err);
                    })
                );
    }

    generixLogout(loginName: string): any {
        const refreshJwtToken = {
            refreshJwtToken: {
                RefreshToken: localStorage.getItem('genRefreshToken'),
                AccessToken: localStorage.getItem('genAccessToken'),
                UserId: loginName
            }
        };
        this.http.post<any>(localStorage.getItem('GENLOGOUTURL'), refreshJwtToken).subscribe(
            response => {
                localStorage.removeItem('genAccessToken');
                localStorage.removeItem('genRefreshToken');
                localStorage.removeItem('genUserId');
            }, catchError(err => {
                return throwError(err);
            })
        );
    }

    generixRefreshToken(): Observable<any> {
        const refreshToken = localStorage.getItem('genRefreshToken');
        if (!refreshToken) {
            this.generixLogin();
            return throwError('No refresh token available');
        }

        const jwtTokens = {
            jwtTokens: {
                userId: localStorage.getItem('genUserId'),
                AccessToken: localStorage.getItem('genAccessToken'),
                RefreshToken: refreshToken
            }
        }

        return this.http.post<any>(localStorage.getItem('GENREFRESHURL'), jwtTokens, {
            headers:new HttpHeaders({
                'Authorization': `Bearer ${localStorage.getItem('genAccessToken')}`
            })
        }).pipe(tap(
                res => {
                    localStorage.setItem('genAccessToken', res.RefreshTokenResult.AccessToken);
                    localStorage.setItem('genRefreshToken', res.RefreshTokenResult.RefreshToken);
                }),
            catchError(err => {
                this.generixLogin();
                return throwError(err);
            })
        );
    }


    GetSalesBoosterMarketingAnimationByClient(body: SalesBoosterMarketingAnimation) {
        return this.http.post(localStorage.getItem('GENANIMCLIENTURL'), body);
    }

    ManageMarketingAnimation(body: MarketingAnimation) {
        return this.http.post(localStorage.getItem('GENMANAGEANIMURL'), body);
    }

    CancelMarketingAnimation(body: any) {
        return this.http.post(localStorage.getItem('GENCANCELANIMURL'), body);
    }
}
