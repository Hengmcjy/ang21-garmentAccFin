
import { HttpClient, HttpEventType, HttpHandlerFn, HttpRequest, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { appRoutes } from './app.routes';
import { tap } from 'rxjs';
import { UserService } from './app/pages/service/user.service';



function loggingInterceptor(request: HttpRequest<unknown>, next: HttpHandlerFn,
     userS: UserService = new UserService(new HttpClient(null as any))
) {
    // getData()
    // photoS.getData();
    // console.log('userS.getData();', userS.getData());

    const req = request.clone({
        // ## for connect nodejs
        headers: request.headers.set(
            'Authorization',
            'Bearer ' + 'exampleToken'
            + ' ' +   userS.token // this.userService.getUserIDEncrypt()
            + ' ' +   userS.userIDEncrypt // this.userService.getUUID5IDEncrypt()
            + ' ' +   userS.uuid5Encrypt // this.userService.getIsNodeAuthText()
        ),
    });

    // console.log('outgoing Request:', req);
    // return next(req);
    return next(req).pipe(
        tap({
            next: (event) => {
                if (event.type === HttpEventType.Response) {
                    // console.log('incoming Response:', event);
                }
            }
        })
    );
}

export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
        // UserService,
        provideHttpClient(withFetch(),
            withInterceptors([loggingInterceptor])),
        provideZonelessChangeDetection(),
        providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } } }),


    ]
};
