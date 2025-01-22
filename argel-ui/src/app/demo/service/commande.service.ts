import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Commande} from "../models/commande";
import {environment} from "../../../environments/environment";
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class CommandeService {

    baseUrl = environment.baseUrl;
    wsUrl = environment.wsUrl;

    httpOptions = {
        headers: {
            'even-apikey': 'JkLmNo-4PrsTu-VwXyZa-BcD5Ef'
        }
    }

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

    getHistoriqueCommande(codeclient : string){
      return this.http.get<any>(this.wsUrl + '/Argel/Listecommandes/' + codeclient + '/ALL/12', this.httpOptions);
    }

    getDetailCommande(codecommande : string){
        return this.http.get<any>(this.wsUrl + '/Argel/Detailcommande/' + codecommande , this.httpOptions);
    }
}
