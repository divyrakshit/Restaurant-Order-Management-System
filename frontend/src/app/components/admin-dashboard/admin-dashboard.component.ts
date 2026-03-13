import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { MenuItem } from '../../models/menu-item.model';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  private menuItemsSubject = new BehaviorSubject<MenuItem[]>([]);
  public menuItems$ = this.menuItemsSubject.asObservable();

  private ordersSubject = new BehaviorSubject<Order[]>([]);
  public orders$ = this.ordersSubject.asObservable();

  activeTab: 'menu' | 'orders' = 'menu';

  newItem: Partial<MenuItem> = { name: '', category: '', price: 0 };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadMenuItems();
    this.loadOrders();
  }

  loadMenuItems(): void {
    this.apiService.getMenuItems().subscribe(items => this.menuItemsSubject.next(items || []));
  }

  loadOrders(): void {
    this.apiService.getOrders().subscribe(orders => this.ordersSubject.next(orders || []));
  }

  addMenuItem(): void {
    if (!this.newItem.name || !this.newItem.price) return;
    this.apiService.createMenuItem(this.newItem).subscribe(() => {
      this.loadMenuItems();
      this.newItem = { name: '', category: '', price: 0 };
    });
  }

  deleteMenuItem(id: number): void {
    this.apiService.deleteMenuItem(id).subscribe(() => this.loadMenuItems());
  }

  updateOrderStatus(orderId: number, status: string): void {
    this.apiService.updateOrderStatus(orderId, status).subscribe(() => this.loadOrders());
  }
}
