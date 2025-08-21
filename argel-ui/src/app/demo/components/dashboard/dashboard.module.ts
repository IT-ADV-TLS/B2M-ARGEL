import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard.component';
import { ChartModule } from 'primeng/chart';
import { MenuModule } from 'primeng/menu';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { StyleClassModule } from 'primeng/styleclass';
import { PanelMenuModule } from 'primeng/panelmenu';
import { DashboardsRoutingModule } from './dashboard-routing.module';
import {InputTextModule} from "primeng/inputtext";
import {TabViewModule} from "primeng/tabview";
import {CalendarModule} from "primeng/calendar";
import {DropdownModule} from "primeng/dropdown";
import {InputNumberModule} from "primeng/inputnumber";
import {InputGroupAddonModule} from "primeng/inputgroupaddon";
import {InputGroupModule} from "primeng/inputgroup";
import {CardModule} from "primeng/card";
import {InputTextareaModule} from "primeng/inputtextarea";
import {RatingModule} from "primeng/rating";
import {RippleModule} from "primeng/ripple";
import {ToolbarModule} from "primeng/toolbar";
import {FileUploadModule} from "primeng/fileupload";
import {PanelModule} from "primeng/panel";
import {DialogModule} from "primeng/dialog";
import {RadioButtonModule} from "primeng/radiobutton";
import {DividerModule} from "primeng/divider";
import {MultiSelectModule} from "primeng/multiselect";
import {CommandeDetailComponent} from "./commande-detail/commande-detail.component";
import {ToastModule} from "primeng/toast";
import {TreeTableModule} from "primeng/treetable";
import {MessageModule} from "primeng/message";
import {NgxSpinnerComponent} from "ngx-spinner";
import {FieldsetModule} from "primeng/fieldset";
import {ChipModule} from "primeng/chip";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ChartModule,
        MenuModule,
        TableModule,
        StyleClassModule,
        PanelMenuModule,
        ButtonModule,
        DashboardsRoutingModule,
        InputTextModule,
        TabViewModule,
        CalendarModule,
        DropdownModule,
        InputNumberModule,
        InputGroupAddonModule,
        InputGroupModule,
        CardModule,
        InputTextareaModule,
        RatingModule,
        RippleModule,
        ToolbarModule,
        FileUploadModule,
        PanelModule,
        DialogModule,
        RadioButtonModule,
        DividerModule,
        MultiSelectModule,
        CommandeDetailComponent,
        ToastModule,
        TreeTableModule,
        MessageModule,
        NgxSpinnerComponent,
        FieldsetModule,
        ChipModule
    ],
    declarations: [DashboardComponent]
})
export class DashboardModule { }
