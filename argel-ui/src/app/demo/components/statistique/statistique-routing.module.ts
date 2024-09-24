import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { StatistiqueComponent } from './statistique.component';

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: StatistiqueComponent }
    ])],
    exports: [RouterModule]
})
export class DashboardsRoutingModule { }
