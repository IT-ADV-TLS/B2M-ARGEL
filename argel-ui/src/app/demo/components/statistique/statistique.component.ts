import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Product } from '../../models/product';
import { Subscription, debounceTime } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from "../auth/auth.service";
import { CommandeService } from "../historique/commande.service";
import {UserService} from "../parametres/user.service"
import {User} from "../../models/user";

@Component({
    templateUrl: './statistique.component.html',
})
export class StatistiqueComponent implements OnInit, OnDestroy {

    items!: MenuItem[];
    chartData: any;
    chartOptions: any;
    histoData: any;
    options: any;
    subscription!: Subscription;
    userRole: string;
    username: string;
    commandes: any[] = [];
    totalCommandes: number = 0;
    commandesEtatCommande: number = 0;
    commandesEtatHorsContraintes: number = 0;
    montantTotal: number = 0;
    panierMoyen: number = 0;
    commandesEtatAnnuleQualite: number = 0;
    commandesEtatHors_contraintes_NOK : number =0;
    userInAdmin : boolean;
    startDate :Date ;
    endDate : Date ;

    months = [
        { label: 'Janvier', value: '01', year: 0},
        { label: 'Février', value: '02', year: 0},
        { label: 'Mars', value: '03', year: 0},
        { label: 'Avril', value: '04', year: 0 },
        { label: 'Mai', value: '05', year: 0 },
        { label: 'Juin', value: '06', year: 0 },
        { label: 'Juillet', value: '07', year: 0 },
        { label: 'Août', value: '08', year: 0 },
        { label: 'Septembre', value: '09', year: 0 },
        { label: 'Octobre', value: '10', year: 0 },
        { label: 'Novembre', value: '11', year: 0 },
        { label: 'Décembre', value: '12', year: 0 }
    ];

    labelMonths = [];

    dateTypes = [
        { label: 'Date de Commande', value: 'dateCommande' },
        { label: 'Date d\'Appel', value: 'dateAppel' },
        { label: 'Date de Livraison', value: 'dateLivraison' }
    ];

    selectedDateType: string = 'dateCommande';
    user: User = {
        id: null,
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        role: null,
        active: false
    };
    users: User[] = [];
    allUsers: User[] = [];
    filteredUsers: User[] = [];
    selectedUser: User;

    constructor(private commandeService: CommandeService, public layoutService: LayoutService, private userService: AuthService , private userS: UserService) {
        this.subscription = this.layoutService.configUpdate$
            .pipe(debounceTime(25))
            .subscribe(() => {
                this.updateChartData();
            });
    }

    ngOnInit() {
        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];

        this.username = this.userService.getUsername();
        this.userRole = this.userService.getUserRole();
        this.filterCommandesByDate();
        this.loadUsers();

        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.options = {
            maintainAspectRatio: false,
            aspectRatio: 0.8,
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };
    }

    loadUsers() {
        this.userS.getUsers().subscribe(
            data => {
                this.allUsers = data;
                this.users = data.filter(user => user.role === 'AGENT');
                this.filteredUsers = this.users;
            },
            error => {
                console.error('Erreur lors du chargement des utilisateurs', error);
            }
        );
    }

    filterUsers(event: any) {
        const query = event.query.toLowerCase();
        this.filteredUsers = this.users.filter(user =>
            user.username.toLowerCase().includes(query)
        );
    }
    onUserSelect(event: any) {
        const user = event.value;
        if (user) {
            this.selectedUser = user.username;
            this.username = user.username;
            this.userRole = user.role;
            this.userInAdmin = true;
        }
        this.filterCommandesByDate();
    }

    onUserUnselect() {
            this.selectedUser = null;
            this.username = this.userService.getUsername();
            this.userRole = this.userService.getUserRole();
            this.userInAdmin = false;
            this.filterCommandesByDate();
    }

    filterCommandesByDate() {
        if (this.startDate && this.endDate) {
            const start = new Date(this.startDate).getTime();
            const end = new Date(this.endDate).getTime();
            this.LabelChartByPeriod();

            if (this.userRole === 'ADMIN') {
                this.commandeService.getCommandes().subscribe((data) => {
                    if (this.selectedDateType === 'dateCommande') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.dateCde).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    } else if (this.selectedDateType === 'dateAppel') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.dateAppel).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    } else if (this.selectedDateType === 'dateLivraison') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.ligneCommandes[0].dateLivraison).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    }

                    this.updateCardValues();
                });
            } else {
                this.commandeService.getCommandesByAgent(this.username).subscribe((data) => {
                    if (this.selectedDateType === 'dateCommande') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.dateCde).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    } else if (this.selectedDateType === 'dateAppel') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.dateAppel).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    } else if (this.selectedDateType === 'dateLivraison') {
                        this.commandes = data.filter(c => {
                            const dateCde = new Date(c.ligneCommandes[0].dateLivraison).getTime();
                            return dateCde >= start && dateCde <= end;
                        });
                    }

                    this.updateCardValues();
                });
            }
        }
    }

    updateCardValues() {
        this.totalCommandes = this.commandes.length;
        this.commandesEtatCommande = this.commandes.filter(c => c.etat === 'Commande').length;
        this.commandesEtatHorsContraintes = this.commandes.filter(c => c.etat === 'Hors_contraintes').length;
        if (this.userRole === 'ADMIN') {
            this.commandesEtatAnnuleQualite = this.commandes.filter(c => c.etat === 'Annulé Qualité').length;
            this.commandesEtatHors_contraintes_NOK = this.commandes.filter(c => c.etat === 'Hors_contraintes_NOK').length;
        }
        this.montantTotal = this.commandes.reduce((sum, commande) => {
            const ligneCommandesTotal = commande.ligneCommandes.reduce((ligneSum, ligne) => {
                return ligneSum + (ligne.prixU * ligne.quantite);
            }, 0);
            return sum + ligneCommandesTotal;
        }, 0);
        this.panierMoyen = this.totalCommandes > 0 ? this.montantTotal / this.totalCommandes : 0;
        this.updateChartData();
    }


    updateChartData() {
        let filteredCommandes = this.commandes;

        const groupedData = this.groupByPeriod(filteredCommandes);
        this.chartData = {
            labels: groupedData.labels,
            datasets: [
                {
                    label: 'Commandes',
                    data: groupedData.dataCommande,
                    fill: false,
                    backgroundColor: 'rgba(0, 123, 255, 0.5)',
                    borderColor: 'rgba(0, 123, 255, 1)',
                    tension: 0.4
                },
                {
                    label: 'Hors Contraintes',
                    data: groupedData.dataHorsContraintes,
                    fill: false,
                    backgroundColor: 'rgba(93,182,33,0.5)',
                    borderColor: 'rgb(35,118,18)',
                    tension: 0.4
                },
                ...(this.userRole === 'ADMIN' ? [
                    {
                        label: 'Annulé Qualité',
                        data: groupedData.dataAnnuleQualite,
                        fill: false,
                        backgroundColor: 'rgba(159,140,19,0.5)',
                        borderColor: 'rgb(179,166,16)',
                        tension: 0.4
                    },
                    {
                        label: 'Hors_contraintes_NOK',
                        data: groupedData.dataNOK,
                        fill: false,
                        backgroundColor: 'rgba(115,25,25,0.5)',
                        borderColor: 'rgb(83,7,7)',
                        tension: 0.4
                    }
                ] : [])
            ]
        };

        const histoData = this.histoDataByPeriod(filteredCommandes);
        this.histoData = {
            labels: histoData.labels,
            datasets: [
                {
                    label: 'Commandes',
                    data: histoData.dataCommande,
                    fill: false,
                    backgroundColor: 'rgba(0, 123, 255, 0.5)',
                    borderColor: 'rgba(0, 123, 255, 1)',
                    tension: 0.4
                },
                {
                    label: 'Hors Contraintes',
                    data: histoData.dataHorsContraintes,
                    fill: false,
                    backgroundColor: 'rgba(93,182,33,0.5)',
                    borderColor: 'rgb(35,118,18)',
                    tension: 0.4
                },
                ...(this.userRole === 'ADMIN' ? [
                    {
                        label: 'Annulé Qualité',
                        data: histoData.dataAnnuleQualite,
                        fill: false,
                        backgroundColor: 'rgba(159,140,19,0.5)',
                        borderColor: 'rgb(179,166,16)',
                        tension: 0.4
                    },
                    {
                        label: 'Hors_contraintes_NOK',
                        data: histoData.dataNOK,
                        fill: false,
                        backgroundColor: 'rgba(115,25,25,0.5)',
                        borderColor: 'rgb(83,7,7)',
                        tension: 0.4
                    }
                ] : [])
            ]
        };


        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.chartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary,
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    ticks: {
                        color: textColorSecondary,
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };
    }

    groupByPeriod(commandes: any[]) {
        const groupedData = {
            labels: this.labelMonths.map(l => {
                return `${l.label}-${l.year}`
            }),
            dataCommande: Array(this.labelMonths.length).fill(0),
            dataHorsContraintes: Array(this.labelMonths.length).fill(0),
            dataAnnuleQualite: Array(this.labelMonths.length).fill(0),
            dataNOK: Array(this.labelMonths.length).fill(0)
        };

        commandes.forEach(commande => {
            let dateField: Date;

            if (this.selectedDateType === 'dateCommande') {
                dateField = new Date(commande.dateCde);
            } else if (this.selectedDateType === 'dateAppel') {
                dateField = new Date(commande.dateAppel);
            } else if (this.selectedDateType === 'dateLivraison') {
                if (commande.ligneCommandes && commande.ligneCommandes.length > 0) {
                    dateField = new Date(commande.ligneCommandes[0].dateLivraison);
                } else {
                    console.warn('Date de livraison manquante pour la commande', commande);
                    return;
                }
            }

            groupedData.labels.map((label, index) => {
                if(label === `${this.months.find(m => m.value === (dateField.getMonth() + 1).toString()).label}-${dateField.getFullYear()}`){
                    if (commande.etat === 'Commande') {
                        groupedData.dataCommande[index]++;
                    } else if (commande.etat === 'Hors_contraintes') {
                        groupedData.dataHorsContraintes[index]++;
                    } else if (commande.etat === 'Annulé Qualité') {
                        groupedData.dataAnnuleQualite[index]++;
                    } else if (commande.etat === 'Hors_contraintes_NOK') {
                        groupedData.dataNOK[index]++;
                    }
                }
            });
        });
        return groupedData;
    }

    histoDataByPeriod(commandes: any[]) {
        const groupedData = {
            labels: this.allUsers.map(u => u.username),
            dataCommande: Array(this.allUsers.length).fill(0),
            dataHorsContraintes: Array(this.allUsers.length).fill(0),
            dataAnnuleQualite: Array(this.allUsers.length).fill(0),
            dataNOK: Array(this.allUsers.length).fill(0)
        };

        commandes.forEach(commande => {
            groupedData.labels.map((label, index) => {
                if(label === commande.agent){
                    if (commande.etat === 'Commande') {
                        groupedData.dataCommande[index]++;
                    } else if (commande.etat === 'Hors_contraintes') {
                        groupedData.dataHorsContraintes[index]++;
                    } else if (commande.etat === 'Annulé Qualité') {
                        groupedData.dataAnnuleQualite[index]++;
                    } else if (commande.etat === 'Hors_contraintes_NOK') {
                        groupedData.dataNOK[index]++;
                    }
                }
            });
        });
        return groupedData;
    }


    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

//     label chart by period between startDate and endDate
    LabelChartByPeriod() {
        if (this.startDate && this.endDate) {
        //     get months between startDate and endDate
            const start = new Date(this.startDate);
            const end = new Date(this.endDate);
            this.getMonthsBetweenDates(start, end);
        }
    }

    getMonthsBetweenDates(start: Date, end: Date) {
        this.labelMonths = [];
        let currentDate = new Date(start.setDate(1));
        while (currentDate <= end) {
            const month = currentDate.getMonth() + 1;
            const monthStr = month < 10 ? `0${month}` : `${month}`;
            const label = {
                label : this.months.find(m => m.value === monthStr).label,
                year : currentDate.getFullYear()
            };
            this.labelMonths.push(label);
            currentDate = new Date(currentDate.setMonth(currentDate.getMonth() + 1));
        }
    }
}
