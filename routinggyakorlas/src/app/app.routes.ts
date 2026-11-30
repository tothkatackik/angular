import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { ProfileComponent } from './pages/loggedin/profile/profile.component';
import { DetailsComponent } from './pages/loggedin/details/details.component';
import { authGuardGuard } from './guards/auth-guard-guard';
import { NotfoundComponent } from './pages/notfound/notfound.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'admin',
        canActivate: [authGuardGuard],
        children: [
            {
                path: 'profile',
                component: ProfileComponent
            },
            {
                path: 'details/:id',
                component: DetailsComponent
            }
        ]
    },
    {
        path: '**',
        component: NotfoundComponent
    }
];
