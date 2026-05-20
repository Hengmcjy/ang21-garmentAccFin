import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { BehaviorSubject, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

// import { shareReplay, Observable, Subject, exhaustMap} from 'rxjs';

// import { FormControl } from '@angular/forms';

import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
// import { Router } from '@angular/router';




const BACKEND_URL = environment.apiUrl + 'user/';


// @Injectable()

@Injectable({ providedIn: 'root' })
export class UserService {




    // ## auth
    public isAuthenticated = false;
    // private _authenticated = signal<boolean | null>(null);
    // readonly isAuthenticated = computed(() => !!this._authenticated());

    // ## www infomation
    factory = 'taian';
    wwwTel = '+6689-1234567';
    email = 'taian..@taian.co.th';

    // ## change factory here....................
    companyID = 'c000001';
    factoryID = 'f000001'; // f000001-tailin ,   f000002-taian
    // httpURL = 'http://192.168.1.33:3968/api/';


    wUuid = 'wUuid-998877665544';

    token = '123';
    userIDEncrypt = '456';
    uuid5Encrypt = '789';

    // searchControl = new FormControl();

    // private http = inject(HttpClient);  // ## alternative way to inject HttpClient
    private destrouRef = inject(DestroyRef);

    private mailSentUpdated = new Subject<{ message: any, success: boolean }>();


    // 1. Create a subject to track user input
    private emailSubject = new Subject<{
        companyID: string, factoryID: string,
        factory: string,
        name1: string, lname1: string, email1: string, message1: string
    }>();


    private router = inject(Router);

    constructor(
        private http: HttpClient,     // ## alternative way to inject HttpClient
        // private router: Router
    ) {
        // run observable for email
        // this.postEmailContactSendSub();
    }

    // ## route control
    routeControl(path: string) {
        console.log(path, ' isAuthenticated =',this.isAuthenticated)
        if (this.isAuthenticated) {
            this.router.navigate([path], { skipLocationChange: true });
        } else {
            // console.log(path, ' isAuthenticated = false')
            this.router.navigate([path], { skipLocationChange: true });
        }
    }

    public userSource = new BehaviorSubject<any>(null);
    currentUser$ = this.userSource.asObservable();
    updateUser(newUser: any) {
        this.userSource.next(newUser);
    }


    isLoggedIn = signal<boolean>(false);

    setIsAuth(state: boolean) {
        this.isAuthenticated = state;
        this.updateUser(state);
        this.isLoggedIn.set(state);
        // this._authenticated.set(state);
        console.log('this.isAuthenticated ', this.isAuthenticated);
    }

    getIsAuth() {
        return this.isAuthenticated;
    }

    logIn1(state: boolean) {
        this.updateUser(state);
        this.isLoggedIn.set(state);
        console.log('loggedIn ', this.isLoggedIn());
        // this._authenticated.set(true);
        // console.log(this.isAuthenticated());
        this.isAuthenticated = state;
        // this.authState$.next(true);
        console.log('login this.isAuthenticated', this.isAuthenticated);
        // this.router.navigate(['/user'], { skipLocationChange: true });
        this.routeControl('/user');
    }

    logout() {
        this.isAuthenticated = false;
        // this.authState$.next(false);
        this.router.navigate(['/'], { skipLocationChange: true });
        // this._authenticated.set(false);
    }

    createAUser(userID: string, pwd: string) {
        console.log(userID, pwd);
        const data: any = {
            userID,
            pwd
        };
        console.log(BACKEND_URL+'acc/signup');
        this.http
            .post(BACKEND_URL+'acc/signup', data)
            .subscribe({
                next: (data) => {
                    console.log(data);
                    // this.signupStatusListener.next(true);
                }, error: error => {
                    // console.log(error.error);
                    // this.signupStatusListener.next(false);
                    // this.errorStatusListener.next(error.error.message);
                }});
    }

    async editAPassFactoryStaff(userID: string, pwd: string) {
        const dataSent = {
            userID,
            pwd,
            state: 'userEmail'
        };
        this.http
            .put<{token: string; expiresIn: number; userID: string; success: boolean;}>
            (BACKEND_URL+'acc/edit1/pass', dataSent)
            .subscribe({
                next: (data) => {
                    console.log(data);
                    // this.genToken(data.token, data.expiresIn)

                    // getEditStaffPassUpdatedListener()
                    // this.editStaffPassUpdated.next({ success: data.success });
                }, error: error => {
                    // console.log(error.error);
                    // this.signupStatusListener.next(false);
                    // this.errorStatusListener.next(error.error.message);
                }});
    }







    //     const dataSent = {factory, name1, lname1, email1, message1};

    postEmailContactSendSub() {
        //  Setup the pipe
        this.emailSubject.pipe(
            debounceTime(300), // Wait 300ms [6]
            distinctUntilChanged(), // Only if value changed [6]
            switchMap(dataSent =>
                // this.http.post(BACKEND_URL +'wtailin/sendcontact/mail')
                // console.log(term);
                this.http.post(BACKEND_URL +'wtailin/sendcontact/mail', { dataSent })
            )
        )
        .subscribe({
            next: (data) => {
                // console.log(data);

                // return data;
                this.mailSentUpdated.next({ message: data, success: true });
            }, error: error => {
                // console.log(error.error);
                // this.signupStatusListener.next(false);
                // this.errorStatusListener.next(error.error.message);
            }});
    }




    getData() {
        return 'test getdata()';
    }

    postEmailContactSend(name1: string, lname1: string, email1: string, message1: string) {
        const factory = this.factory;
        const companyID = this.companyID;
        const factoryID = this.factoryID;
        const dataSent = {companyID, factoryID, factory, name1, lname1, email1, message1};
        this.emailSubject.next(dataSent);
    }

    // // ##   /api/wtailin/sendcontact/mail
    // postEmailContactSend(name1: string, lname1: string, email1: string, message1: string) {
    //     const factory = this.factory;
    //     const dataSent = {factory, name1, lname1, email1, message1};
    //     // console.log(dataSent);

    //     const subscribe =  this.http
    //         .post<{ message: any; success: boolean; txt: string}>
    //             (BACKEND_URL +'wtailin/sendcontact/mail', dataSent)
    //         .pipe(
    //             // wait 300ms after each keystroke before considering the term
    //             debounceTime(300),
    //             distinctUntilChanged(),
    //             map(data => data)
    //             // orderStyleColorSize.filter( fi =>(fi.productColor === colorInx));
    //         )
            // .subscribe({
            //     next: (data) => {
            //         // console.log(data);

            //         // return data;
            //         this.mailSentUpdated.next({ message: data.message, success: data.success });
            //     }, error: error => {
            //         // console.log(error.error);
            //         // this.signupStatusListener.next(false);
            //         // this.errorStatusListener.next(error.error.message);
            //     }});

    //     this.destrouRef.onDestroy(() => {
    //         console.log('postEmailContactSend() function.  Destroy UserService - Unsubscribe HTTP Request');
    //         subscribe.unsubscribe();
    //     });

    //     //  return subscribe;
    // }

    // private mailSentUpdated = new Subject<{ message: any, success: boolean }>();
    mailSentListener() {
        return this.mailSentUpdated.asObservable();
    }

    // ## get www infomation
    // ## tel , main-email-contact, emails-contact , langs=en,th,jp,cn
    // ## images-products
    getWDataInfo1() {
        // /api/wtailin/getwdata1
        // ## http://192.168.1.35:3968/api/wtailin/getwdata1  // ## server nodeJS localhost

        const subscribe =  this.http
            .get<{data: any; }>
            (BACKEND_URL + 'wtailin/getwdata1/' + this.companyID + '/' + this.factoryID)
            .subscribe({
                next: (data) => {
                    console.log(data);
                    // this.userService.genToken(data.token, data.expiresIn);
                    // this.setOrder(data.order);

                    // getOrder1UpdatedListener()  getCustomerUpdatedListener()
                    // this.orderListsUpdated.next({ order: data.order });
                }, error: error => {
                    console.log(error.error);
                    // this.signupStatusListener.next(false);
                    // this.errorStatusListener.next(error.error.message);
                }});

        this.destrouRef.onDestroy(() => {
            console.log('gettest() function.  Destroy ProductList Component - Unsubscribe HTTP Request');
            subscribe.unsubscribe();
        });

        return '';
    }

    // ## get www uuid
    getWUuid() {

        // ## http://192.168.1.35:3968/api/user/langu/update  // ## server nodeJS localhost
        const subscribe =  this.http
            .get<{ddata: any; }>
            (BACKEND_URL+'user/langu/update')
            .subscribe({
                next: (data) => {
                    console.log(data);
                    // this.userService.genToken(data.token, data.expiresIn);
                    // this.setOrder(data.order);

                    // getOrder1UpdatedListener()  getCustomerUpdatedListener()
                    // this.orderListsUpdated.next({ order: data.order });
                }, error: error => {
                    console.log(error.error);
                    // this.signupStatusListener.next(false);
                    // this.errorStatusListener.next(error.error.message);
                }});

        this.destrouRef.onDestroy(() => {
            console.log('gettest() function.  Destroy ProductList Component - Unsubscribe HTTP Request');
            subscribe.unsubscribe();
        });

        return this.wUuid;
    }

    // ## get infomation  tel , main-email-contact, emails-contact , langs=en,th,jp,cn
    getWInfo() {
        return '';
    }




}
