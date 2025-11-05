export interface Prestation {
  id: string;
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  icon: string;
  price?: string;
  duration?: string;
  image: string;
}

export interface Realisation {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  images: string[];
  date: string;
  client?: string;
  surface?: string;
  budget?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  image?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
