import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {UtilisateurComponent} from "./utilisateur/utilisateur.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'listeUtilisateur', data: { breadcrumb: 'Float Label' }, loadChildren: () => import('./listeUtilisateur/listeUtilisateur.module').then(m => m.ListeUtilisateurModule) },
        { path: 'utilisateur', data: { breadcrumb: 'Form Layout' }, loadChildren: () => import('./utilisateur/utilisateur.module').then(m => m.UtilisateurModule) },
        { path: 'utilisateur/:id', component: UtilisateurComponent },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class UserRoutingModule { }
