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
  styleUrl: './commande-detail.component.scss'
})
export class CommandeDetailComponent implements OnInit {
    commande: Commande = {};
    userRole: string = '';
    selectedProducts: Product[] = [];
    products!: Product[];
    modifAgent: boolean = false;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private commandeService: CommandeService,
        private authService: AuthService,
        private productService: ProductService
    ) {

        if (this.router.getCurrentNavigation()?.extras.queryParams !== undefined && this.router.getCurrentNavigation()?.extras.queryParams['role']!==undefined) {
            this.modifAgent = this.router.getCurrentNavigation()?.extras.queryParams['role'] === 'AGENT' ? true : false;
        }
    }

    ngOnInit(): void {
        this.userRole = this.authService.getUserRole();
        console.log('ModifAgent:', this.modifAgent);
        const easycode = this.route.snapshot.paramMap.get('easycode');
        console.log('Easycode:', easycode);

        if (easycode) {
            this.commandeService.getCommandeByEasycode(+easycode).subscribe({
                next: (data: Commande) => {
                    console.log('Data received:', data);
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
        this.router.navigate(['/dashboard']);
    }


}


