import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {ListeUtilisateurComponent} from "./listeUtilisateur.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: ListeUtilisateurComponent }
    ])],
    exports: [RouterModule]
})
export class ListeUtilisateurRoutingModule { }
