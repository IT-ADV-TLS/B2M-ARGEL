import {Component, OnInit, ViewChild} from "@angular/core";
import { Table } from 'primeng/table';
import { MessageService } from "primeng/api";
import { CommandeService } from "./commande.service";
import {Router} from "@angular/router";

@Component({
    templateUrl: './historique.component.html',
    styleUrls: ['./historique.component.css'],
    providers: [MessageService]
})
export class HistoriqueComponent implements OnInit {

    @ViewChild('dt1') dt1: Table;
    commandes: any[] = [];
    selectedDate: Date;


    constructor(private commandeService: CommandeService,
                private router: Router) {}

    ngOnInit() {
        this.getCommandes();
    }

    getCommandes() {
        this.commandeService.getCommandes().subscribe((data) => {
            this.commandes = data;
        });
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
        if (commande) {
            this.router.navigate(['/dashboard/commande-detail'], {state: {commande: commande}});
        } else {
            console.error('Aucune commande sélectionnée ou ID manquant');
        }
    }



}
