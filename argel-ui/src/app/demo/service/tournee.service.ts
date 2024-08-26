import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class TourneeService {

  constructor(private http: HttpClient) { }

    getValidTournees() {
        return this.http.get<any>('http://localhost:8080/api/tournees/valid')
    }
}
