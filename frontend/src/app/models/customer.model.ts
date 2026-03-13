import { Order } from './order.model';

export interface Customer {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  orders?: Order[];
}
