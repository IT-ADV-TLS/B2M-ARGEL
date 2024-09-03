import { Component, OnInit} from '@angular/core';
import {MessageService, TreeNode} from 'primeng/api';
import { Product } from '../../api/product';
import { ProductService } from '../../service/product.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import {Table} from "primeng/table";
import {MultiSelect} from "primeng/multiselect";
import {Commande} from "../../api/commande";
import {Router} from "@angular/router";
import {Tournee} from "../../api/tournee";
import {TourneeService} from "../../service/tournee.service";
import {LigneCommande} from "../../api/ligneCommande";
import {CommandeService} from "../../service/commande.service";
import {single} from "rxjs";

@Component({
    templateUrl: './dashboard.component.html',
    providers: [MessageService]
})
export class DashboardComponent implements OnInit {

    productDialog: boolean = false;
    productList: boolean = false;
    showCategories: boolean = true;
    showProducts: boolean = false;
    categorieList: String[] = [];
    commande: Commande = {};
    selectedProducts: Product[] = [];
    filteredProducts: Product[] = [];
    submitted: boolean = false;
    dateOuverture = new Date();
    selectedTournee: Tournee = {};
    afficheTournes: boolean = false;
    afficheCommande: boolean = false;
    ligneCommande: LigneCommande = {};

    tournees = [];
    tourneeTree: TreeNode[] = [];

    reglements = [
        { name: 'Chèque' },
        { name: 'Espèce' },
        { name: 'Carte bancaire' }
    ];

    etats = [
        { name: 'Commande' },
        { name: 'Hors_contraintes' }
    ];

    products!: Product[];


    constructor(private productService: ProductService, public layoutService: LayoutService, private messageService: MessageService,
                private router: Router, private tourneeService: TourneeService,
    private commandeService: CommandeService) {

    }

    ngOnInit() {
        setInterval(() => {
            this.dateOuverture = new Date();
        }, 1);
        this.commande.mtCde = 0;
        this.commande.etat = 'Commande';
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

    searchByPostalCode(selectedTournee: Tournee) {
        this.selectedTournee = selectedTournee;
        this.commande.tournee = selectedTournee.tournee
        this.commande.dateAppel = selectedTournee.dateButoir
        this.commande.secteur = selectedTournee.secteur
        this.productService.getProductsByTournee().subscribe((data: any) => {
            this.products = data;
            if(this.products.length === 0) {
                this.messageService.add({severity:'error', summary: 'Erreur', detail: 'Aucun produit disponible pour cette tournée'});
                return;
            } else {
                this.filteredProducts = this.products;
                for (let product of this.products) {
                    product.quantite = 0;
                    product.isEditing = false;
                    if (product.categorie && this.categorieList.indexOf(product.categorie) === -1) {
                        this.categorieList.push(product.categorie);
                    }
                }
                this.afficheCommande = true;
                this.productList = true;
                this.messageService.add({severity:'success', summary: 'Succès', detail: 'Produits chargés avec succès'});
            }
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

    getValidTournees(pCode: string) {
        this.commande.pCode = pCode;
        this.tourneeService.getValidTournees().subscribe((data:any) => {
            this.tournees = data;
            if (this.tournees.length > 0) {
                for (let tournee of this.tournees) {
                    this.tourneeTree.push({
                        label: tournee.tournee,
                        data: tournee
                    });
                }
                this.afficheTournes = true;
                this.messageService.add({severity:'success', summary: 'Succès', detail: 'Tournees chargées avec succès'});
            } else {
                this.messageService.add({severity:'error', summary: 'Erreur', detail: 'Aucune tournée disponible'});
            }
        })
    }

    addProduct(product: Product) {
        product.isEditing = true;
    }

    removeProduct(product: Product) {
        product.isEditing = false;
        this.selectedProducts = this.selectedProducts.filter((value: Product) => value !== product);
        this.commande.mtCde -= product.prix * product.quantite;
    }

    confirmProduct(product: Product) {
        if(product.quantite > 0) {
            this.commande.mtCde += product.prix * product.quantite;
            this.selectedProducts.push(product);
            product.isEditing = false;
        } else {
            this.messageService.add({severity:'error', summary: 'Erreur', detail: 'Veuillez saisir une quantité supérieure à 0'});
        }
    }

    listProductPerCategory(category: string) {
        this.showCategories = false;
        this.showProducts = true;
        this.filteredProducts = this.products.filter((product: Product) => product.categorie === category);
    }

    backToCategories() {
        this.showCategories = true;
        this.showProducts = false;
    }

    saveCommande() {
        this.commande.dateCde = this.dateOuverture
        this.commande.easycode = 99000000;
        this.commande.ligneCommandes = [];
        console.log(this.selectedProducts);
        for (let product of this.selectedProducts) {
            this.ligneCommande.ref = product.ref;
            this.ligneCommande.quantite = product.quantite;
            this.ligneCommande.prixU = product.prix;
            this.ligneCommande.dateCde = this.commande.dateCde;
            this.ligneCommande.secteur = this.selectedTournee.secteur;
            this.ligneCommande.tournee = this.selectedTournee.tournee;
            this.ligneCommande.dateLivraison = this.selectedTournee.dateLivraison;
            this.commande.ligneCommandes.push(this.ligneCommande);
            this.ligneCommande = {};
        }
        console.log(this.commande);
        this.commandeService.saveCommande(this.commande).subscribe((data: any) => {
            this.messageService.add({severity:'success', summary: 'Succès', detail: 'Commande enregistrée avec succès'});
            this.router.navigate(['/dashboard/commande-detail'], {state: {commande: data}});
        });

    }

    protected readonly single = single;
}
