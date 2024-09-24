import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {
    username: string = '';
    password: string = '';
    errorMessage: string | null = null;

    constructor(private authService: AuthService, private router: Router) {}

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
        this.router.navigate(['/forgot-password']);
    }
}
