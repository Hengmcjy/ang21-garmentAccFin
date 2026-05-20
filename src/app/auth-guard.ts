import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '@/app/pages/service/user.service';
import { catchError, map, take } from 'rxjs/operators';
import { of } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
export const AuthGuard: CanActivateFn = (
    route, state
) => {
    const userService = inject(UserService);
    const router = inject(Router);

    const isAuth = userService.getIsAuth();
    console.log('isAuth ', isAuth);
    if (!isAuth) {
        console.log('isAuth = false -->  router.navigate(["/"]);');
        router.navigate(['/']);
        return false;
    }
    return isAuth;


    // const isAuthenticated = userService.isLoggedIn(); // e.g., isLoggedIn = signal<boolean>(false)
    // console.log('isAuthenticated ', isAuthenticated);
    // if (isAuthenticated) {
    //     return true;
    // }

    // // Redirect to login if not authenticated
    // return router.parseUrl('/');



    // let isAuth = false;
    // userService.isLoggedIn$.subscribe(data =>{
    //     console.log(data);
    //     return data;
    // });
    // return isAuth;

    // .subscribe().pipe(
    //     map((isAuth) => isAuth || router.createUrlTree(['/'])),
    //     catchError(() => of(router.createUrlTree(['/'])))
    // );



    // return userService.isLoggedIn$.pipe(
    //     take(1), // Ensures the observable completes so the guard doesn't hang
    //     map(isLoggedIn => {
    //         console.log(isLoggedIn);
    //     if (isLoggedIn) {
    //         return true;
    //     }
    //     // Redirect to login if unauthorized
    //     return router.parseUrl('/');
    //     })
    // );


};

// @Injectable({ providedIn: 'root' })
// export class AuthGuard implements CanActivate {
//     constructor(
//         private router: Router,
//         private userService: UserService,
//     ) {}

//     canActivate(
//         route: ActivatedRouteSnapshot,
//         state: RouterStateSnapshot
//       ): boolean | Observable<boolean> | Promise<boolean> {
//         // this.userService.getMainSettingMainWebOpen('mainSetting');
//         // const test = false;
//         const isAuth = this.userService.getIsAuth();
//         // console.log('isAuth ', isAuth);
//         if (!isAuth) {
//           this.router.navigate(['/']);
//         }
//         return isAuth;
//       }
// }

