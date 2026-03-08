import { Routes } from '@angular/router';

import { MenuListComponent } from './menu-list/menu-list.component';
import { MenuDetailComponent } from './menu-detail/menu-detail.component';
import { CartComponent } from './cart/cart.component';
import { OrderFormComponent } from './order-form/order-form.component';
import { OrderSuccessComponent } from './order-success/order-success.component';

export const routes: Routes = [

  { path: '', redirectTo: 'menu', pathMatch: 'full' },

  { path: 'menu', component: MenuListComponent },

  { path: 'menu/:id', component: MenuDetailComponent },

  { path: 'cart', component: CartComponent },

  { path: 'checkout', component: OrderFormComponent },

  { path: 'success', component: OrderSuccessComponent }

];