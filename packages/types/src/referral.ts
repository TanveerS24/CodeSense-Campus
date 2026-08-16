/**
 * CodeSense Academy — Referral & Wallet Types
 */

export interface Referral {
  id: string;
  referrer_id: string;
  referred_id: string;
  referral_code: string;
  status: ReferralStatus;
  qualifying_order_id: string | null;
  qualifying_amount: number | null;
  reward_amount: number | null;
  reward_percentage: number;
  created_at: string;
  qualified_at: string | null;
  rewarded_at: string | null;
}

export interface ReferralCode {
  code: string;
  user_id: string;
  referral_link: string;
  total_referrals: number;
  successful_referrals: number;
  total_earned: number;
  created_at: string;
}

export interface WalletBalance {
  user_id: string;
  balance: number;
  currency: string;
  last_updated: string;
}

export interface WalletTransaction {
  id: string;
  user_id: string;
  type: WalletTransactionType;
  amount: number;
  balance_after: number;
  currency: string;
  description: string;
  reference_type: string | null;
  reference_id: string | null;
  created_at: string;
}

export type ReferralStatus = 'PENDING' | 'QUALIFIED' | 'REWARDED' | 'REVERSED';
export type WalletTransactionType = 'CREDIT' | 'DEBIT' | 'REVERSAL';
