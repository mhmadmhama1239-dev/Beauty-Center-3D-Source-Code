export type Language = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface Service {
  id: number;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  label: LocalizedText;
}

export interface Testimonial {
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
}

export interface BeautyCenterConfig {
  brandName: string;
  brandSubtitle: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
  defaultLanguage: Language;
}
