import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router, CanMatchFn } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '@/app/pages/service/user.service';


export const AuthGuard2: CanMatchFn = (
    route, segments
) => {
    const userService = inject(UserService);
    const router = inject(Router);

    const isAuth = userService!.getIsAuth();
    console.log('isAuth ', isAuth);
    if (!isAuth) {
        console.log('isAuth = false -->  router.navigate(["/"]);');
        router.navigate(['/']);
        return false;
    }
    return isAuth;


};

