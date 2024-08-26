import { Component } from '@angular/core';
import { UserService } from './user.service';
import {Router} from "@angular/router";
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
    selector: 'app-formlayoutdemo',
    templateUrl: './formlayoutdemo.component.html',
    styleUrls: ['./formlayoutdemo.component.css']
})
export class FormLayoutDemoComponent {
    user = {
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        role: null
    };
    dropdownItems = [
        { name: 'Admin', code: 'ADMIN' },
        { name: 'Agent', code: 'AGENT' }
    ];

    constructor(private userService: UserService,
                private router: Router,
                private snackBar: MatSnackBar) {}

    saveUser() {
        console.log('Sending user data:', this.user);
        this.userService.createUser(this.user).subscribe(
            response => {
                console.log('User created successfully', response);
                this.snackBar.open('Utilisateur créé avec succès.', 'Fermer', {
                    duration: 2000,
                });

                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            },
            error => {
                console.error('Error creating user', error);
                this.snackBar.open('Erreur lors de la création de l\'utilisateur.', 'Fermer', {
                    duration: 2000,
                });
            }
        );
    }

    retour() {
        this.router.navigate(['/uikit/table']);
    }

    isFormValid(): boolean {
        return this.user.lastName.trim() !== '' &&
            this.user.firstName.trim() !== '' &&
            this.user.username.trim() !== '' &&
            this.user.password.trim() !== '' &&
            this.user.role !== null;
    }


}
