import { MenuItem } from './menu-item.model';

export interface OrderItem {
  id?: number;
  orderId?: number;
  menuItemId: number;
  menuItem?: MenuItem;
  quantity: number;
  unitPrice?: number;
}

export interface Order {
  id?: number;
  customerId: number;
  customer?: any;
  orderDate?: Date;
  status?: string;
  totalAmount?: number;
  orderItems: OrderItem[];
}
