export type Locale = 'uz' | 'ru' | 'en';

export interface PageProps {
  params: Promise<{ locale: Locale }>;
}
