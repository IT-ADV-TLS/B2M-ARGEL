import {Component, OnInit} from "@angular/core";
import {MessageService} from "primeng/api";

@Component({
    templateUrl: './historique.component.html',
    styleUrls: ['./historique.component.css'],
    providers: [MessageService]
})

export class HistoriqueComponent implements OnInit {


    ngOnInit() {
    }
}
