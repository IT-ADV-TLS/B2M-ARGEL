import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CommandeService {

    private apiUrl = 'http://localhost:8080/api/commandes';

    constructor(private http: HttpClient) {}

    getCommandes(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/all`);
    }
}
