import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmptyDemoRoutingModule } from './emptydemo-routing.module';
import { EmptyDemoComponent } from './emptydemo.component';
import {TabViewModule} from "primeng/tabview";
import {InputTextModule} from "primeng/inputtext";
import {PaginatorModule} from "primeng/paginator";
import {ButtonModule} from "primeng/button";

@NgModule({
    imports: [
        CommonModule,
        EmptyDemoRoutingModule,
        TabViewModule,
        InputTextModule,
        PaginatorModule,
        ButtonModule
    ],
    declarations: [EmptyDemoComponent]
})
export class EmptyDemoModule { }
