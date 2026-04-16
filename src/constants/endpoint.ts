export const ENDPOINTS: Record<string, Record<string, string>> = {
  Singapore: {
    Retail:    'https://staging.moneymaxservices.com/api/payment/dbs/callback/dummy/notifyCN',
    Customer:  'https://staging.moneymaxservices.com/api/payment/dbs/callback/dummy/max/notifyCN',
  },
  Malaysia: {
    'OCBC ICN':    'https://mystaging.moneymaxservices.com/api/payment/ocbc/callback/dummy/notifyCN',
  },
};