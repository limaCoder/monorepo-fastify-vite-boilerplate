import { payments } from './payments';
import { users, sessions, accounts, verifications } from './auth-schema';
import { examples } from './examples';

const schema = {
  users: users,
  payments: payments,
  sessions: sessions,
  accounts: accounts,
  verifications: verifications,
  examples: examples,
};

export { schema, users, payments, sessions, accounts, verifications, examples };
