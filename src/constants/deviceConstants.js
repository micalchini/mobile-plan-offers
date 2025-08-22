export const DEVICE_BRANDS = [
  'Apple',
  'Samsung',
  'Google',
  'OnePlus',
  'Huawei',
  'Xiaomi',
  'Sony',
  'LG',
  'Motorola',
  'Nokia'
];

export const PLAN_TYPES = [
  { value: 'basic', label: 'Basic (1-5GB)' },
  { value: 'standard', label: 'Standard (10-20GB)' },
  { value: 'premium', label: 'Premium (30-50GB)' },
  { value: 'unlimited', label: 'Unlimited' },
  { value: 'family', label: 'Family Plan' },
  { value: 'business', label: 'Business Plan' }
];

export const CONTRACT_LENGTHS = [
  { value: '12', label: '12 months' },
  { value: '18', label: '18 months' },
  { value: '24', label: '24 months' },
  { value: '36', label: '36 months' },
  { value: 'monthly', label: 'Month-to-month' },
  { value: 'prepaid', label: 'Prepaid' }
];

export const UPGRADE_CATEGORIES = {
  UPGRADE: 'upgrade',
  SIDEGRADE: 'sidegrade',
  DOWNGRADE: 'downgrade'
};
