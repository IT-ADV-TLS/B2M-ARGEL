import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from "../../../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class CommandeService {

    baseUrl = environment.baseUrl;

    constructor(private http: HttpClient) {}

    getCommandes(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl + '/api/commandes'}/all`);
    }
    getCommandesByAgent(agent: string): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl + '/api/commandes'}/agent`, {
            params: { agent }
        });
    }
}
