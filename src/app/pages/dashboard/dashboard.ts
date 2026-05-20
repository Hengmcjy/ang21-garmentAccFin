import { Component, inject, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { NotificationsWidget } from './components/notificationswidget';
import { StatsWidget } from './components/statswidget';
import { RecentSalesWidget } from './components/recentsaleswidget';
import { BestSellingWidget } from './components/bestsellingwidget';
import { RevenueStreamWidget } from './components/revenuestreamwidget';
import { UserService } from '../service/user.service';

import { ButtonModule } from 'primeng/button';



@Component({
    selector: 'app-dashboard',
    // standalone: true,
    imports: [StatsWidget, RecentSalesWidget, BestSellingWidget, RevenueStreamWidget, NotificationsWidget,
    ButtonModule],
    // providers: [UserService],
    template: `

        <!-- <button pButton class="w-full py-2 rounded-lg flex justify-center items-center gap-2"
            (click)="login()">
            <i pButtonIcon class="pi pi-user text-base! leading-normal!"></i>
            <span pButtonLabel>Sign In</span>
        </button> -->

        <!-- <p-button label="Secondary" severity="secondary" (onClick)="updateIsAuth()"/> -->

        <div class="grid grid-cols-12 gap-8">
            <app-stats-widget class="contents" />
            <div class="col-span-12 xl:col-span-6">
                <app-recent-sales-widget />
                <app-best-selling-widget />
            </div>
            <div class="col-span-12 xl:col-span-6">
                <app-revenue-stream-widget />
                <app-notifications-widget />
            </div>
        </div>
    `
})
export class Dashboard implements OnInit {

    // userService = inject(UserService);
    // const router = inject(Router);
    // isLoggedIn = this.userService.isLoggedIn;


    constructor(
        private location: Location,
        // private router: Router
        public userService: UserService
    ) {}



    async ngOnInit() {
        this.location.replaceState('/');
        // console.log('environment OK. API URL:', environment.apiUrl);


        const isAuthenticated = this.userService.isLoggedIn(); // e.g., isLoggedIn = signal<boolean>(false)
        console.log('isAuthenticated ', isAuthenticated);
        console.log('isAuthenticated ', this.userService.isAuthenticated);
        // console.log('loggedIn ', this.isLoggedIn());


        this.userService.currentUser$.subscribe(value => {console.log('Subscriber 1:', value);});
    }

    login() {
        const isAuthenticated = this.userService.isLoggedIn();
        console.log('isAuthenticated ', isAuthenticated);
        console.log('isAuthenticated ', this.userService.isAuthenticated);
        // console.log('loggedIn ', this.isLoggedIn());


        this.userService.currentUser$.subscribe(value => {console.log('Subscriber 1:', value);});
    }

    updateIsAuth() {
        // this.userService.setIsAuth(true);
        // // console.log(this.userService.isAuthenticated());
        // console.log(this.userService.isAuthenticated);
    }
}
