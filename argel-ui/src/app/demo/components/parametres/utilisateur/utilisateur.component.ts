import { Component, OnInit } from '@angular/core';
import { UserService } from '../user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { User } from '../../../api/user';

@Component({
    selector: 'app-formlayoutdemo',
    templateUrl: './utilisateur.component.html',
    styleUrls: ['./utilisateur.component.css'],
    providers: [MessageService]
})
export class UtilisateurComponent implements OnInit {
    user: User = {
        id: null,
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        role: null,
        active: false
    };
    dropdownItems = [
        { name: 'Admin', code: 'ADMIN' },
        { name: 'Agent', code: 'AGENT' }
    ];
    isEditMode = false;
    resetPassword = false;

    constructor(
        private userService: UserService,
        private router: Router,
        private messageService: MessageService,
        private route: ActivatedRoute
    ) {}

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.loadUser(params['id']);
            }
        });
    }

    loadUser(id: number): void {
        this.userService.getUserById(id).subscribe(
            (user: User) => {
                this.user = user;
            },
            error => {
                console.error('Error loading user', error);
                this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Erreur lors du chargement de l\'utilisateur' });
                this.router.navigate(['/user/table']);
            }
        );
    }

    saveUser(): void {
        if (!this.isFormValid()) {
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Veuillez remplir tous les champs obligatoires.' });
            return;
        }

        if (this.isEditMode) {
            this.userService.updateUser(this.user).subscribe(
                response => {
                    console.log('User updated successfully', response);
                    this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Utilisateur modifié avec succès' });
                    this.router.navigate(['/parametre/listeUtilisateur']);
                },
                error => {
                    console.error('Error updating user', error);
                    this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Erreur lors de la modification de l\'utilisateur' });
                }
            );
        } else {
            this.userService.checkUsernameExists(this.user.username).subscribe(exists => {
                if (exists) {
                    this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Le nom d\'utilisateur existe déjà.' });
                    return;
                }

                this.userService.createUser(this.user).subscribe(
                    response => {
                        console.log('User created successfully', response);
                        this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Utilisateur créé avec succès' });
                        this.router.navigate(['/parametre/listeUtilisateur']);
                    },
                    error => {
                        console.error('Error creating user', error);
                        this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Erreur lors de la création de l\'utilisateur' });
                    }
                );
            }, error => {
                console.error('Error checking username existence', error);
                this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Le nom d\'utilisateur existe déjà.' });
            });
        }
    }



    retour(): void {
        this.router.navigate(['/parametre/listeUtilisateur']);
    }

    isFormValid(): boolean {
        return this.user.lastName?.trim() !== '' &&
            this.user.firstName?.trim() !== '' &&
            this.user.username?.trim() !== '' &&
            this.user.password?.trim() !== '' &&
            this.user.role !== null;
    }

    resetPasswordField() {
        this.resetPassword = true;
        this.user.password = '';
    }
}
