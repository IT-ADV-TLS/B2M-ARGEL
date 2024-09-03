import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Commande} from "../api/commande";

@Injectable({
  providedIn: 'root'
})
export class CommandeService {

  constructor(private http: HttpClient) { }

    getCommandes() {
        return this.http.get<any>('http://localhost:8080/api/commandes/all')
    }

    saveCommande(commande: Commande) {
        return this.http.post<any>('http://localhost:8080/api/commandes/save', commande)
    }
}
