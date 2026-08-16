/**
 * CodeSense Academy — Discount Types
 */

export interface Discount {
  id: string;
  code: string;
  type: DiscountType;
  value: number;
  min_order_amount: number | null;
  max_discount_amount: number | null;
  applicable_course_ids: string[] | null;
  total_seats: number | null;
  claimed_seats: number;
  usage_limit_per_user: number;
  starts_at: string;
  expires_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type DiscountType = 'PERCENTAGE' | 'FIXED';
