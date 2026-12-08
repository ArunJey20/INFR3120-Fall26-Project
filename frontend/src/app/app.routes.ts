import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Register } from './register/register';
import { AddShift } from './add-shift/add-shift';
import { ShiftHistory } from './shift-history/shift-history';
import { EditShift } from './edit-shift/edit-shift';

// Sets the routes for the website
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'add-shift', component: AddShift },
    { path: 'shift-history', component: ShiftHistory },
    { path: 'edit-shift/:id', component: EditShift }
];