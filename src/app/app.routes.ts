import { Routes } from '@angular/router';
import { Users } from './routes/users/users';
import { NotFound } from './routes/not-found/not-found';
import { Admin } from './routes/admin/admin';
import { UserDetails } from './routes/user-details/user-details';

export const routes: Routes = [
    {
        path: '',
        component: Users
    },
    {
        path: 'users',
        component: Users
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
