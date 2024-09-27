import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'http://localhost:8080/api/users';

    constructor(private http: HttpClient) {}

    createUser(user: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, user).pipe(
            catchError(error => {
                console.error('Error creating user:', error);
                return throwError(error);
            })
        );
    }

    getUsers(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            catchError(error => {
                console.error('Error fetching users:', error);
                return throwError(error);
            })
        );
    }

    getUserById(userId: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${userId}`).pipe(
            catchError(error => {
                console.error('Error fetching user by ID:', error);
                return throwError(error);
            })
        );
    }

    updateUser(user: any): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/${user.id}`, user).pipe(
            catchError(error => {
                console.error('Error updating user:', error);
                return throwError(error);
            })
        );
    }

    deleteUser(userId: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${userId}`).pipe(
            catchError(error => {
                console.error('Error deleting user:', error);
                return throwError(error);
            })
        );
    }

    checkUsernameExists(username: string): Observable<boolean> {
        return this.http.get<boolean>(`${this.apiUrl}/exists?username=${username}`).pipe(
            catchError(error => {
                console.error('Error checking username existence:', error);
                return throwError(error);
            })
        );
    }

    getUserByUsername(username: string): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/by-username/${username}`).pipe(
            catchError(error => {
                console.error('Error fetching user by username:', error);
                return throwError(error);
            })
        );
    }

    updatePassword(userId: number, oldPassword: string, newPassword: string): Observable<any> {
        const payload = { userId, oldPassword, newPassword };
        return this.http.post<any>(`${this.apiUrl}/update-password`, payload).pipe(
            catchError(error => {
                console.error('Error updating password:', error);
                return throwError(error);
            })
        );
    }

}
