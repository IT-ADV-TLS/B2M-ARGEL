import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Tournee} from "../models/tournee";
import {Observable} from "rxjs";
import {environment} from "../../../environments/environment";
import {ParametreService} from "./parametre.service";

@Injectable({
  providedIn: 'root'
})
export class TourneeService {

    httpOptions = {
        headers: {
            'even-apikey': 'JkLmNo-4PrsTu-VwXyZa-BcD5Ef'
        }
    }

  constructor(private http: HttpClient) { }

    getValidTourneesForClient(codeClient: string)   {
        return this.http.get<any>(localStorage.getItem('WSTOURCLI') + '/' + codeClient, this.httpOptions);
    }

    getValidTourneesForProspect(codePostal: string, codeIris: string) {
        return this.http.get<any>(localStorage.getItem('WSTOURCPCI') + '/' + codePostal, this.httpOptions);
    }
}
