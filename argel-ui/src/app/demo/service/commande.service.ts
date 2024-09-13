import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Commande} from "../api/commande";
import {environment} from "../../../environments/environment";
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class CommandeService {

    baseUrl = environment.baseUrl;
    wsUrl = environment.wsUrl;

  constructor(private http: HttpClient) { }

    getCommandes() {
        return this.http.get<any>(this.baseUrl + '/api/commandes/all')
    }

    saveCommande(commande: Commande) {
      console.log(commande);
        return this.http.post<any>(this.baseUrl + '/api/commandes/save', commande)
    }

    generateEasyCode() {
        return this.http.get<any>(this.baseUrl + '/api/commandes/easycode')
    }

    getCommandeByEasycode(easycode: number): Observable<Commande> {
        return this.http.get<any>(this.baseUrl + '/api/commandes/by-easycode/' + easycode);
    }
}
