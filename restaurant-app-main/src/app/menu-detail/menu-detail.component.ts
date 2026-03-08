import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MenuService } from '../services/menu.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu-detail.component.html',
  styleUrls: ['./menu-detail.component.css']
})
export class MenuDetailComponent {

  selectedItem: any;

  constructor(
    private route: ActivatedRoute,
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.menuService.getMenu().subscribe(menu => {
      this.selectedItem = menu.find(item => item.id === id);
    });

  }

  addToCart() {
    this.cartService.addToCart(this.selectedItem);
    alert("Item added to cart!");
  }

}