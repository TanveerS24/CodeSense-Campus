/**
 * CodeSense Academy — Payment Types
 */

export interface Payment {
  id: string;
  order_id: string;
  user_id: string;
  provider: PaymentProvider;
  provider_payment_id: string;
  provider_order_id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: string | null;
  failure_reason: string | null;
  refund_amount: number;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface Refund {
  id: string;
  payment_id: string;
  order_id: string;
  user_id: string;
  amount: number;
  currency: string;
  reason: string;
  status: RefundStatus;
  provider_refund_id: string | null;
  initiated_by: string;
  created_at: string;
  completed_at: string | null;
}

export type PaymentProvider = 'RAZORPAY';
export type PaymentStatus = 'CREATED' | 'AUTHORIZED' | 'CAPTURED' | 'FAILED' | 'REFUNDED';
export type RefundStatus = 'PENDING' | 'PROCESSED' | 'FAILED';
