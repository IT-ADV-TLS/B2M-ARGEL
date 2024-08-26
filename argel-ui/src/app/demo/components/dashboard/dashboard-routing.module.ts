import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import {CommandeDetailComponent} from "./commande-detail/commande-detail.component";

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: DashboardComponent },
        { path: 'commande-detail', component: CommandeDetailComponent}
    ])],
    exports: [RouterModule]
})
export class DashboardsRoutingModule { }
