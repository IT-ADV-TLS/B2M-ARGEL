import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {Observable, BehaviorSubject, throwError} from 'rxjs';
import {catchError, tap} from 'rxjs/operators';
import {environment} from "../../../../environments/environment";
import {Router} from "@angular/router";
import {GenerixService} from "../../service/generix.service";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    baseUrl = environment.baseUrl;
    private tokenKey = 'authToken';
    private roleKey = 'userRole';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());

    constructor(private http: HttpClient, private router: Router, private generixService: GenerixService) { }

    login(username: string, password: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('username', username);
        body.set('password', password);

        return this.http.post<any>(this.baseUrl + '/api/auth/login', body.toString(), { headers }).pipe(
            tap(response => {
                this.saveToken(response.token);
                this.saveRole(response.user.role);
                this.saveUsername(response.user.username);
                this.setRefreshToken(response.refreshToken);
            })
        );
    }

    isTokenExpiringSoon(): boolean {
        const token = this.getToken();
        if (!token) return false;

        const expiry = (JSON.parse(atob(token.split('.')[1]))).exp;
        const currentTime = Math.floor(Date.now() / 1000);
        const bufferTime = 60; // 1 minute avant l'expiration
        return (expiry - currentTime) < bufferTime;
    }

    refreshToken(): Observable<any> {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) {
            this.router.navigateByUrl('/auth/login');
            return throwError('No refresh token available');
        }

        return this.http.post<any>(`${this.baseUrl}/api/auth/refresh`, {}, {
            headers:new HttpHeaders({
                'Authorization': `Bearer ${this.getToken()}` // Assure-toi que getToken() retourne un token valide
            })
        }).pipe(
            tap(res => {
                this.saveToken(res.accessToken);
                this.setRefreshToken(res.refreshToken);
            }),
            catchError(err => {
                this.router.navigateByUrl('/auth/login');
                return throwError(err);
            })
        );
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
        this.generixService.generixLogout(localStorage.getItem('genUserId'));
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
