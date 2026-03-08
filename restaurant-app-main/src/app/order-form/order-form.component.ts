import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent {

  order = {
    name: '',
    email: '',
    address: '',
    payment: 'Cash on Delivery'
  };

  constructor(private cartService: CartService, private router: Router) {}

 placeOrder(){

if(!this.order.name || !this.order.email || !this.order.address){
alert("Please fill all fields!");
return;
}

this.cartService.clearCart();

this.router.navigate(['/success']);

}
}
