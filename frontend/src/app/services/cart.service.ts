import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MenuItem } from '../models/menu-item.model';
import { OrderItem } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<OrderItem[]>([]);
  cartItems$: Observable<OrderItem[]> = this.cartItems.asObservable();

  getCartItems(): OrderItem[] {
    return this.cartItems.getValue();
  }

  addToCart(menuItem: MenuItem) {
    const currentItems = this.cartItems.getValue();
    const existingItem = currentItems.find(i => i.menuItemId === menuItem.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      currentItems.push({
        menuItemId: menuItem.id!,
        menuItem: menuItem,
        quantity: 1,
        unitPrice: menuItem.price
      });
    }

    this.cartItems.next([...currentItems]);
  }

  removeFromCart(menuItemId: number) {
    let currentItems = this.cartItems.getValue();
    currentItems = currentItems.filter(i => i.menuItemId !== menuItemId);
    this.cartItems.next(currentItems);
  }

  clearCart() {
    this.cartItems.next([]);
  }

  getTotal(): number {
    return this.cartItems.getValue().reduce((total, item) => total + ((item.unitPrice || 0) * item.quantity), 0);
  }
}
