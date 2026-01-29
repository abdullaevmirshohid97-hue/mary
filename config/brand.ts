export const brand = {
  name: 'Mary Collection',
  phone: '+998 90 123 45 67',
  email: 'info@marycollection.uz',
  address: 'Tashkent, Uzbekistan',
} as const;

export type Brand = typeof brand;
