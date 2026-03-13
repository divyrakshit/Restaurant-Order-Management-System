import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { MenuItem } from '../models/menu-item.model';
import { Order } from '../models/order.model';
import { Customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5184/api';

  constructor(private http: HttpClient) { }

  // Menu Items
  getMenuItems(): Observable<MenuItem[]> {
    return this.http.get<any>(`${this.baseUrl}/menuitems`, { observe: 'response' }).pipe(
      tap(res => {
        console.log('API Raw Response Status:', res.status);
        console.log('API Raw Response Body:', res.body);
      }),
      map(res => {
        // Handle case where .NET wrapped the array in "$values" if ReferenceHandler.Preserve was sneaked back in
        if (res.body && res.body.$values) {
           return res.body.$values as MenuItem[];
        }
        return (res.body || []) as MenuItem[];
      }),
      catchError(error => {
        console.error('Error fetching menu items:', error);
        return throwError(() => error);
      })
    );
  }

  getMenuItem(id: number): Observable<MenuItem> {
    return this.http.get<MenuItem>(`${this.baseUrl}/menuitems/${id}`);
  }

  createMenuItem(item: Partial<MenuItem>): Observable<MenuItem> {
    return this.http.post<MenuItem>(`${this.baseUrl}/menuitems`, item);
  }

  updateMenuItem(id: number, item: MenuItem): Observable<any> {
    return this.http.put(`${this.baseUrl}/menuitems/${id}`, item);
  }

  deleteMenuItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/menuitems/${id}`);
  }

  // Orders
  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders`);
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/orders/${id}`);
  }

  createOrder(order: Partial<Order>): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/orders`, order);
  }

  updateOrderStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/orders/${id}/status`, `"${status}"`, { headers: { 'Content-Type': 'application/json' } });
  }

  // Customers
  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
  }

  getCustomer(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/customers/${id}`);
  }

  createCustomer(customer: Partial<Customer>): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}/customers`, customer);
  }
}
