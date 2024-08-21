import { Component, ElementRef, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { LayoutService } from "./service/app.layout.service";
import { AuthService } from '../demo/components/auth/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
    styleUrls: ['./app.topbar.component.css']
})
export class AppTopBarComponent {
    isDropdownVisible = false;
    items!: MenuItem[];

    @ViewChild('menubutton') menuButton!: ElementRef;
    @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;
    @ViewChild('topbarmenu') menu!: ElementRef;
    constructor(
        private authService: AuthService,
        private router: Router,
        public layoutService: LayoutService
    ) {}

    toggleDropdown() {
        this.isDropdownVisible = !this.isDropdownVisible;
    }

    onLogout() {
        this.authService.logout();
        this.router.navigate(['/auth/login']);
    }

    isAuthenticated(): boolean {
        return this.authService.isAuthenticated();
    }
}
