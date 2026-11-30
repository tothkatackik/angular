import { Routes } from '@angular/router';
import { App } from './app';
import { BeszurasComponent } from './beszuras/beszuras.component';
import { TablazatComponent } from './tablazat/tablazat.component';

export const routes: Routes = [
    {
        path: "", 
        component: TablazatComponent
    },
    {
        path: "beszuras",
        component: BeszurasComponent
    }
];
