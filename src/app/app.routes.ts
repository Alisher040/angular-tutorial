import { Routes } from '@angular/router';
import { Users } from './routes/users/users';
import { NotFound } from './routes/not-found/not-found';
import { Admin } from './routes/admin/admin';
import { UserDetails } from './routes/user-details/user-details';
import { UsersChild } from './routes/users-child/users-child';
import { UsersChildSecond } from './routes/users-child-second/users-child-second';
import { Login } from './login/login';

export const routes: Routes = [
    {
        path: '',
        component: Users
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'users',
        component: Users,
        children: [
            {
                path: 'child',
                component: UsersChild
            },
            {
                path: 'users-child-second',
                component: UsersChildSecond
            }
        ]
    },
    {
        path: 'users/:id',
        component: UserDetails
    },
    {
        path: 'admin',
        loadComponent: () =>
        import('./routes/admin/admin')
        .then(m => m.Admin)
    },
    {
        path: '**',
        component: NotFound
    }
];
