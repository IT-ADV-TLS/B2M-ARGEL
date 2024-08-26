import { Component, OnInit} from '@angular/core';
import {MessageService} from 'primeng/api';
import { Product } from '../../api/product';
import { ProductService } from '../../service/product.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {Table} from "primeng/table";
import {MultiSelect} from "primeng/multiselect";
import {Commande} from "../../api/commande";
import {Router} from "@angular/router";

@Component({
    templateUrl: './dashboard.component.html',
    providers: [MessageService]
})
export class DashboardComponent implements OnInit {

    productDialog: boolean = false;
    productList: boolean = false;
    categorieList: String[] = [];
    commande: Commande = {};
    selectedProducts: Product[] = [];
    filteredProducts: Product[] = [];
    submitted: boolean = false;

    tournees = [
        { name: 'Tournée 1' },
        { name: 'Tournée 2' }
    ];

    reglements = [
        { name: 'Cash' },
        { name: 'Credit Card' }
    ];

    etats = [
        { name: 'En cours' },
        { name: 'Livré' }
    ];

    products!: Product[];


    constructor(private productService: ProductService, public layoutService: LayoutService, private messageService: MessageService, private router: Router) {

    }

    ngOnInit() {
    }

    openNew() {
        this.submitted = false;
        this.productDialog = true;
    }


    hideDialog() {
        this.productDialog = false;
        this.submitted = false;
    }


    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    getProduits() {
        this.productService.getProductsByTournee().subscribe((data: any) => {
            this.products = data;
            this.filteredProducts = this.products;
            for (let product of this.products) {
                if (product.categorie && this.categorieList.indexOf(product.categorie) === -1) {
                    this.categorieList.push(product.categorie);
                }
            }
            this.productList = true;
            console.log(this.categorieList);
        });
    }

    filterByCategorie(categories: MultiSelect) {
        if(categories.value.length === 0) {
            this.filteredProducts = this.products;
            return;
        } else {
            for (let category of categories.value) {
                this.filteredProducts = this.products.filter((product: Product) => product.categorie === category);
            }
        }
    }

    continuer() {
        this.commande.produits = this.selectedProducts;
        this.commande.produits.forEach((product: Product) => {
            product.quantite = 1;
        });
        console.log(this.commande);
        this.router.navigate(['/dashboard/commande-detail'], { state: {commande: this.commande}});
    }
}
