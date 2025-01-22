import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Tournee} from "../models/tournee";
import {Observable} from "rxjs";
import {environment} from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class TourneeService {

    baseUrl = environment.baseUrl;
    wsUrl = environment.wsUrl;

    httpOptions = {
        headers: {
            'even-apikey': 'JkLmNo-4PrsTu-VwXyZa-BcD5Ef'
        }
    }

  constructor(private http: HttpClient) { }

    getValidTourneesForClient(codeClient: string)   {
        return this.http.get<any>(this.wsUrl + '/Argel/Tournee/Livre/cli/' + codeClient, this.httpOptions);
    }

    getValidTourneesForProspect(codePostal: string, codeIris: string) {
        return this.http.get<any>(this.wsUrl + '/Argel/Tournee/Iris/' + codeIris + '/' + codePostal, this.httpOptions);
    }
}
