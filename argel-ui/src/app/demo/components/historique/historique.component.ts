import {Component, OnInit, ViewChild} from "@angular/core";
import { Table } from 'primeng/table';
import { MessageService } from "primeng/api";
import { CommandeService } from "./commande.service";
import {Router} from "@angular/router";
import {AuthService} from "../auth/auth.service";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
    templateUrl: './historique.component.html',
    styleUrls: ['./historique.component.css'],
    providers: [MessageService]
})
export class HistoriqueComponent implements OnInit {

    @ViewChild('dt1') dt1: Table;
    commandes: any[] = [];
    selectedDate: Date;
    selectedDateLivraison : Date;
    selectedDateAppel : Date;
    userRole: string;
    username: string;
    productDialog: boolean = false;
    submitted: boolean = false;
    ligneAExporter: any[] = [];



    constructor(private commandeService: CommandeService,
                private router: Router,
                private userService: AuthService) {}

    ngOnInit() {
        this.username = this.userService.getUsername();
        this.userRole = this.userService.getUserRole();
        this.getCommandes();
    }

    getCommandes() {
        if (this.userRole === 'ADMIN') {
            this.commandeService.getCommandes().subscribe((data) => {
                this.commandes = data;
            });
        } else {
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
            this.hideDialog();
            this.selectedDate = null;
        }
    }

    rechercherParDateAppel() {
        if (this.selectedDateAppel) {
            const dateStr = this.convertDateToYYYYMMDD(this.selectedDateAppel);
            this.dt1.filteredValue = this.commandes.filter(commande =>
                this.customDateFilter(commande.dateAppel, dateStr)
            );
            this.hideDialog();
            this.selectedDateAppel = null;
        }
    }

    rechercherParDateLivraison() {
        if (this.selectedDateLivraison) {
            const dateStr = this.convertDateToYYYYMMDD(this.selectedDateLivraison);
            this.dt1.filteredValue = this.commandes.filter(commande =>
                commande.ligneCommandes.some(ligne =>
                    this.customDateFilter(ligne.dateLivraison, dateStr)
                )
            );
            this.hideDialog();
            this.selectedDateLivraison = null;
        }
    }


    openNew() {
        this.submitted = false;
        this.productDialog = true;
    }


    hideDialog() {
        this.productDialog = false;
        this.submitted = false;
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

    exporterTable() {
        this.ligneAExporter = [];
        const commandesToExport = this.dt1.filteredValue ? this.dt1.filteredValue : this.commandes;
        commandesToExport.forEach(commande => {
            commande.ligneCommandes.forEach(ligne => {
                this.ligneAExporter.push({
                    easycode: commande.easycode,
                    ref: ligne.ref,
                    libelle: ligne.libelle,
                    quantite: ligne.quantite,
                    prixU: ligne.prixU,
                    livreur: ligne.livreur,
                    dateLivraison: ligne.dateLivraison,
                    codeCliargel: commande.codeCliargel,
                    civilite: commande.civilite,
                    nom: commande.nom,
                    prenom: commande.prenom,
                    adresse: commande.adresse,
                    detailAdr: commande.detailAdr,
                    ville: commande.ville,
                    pcode: commande.pcode,
                    mtCde: commande.mtCde,
                    commentaireBl: commande.commentaireBl,
                    reglement: commande.reglement,
                    etat: commande.etat,
                    commentaire: commande.commentaire,
                    secteur: commande.secteur,
                    tournee: commande.tournee,
                    contrainteH: commande.contrainteH,
                    telephone: commande.telephone,
                    dateCde: commande.dateCde,
                    dateAppel: commande.dateAppel,
                    agent: commande.agent,
                    fichier: commande.fichier,
                    cp: commande.cp,
                });
            });
        })

        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.ligneAExporter);
        const workbook: XLSX.WorkBook = { Sheets: { 'Commandes': worksheet }, SheetNames: ['Commandes'] };

        const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

        this.saveAsExcelFile(excelBuffer, 'commandes');
    }

    saveAsExcelFile(buffer: any, fileName: string): void {
        const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
        saveAs(data, `${fileName}_export_${new Date().getTime()}.xlsx`);
    }



}

const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
