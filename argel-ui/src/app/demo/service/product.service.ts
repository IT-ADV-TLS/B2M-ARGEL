import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../api/product';
import {environment} from "../../../environments/environment";

@Injectable()
export class ProductService {

    baseUrl = environment.baseUrl;
    wsUrl = environment.wsUrl;

    httpOptions = {
        headers: {
            'content-type': 'text/plain',
        }
    }

    constructor(private http: HttpClient) { }

    getProductsSmall() {
        return this.http.get<any>('assets/demo/data/products-small.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProducts() {
        return this.http.get<any>('assets/demo/data/products.json')
            .toPromise()
            .then(res => res.data as Product[])
            .then(data => data);
    }

    getProductsByTournee(dateLivraison: Date) {
        return this.http.post<any>(this.baseUrl + '/api/products/all', dateLivraison)
    }

    getAllProducts() {
        return this.http.post<any>(`${this.baseUrl}/api/products/allP`, {});
    }


    findByReference(reference: string) {
        return this.http.get<any>(this.baseUrl + '/api/products/ref/' + reference)
    }
}
