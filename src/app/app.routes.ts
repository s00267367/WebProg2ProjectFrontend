import { Routes } from '@angular/router';
import { DishList } from './features/dishes/pages/dish-list/dish-list';
import { DishForm } from './features/dishes/pages/dish-form/dish-form';
import { DishDetails } from './features/dishes/pages/dish-details/dish-details';
import { authGuard } from './core/auth/auth-guard';
import { Register } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dishes',
    pathMatch: 'full'
  },
  {
    path: 'dishes',
    component: DishList
  },
  {
    path: 'dishes/new',
    component: DishForm, canActivate: [authGuard]
  },
  {
    path: 'dishes/:id',
    component: DishDetails
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'dishes/:id/edit',
    component: DishForm, canActivate: [authGuard]
  }
];
