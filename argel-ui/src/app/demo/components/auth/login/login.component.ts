import {Component, OnInit} from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { DialogModule } from 'primeng/dialog';
import {MessageService} from "primeng/api";
import {UserService} from "../../uikit/formlayout/user.service";
import {User} from "../../../api/user";


@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    providers: [MessageService]

})
export class LoginComponent implements OnInit {
    username: string = '';
    password: string = '';
    newPassword: string = '';
    newPassword2: string = '';
    errorMessage: string | null = null;
    productDialog: boolean = false;
    user: User = {
        id: null,
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        role: null,
        active: false
    };


    constructor(private authService: AuthService,
                private userService: UserService,
                private router: Router,
                private messageService: MessageService,) {}

    ngOnInit(): void {
        localStorage.clear();
    }

    onLogin() {
        this.authService.login(this.username, this.password).subscribe({
            next: (response) => {
                console.log('Login successful');
                this.authService.saveToken(response.token);
                this.router.navigate(['/statistique']);
                this.errorMessage = null;

            },
            error: (error) => {
                console.error('Login failed', error);

                if (error.status === 401) {
                    this.errorMessage = 'Nom d utilisateur ou mot de passe incorrect.';
                } else if (error.status === 0) {
                    this.errorMessage = 'Problème de connexion avec le serveur.';
                } else {
                    this.errorMessage = 'Erreur inattendue, veuillez réessayer.';
                }
            }
        });
    }

    onForgotPassword() {
        this.productDialog = true;
    }

    confirmerPassword(): void {
        this.userService.getUserByUsername(this.username).subscribe(
            user => {

                this.userService.updatePassword(user.id, this.password, this.newPassword).subscribe(
                    response => {
                        console.log("succés");
                        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Mot de passe changé avec succès !' });
                        this.reset ();
                    },
                    error => {
                        this.reset ();
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'L\'ancien mot de passe est incorrect ou la mise à jour a échoué !' });
                    }
                );
            },
            error => {
                console.error('Error fetching user:', error);
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Utilisateur non trouvé !' });
                this.reset ();
            }
        );
    }

    reset () {
        this.username = null;
        this.password = null;
        this.newPassword = null;
        this.newPassword2 = null;
        this.productDialog = false;
    }

    isPasswordValid(password: string): boolean {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        return regex.test(password);
    }


}
