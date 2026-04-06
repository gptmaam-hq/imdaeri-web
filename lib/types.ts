export interface Tenant {
  unit: string;
  name: string;
  rent_amount: number;
  due_day: number;
  owner_id: string;
}

export interface TenantCreate {
  unit: string;
  name: string;
  rent_amount: number;
  due_day: number;
}

export interface TenantUpdate {
  name?: string;
  rent_amount?: number;
  due_day?: number;
}

export type PaymentStatus = "정상입금" | "현금수납" | "미확인" | "확인요청";

export interface BankTransaction {
  date: string;
  depositor: string;
  amount: number;
  memo: string;
}

export interface PaymentResult {
  unit: string;
  name: string;
  rent_amount: number;
  status: PaymentStatus;
  transaction: BankTransaction | null;
  note: string;
  confirmed_by_owner: boolean;
  owner_id: string;
}

export interface MonthlySummary {
  year: number;
  month: number;
  owner_id: string;
  total: number;
  matched: number;
  cash: number;
  pending: number;
  details: PaymentResult[];
}
