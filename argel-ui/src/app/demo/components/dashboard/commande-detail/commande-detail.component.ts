import {Component, OnInit} from '@angular/core';
import {CardModule} from "primeng/card";
import {ButtonModule} from "primeng/button";
import {DividerModule} from "primeng/divider";
import {InputGroupModule} from "primeng/inputgroup";
import {InputTextModule} from "primeng/inputtext";
import {RippleModule} from "primeng/ripple";
import {InputTextareaModule} from "primeng/inputtextarea";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {Commande} from "../../../api/commande";
import {CalendarModule} from "primeng/calendar";
import {DropdownModule} from "primeng/dropdown";
import {InputNumberModule} from "primeng/inputnumber";
import {CurrencyPipe, DatePipe, NgForOf} from "@angular/common";
import {Router, RouterLink} from "@angular/router";
import {MultiSelectModule} from "primeng/multiselect";
import {TableModule} from "primeng/table";
import {ToolbarModule} from "primeng/toolbar";
import {TourneeService} from "../../../service/tournee.service";
import {Tournee} from "../../../api/tournee";
import {RadioButtonModule} from "primeng/radiobutton";

@Component({
  selector: 'app-commande-detail',
  standalone: true,
    imports: [
        CardModule,
        ButtonModule,
        DividerModule,
        InputGroupModule,
        InputTextModule,
        RippleModule,
        InputTextareaModule,
        ReactiveFormsModule,
        FormsModule,
        CalendarModule,
        DropdownModule,
        InputNumberModule,
        DatePipe,
        CurrencyPipe,
        MultiSelectModule,
        TableModule,
        ToolbarModule,
        RouterLink,
        RadioButtonModule,
        NgForOf
    ],
  templateUrl: './commande-detail.component.html',
  styleUrl: './commande-detail.component.scss'
})
export class CommandeDetailComponent implements OnInit{

    commande: Commande = {};
    tournees: Tournee[] = [];
    selectedTournee: Tournee = {};

    constructor(private router: Router, private tourneeService: TourneeService) {
        if (this.router.getCurrentNavigation()?.extras.state) {
            this.commande = this.router.getCurrentNavigation()?.extras.state['commande'];
        }
    }

    ngOnInit(): void {
        this.getValidTournees();
    }

    getValidTournees() {
        this.tourneeService.getValidTournees().subscribe((data:any) => {
            this.tournees = data;
            console.log(this.tournees)
        })
    }

}
