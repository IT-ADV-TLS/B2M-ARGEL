import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {environment} from "../../../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class UserService {
    baseUrl = environment.baseUrl;

    constructor(private http: HttpClient) {}

    createUser(user: any): Observable<any> {
        return this.http.post<any>(this.baseUrl + '/api/users', user).pipe(
            catchError(error => {
                console.error('Error creating user:', error);
                return throwError(error);
            })
        );
    }

    getUsers(): Observable<any[]> {
        return this.http.get<any[]>(this.baseUrl + '/api/users').pipe(
            catchError(error => {
                console.error('Error fetching users:', error);
                return throwError(error);
            })
        );
    }


    getUserById(userId: number): Observable<any> {
        return this.http.get<any>(`${this.baseUrl + '/api/users'}/${userId}`).pipe(
            catchError(error => {
                console.error('Error fetching user by ID:', error);
                return throwError(error);
            })
        );
    }

    updateUser(user: any): Observable<any> {
        return this.http.put<any>(`${this.baseUrl + '/api/users'}/${user.id}`, user).pipe(
            catchError(error => {
                console.error('Error updating user:', error);
                return throwError(error);
            })
        );
    }

    deleteUser(userId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl + '/api/users'}/${userId}`).pipe(
            catchError(error => {
                console.error('Error deleting user:', error);
                return throwError(error);
            })
        );
    }

    getUserByUsername(username: string): Observable<any> {
        return this.http.get<any>(`${this.baseUrl}/api/users/by-username/${username}`).pipe(
             catchError(error => {
                console.error('Error fetching user by username:', error);
                return throwError(error);
            })
        );
    }

    updatePassword(userId: number, oldPassword: string, newPassword: string): Observable<any> {
        const payload = { userId, oldPassword, newPassword };
        return this.http.post<any>(`${this.baseUrl}/api/users/update-password`, payload).pipe(
            catchError(error => {
                console.error('Error updating password:', error);
                return throwError(error);
            })
        );
    }
    
}
