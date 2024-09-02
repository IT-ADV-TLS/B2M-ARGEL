import { Component, OnInit, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { Router } from "@angular/router";
import { UserService } from '../user.service';
import {MessageService} from "primeng/api";


@Component({
    templateUrl: './listeUtilisateur.component.html',
    styleUrls: ['./listeUtilisateur.component.css'],
    providers: [MessageService]
})
export class ListeUtilisateurComponent implements OnInit {

    users: any[] = [];
    filteredUsers: any[] = [];
    msg: string;

    @ViewChild('dt1') dt1!: Table;

    constructor(private userService: UserService,
                private messageService: MessageService,
                private router: Router) {
    }

    ngOnInit(): void {
        this.loadUsers();
    }

    loadUsers() {
        this.userService.getUsers().subscribe(
            data => {
                this.users = data;
                this.filteredUsers = data;
                console.log(this.users);
            },
            error => {
                console.error('Erreur lors du chargement des utilisateurs', error);
            }
        );
    }

    nouveauUtilisateur() {
        this.router.navigate(['/parametre/utilisateur']);
    }


    deleteUser(userId: number) {
        this.userService.deleteUser(userId).subscribe(
            response => {
                this.messageService.add({severity:'success', summary:'Succès', detail:'Utilisateur créé avec succès\''});
                this.loadUsers();

            },
            error => {
                this.messageService.add({severity:'error', summary:'Erreur', detail:'Erreur lors de la création de l\'utilisateur.'});
            },
        )
    }

    onEditUser(user: any) {
        this.router.navigate(['/parametre/utilisateur', user.id]);
    }


}
