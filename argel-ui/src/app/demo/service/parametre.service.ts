import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ParametreService {

    baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

    getParametreByCode(code: string):Observable<any> {
        return this.http.get<any>(`${this.baseUrl}/api/parametres/${code}`);
    }

    getParametres():Observable<any> {
        return this.http.get<any>(`${this.baseUrl}/api/parametres/all`);
    }

    loadConfig(): void{
      this.getParametres().subscribe(data => {
          data.forEach(element => {
                localStorage.setItem(element.code, element.valeur);
          });
      });
    }
}
