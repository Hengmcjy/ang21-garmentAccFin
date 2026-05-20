import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `,
})
export class AppMenu {
    menuOldView: boolean = true;
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: '',
                items: [
                    {
                        label: 'Dashboard',
                        visible: true,
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Accounting',
                visible: true,
                items: [
                    {
                        label: 'Accounting-Dashboard',
                        visible: true,
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Financial',
                visible: false,
                items: [
                    {
                        label: 'Dashboard',
                        visible: true,
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Purchasing',
                visible: false,
                items: [
                    {
                        label: 'Dashboard',
                        visible: true,
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Inventory',
                visible: true,
                items: [
                    {
                        label: 'Stock',
                        visible: true,
                        icon: 'pi pi-fw pi-warehouse',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Configuration',
                visible: false,
                items: [
                    {
                        label: 'Dashboard',
                        visible: true,
                        icon: 'pi pi-fw pi-home',
                        routerLink: ['/user'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'Auth',
                visible: true,
                items: [
                    {
                        label: 'Log out',
                        visible: true,
                        icon: 'pi pi-fw pi-sign-out',
                        routerLink: ['/'],
                        skipLocationChange: true
                    }
                ]
            },
            {
                label: 'UI Components',
                visible: this.menuOldView,
                items: [
                    { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', routerLink: ['/user/uikit/formlayout'], skipLocationChange: true },
                    { label: 'Input', icon: 'pi pi-fw pi-check-square', routerLink: ['/user/uikit/input'], skipLocationChange: true },
                    { label: 'Button', icon: 'pi pi-fw pi-mobile', class: 'rotated-icon', routerLink: ['/user/uikit/button'], skipLocationChange: true },
                    { label: 'Table', icon: 'pi pi-fw pi-table', routerLink: ['/user/uikit/table'] },
                    { label: 'List', icon: 'pi pi-fw pi-list', routerLink: ['/user/uikit/list'] },
                    { label: 'Tree', icon: 'pi pi-fw pi-share-alt', routerLink: ['/user/uikit/tree'] },
                    { label: 'Panel', icon: 'pi pi-fw pi-tablet', routerLink: ['/user/uikit/panel'] },
                    { label: 'Overlay', icon: 'pi pi-fw pi-clone', routerLink: ['/user/uikit/overlay'] },
                    { label: 'Media', icon: 'pi pi-fw pi-image', routerLink: ['/user/uikit/media'] },
                    { label: 'Menu', icon: 'pi pi-fw pi-bars', routerLink: ['/user/uikit/menu'] },
                    { label: 'Message', icon: 'pi pi-fw pi-comment', routerLink: ['/user/uikit/message'] },
                    { label: 'File', icon: 'pi pi-fw pi-file', routerLink: ['/user/uikit/file'] },
                    { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/user/uikit/charts'] },
                    { label: 'Timeline', icon: 'pi pi-fw pi-calendar', routerLink: ['/user/uikit/timeline'] },
                    { label: 'Misc', icon: 'pi pi-fw pi-circle', routerLink: ['/user/uikit/misc'] }
                ]
            },
            {
                label: 'Pages',
                visible: this.menuOldView,
                icon: 'pi pi-fw pi-briefcase',
                path: '/pages',
                items: [
                    {
                        label: 'Landing',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        path: '/auth',
                        items: [
                            {
                                label: 'Login',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Crud',
                        icon: 'pi pi-fw pi-pencil',
                        routerLink: ['/user/pages/crud']
                    },
                    {
                        label: 'Not Found',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/user/pages/notfound']
                    },
                    {
                        label: 'Empty',
                        icon: 'pi pi-fw pi-circle-off',
                        routerLink: ['/user/pages/empty']
                    }
                ]
            },
            {
                label: 'Hierarchy',
                visible: this.menuOldView,
                path: '/hierarchy',
                items: [
                    {
                        label: 'Submenu 1',
                        icon: 'pi pi-fw pi-bookmark',
                        path: '/hierarchy/submenu_1',
                        items: [
                            {
                                label: 'Submenu 1.1',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_1/submenu_1_1',
                                items: [
                                    { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 1.2',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_1/submenu_1_2',
                                items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
                            }
                        ]
                    },
                    {
                        label: 'Submenu 2',
                        icon: 'pi pi-fw pi-bookmark',
                        path: '/hierarchy/submenu_2',
                        items: [
                            {
                                label: 'Submenu 2.1',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_2/submenu_2_1',
                                items: [
                                    { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                                    { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
                                ]
                            },
                            {
                                label: 'Submenu 2.2',
                                icon: 'pi pi-fw pi-bookmark',
                                path: '/hierarchy/submenu_2/submenu_2_2',
                                items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
                            }
                        ]
                    }
                ]
            },
            {
                label: 'Get Started',
                visible: this.menuOldView,
                items: [
                    {
                        label: 'Documentation',
                        icon: 'pi pi-fw pi-book',
                        routerLink: ['/user/documentation']
                    },
                    {
                        label: 'View Source',
                        icon: 'pi pi-fw pi-github',
                        url: 'https://github.com/primefaces/sakai-ng',
                        target: '_blank'
                    }
                ]
            }
        ];
    }
}
