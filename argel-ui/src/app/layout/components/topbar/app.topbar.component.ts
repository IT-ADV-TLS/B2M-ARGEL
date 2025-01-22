import { Component, ElementRef, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { LayoutService } from "../../service/app.layout.service";
import { AuthService } from '../../../demo/components/auth/auth.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
    styleUrls: ['./app.topbar.component.css']
})
export class AppTopBarComponent {
    isDropdownVisible = false;
    items!: MenuItem[];
    isAuthenticated$: Observable<boolean>;
    username : string;

    @ViewChild('menubutton') menuButton!: ElementRef;
    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;
    @ViewChild('topbarmenu') menu!: ElementRef;

    constructor(
        private authService: AuthService,
        private router: Router,
        public layoutService: LayoutService,
    ) {
        this.username=this.authService.getUsername();
        this.isAuthenticated$ = this.authService.isAuthenticated();
    }

    toggleDropdown() {
        this.isDropdownVisible = !this.isDropdownVisible;
    }

    onLogout() {
        this.authService.logout();
        this.authService.generixLogout(localStorage.getItem('genUserId'));
        this.toggleDropdown();
        this.router.navigate(['/auth/login']);
        localStorage.clear();
    }
}
