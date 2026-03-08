import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MenuService, MenuItem } from '../services/menu.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.css']
})
export class MenuListComponent implements OnInit {

  menu: MenuItem[] = [];

  constructor(
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.menuService.getMenu().subscribe(data => {
      this.menu = data;
    });
  }

  addToCart(item: MenuItem) {
    this.cartService.addToCart(item);
    alert('Item added to cart');
  }

}