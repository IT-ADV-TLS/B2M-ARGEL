import { Component, OnInit, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Product } from '../../api/product';
import { Subscription, debounceTime } from 'rxjs';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from "../auth/auth.service";
import { CommandeService } from "../historique/commande.service";
import {UserService} from "../parametres/user.service"
import {User} from "../../api/user";

@Component({
    templateUrl: './statistique.component.html',
})
export class StatistiqueComponent implements OnInit, OnDestroy {

    items!: MenuItem[];
    products!: Product[];
    chartData: any;
    chartOptions: any;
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



    timePeriods = [
        { label: 'Année', value: 'year' },
        { label: 'Mois', value: 'month' }
    ];

    months = [
        { label: 'Janvier', value: '01' },
        { label: 'Février', value: '02' },
        { label: 'Mars', value: '03' },
        { label: 'Avril', value: '04' },
        { label: 'Mai', value: '05' },
        { label: 'Juin', value: '06' },
        { label: 'Juillet', value: '07' },
        { label: 'Août', value: '08' },
        { label: 'Septembre', value: '09' },
        { label: 'Octobre', value: '10' },
        { label: 'Novembre', value: '11' },
        { label: 'Décembre', value: '12' }
    ];

    dateTypes = [
        { label: 'Date de Commande', value: 'dateCommande' },
        { label: 'Date d\'Appel', value: 'dateAppel' },
        { label: 'Date de Livraison', value: 'dateLivraison' }
    ];

    selectedDateType: string = 'dateCommande';
    selectedTimePeriod: string = 'year';
    selectedMonth: string = '01';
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
    }

    loadUsers() {
        this.userS.getUsers().subscribe(
            data => {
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
            console.log("User selected: ", this.selectedUser);
        } else {
            console.log("No user selected");
        }
        this.filterCommandesByDate();
    }

    onUserUnselect() {
            this.selectedUser = null;
            this.username = this.userService.getUsername();
            this.userRole = this.userService.getUserRole();
            this.userInAdmin = false;
            console.log("User unselected");
            this.filterCommandesByDate();
    }




    filterCommandesByDate() {
        if (this.startDate && this.endDate) {
            const start = new Date(this.startDate).getTime();
            const end = new Date(this.endDate).getTime();

            if (this.userRole === 'ADMIN') {
                this.commandeService.getCommandes().subscribe((data) => {
                    this.commandes = data.filter(c => {
                        const dateCde = new Date(c.dateCde).getTime();
                        return dateCde >= start && dateCde <= end;
                    });

                    this.updateCardValues();
                });
            } else {
                this.commandeService.getCommandesByAgent(this.username).subscribe((data) => {
                    this.commandes = data.filter(c => {
                        const dateCde = new Date(c.dateCde).getTime();
                        return dateCde >= start && dateCde <= end;
                    });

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


        filteredCommandes = this.commandes.filter(commande => {
            let dateToCheck: Date;

            if (this.selectedDateType === 'dateCommande') {
                dateToCheck = new Date(commande.dateCde);
            } else if (this.selectedDateType === 'dateAppel') {
                dateToCheck = new Date(commande.dateAppel);
            } else if (this.selectedDateType === 'dateLivraison') {
                if (commande.ligneCommandes && commande.ligneCommandes.length > 0) {
                    dateToCheck = new Date(commande.ligneCommandes[0].dateLivraison);
                } else {
                    console.warn('Date de livraison manquante pour la commande', commande);
                    return false;
                }
            }

            if (this.selectedTimePeriod === 'month') {
                const month = dateToCheck.getMonth() + 1;
                const monthStr = month < 10 ? `0${month}` : `${month}`;
                return monthStr === this.selectedMonth;
            }
            return true;
        });

        const groupedData = this.groupByPeriod(filteredCommandes, this.selectedTimePeriod);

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
                        // callback: function(value: number) {
                        //     return value.toFixed(0);
                        // }
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };
    }

    groupByPeriod(commandes: any[], period: string) {
        const groupedData = {
            labels: [],
            dataCommande: [],
            dataHorsContraintes: [],
            dataAnnuleQualite: [],
            dataNOK: []
        };

        const dataMap = new Map<string, { commande: number, horsContraintes: number, annuleQualite: number, NOK: number }>();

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

            const dateKey = this.getDateKey(dateField, period);

            if (!dataMap.has(dateKey)) {
                dataMap.set(dateKey, { commande: 0, horsContraintes: 0, annuleQualite: 0, NOK: 0 });
            }

            const entry = dataMap.get(dateKey);

            if (commande.etat === 'Commande') {
                entry.commande += 1;
            } else if (commande.etat === 'Hors_contraintes') {
                entry.horsContraintes += 1;
            } else if (commande.etat === 'Annulé Qualité') {
                entry.annuleQualite += 1;
            } else if (commande.etat === 'Hors_contraintes_NOK') {
                entry.NOK += 1;
            }
        });

        dataMap.forEach((values, dateKey) => {
            groupedData.labels.push(dateKey);
            groupedData.dataCommande.push(values.commande);
            groupedData.dataHorsContraintes.push(values.horsContraintes);
            groupedData.dataAnnuleQualite.push(values.annuleQualite);
            groupedData.dataNOK.push(values.NOK);
        });

        return groupedData;
    }


    getDateKey(date: Date, period: string): string {
        const d = new Date(date);
        if (period === 'month') {
            const month = d.getMonth() + 1;
            const monthStr = month < 10 ? `0${month}` : `${month}`;
            if (monthStr === this.selectedMonth) {
                return `${d.getDate()}`;
            } else {
                return '';
            }
        } else if (period === 'year') {
            const monthNames = [
                'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
            ];
            return monthNames[d.getMonth()];
        }
        return '';
    }


    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

    onTimePeriodChange() {
        if (this.selectedTimePeriod !== 'month') {
            this.selectedMonth = '01';
        }
        this.updateChartData();
    }


}
