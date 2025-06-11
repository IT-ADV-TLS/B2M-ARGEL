import {Component, OnInit} from '@angular/core';
import {CardModule} from "primeng/card";
import {ButtonModule} from "primeng/button";
import {DividerModule} from "primeng/divider";
import {InputGroupModule} from "primeng/inputgroup";
import {InputTextModule} from "primeng/inputtext";
import {RippleModule} from "primeng/ripple";
import {InputTextareaModule} from "primeng/inputtextarea";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {Commande} from "../../../models/commande";
import {CalendarModule} from "primeng/calendar";
import {DropdownModule} from "primeng/dropdown";
import {InputNumberModule} from "primeng/inputnumber";
import {CommonModule, CurrencyPipe, DatePipe, NgForOf} from "@angular/common";
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {MultiSelectModule} from "primeng/multiselect";
import {TableModule} from "primeng/table";
import {ToolbarModule} from "primeng/toolbar";

import {RadioButtonModule} from "primeng/radiobutton";
import { AuthService } from '../../auth/auth.service';
import {Product} from "../../../models/product";
import {LigneCommande} from "../../../models/ligneCommande";
import {ProductService} from "../../../service/product.service";
import {CommandeService} from "../../../service/commande.service";
import {HttpErrorResponse} from "@angular/common/http";
import {GenerixService} from "../../../service/generix.service";
import {MessageService} from "primeng/api";
import {NgxSpinnerService} from "ngx-spinner";


@Component({
  selector: 'app-commande-detail',
  standalone: true,
    imports: [
        CardModule,
        CommonModule,
        ButtonModule,
        DividerModule,
        InputGroupModule,
        InputTextModule,
        RippleModule,
        InputTextareaModule,
        ReactiveFormsModule,
        FormsModule,
        CalendarModule,
        DropdownModule,
        InputNumberModule,
        DatePipe,
        CurrencyPipe,
        MultiSelectModule,
        TableModule,
        ToolbarModule,
        RouterLink,
        RadioButtonModule,
        NgForOf
    ],
  templateUrl: './commande-detail.component.html',
  styleUrl: './commande-detail.component.scss',
    providers: [MessageService]
})
export class CommandeDetailComponent implements OnInit {
    commande: Commande = {};
    userRole: string = '';
    selectedProducts: Product[] = [];
    products!: Product[];
    modifAgent: boolean = false;
    valorisationGen: any;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private commandeService: CommandeService,
        private authService: AuthService,
        private productService: ProductService,
        private generixService: GenerixService,
        private messageService: MessageService,
        private spinner: NgxSpinnerService
    ) {

        if (this.router.getCurrentNavigation()?.extras.queryParams !== undefined && this.router.getCurrentNavigation()?.extras.queryParams['role']!==undefined) {
            this.modifAgent = this.router.getCurrentNavigation()?.extras.queryParams['role'] === 'AGENT' ? true : false;
        }

        // if (this.router.getCurrentNavigation()?.extras.queryParams !== undefined && this.router.getCurrentNavigation()?.extras.queryParams['valorisation']!==undefined) {
        //     this.valorisationGen = this.router.getCurrentNavigation()?.extras.queryParams['valorisation']
        // }
    }

    ngOnInit(): void {
        this.userRole = this.authService.getUserRole();
        const easycode = this.route.snapshot.paramMap.get('easycode');

        if (easycode) {
            this.commandeService.getCommandeByEasycode(+easycode).subscribe({
                next: (data: Commande) => {
                    this.commande = data;
                    this.loadProducts();
                },
                error: (err: HttpErrorResponse) => {
                    console.error('Error fetching commande:', err);
                    if (err.status === 404) {
                        console.error('Commande not found');
                    } else {
                        console.error('Unexpected error:', err);
                    }
                }
            });
        }
    }





    loadProducts() {
        this.productService.getAllProducts().subscribe((data: Product[]) => {
            this.products = data;

            this.selectedProducts = this.commande.ligneCommandes.map((ligneCommande: LigneCommande) => {
                const product = this.products.find((product: Product) => product.ref === ligneCommande.ref);

                if (product) {
                    ligneCommande.libelle = product.libelle;
                }

                return product;
            });
        });
    }

    modifier() {
        if (this.commande && this.commande.easycode) {
            this.router.navigate(['dashboard/modifier', this.commande.easycode]);
        } else {
            console.error('Commande or Easycode not found');
        }
    }

    nouvelleCommande() {
        if(this.valorisationGen){
            if(this.commande.contextId && this.commande.contextId !== ''){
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
                        this.valorisationGen.idPoc = 'WEB02';
                        this.valorisationGen.idPou = 'WEB02';
                        this.valorisationGen.makeBasket = true;
                        this.valorisationGen.basketStatus = '2';
                        this.valorisationGen.confirmContext = true;
                        this.valorisationGen.systemDate = new Date();
                        this.valorisationGen.transactionDate = new Date();
                        this.valorisationGen.transactionTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
                        this.generixService.ManageMarketingAnimation(this.valorisationGen).subscribe({
                            next: (data: any) => {
                                if(data.ManageMarketingAnimation602Result.ResultContextId){
                                    this.commande.contextId = data.ManageMarketingAnimation602Result.ResultContextId;
                                    this.commandeService.saveCommande(this.commande).subscribe({
                                        next: (data: Commande) => {
                                            this.router.navigate(['/dashboard']);
                                        },
                                        error: (err: HttpErrorResponse) => {
                                            console.error('Error creating commande:', err);
                                            if (err.status === 404) {
                                                console.error('Commande not found');
                                            } else {
                                                console.error('Unexpected error:', err);
                                            }
                                        }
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
                this.valorisationGen.idPoc = 'WEB02';
                this.valorisationGen.idPou = 'WEB02';
                this.valorisationGen.makeBasket = true;
                this.valorisationGen.basketStatus = '2';
                this.valorisationGen.confirmContext = true;
                this.valorisationGen.systemDate = new Date();
                this.valorisationGen.transactionDate = new Date();
                this.valorisationGen.transactionTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
                this.generixService.ManageMarketingAnimation(this.valorisationGen).subscribe({
                    next: (data: any) => {
                        if(data.ManageMarketingAnimation602Result.ResultContextId){
                            this.commande.contextId = data.ManageMarketingAnimation602Result.ResultContextId;
                            this.commandeService.saveCommande(this.commande).subscribe({
                                next: (data: Commande) => {
                                    this.router.navigate(['/dashboard']);
                                },
                                error: (err: HttpErrorResponse) => {
                                    console.error('Error creating commande:', err);
                                    if (err.status === 404) {
                                        console.error('Commande not found');
                                    } else {
                                        console.error('Unexpected error:', err);
                                    }
                                }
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
            }
        } else {
            this.router.navigate(['/dashboard']);
        }
    }
}


