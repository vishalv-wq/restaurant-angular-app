import { Injectable } from '@angular/core';

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: MenuItem[] = [];

  addToCart(item: MenuItem) {
    this.items.push(item);
  }

  getItems() {
    return this.items;
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  clearCart() {
    this.items = [];
  }

  getCount() {
    return this.items.length;
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

}