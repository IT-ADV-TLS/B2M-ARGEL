import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { CommandeDetailComponent } from './commande-detail/commande-detail.component';

const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'modifier/:easycode', component: DashboardComponent },
    { path: 'commande-detail/:easycode', component: CommandeDetailComponent }
];


@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class DashboardsRoutingModule { }
