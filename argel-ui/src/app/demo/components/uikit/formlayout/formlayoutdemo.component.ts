import { Component } from '@angular/core';
import { UserService } from './user.service';
import {Router} from "@angular/router";
import { MatSnackBar } from '@angular/material/snack-bar';
import {MessageService} from "primeng/api";



@Component({
    selector: 'app-formlayoutdemo',
    templateUrl: './formlayoutdemo.component.html',
    styleUrls: ['./formlayoutdemo.component.css'],
    providers: [MessageService]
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
                private messageService: MessageService,
                private snackBar: MatSnackBar) {}

    saveUser() {
        console.log('Sending user data:', this.user);
        this.userService.createUser(this.user).subscribe(
            response => {
                console.log('User created successfully', response);
                this.messageService.add({severity:'success', summary:'Succès', detail:'Utilisateur créé avec succès'});
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            },
            error => {
                console.error('Error creating user', error);
                this.messageService.add({severity:'error', summary:'Erreur', detail:'Erreur lors de la création de l\'utilisateur'});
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
