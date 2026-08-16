/**
 * CodeSense Academy — Commerce Types
 */

export interface CartItem {
  id: string;
  user_id: string;
  course_id: string;
  added_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount_amount: number;
  wallet_credit_used: number;
  total: number;
  currency: string;
  coupon_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  course_id: string;
  price: number;
  discount_amount: number;
}

export interface Invoice {
  id: string;
  order_id: string;
  user_id: string;
  invoice_number: string;
  amount: number;
  currency: string;
  issued_at: string;
  pdf_url: string | null;
}

export type OrderStatus =
  | 'PENDING'
  | 'PAYMENT_PROCESSING'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED'
  | 'CANCELLED';
