import { InferSelectModel, InferInsertModel } from 'drizzle-orm';

import { payments } from '../schema/payments';
import { users, sessions, accounts, verifications } from '../schema/auth-schema';
import { examples } from '../schema/examples';

export type User = InferSelectModel<typeof users>;
export type Payment = InferSelectModel<typeof payments>;
export type Example = InferSelectModel<typeof examples>;
export type Session = InferSelectModel<typeof sessions>;
export type Account = InferSelectModel<typeof accounts>;
export type Verification = InferSelectModel<typeof verifications>;

export type NewUser = InferInsertModel<typeof users>;
export type NewPayment = InferInsertModel<typeof payments>;
export type NewExample = InferInsertModel<typeof examples>;
export interface PaymentWithUser extends Payment {
  user?: User;
}

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'credit_card' | 'pix';
export type PaymentGateway = 'stripe' | 'mercadopago';
