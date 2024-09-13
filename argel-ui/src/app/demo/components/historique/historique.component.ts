import {Component, OnInit, ViewChild} from "@angular/core";
import { Table } from 'primeng/table';
import { MessageService } from "primeng/api";
import { CommandeService } from "./commande.service";
import {Router} from "@angular/router";
import {AuthService} from "../auth/auth.service";

@Component({
    templateUrl: './historique.component.html',
    styleUrls: ['./historique.component.css'],
    providers: [MessageService]
})
export class HistoriqueComponent implements OnInit {

    @ViewChild('dt1') dt1: Table;
    commandes: any[] = [];
    selectedDate: Date;
    userRole : string;
    username : string;


    constructor(private commandeService: CommandeService,
                private router: Router,
                private userService: AuthService) {}

    ngOnInit() {
        this.username=this.userService.getUsername();
        this.userRole = this.userService.getUserRole();
        this.getCommandes();
    }

    getCommandes() {
        if(this.userRole === 'ADMIN'){
            this.commandeService.getCommandes().subscribe((data) => {
                this.commandes = data;
            });
        }
        else{
            this.commandeService.getCommandesByAgent(this.username).subscribe((data) => {
                this.commandes = data;
            });
        }
    }

    nouvelleCommande() {
        this.router.navigate(['/dashboard']);
    }


    rechercherParDate() {
        if (this.selectedDate) {
            const dateStr = this.convertDateToYYYYMMDD(this.selectedDate);
            this.dt1.filteredValue = this.commandes.filter(commande =>
                this.customDateFilter(commande.dateCde, dateStr)
            );
        }
    }

    customDateFilter(value: any, filter: string): boolean {
        const filterDate = filter;
        const valueDate = this.convertDateToYYYYMMDD(new Date(value));
        return filterDate === valueDate;
    }

    convertDateToYYYYMMDD(date: Date): string {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }




    onRowClick(commande: any) {
        if (commande && commande.easycode) {
            this.router.navigate(['/dashboard/commande-detail', commande.easycode]);
        } else {
            console.error('Aucune commande sélectionnée ou easycode manquant');
        }
    }






}
