import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AppTopbar } from './app.topbar';
import { AppSidebar } from './app.sidebar';
import { AppFooter } from './app.footer';
import { LayoutService } from '@/app/layout/service/layout.service';
import { UserService } from '../../../app/pages/service/user.service';
import { map, take } from 'rxjs';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, AppTopbar, AppSidebar, RouterModule, AppFooter],
    // providers: [UserService],
    template: `<div class="layout-wrapper" [ngClass]="containerClass()">
        <app-topbar></app-topbar>
        <app-sidebar></app-sidebar>
        <div class="layout-main-container">
            <div class="layout-main">
                <router-outlet></router-outlet>
            </div>
            <app-footer></app-footer>
        </div>
        <div class="layout-mask"></div>
    </div> `
})
export class AppLayout implements OnInit {
    layoutService = inject(LayoutService);
    // userService = inject(UserService);
    // const router = inject(Router);

    // isLoggedIn = this.userService.isLoggedIn;

    constructor(
        private router: Router,
        public userService: UserService
    ) {

        effect(() => {
            const state = this.layoutService.layoutState();
            if (state.mobileMenuActive) {
                document.body.classList.add('blocked-scroll');
            } else {
                document.body.classList.remove('blocked-scroll');
            }
        });
    }

    containerClass = computed(() => {
        const config = this.layoutService.layoutConfig();
        const state = this.layoutService.layoutState();
        return {
            'layout-overlay': config.menuMode === 'overlay',
            'layout-static': config.menuMode === 'static',
            'layout-static-inactive': state.staticMenuDesktopInactive && config.menuMode === 'static',
            'layout-overlay-active': state.overlayMenuActive,
            'layout-mobile-active': state.mobileMenuActive
        };
    })


    ngOnInit(): void {
        // console.log(this.userService.getIsAuth()!);
        // if (!this.userService.getIsAuth()) {this.router.navigate(['/']);}


        // const isAuthenticated = this.userService.isLoggedIn(); // e.g., isLoggedIn = signal<boolean>(false)
        // console.log('isAuthenticated ', isAuthenticated);
        // console.log('isAuthenticated ', this.userService.isAuthenticated);
        // console.log('loggedIn ', this.isLoggedIn());
        // this.userService.currentUser$.subscribe(value => {console.log('Subscriber 1:', value);});

    }
}
