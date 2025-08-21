import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment";
import {ParametreService} from "./parametre.service";

@Injectable()
export class CustomerService {

    httpOptions = {
        headers: {
            'even-apikey': localStorage.getItem('WSAPIKEY')
        }
    }

    constructor(private http: HttpClient) { }

    getCustomerByCodeClient(codeClient: string) {
        return this.http.get<any>(localStorage.getItem('WSCLI') + '/' + codeClient, this.httpOptions);
    }

    getCustomerByTelAndNomAndPCode(tel: string, nom: string, pCode: string) {
        return this.http.get<any>(localStorage.getItem('WSTNCP') + '/' + tel + '/' + nom + '/' + pCode, this.httpOptions);
    }
}


