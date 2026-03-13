import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { ApiService } from '../../services/api.service';
import { OrderItem, Order } from '../../models/order.model';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  cartItems$: Observable<OrderItem[]>;
  total$: Observable<number>;
  
  customerName: string = '';
  customerEmail: string = '';
  customerPhone: string = '';

  orderPlaced: boolean = false;
  placedOrderId?: number;

  constructor(
    public cartService: CartService,
    private apiService: ApiService
  ) {
    this.cartItems$ = this.cartService.cartItems$;
    this.total$ = this.cartItems$.pipe(
      map(items => items.reduce((sum, current) => sum + ((current.unitPrice! || 0) * current.quantity), 0))
    );
  }

  ngOnInit(): void {
  }

  removeItem(menuItemId: number): void {
    this.cartService.removeFromCart(menuItemId);
  }

  placeOrder(): void {
    const currentItems = this.cartService.getCartItems();
    if (currentItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    if (!this.customerName || !this.customerEmail) {
      alert('Please provide your name and email.');
      return;
    }

    // 1. Create or get customer (simplification for this task: just create new customer every time or assume an ID)
    const newCustomer: Partial<Customer> = {
      name: this.customerName,
      email: this.customerEmail,
      phone: this.customerPhone
    };

    this.apiService.createCustomer(newCustomer).subscribe({
      next: (customer) => {
        // 2. Create Order
        const newOrder: Partial<Order> = {
          customerId: customer.id!,
          orderItems: currentItems.map(item => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            unitPrice: item.unitPrice
          }))
        };

        this.apiService.createOrder(newOrder).subscribe({
          next: (order) => {
            this.placedOrderId = order.id;
            this.orderPlaced = true;
            this.cartService.clearCart();
            alert('Order placed successfully!');
          },
          error: (err) => {
            console.error('Order Error:', err);
            alert('Error creating order: ' + err.message);
          }
        });
      },
      error: (err) => {
        console.error('Customer Error:', err);
        alert('Error registering customer data: ' + err.message);
      }
    });
  }
}
