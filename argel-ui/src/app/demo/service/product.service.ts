import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import {environment} from "../../../environments/environment";

@Injectable()
export class ProductService {

    baseUrl = environment.baseUrl;

    constructor(private http: HttpClient) { }

    getProductsByTournee(dateLivraison: Date) {
        return this.http.post<any>(this.baseUrl + '/api/products/all', dateLivraison)
    }

    getAllProducts() {
        return this.http.post<any>(`${this.baseUrl}/api/products/allP`, {});
    }
}
