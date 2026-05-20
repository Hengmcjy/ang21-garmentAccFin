
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';

import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { UserService } from 'src/app/pages/service/user.service';



@Component({
    selector: 'app-login',

    imports: [
        CommonModule,
        FormsModule,
        ButtonModule,
        CheckboxModule,
        InputTextModule
    ],
    templateUrl: './login.html',
    styleUrl: './login.scss',
    // providers: [ UserService]
})
export class Login implements OnInit {
    checked1 = signal<boolean>(true);
    userID = '1xx1';
    pwd = '112233';
    pwd2 = '666999';

    constructor(
        private router: Router,

        public userService: UserService
    ) {}

    async ngOnInit() {
        console.log('environment OK. API URL:', environment.apiUrl);
    }


    login() {
        this.userService.setIsAuth(true);
        this.userService.logIn1(true);
        // this.router.navigate(['/user'], { skipLocationChange: true });
    }

    getData() {
        const isAuthenticated = this.userService.isLoggedIn();
        console.log('isAuthenticated ', isAuthenticated);
        console.log('isAuthenticated ', this.userService.isAuthenticated);
        // console.log('loggedIn ', this.isLoggedIn());


        this.userService.currentUser$.subscribe(value => {console.log('Subscriber 1:', value);});
    }

    updateIsAuth() {
        this.userService.setIsAuth(true);
        // console.log(this.userService.isAuthenticated());
        console.log(this.userService.isAuthenticated);
    }

    signup() {
        this.userService.createAUser(this.userID, this.pwd);
    }

    editAPassFactoryStaff() {
        this.userService.editAPassFactoryStaff(this.userID, this.pwd2);
    }
}
