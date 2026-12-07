import { Routes } from '@angular/router';
import { MegjelenitComponent } from './components/megjelenit/megjelenit.component';
import { ModositComponent } from './components/modosit/modosit.component';

export const routes: Routes = [
    {
        path: "megjelenit",
        component: MegjelenitComponent
    },
    {
        path: "modosit",
        component: ModositComponent
    },
    {
        path: "modosit/:id",
        component: ModositComponent
    },
    {
        path: "**",
        redirectTo: "megjelenit"
    }
];
