import { Component, OnInit, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { Router } from "@angular/router";
import { UserService } from '../formlayout/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
    templateUrl: './tabledemo.component.html',
    styleUrls: ['./tabledemo.component.css']
})
export class TableDemoComponent implements OnInit {

    users: any[] = [];
    filteredUsers: any[] = [];

    @ViewChild('dt1') dt1!: Table;

    constructor(private userService: UserService, private snackBar: MatSnackBar, private router: Router) {}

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
        this.router.navigate(['/uikit/formlayout']);
    }


    deleteUser(userId: number) {
        console.log('ID de l’utilisateur à supprimer:', userId);
        this.userService.deleteUser(userId).subscribe(
            () => {
                this.users = this.users.filter(user => user.id !== userId);

                this.snackBar.open('Utilisateur supprimé avec succès.', 'Fermer', {
                    duration: 2000,
                });

                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            },
            (error) => {
                console.error('Erreur lors de la suppression de l\'utilisateur:', error);
                this.snackBar.open('Erreur lors de la suppression de l\'utilisateur.', 'Fermer', {
                    duration: 2000,
                });
            }
        );
    }

}
