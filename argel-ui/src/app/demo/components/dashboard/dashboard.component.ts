import {Component, OnInit, ViewChild} from '@angular/core';
import {MessageService, TreeNode} from 'primeng/api';
import {Product} from '../../models/product';
import {ProductService} from '../../service/product.service';
import {LayoutService} from 'src/app/layout/service/app.layout.service';
import {Table} from "primeng/table";
import {MultiSelect} from "primeng/multiselect";
import {Commande} from "../../models/commande";
import {ActivatedRoute, Router} from "@angular/router";
import {TourneeService} from "../../service/tournee.service";
import {LigneCommande} from "../../models/ligneCommande";
import {CommandeService} from "../../service/commande.service";
import {single} from "rxjs";
import {CustomerService} from "../../service/customer.service";
import {TreeTable} from "primeng/treetable";
import {AuthService} from "../auth/auth.service";
import {HttpErrorResponse} from "@angular/common/http";
import {NgxSpinnerService} from "ngx-spinner";
import {GenerixService} from "../../service/generix.service";
import {SalesBoosterMarketingAnimation} from "../../models/sales-booster-marketing-animation";
import {ContextLine, MarketingAnimation} from "../../models/marketing-animation";


@Component({
    templateUrl: './dashboard.component.html',
    providers: [MessageService]
})
export class DashboardComponent implements OnInit {

    @ViewChild('treeTable')
    treeTable!: TreeTable;
    productDialog: boolean = false;
    productList: boolean = false;
    showCategories: boolean = true;
    showProducts: boolean = false;
    categorieList: String[] = [];
    commande: Commande = {};
    commandes: any[] = [];
    lignes: any[] = [];
    selectedProducts: Product[] = [];
    filteredProducts: Product[] = [];
    dateOuverture = new Date();
    selectedTournee: TreeNode = {};
    afficheTournes: boolean = false;
    afficheCommande: boolean = false;
    ligneCommande: LigneCommande = {};
    userRole: string = '';
    isEditing: boolean = false;
    showHistorique : boolean = false;
    HistoriqueDialog: boolean = false;
    DetailDialog: boolean = false;
    showGetOperations: boolean = false;
    SalesBoosterDialog: boolean = false;
    marketingOperations: any[] = [];
    marketingMsgs: any[] = [];
    tourneeTree: TreeNode[] = [];
    ListContextLines: ContextLine[] = [];
    coupons: any[] = [];
    valorisationGenerix: any;

    reglements = [
        {name: 'Chèque'},
        {name: 'Espèce'},
        {name: 'Carte bancaire'}
    ];

    etats: {name: string}[] = [
        {name: 'Commande'},
        {name: 'Hors_contraintes'}
    ];


    civilite = [
        { name: 'Mr' },
        { name: 'Mme' }
    ];

    products!: Product[];


    constructor(private productService: ProductService, public layoutService: LayoutService, private messageService: MessageService,
                private router: Router, private tourneeService: TourneeService, private clientService: CustomerService,
                private commandeService: CommandeService, private userService: AuthService, private route: ActivatedRoute,
                private spinner: NgxSpinnerService, private generixService: GenerixService
    ) {
    }

    ngOnInit(): void {
        // Get the easycode from the URL
        const easycode = this.route.snapshot.paramMap.get('easycode');
        this.commande = {};
        const genAccessToken = localStorage.getItem('genAccessToken');
        const genRefreshToken = localStorage.getItem('genRefreshToken');
        if (!localStorage.getItem('genAccessToken') || !localStorage.getItem('genRefreshToken')) {
            this.generixService.generixLogin();
        }
        if (easycode) {
            this.commandeService.getCommandeByEasycode(+easycode).subscribe({
                next: (data: Commande) => {
                    this.commande = data;
                    this.isEditing = true;
                    if(this.commande.codeCliargel) {
                        this.getValidTourneesForClient();
                    } else {
                        this.getValidTourneesForProspect()
                    }
                },
                error: (err: HttpErrorResponse) => {
                    if (err.status === 404) {
                    } else {
                    }
                }
            });
        } else {
            this.isEditing = false;
            setInterval(() => {
                this.dateOuverture = new Date();
            }, 1);
            this.generateEasyCode();
            this.commande.mtCde = 0;
            this.commande.etat = 'Commande';
            this.commande.cp = 'Service CLT ARGEL';
            this.commande.agent = this.userService.getUsername();
        }

        this.userRole = this.userService.getUserRole();
        if (this.userRole === 'ADMIN') {
            this.etats.push(
                { name: 'Annulé Qualité' },
                { name: 'Hors_contraintes_NOK' }
            );
        }
    }

    openNew() {
        this.productDialog = true;
    }


    hideDialog() {
        this.productDialog = false;
    }

    searchByCodeClient() {
        this.spinner.show('1');
        this.commandes = [];
        this.clientService.getCustomerByCodeClient(this.commande.codeCliargel).subscribe((data: any) => {
                if (data === null) {
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Client non trouvé'});
                } else if(data.DetailErreur !== "") {
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: data.DetailErreur});
                } else {
                    this.commande.nom = data.Client.sLibelle;
                    this.commande.prenom = data.Client.sPrenom;
                    this.commande.email = data.Client.sEmail;
                    this.commande.adresse = data.Client.sAdresse1;
                    this.commande.detailAdr = data.Client.sAdresse2;
                    this.commande.ville = data.Client.sVille;
                    this.commande.pcode = data.Client.sCodPostal;
                    this.commande.codeIris = data.Client.sIris;
                    this.commande.telephone = data.Client.tabTel[0].NUMERO;
                    this.commande.civilite = data.Client.sTitre == 1 ? 'Mr' : data.Client.sTitre == 2 ? 'Mme' : '';
                    this.messageService.add({severity: 'success', summary: 'Succès', detail: 'Client trouvé avec succès'});
                    this.productDialog = false
                    this.getValidTourneesForClient();
                }
            this.spinner.hide('1');
            }, (error) => {
            this.spinner.hide('1');
                this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'erreur de connexion au serveur'});
            }
        )
    }

    serchByByTelAndNomAndPCode() {
        this.spinner.show('1');
        this.commandes = [];
        this.clientService.getCustomerByTelAndNomAndPCode(this.commande.telephone, this.commande.nom, this.commande.pcode).subscribe((data: any) => {
            if (data === null) {
                this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Client non trouvé'});
                return;
            } else if(data.DetailErreur !== "") {
                this.messageService.add({severity: 'error', summary: 'Erreur', detail: data.DetailErreur});
            } else {
                this.commande.codeCliargel = data.Client.sCodCli;
                this.commande.nom = data.Client.sLibelle;
                this.commande.prenom = data.Client.sPrenom;
                this.commande.adresse = data.Client.sAdresse1;
                this.commande.detailAdr = data.Client.sAdresse2;
                this.commande.ville = data.Client.sVille;
                this.commande.pcode = data.Client.sCodPostal;
                this.commande.codeIris = data.Client.sIris;
                this.commande.civilite = data.Client.sTitre == 1 ? 'Mr' : data.Client.sTitre == 2 ? 'Mme' : '';
                this.commande.telephone = data.Client.tabTel[0].NUMERO;
                this.messageService.add({severity: 'success', summary: 'Succès', detail: 'Client trouvé avec succès'});
                this.productDialog = false
                this.getValidTourneesForClient();
            }
            this.spinner.hide('1');
        }, (error) => {
            this.spinner.hide('1');
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'erreur de connexion au serveur'});
        })
    }


    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    searchByPostalCode(selectedTournee: TreeNode) {
        this.spinner.show('1');
        this.commandes = [];
        if(selectedTournee.data.HeureDebut === undefined || selectedTournee.data.HeureFin === undefined) {
            // new this.treeTable.onNodeExpand({node: selectedTournee});
            this.treeTable.selection = [];
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Veuillez sélectionner un créneau horaire'});
        }
        this.selectedTournee = selectedTournee;
        this.commande.tournee = selectedTournee.data.tournee;
        this.commande.dateAppel = new Date(selectedTournee.data.dateButoir);
        this.commande.secteur = selectedTournee.data.secteur;
        this.commande.contrainteH = selectedTournee.data.HeureDebut + ' - ' + selectedTournee.data.HeureFin;
        this.productService.getProductsByTournee(new Date(this.selectedTournee.data.dateLivraison)).subscribe((data: any) => {
            this.products = data;
            if (this.products.length === 0) {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Aucun produit disponible pour cette tournée'
                });
            } else {
                this.filteredProducts = this.products;
                for (let product of this.products) {
                    product.quantite = 0;
                    product.isEditing = false;
                    if (product.categorie && this.categorieList.indexOf(product.categorie) === -1) {
                        this.categorieList.push(product.categorie);
                    }
                }
                if (this.isEditing) {
                    let notFound: String[] = [];
                    this.commande.mtCde = 0;
                    this.selectedProducts = [];
                    this.commande.ligneCommandes.map((ligneCommande: LigneCommande) => {
                        if (this.products.find((product: Product) => product.ref === ligneCommande.ref)) {
                            this.products.find((product: Product) => product.ref === ligneCommande.ref).quantite = ligneCommande.quantite;
                            this.products.find((product: Product) => product.ref === ligneCommande.ref).discount = ligneCommande.discount;
                            this.selectedProducts.push(this.products.find((product: Product) => product.ref === ligneCommande.ref));
                            this.commande.mtCde += ligneCommande.prixU * ligneCommande.quantite - ligneCommande.discount;
                        } else {
                            notFound.push(ligneCommande.ref);
                        }
                    });
                    if (notFound.length > 0) {
                        alert('Les articles: ' + notFound.join(', ') + ' ne sont plus disponibles à cette nouvelle date de livraison');
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: 'Produits non trouvés: ' + notFound.join(', ')
                        });
                    }
                }
                this.afficheCommande = true;
                this.productList = true;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Succès',
                    detail: 'Produits chargés avec succès'
                });
            }
            this.spinner.hide('1');
        });
    }

    filterByCategorie(categories: MultiSelect) {
        if (categories.value.length === 0) {
            this.filteredProducts = this.products;
            return;
        } else {
            for (let category of categories.value) {
                this.filteredProducts = this.products.filter((product: Product) => product.categorie === category);
            }
        }
    }

    getValidTourneesForClient() {
        this.spinner.show('1');
        this.tourneeService.getValidTourneesForClient(this.commande.codeCliargel).subscribe(async (data: any) => {
            if(data.DetailErreur !== "") {
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: data.DetailErreur});
            } else if(data.Tournees.tabStInfosTournées.length === 0) {
                if(this.isEditing){
                    if(Object.keys(this.selectedTournee).length === 0) {
                        this.selectedTournee = {
                            data: {
                                tournee: this.commande.tournee,
                                secteur: this.commande.secteur,
                                dateLivraison: this.commande.ligneCommandes[0].dateLivraison.toLocaleString().slice(0,10),
                                dateButoir: this.commande.dateAppel.toLocaleString().slice(0,10),
                                HeureDebut: this.commande.contrainteH.split(' - ')[0],
                                HeureFin: this.commande.contrainteH.split(' - ')[1]
                            }

                        }
                        this.tourneeTree.unshift(this.selectedTournee);
                    }
                    this.searchByPostalCode(this.selectedTournee);
                    this.showGetOperations = true;
                    this.afficheTournes = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                } else {
                    this.showHistorique = true;
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Aucune tournée disponible'});
                }
                return;
            } else {
                for(let tournee of data.Tournees.tabStInfosTournées) {
                    this.tourneeTree.push({
                        data: {
                            tournee: tournee.CodTour.slice(4),
                            secteur: tournee.CodTour.slice(0,4),
                            dateLivraison: tournee.StDatLiv.DatLiv,
                            dateButoir: tournee.StDatLiv.DatButoir
                        },
                        children:
                            tournee.StDatLiv.tabStCreneaux.map((creneau: any) => {
                                return {
                                    // label: creneau.sLibelle,
                                    data: {
                                        tournee: tournee.CodTour.slice(4),
                                        secteur: tournee.CodTour.slice(0,4),
                                        dateLivraison: tournee.StDatLiv.DatLiv,
                                        dateButoir: tournee.StDatLiv.DatButoir,
                                        HeureDebut: creneau.HeureDebut.slice(0,5),
                                        HeureFin: creneau.HeureFin.slice(0,5)
                                    }
                                }
                            })
                    });
                }
                if(this.isEditing){
                    for (let tournee of this.tourneeTree) {
                        if(tournee.data.dateButoir === this.commande.dateAppel.toLocaleString().slice(0,10)) {
                        for (let creneau of tournee.children) {
                            if(creneau.data.HeureDebut + ' - ' + creneau.data.HeureFin === this.commande.contrainteH) {
                                this.selectedTournee = creneau;
                                // this.selectedTournee.parent = tournee;
                                break;
                            }
                        }
                        }
                    }
                    if(Object.keys(this.selectedTournee).length === 0) {
                        this.selectedTournee = {
                            data: {
                                tournee: this.commande.tournee,
                                secteur: this.commande.secteur,
                                dateLivraison: this.commande.ligneCommandes[0].dateLivraison.toLocaleString().slice(0,10),
                                dateButoir: this.commande.dateAppel.toLocaleString().slice(0,10),
                                HeureDebut: this.commande.contrainteH.split(' - ')[0],
                                HeureFin: this.commande.contrainteH.split(' - ')[1]
                            }

                        }
                        this.tourneeTree.unshift(this.selectedTournee);
                    }
                    this.searchByPostalCode(this.selectedTournee);
                    this.showGetOperations = true;
                    this.afficheTournes = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                } else {
                    this.afficheTournes = true;
                    this.showHistorique = true;
                    this.showGetOperations = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                }
            }
            this.spinner.hide('1');
        }, error => {
            this.spinner.hide('1');
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'erreur de connexion au serveur'});
        })
    }

    getValidTourneesForProspect() {
        this.spinner.show('1');
        this.tourneeService.getValidTourneesForProspect(this.commande.pcode, this.commande.codeIris).subscribe((data: any) => {
            if (data.DetailErreur !== "") {
                this.messageService.add({severity: 'error', summary: 'Erreur', detail: data.DetailErreur});
            } else if(data.Tournees.tabStInfosTournées.length === 0) {
                if(this.isEditing){
                    if(Object.keys(this.selectedTournee).length === 0) {
                        this.selectedTournee = {
                            data: {
                                tournee: this.commande.tournee,
                                secteur: this.commande.secteur,
                                dateLivraison: this.commande.ligneCommandes[0].dateLivraison.toLocaleString().slice(0,10),
                                dateButoir: this.commande.dateAppel.toLocaleString().slice(0,10),
                                HeureDebut: this.commande.contrainteH.split(' - ')[0],
                                HeureFin: this.commande.contrainteH.split(' - ')[1]
                            }

                        }
                        this.tourneeTree.unshift(this.selectedTournee);
                    }
                    this.searchByPostalCode(this.selectedTournee);
                    this.afficheTournes = true;
                    this.showGetOperations = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                } else {
                    this.showHistorique = true;
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Aucune tournée disponible'});
                }
                return;
            } else {
                this.tourneeTree = [];
                for(let tournee of data.Tournees.tabStInfosTournées) {
                    this.tourneeTree.push({
                        data: {
                            tournee: tournee.CodTour.slice(4),
                            secteur: tournee.CodTour.slice(0,4),
                            dateLivraison: tournee.StDatLiv.DatLiv,
                            dateButoir: tournee.StDatLiv.DatButoir
                        },
                        children:
                            tournee.StDatLiv.tabStCreneaux.map((creneau: any) => {
                                return {
                                    // label: creneau.sLibelle,
                                    data: {
                                        tournee: tournee.CodTour.slice(4),
                                        secteur: tournee.CodTour.slice(0,4),
                                        dateLivraison: tournee.StDatLiv.DatLiv,
                                        dateButoir: tournee.StDatLiv.DatButoir,
                                        HeureDebut: creneau.HeureDebut.slice(0,5),
                                        HeureFin: creneau.HeureFin.slice(0,5)
                                    }
                                }
                            })
                    });
                }
                if(this.isEditing){
                    for (let tournee of this.tourneeTree) {
                        if(tournee.data.dateButoir === this.commande.dateAppel.toLocaleString().slice(0,10)) {
                            for (let creneau of tournee.children) {
                                if(creneau.data.HeureDebut + ' - ' + creneau.data.HeureFin === this.commande.contrainteH) {
                                    this.selectedTournee = creneau;
                                    // this.selectedTournee.parent = tournee;
                                    break;
                                }
                            }
                        }
                    }
                    if(Object.keys(this.selectedTournee).length === 0) {
                        this.selectedTournee = {
                            data: {
                                tournee: this.commande.tournee,
                                secteur: this.commande.secteur,
                                dateLivraison: this.commande.ligneCommandes[0].dateLivraison.toLocaleString().slice(0,10),
                                dateButoir: this.commande.dateAppel.toLocaleString().slice(0,10),
                                HeureDebut: this.commande.contrainteH.split(' - ')[0],
                                HeureFin: this.commande.contrainteH.split(' - ')[1]
                            }

                        }
                        this.tourneeTree.unshift(this.selectedTournee);
                    }
                    this.searchByPostalCode(this.selectedTournee);
                    this.afficheTournes = true;
                    this.showGetOperations = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                } else {
                    this.afficheTournes = true;
                    this.showHistorique = true;
                    this.showGetOperations = true;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Tournées chargées avec succès'
                    });
                }
            }
            this.spinner.hide('1');
        }, error => {
            this.spinner.hide('1');
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'erreur de connexion au serveur'});
        })
    }

    addProduct(product: Product) {
        product.isEditing = true;
    }

    removeProduct(product: Product) {
        product.isEditing = false;
        this.selectedProducts = this.selectedProducts.filter((value: Product) => value !== product);
        this.commande.mtCde = 0;
        this.selectedProducts.map((value: Product) => {
            this.commande.mtCde += value.prix * value.quantite - value.discount;
        });
    }

    confirmProduct(product: Product) {
        if (product.quantite > 0) {
            if (this.selectedProducts.find((value: Product) => value === product)) {
                this.selectedProducts.find((value: Product) => value === product).quantite = product.quantite;
            } else {
                product.discount = 0;
                this.selectedProducts.push(product);
            }
            this.commande.mtCde = 0;
            this.selectedProducts.map((value: Product) => {
                this.commande.mtCde += value.prix * value.quantite - value.discount;
            });
            product.isEditing = false;
        } else {
            this.messageService.add({
                severity: 'error',
                summary: 'Erreur',
                detail: 'Veuillez saisir une quantité supérieure à 0'
            });
        }
    }

    onChangeQuantite(product: Product) {
        if (product.quantite > 0) {
            this.commande.mtCde = 0;
            this.selectedProducts.map((value: Product) => {
                this.commande.mtCde += value.prix * value.quantite - value.discount;
            });
        } else if (product.quantite === 0) {
            this.commande.mtCde = 0;
            this.selectedProducts.map((value: Product) => {
                this.commande.mtCde += value.prix * value.quantite - value.discount;
            });
            this.messageService.add({
                severity: 'error',
                summary: 'Erreur',
                detail: 'Veuillez saisir une quantité supérieure à 0'
            });
        } else {
            this.messageService.add({
                severity: 'error',
                summary: 'Erreur',
                detail: 'Veuillez saisir une quantité valide'
            });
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
        for(let product of this.selectedProducts) {
            if(product.quantite <= 0) {
                this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Vous avez des quantités infèrieures ou égales à 0, veuillez saisir une quantité valide'});
                return;
            }
        }
        if(Object.keys(this.selectedTournee).length === 0 || this.selectedTournee.data.HeureDebut === undefined || this.selectedTournee.data.HeureFin === undefined) {
            this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Veuillez sélectionner un créneau horaire'});
        } else {
            if (this.isEditing) {
                this.commande.ligneCommandes = [];
                for (let product of this.selectedProducts) {
                    this.ligneCommande.ref = product.ref;
                    this.ligneCommande.quantite = product.quantite;
                    this.ligneCommande.prixU = product.prix;
                    this.ligneCommande.discount = product.discount;
                    this.ligneCommande.libelle = product.libelle;
                    this.ligneCommande.livreur = '0000'
                    this.ligneCommande.dateCde = this.commande.dateCde;
                    this.ligneCommande.secteur = this.commande.secteur;
                    this.ligneCommande.tournee = this.commande.tournee;
                    this.ligneCommande.dateLivraison = new Date(this.selectedTournee.data.dateLivraison);
                    this.commande.ligneCommandes.push(this.ligneCommande);
                    this.ligneCommande = {};
                }
                if(this.commande.etat === 'Annulé Qualité' && this.commande.contextId !== ''){
                    const body = {
                        idPoc: 'WEB02',
                        idPou: 'WEB02',
                        systemDate: new Date(),
                        resultContextId: this.commande.contextId,
                        basketStatus: '0',
                        codeUser: localStorage.getItem('genUserId')
                    }
                    this.generixService.CancelMarketingAnimation(body).subscribe({
                        next: (data: any) => {
                            if(data){
                                this.commandeService.saveCommande(this.commande).subscribe((data: any) => {
                                    this.messageService.add({
                                        severity: 'success',
                                        summary: 'Succès',
                                        detail: 'Commande mise à jour avec succès'
                                    });
                                    this.productDialog = false;
                                    this.router.navigate(['/dashboard/commande-detail', this.commande.easycode]);
                                }, () => {
                                    this.messageService.add({
                                        severity: 'error',
                                        summary: 'Erreur',
                                        detail: 'Erreur lors de la mise à jour de la commande'
                                    });
                                });
                            }else{
                                this.messageService.add({
                                    severity: 'error',
                                    summary: 'Erreur',
                                    detail: 'Erreur lors de l\'annulation de la valorisation'
                                });
                            }
                        },
                        error: (err: HttpErrorResponse) => {
                            this.spinner.hide('2');
                            this.messageService.add({
                                severity: 'warn',
                                summary: 'Attention',
                                detail: err.error.JsonFaults[0].DetailFault.Message
                            });
                        }
                    });
                } else {
                    this.commandeService.saveCommande(this.commande).subscribe((data: any) => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Succès',
                            detail: 'Commande mise à jour avec succès'
                        });
                        this.productDialog = false;
                        this.router.navigate(['/dashboard/commande-detail', this.commande.easycode], {
                            queryParams: {valorisation: this.valorisationGenerix}
                        });
                    }, () => {
                        this.messageService.add({
                            severity: 'error',
                            summary: 'Erreur',
                            detail: 'Erreur lors de la mise à jour de la commande'
                        });
                    });
                }
            } else {
                this.commande.dateCde = this.dateOuverture
                this.commande.ligneCommandes = [];
                for (let product of this.selectedProducts) {
                    this.ligneCommande.ref = product.ref;
                    this.ligneCommande.quantite = product.quantite;
                    this.ligneCommande.prixU = product.prix;
                    this.ligneCommande.discount = product.discount;
                    this.ligneCommande.libelle = product.libelle;
                    this.ligneCommande.livreur = '0000'
                    this.ligneCommande.dateCde = this.commande.dateCde;
                    this.ligneCommande.secteur = this.commande.secteur;
                    this.ligneCommande.tournee = this.commande.tournee;
                    this.ligneCommande.dateLivraison = new Date(this.selectedTournee.data.dateLivraison);
                    this.commande.ligneCommandes.push(this.ligneCommande);
                    this.ligneCommande = {};
                }
                this.commandeService.saveCommande(this.commande).subscribe((data: any) => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Commande enregistrée avec succès'
                    });
                    this.router.navigate(['/dashboard/commande-detail', this.commande.easycode], {
                        queryParams: {
                            role: this.userRole,
                            valorisation: this.valorisationGenerix}
                    });
                });
            }
        }
    }

    generateEasyCode() {
        this.commandeService.generateEasyCode().subscribe((data: any) => {
            this.commande.easycode = data;
        });
    }

    protected readonly single = single;
    protected readonly Node = Node;

    openHistorique() {
        this.spinner.show('2');
        this.commandeService.getHistoriqueCommande(this.commande.codeCliargel).subscribe((data: any) => {
            if (data === null) {
                this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Client non trouvé' });
                this.spinner.hide('2');
            } else {
                this.commandes = data.Commandes;
                this.spinner.hide('2');
            }
        });
        this.HistoriqueDialog = true;

    }

    onRowClick (commande: any){
        this.spinner.show('2');
        this.commandeService.getDetailCommande(commande.sNoCom).subscribe((data: any) => {
            if (data === null) {
                this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Detail non trouvé' });
                return;
            } else {
                this.lignes = data.Lignes;
            }
            this.spinner.hide('2');
        });
        this.DetailDialog = true;

    }

    refreshPage() {
        if(window.location.pathname !== '/dashboard') {
            this.router.navigate(['/dashboard']);
        } else {
            window.location.reload();
        }
    }


    GetSalesBoosterMarketingAnimation() {
        this.spinner.show('2');
        const body: SalesBoosterMarketingAnimation = {
            idPoc: 'WEB02',
            idPou: '',
            idLng: 'FR',
            refDate: new Date(),
            RefTime: '00:00',
            DaysCount: 1,
            listAnimType: ['MO', 'MSG'],
            codeCategory: '',
            custIdType: 3,
            custIdValue: '024' + this.commande.codeCliargel,
            returnType: 4
        }
        this.generixService.GetSalesBoosterMarketingAnimationByClient(body).subscribe({
            next: (data: any) => {
                console.log(data)
                if (data.GetSalesBoosterMarketingAnimation502Result.InfosAnimCustomer.ListInfosAnim.length === 0) {
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Aucune animation trouvée'});
                    this.spinner.hide('2');
                    return;
                } else {
                    this.marketingOperations = data.GetSalesBoosterMarketingAnimation502Result.InfosAnimCustomer.ListInfosAnim.filter((value: any) => value.AnimType === 'MO');
                    this.marketingMsgs = data.GetSalesBoosterMarketingAnimation502Result.InfosAnimCustomer.ListInfosAnim.filter((value: any) => value.AnimType === 'MSG');
                    this.SalesBoosterDialog = true;
                    this.spinner.hide('2');
                }
            },
            error: (err: HttpErrorResponse) => {
                this.spinner.hide('2');
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Attention',
                    detail: err.error.JsonFaults[0].DetailFault.Message
                });
            }
        });
    }

    ValirosationEphemereGenerix() {
        this.ListContextLines = [];
        for(let product of this.selectedProducts) {
            let contextLine: ContextLine = {
                ContextLinesTypeArt: {
                    CodeVat: "03", // Code of the applied VAT
                    IdArt: product.ref, // Identifier of the article
                    Quantity: product.quantite, // Quantity of the article
                    RateVat: 5.5, // Rate of the applied VAT
                    UnitNumber: "1", // Unit number of the article
                    UnitPrice: product.prix // Unit price of the article
                },
                LineType: "1"
            }
            this.ListContextLines.push(contextLine);
        }
        this.spinner.show('2');
        const body: MarketingAnimation = {
            idPoc: 'WEB02',
            idPou: '',
            idLanguage: 'FR',
            transactionDate: new Date(), // Format: yyyy-MM-dd
            transactionTime: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }),
            custIdType: 3,
            custIdValue: '024' + this.commande.codeCliargel,
            context: {
                ListContextLines: this.ListContextLines,
                ListDynInfo: [
                    {
                        CodeDynInfo: "DATELIV",
                        ValDynInfo: this.selectedTournee.data.dateLivraison
                    }
                ]
            },
            systemDate: new Date(),
            confirmContext: null,
            makeBasket: null,
            basketStatus: null,
            isMomentary: true,
            resultContextId: null,
        }
        if(this.commande.contextId && this.commande.contextId !== ''){
            body.resultContextId = this.commande.contextId;
        }
        this.generixService.ManageMarketingAnimation(body).subscribe({
            next: (data: any) => {
                if(data.ManageMarketingAnimation602Result.ListAdvantage.length > 0) {
                    this.coupons = [];
                    this.valorisationGenerix = data.ManageMarketingAnimation602Result;
                    const immediateAdvantage = data.ManageMarketingAnimation602Result.ListAdvantage.find((value: any) => value.MoDetail.ApplyType === 1);
                    const emmitedAdvantage = data.ManageMarketingAnimation602Result.ListAdvantage.find((value: any) => value.MoDetail.ApplyType === 2);
                    if(immediateAdvantage) {
                        if(immediateAdvantage.ListDiscountDispersion.length > 0) {
                            for(let discount of immediateAdvantage.ListDiscountDispersion) {
                                this.commande.mtCde = 0
                                for(let product of this.selectedProducts) {
                                    if(product.ref === discount.IdArt) {
                                        product.discount = discount.DiscountValue;
                                    }
                                    this.commande.mtCde += (product.prix * product.quantite) - product.discount;
                                }
                            }
                        }
                    }
                    if(emmitedAdvantage) {
                        if(emmitedAdvantage.MoDetail.ListCouponLink.length > 0) {
                            for(let coupon of emmitedAdvantage.MoDetail.ListCouponLink) {
                                this.coupons.push(coupon);
                            }
                        }
                    }
                    this.messageService.add({severity: 'success', summary: 'Succès', detail: 'Les animations commerciales ont été appliquées avec succès'});
                    this.spinner.hide('2');
                } else {
                    this.messageService.add({severity: 'error', summary: 'Erreur', detail: 'Aucune animation appliquée'});
                    this.spinner.hide('2');
                    return;

                }
            },
            error: (err: HttpErrorResponse) => {
                this.spinner.hide('2');
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Attention',
                    detail: err.error.JsonFaults[0].DetailFault.Message
                });
            }
        });
    }
}
