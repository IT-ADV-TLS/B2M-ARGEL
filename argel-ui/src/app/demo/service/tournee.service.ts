import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Tournee} from "../api/tournee";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class TourneeService {

  constructor(private http: HttpClient) { }

    getValidTournees(): Observable<Array<Tournee>>  {
        return this.http.get<Array<Tournee>>('http://localhost:8080/api/tournees/valid')
    }
}
