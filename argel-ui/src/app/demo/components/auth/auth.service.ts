import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import {environment} from "../../../../environments/environment";
import {Router} from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    baseUrl = environment.baseUrl;
    private tokenKey = 'authToken';
    private roleKey = 'userRole';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());

    constructor(private http: HttpClient, private router: Router) { }

    login(username: string, password: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('username', username);
        body.set('password', password);

        return this.http.post<any>(this.baseUrl + 'api/auth/login', body.toString(), { headers }).pipe(
            tap(response => {
                this.saveToken(response.token);
                this.saveRole(response.user.role);
                this.saveUsername(response.user.username);
                this.setRefreshToken(response.refreshToken);
            })
        );
    }

    refreshToken(){
        console.log(this.getRefreshToken())
        return this.http.post(this.baseUrl + '/api/auth/refresh', {}, {headers: {Authorization: `Bearer ${this.getRefreshToken()}`}}).subscribe((res: any) => {
            console.log(res)
            this.saveToken(res.token);
            this.saveRole(res.user.role);
            this.saveUsername(res.user.username);
            this.router.navigateByUrl('/dashboard');
        }), (err: any) => {
            this.router.navigateByUrl('/authentication/login');
        }
    }

    setRefreshToken(refreshToken: string): void {
        localStorage.setItem('refreshToken', refreshToken);
    }

    getRefreshToken(): string | null {
        return localStorage.getItem('refreshToken');
    }

    saveToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
        this.isLoggedInSubject.next(true);
    }

    getToken(): string | null {
        const token = localStorage.getItem(this.tokenKey);
        return token;
    }

    removeToken(): void {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.roleKey);
        this.isLoggedInSubject.next(false);
    }

    logout(): void {
        this.removeToken();
    }

    isAuthenticated(): Observable<boolean> {
        return this.isLoggedInSubject.asObservable();
    }

    getUserRole(): string | null {
        return localStorage.getItem(this.roleKey);
    }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.tokenKey);
    }

    private saveRole(role: string): void {
        localStorage.setItem(this.roleKey, role);
    }

    private saveUsername(username: string): void {
        localStorage.setItem('username', username);
    }

    getUsername(): string | null {
        return localStorage.getItem('username');
    }
}
