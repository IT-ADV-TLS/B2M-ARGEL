import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customer } from '../api/customer';
import {environment} from "../../../environments/environment";

@Injectable()
export class CustomerService {

    baseUrl = environment.baseUrl;
    wsUrl = environment.wsUrl;

    httpOptions = {
        headers: {
            'even-apikey': 'JkLmNo-4PrsTu-VwXyZa-BcD5Ef'
        }
    }

    constructor(private http: HttpClient) { }

    getCustomerByCodeClient(codeClient: string) {
        return this.http.get<any>(this.wsUrl + '/Argel/Client/' + codeClient, this.httpOptions);
    }

    getCustomerByTelAndNomAndPCode(tel: string, nom: string, pCode: string) {
        return this.http.get<any>(this.wsUrl + '/Argel/Client/Recherche/' + tel + '/' + nom + '/' + pCode, this.httpOptions);
    }
}


