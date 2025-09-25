
import { Service, Testimonial, FAQItem, Therapist } from './types';

export const SERVICES: Service[] = [
  {
    id: 1,
    name: 'Swedish Massage',
    description: 'A gentle full-body massage that’s great for people who are new to massage, have a lot of tension, or are sensitive to touch.',
    price: 60,
    duration: 60,
    imageUrl: 'https://picsum.photos/seed/swedish/400/300',
  },
  {
    id: 2,
    name: 'Deep Tissue Massage',
    description: 'Uses more pressure than a Swedish massage. It’s a good option if you have chronic muscle problems, such as soreness, injury, or imbalance.',
    price: 80,
    duration: 60,
    imageUrl: 'https://picsum.photos/seed/deep/400/300',
  },
  {
    id: 3,
    name: 'Aromatherapy Massage',
    description: 'Combines soft, gentle pressure with the use of essential oils. Your massage therapist will usually decide which essential oils to use.',
    price: 75,
    duration: 60,
    imageUrl: 'https://picsum.photos/seed/aroma/400/300',
  },
  {
    id: 4,
    name: 'Hot Stone Massage',
    description: 'Best for people who have muscle pain and tension or who simply want to relax. This type of therapeutic massage is similar to a Swedish massage.',
    price: 90,
    duration: 75,
    imageUrl: 'https://picsum.photos/seed/hotstone/400/300',
  },
    {
    id: 5,
    name: 'Sports Massage',
    description: 'A good option if you have a repetitive use injury to a muscle, such as what you may get from playing a sport. Also good if you’re prone to injuries.',
    price: 85,
    duration: 60,
    imageUrl: 'https://picsum.photos/seed/sports/400/300',
  },
  {
    id: 6,
    name: 'Couples Massage',
    description: 'Enjoy a relaxing massage experience with a partner or friend in the comfort of your home. Two therapists will perform the service simultaneously.',
    price: 150,
    duration: 60,
    imageUrl: 'https://picsum.photos/seed/couples/400/300',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Jessica L.',
    review: 'Absolutely phenomenal experience! The therapist was professional, punctual, and gave one of the best deep tissue massages I have ever had. I feel rejuvenated.',
    imageUrl: 'https://picsum.photos/seed/person1/100/100',
  },
  {
    id: 2,
    name: 'David M.',
    review: 'Booking was so simple and convenient. The aromatherapy massage was incredibly relaxing, and having it at home made all the difference. Highly recommend!',
    imageUrl: 'https://picsum.photos/seed/person2/100/100',
  },
  {
    id: 3,
    name: 'Sarah K.',
    review: 'The couples massage was a perfect anniversary gift. Both therapists were amazing, and the whole setup was seamless. We will definitely be booking again.',
    imageUrl: 'https://picsum.photos/seed/person3/100/100',
  },
];

export const GALLERY_IMAGES: string[] = [
    'https://picsum.photos/seed/gallery1/600/400',
    'https://picsum.photos/seed/gallery2/600/400',
    'https://picsum.photos/seed/gallery3/600/400',
    'https://picsum.photos/seed/gallery4/600/400',
    'https://picsum.photos/seed/gallery5/600/400',
    'https://picsum.photos/seed/gallery6/600/400',
];

export const FAQS: FAQItem[] = [
    {
        question: "What do I need to prepare for my at-home massage?",
        answer: "Please ensure you have a quiet, private space large enough for a massage table (approx. 6x10 feet). Our therapists bring everything else, including the table, fresh linens, oils, and music."
    },
    {
        question: "How do I pay for my service?",
        answer: "We offer several payment options for your convenience. You can pay via M-Pesa, PayPal at the time of booking, or choose Cash on Delivery to pay your therapist directly after the service."
    },
    {
        question: "Can I choose my massage therapist?",
        answer: "While we cannot guarantee a specific therapist for every booking due to scheduling, you can add a note with your preference in the booking form, and we will do our best to accommodate your request."
    },
    {
        question: "What is your cancellation policy?",
        answer: "We understand that plans can change. We kindly ask for at least 24 hours notice for any cancellations or rescheduling. Cancellations made within 24 hours of the appointment may be subject to a fee."
    }
];

export const THERAPISTS: Therapist[] = [
    {
        id: 1,
        name: "Elena V.",
        specialty: "Deep Tissue & Sports Massage",
        bio: "With over 10 years of experience, Elena specializes in alleviating chronic pain and improving athletic performance through targeted massage techniques.",
        imageUrl: "https://picsum.photos/seed/therapist1/300/300"
    },
    {
        id: 2,
        name: "Marcus T.",
        specialty: "Swedish & Aromatherapy",
        bio: "Marcus combines calming Swedish massage strokes with the healing properties of essential oils to create a deeply relaxing and restorative experience.",
        imageUrl: "https://picsum.photos/seed/therapist2/300/300"
    },
    {
        id: 3,
        name: "Chloe J.",
        specialty: "Hot Stone & Prenatal Massage",
        bio: "Chloe is an expert in using heat therapy to melt away tension and provides safe, nurturing support for mothers-to-be.",
        imageUrl: "https://picsum.photos/seed/therapist3/300/300"
    }
];
