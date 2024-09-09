import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import {environment} from "../../../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    baseUrl = environment.baseUrl;
    private tokenKey = 'authToken';
    private roleKey = 'userRole';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());

    constructor(private http: HttpClient) { }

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
            })
        );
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
