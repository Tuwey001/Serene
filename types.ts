
export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  review: string;
  imageUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Therapist {
    id: number;
    name: string;
    specialty: string;
    bio: string;
    imageUrl: string;
}

export interface BookingDetails {
  fullName: string;
  phone: string;
  serviceId: string;
  bookingDate: string;
  bookingTime: string;
  address: string;
  notes: string;
  paymentMethod: 'mpesa' | 'paypal' | 'cash';
}
