export type ServiceCategory =
  | 'Hair & Spa'
  | 'Skin & Threading'
  | 'Pedicure & Body'
  | 'Bridal & Makeup'
  | 'Family & Grooming';

export interface SalonImage {
  src: string;
  alt: string;
  caption: string;
  source: 'Google Maps' | 'Pexels Sample';
  sampleImage: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  priceLabel: string;
  priceValue: number;
  isPricePlaceholder: boolean;
  image: string;
  alt: string;
  sampleImage: boolean;
  popular?: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  priceLabel: string;
  isPlaceholder: boolean;
  includes: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  reviewNote: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  text: string;
  servicesMentioned: string[];
  ownerReply?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  sampleImage: boolean;
  isPlaceholderCaption: boolean;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface BookingRecord {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  services: string[];
  stylist: string;
  date: string;
  timeSlot: string;
  serviceMode: 'In-Salon' | 'Home Service (Bridal/Event)';
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'Demo Paid' | 'Pay at Salon';
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export const salonData = {
  brand: {
    name: 'Royal Vision Salon',
    shortName: 'Royal Vision',
    monogram: 'RV',
    tagline: 'Fusion of Professionals — A Family Saloon',
    rating: 4.9,
    reviewCount: 51,
    ratingBreakdown: '47 five-star · 3 four-star · 1 one-star on Google Maps',
    heroHeadline: 'Unhurried Care. Royal Craft.',
    heroDescription:
      'A 4.9-star family beauty parlour & bridal studio in Suchitra, Hyderabad. Known by neighbours for patient stylists, skin-type facials, rose-petal spa pedicures, and South Indian bridal hair & makeup.',
    aboutStory:
      'Located in Pipeline Colony, Suchitra, Royal Vision Salon brings together experienced, down-to-earth professionals under one welcoming roof for women, men, kids, and brides-to-be. Whether you arrive near closing time for a quick haircut and waxing or book our team for wedding-morning home services, every visit is unhurried and personal.',
  },

  contact: {
    address:
      'Pipeline Colony, Suchitra, Praga Tools Colony, Jeedimetla, Hyderabad, Telangana 500067',
    plusCode: 'GF7F+8J Hyderabad, Telangana',
    phoneDisplay: '099085 48883',
    phoneHref: 'tel:+919908548883',
    whatsappNumber: '919908548883',
    whatsappDisplay: '+91 99085 48883 (Confirm via WhatsApp)',
    emailPlaceholder: 'hello@royalvisionsalon.example (Replace with salon email)',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Royal%20Vision%20Salon&query_place_id=ChIJidY383iRyzsRwaUWdWxwdYE',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Royal+Vision+Salon+Suchitra+Hyderabad&output=embed',
    socials: {
      instagramHandle: '@royalvisionsalon_hyd (Placeholder — update with real handle)',
      instagramUrl: 'https://www.instagram.com/',
      facebookLabel: 'Royal Vision Salon Hyderabad (Placeholder — update with real page)',
      facebookUrl: 'https://www.facebook.com/',
    },
    amenities: [
      'Good for Kids & Families',
      'Restroom Available',
      'Debit & Credit Cards Accepted',
      'Google Pay & NFC Mobile Payments',
      'Home Services for Wedding Makeup & Hairdos',
    ],
    accessibilityNote:
      'Located in a commercial complex on Pipeline Colony main road (adjacent to OM Medical & General and Cafe Rajkamal). Please call 099085 48883 ahead for entrance assistance if needed.',
  },

  hours: [
    { day: 'Monday', time: '9:00 AM – 9:00 PM' },
    { day: 'Tuesday', time: '9:00 AM – 9:00 PM' },
    { day: 'Wednesday', time: '9:00 AM – 9:00 PM' },
    { day: 'Thursday', time: '9:00 AM – 9:00 PM' },
    { day: 'Friday', time: '9:00 AM – 9:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 9:00 PM' },
  ],

  categories: [
    'Hair & Spa',
    'Skin & Threading',
    'Pedicure & Body',
    'Bridal & Makeup',
    'Family & Grooming',
  ] as ServiceCategory[],

  services: [
    {
      id: 'srv-bridal-braids',
      name: 'South Indian Bridal Floral Braid & Gajra',
      category: 'Bridal & Makeup',
      description:
        'Signature festive & wedding braided hairdos adorned with fresh white jasmine (gajra), pink orchids, and pearl accents.',
      duration: '60 – 90 mins (Est.)',
      priceLabel: 'Starting from ₹1,800 (Editable)',
      priceValue: 1800,
      isPricePlaceholder: true,
      image: '/images/royal-vision-bridal-braid-orchids-01.jpg',
      alt: 'South Indian bridal braided hairstyle with pink orchids and pearls at Royal Vision Salon',
      sampleImage: false,
      popular: true,
    },
    {
      id: 'srv-bridal-makeup',
      name: 'Bridal & Wedding Makeup (In-Salon or Home)',
      category: 'Bridal & Makeup',
      description:
        'Complete wedding makeup & hairdo session tailored to your ceremony lighting and outfit. Available in-salon or via home service.',
      duration: '120 – 180 mins (Est.)',
      priceLabel: 'Starting from ₹6,500 (Editable)',
      priceValue: 6500,
      isPricePlaceholder: true,
      image: '/images/royal-vision-sample-bridal-makeup-01.jpg',
      alt: 'Indian bridal makeup look with traditional jewelry (sample service image)',
      sampleImage: true,
      popular: true,
    },
    {
      id: 'srv-haircut-ucut',
      name: 'Signature Haircut & U-Cut Styling',
      category: 'Hair & Spa',
      description:
        'Precision haircuts including U-cut, layers, and trims done with patience and attention to detail—never rushed.',
      duration: '45 mins (Est.)',
      priceLabel: 'Starting from ₹400 (Editable)',
      priceValue: 400,
      isPricePlaceholder: true,
      image: '/images/royal-vision-styling-floor-01.jpg',
      alt: 'Main hair styling floor with hydraulic chairs and full-length mirrors at Royal Vision Salon',
      sampleImage: false,
      popular: true,
    },
    {
      id: 'srv-blowdry',
      name: 'Shampoo, Conditioning & Blowout',
      category: 'Hair & Spa',
      description:
        'Nourishing hair wash followed by smooth round-brush blow-drying for soft volume and lasting shine.',
      duration: '45 mins (Est.)',
      priceLabel: 'Starting from ₹550 (Editable)',
      priceValue: 550,
      isPricePlaceholder: true,
      image: '/images/royal-vision-hair-blowdry-01.jpg',
      alt: 'Hair blow-dry and round-brush styling at Royal Vision Salon',
      sampleImage: false,
    },
    {
      id: 'srv-hair-spa',
      name: 'Rejuvenating Hair Spa',
      category: 'Hair & Spa',
      description:
        'Deep conditioning scalp & strand ritual praised by clients as soothing and reasonably priced.',
      duration: '60 mins (Est.)',
      priceLabel: 'Starting from ₹900 (Editable)',
      priceValue: 900,
      isPricePlaceholder: true,
      image: '/images/royal-vision-sample-hair-spa-01.jpg',
      alt: 'Hair spa wash and conditioning treatment (sample service image)',
      sampleImage: true,
      popular: true,
    },
    {
      id: 'srv-custom-facial',
      name: 'Skin-Type Customized Facial',
      category: 'Skin & Threading',
      description:
        'Personalized facial session where our specialists recommend formulas matched to your exact skin type for a healthy glow.',
      duration: '60 mins (Est.)',
      priceLabel: 'Starting from ₹1,200 (Editable)',
      priceValue: 1200,
      isPricePlaceholder: true,
      image: '/images/royal-vision-sample-facial-01.jpg',
      alt: 'Aesthetician performing a customized facial treatment (sample service image)',
      sampleImage: true,
      popular: true,
    },
    {
      id: 'srv-threading',
      name: 'Eyebrow Shaping & Hair Threading',
      category: 'Skin & Threading',
      description:
        'Gentle, precise eyebrow shaping and facial hair threading for clean, natural arches.',
      duration: '15 – 20 mins (Est.)',
      priceLabel: 'Starting from ₹80 (Editable)',
      priceValue: 80,
      isPricePlaceholder: true,
      image: '/images/royal-vision-sample-eyebrow-threading-01.jpg',
      alt: 'Precision eyebrow shaping and threading in salon (sample service image)',
      sampleImage: true,
    },
    {
      id: 'srv-pedicure-spa',
      name: 'Rose-Petal Luxury Spa Pedicure',
      category: 'Pedicure & Body',
      description:
        'Relax in our leather pedicure spa chairs with a warm rose-petal foot soak, exfoliation, nail care, and calming massage.',
      duration: '50 mins (Est.)',
      priceLabel: 'Starting from ₹750 (Editable)',
      priceValue: 750,
      isPricePlaceholder: true,
      image: '/images/royal-vision-pedicure-spa-01.jpg',
      alt: 'Royal Vision Salon leather pedicure spa chair with floating rose petals',
      sampleImage: false,
      popular: true,
    },
    {
      id: 'srv-waxing-massage',
      name: 'Quick Hygienic Waxing & Relaxing Massage',
      category: 'Pedicure & Body',
      description:
        'Fast, gentle waxing and soothing head/shoulder or foot massage delivered by attentive staff.',
      duration: '30 – 45 mins (Est.)',
      priceLabel: 'Starting from ₹450 (Editable)',
      priceValue: 450,
      isPricePlaceholder: true,
      image: '/images/royal-vision-pedicure-wash-station-01.jpg',
      alt: 'Pedicure and hair wash spa area inside Royal Vision Salon',
      sampleImage: false,
    },
    {
      id: 'srv-family-grooming',
      name: "Men's & Kids' Precision Haircut",
      category: 'Family & Grooming',
      description:
        'Clean, comfortable haircuts for men and kids in a welcoming family salon environment ("Good for kids").',
      duration: '30 mins (Est.)',
      priceLabel: 'Starting from ₹250 (Editable)',
      priceValue: 250,
      isPricePlaceholder: true,
      image: '/images/royal-vision-sample-mens-haircut-01.jpg',
      alt: "Men's precision scissor haircut at salon (sample service image)",
      sampleImage: true,
    },
  ] as ServiceItem[],

  packages: [
    {
      id: 'pkg-bridal',
      name: 'Royal Bridal Package (Placeholder)',
      badge: 'Bridal & Home Service',
      subtitle: 'Customizable wedding-day hair, floral gajra braid & bridal makeup',
      priceLabel: 'Custom Quote / Starting ₹8,500 (Edit)',
      isPlaceholder: true,
      includes: [
        'Pre-event skin-type facial consultation',
        'Wedding makeup & South Indian floral hairdo',
        'Option for home service by Jyothi & Gayatri (subject to availability)',
      ],
    },
    {
      id: 'pkg-party',
      name: 'Festive & Party Glow Combo (Placeholder)',
      badge: 'Most Requested',
      subtitle: 'Ideal for family functions, receptions & festive evenings',
      priceLabel: 'Starting ₹2,400 (Edit)',
      isPlaceholder: true,
      includes: [
        'Customized glow facial + eyebrow threading',
        'Shampoo, conditioning & round-brush blowout',
        'Rose-petal spa pedicure upgrade option',
      ],
    },
    {
      id: 'pkg-family',
      name: 'Family & Groom Refresh (Placeholder)',
      badge: 'Family Saloon',
      subtitle: 'Grooming & relaxation for men, women, and kids together',
      priceLabel: 'Starting ₹1,500 (Edit)',
      isPlaceholder: true,
      includes: [
        'Precision haircut & hair spa conditioning',
        'Relaxing scalp or foot massage',
        'Kid-friendly, patient styling session',
      ],
    },
  ] as PackageItem[],

  team: [
    {
      id: 'staff-jyothi',
      name: 'Jyothi',
      initials: 'J',
      specialty: 'Senior Stylist · Bridal Makeup & Wedding Hairdos',
      reviewNote:
        'Praised by regulars for exceptional patience, handling every detail calmly, and wedding home services.',
    },
    {
      id: 'staff-gayatri',
      name: 'Gayatri',
      initials: 'G',
      specialty: 'Facials · Haircuts · Bridal Home Services',
      reviewNote:
        'Known as polite and down-to-earth; highly recommended by clients for facials, flattering haircuts, and wedding hairdos.',
    },
    {
      id: 'staff-pavni',
      name: 'Pavni',
      initials: 'P',
      specialty: 'Skin Care & Customized Facials · Threading',
      reviewNote:
        'Recognized for recommending the exact facial treatment suited to each client’s skin type.',
    },
    {
      id: 'staff-bhanu',
      name: 'Bhanu',
      initials: 'B',
      specialty: 'Haircuts · Blowouts · Skin Care',
      reviewNote:
        'Appreciated for warm hospitality, blowouts, shampoo & conditioning, and attentive service.',
    },
    {
      id: 'staff-nikitha',
      name: 'Nikitha',
      initials: 'N',
      specialty: 'Facial & Skin Care Specialist',
      reviewNote:
        'Commended by customers for taking utmost care during relaxing facial sessions.',
    },
  ] as TeamMember[],

  reviews: [
    {
      id: 'rev-1',
      author: 'Dugyala Ashritha',
      rating: 5,
      dateLabel: '2 years ago · Google Review',
      text: 'I went to get my hair cut done here during closing time and I was extremely impressed with the patience and attention to detail by the hair dresser. I dint see any signs of impatience nor did I notice any rush... While I was waiting to get my hair cut I also got waxing done and the staff here were very quick and had great attitude.',
      servicesMentioned: ['Hair cut', 'Waxing'],
      ownerReply: 'Thank you mam',
    },
    {
      id: 'rev-2',
      author: 'priyanka ray',
      rating: 5,
      dateLabel: '1 year ago · Google Review',
      text: 'This was a last miniute decision as I wanted to get a quick facial done and I was super impressed. Pavni did a great job and recommended the facial type based on my skin type. I am happy with the results and will again visit them for a different service.',
      servicesMentioned: ['Hair threading', 'Facials'],
    },
    {
      id: 'rev-3',
      author: 'Mounica Reddy',
      rating: 5,
      dateLabel: '2 years ago · Google Review',
      text: 'Jyoti and Gayatri provided good home services for makeup and hair dos for wedding. Will definitely hire them again.',
      servicesMentioned: ['Home services', 'Wedding makeup', 'Hair dos'],
      ownerReply: 'Thank you for sharing your review with us',
    },
    {
      id: 'rev-4',
      author: 'Sheetal Kumari',
      rating: 5,
      dateLabel: '2 years ago · Google Review',
      text: 'Best service by all team members . I did makeup hairstyles it was awesome and hair spa is too good and reasonable.',
      servicesMentioned: ['Makeup', 'Hairstyles', 'Hair spa'],
      ownerReply: 'TQ MAM',
    },
    {
      id: 'rev-5',
      author: 'neeraja vodyala',
      rating: 5,
      dateLabel: '2 years ago · Google Review',
      text: 'The service at the royal vision parlour is extremely superb. We regularly go to them Jyothi garu has an exceptional patience and handles everytging. Highly recommended.',
      servicesMentioned: ['Shampoo & conditioning', 'Eyebrow shaping', 'Pedicure', 'Waxing', 'Massage'],
    },
    {
      id: 'rev-6',
      author: 'Sanjana Erravelli',
      rating: 5,
      dateLabel: '1 year ago · Google Review',
      text: 'My mom and I went here for a pedicure and facial, the service was excellent, and the staff were incredibly patient.',
      servicesMentioned: ['Pedicure', 'Facial'],
    },
    {
      id: 'rev-7',
      author: 'Deepthi Konda',
      rating: 5,
      dateLabel: '3 years ago · Google Review',
      text: 'An amazing salon Gayatri and bhanu are very polite and down to earth recently had hair cut which was looking so good on me and i always book appointment with Gayatri for her service very satisfied.',
      servicesMentioned: ['Hair cut', 'Blowouts', 'Skin care'],
    },
    {
      id: 'rev-8',
      author: 'Uma Kumari',
      rating: 5,
      dateLabel: '4 years ago · Google Review',
      text: 'I felt extremely good of the services. I had my facial session with nikitha she took me with the utmost care and I absolutely loved her service..!!!',
      servicesMentioned: ['Facial'],
      ownerReply: 'Thank you',
    },
    {
      id: 'rev-9',
      author: 'meenakshi arvind',
      rating: 5,
      dateLabel: '3 years ago · Google Review',
      text: 'Great service of facial was given by Gayathri it was a very good service provided by her she is very down to earth. Highly recommendable for facials by Gayathri.',
      servicesMentioned: ['Facial'],
      ownerReply: 'Thanks for sharing your rating with us. many thanks for the 5-star rating.',
    },
  ] as ReviewItem[],

  gallery: [
    {
      src: '/images/royal-vision-bridal-braid-orchids-01.jpg',
      alt: 'Bridal braided hairdo with pink orchids and pearls',
      caption: 'Bridal Orchid & Pearl Braid',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-bridal-braid-gajra-01.jpg',
      alt: 'South Indian bridal hairdo with fresh white jasmine gajra',
      caption: 'Classic Jasmine Gajra Hairdo',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-pedicure-spa-01.jpg',
      alt: 'Black leather pedicure spa chair with rose petals',
      caption: 'Rose-Petal Spa Pedicure',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-hair-blowdry-01.jpg',
      alt: 'Hair blow-dry and round-brush styling',
      caption: 'Blowout & Styling Session',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-lounge-mandala-01.jpg',
      alt: 'Royal Vision Salon waiting lounge with crimson and gold mandala wall',
      caption: 'Crimson & Gold Lounge',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-styling-floor-01.jpg',
      alt: 'Main styling floor with mirrors and chairs',
      caption: 'Main Styling Floor',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-pedicure-wash-station-01.jpg',
      alt: 'Pedicure and hair wash station',
      caption: 'Pedicure & Wash Suite',
      source: 'Google Maps',
      sampleImage: false,
    },
    {
      src: '/images/royal-vision-product-shelves-01.jpg',
      alt: 'Illuminated hair and skin care display shelves',
      caption: 'Curated Salon Care Products',
      source: 'Google Maps',
      sampleImage: false,
    },
  ] as SalonImage[],

  instagramFeed: [
    {
      id: 'ig-1',
      image: '/images/royal-vision-bridal-braid-orchids-01.jpg',
      alt: 'Bridal hairdo with pink orchids and pearls at Royal Vision Salon',
      caption: 'Fresh orchids & pearl pins for today’s bridal morning. (Sample caption — edit handle)',
      sampleImage: false,
      isPlaceholderCaption: true,
    },
    {
      id: 'ig-2',
      image: '/images/royal-vision-pedicure-spa-01.jpg',
      alt: 'Rose petal pedicure foot bath at Royal Vision Salon',
      caption: 'Unwind with a warm rose-petal spa pedicure in Suchitra. (Sample caption)',
      sampleImage: false,
      isPlaceholderCaption: true,
    },
    {
      id: 'ig-3',
      image: '/images/royal-vision-bridal-braid-gajra-01.jpg',
      alt: 'Traditional jasmine gajra braid at Royal Vision Salon',
      caption: 'Timeless jasmine gajra braids crafted with patience. (Sample caption)',
      sampleImage: false,
      isPlaceholderCaption: true,
    },
    {
      id: 'ig-4',
      image: '/images/royal-vision-mandala-wall-01.jpg',
      alt: 'Royal Vision Salon crimson and gold mandala wall',
      caption: 'Our signature crimson & gold lounge awaits your family visit. (Sample caption)',
      sampleImage: false,
      isPlaceholderCaption: true,
    },
  ] as InstagramPost[],

  faqs: [
    {
      id: 'faq-1',
      question: 'Do you offer home services for weddings and bridal makeup?',
      answer:
        'Yes! Customers on Google Maps specifically praise Jyothi and Gayatri for wedding makeup and hairdo home services. Select "Home Service (Bridal/Event)" during booking or call 099085 48883 to confirm availability.',
    },
    {
      id: 'faq-2',
      question: 'Is Royal Vision Salon suitable for families, men, and kids?',
      answer:
        'Yes — we are "A Family Saloon — Fusion of professionals" and are listed on Google Maps as Good for Kids, welcoming women, men, children, and bridal parties.',
    },
    {
      id: 'faq-3',
      question: 'What payment methods are accepted at the salon?',
      answer:
        'We accept Debit Cards, Credit Cards, Google Pay, and NFC mobile payments at the salon. Online payment on this website is a DEMO checkout only.',
    },
    {
      id: 'faq-4',
      question: 'What are your opening hours?',
      answer:
        'Royal Vision Salon is open every day of the week (Monday through Sunday) from 9:00 AM to 9:00 PM.',
    },
    {
      id: 'faq-5',
      question: 'Can I request a specific stylist like Jyothi, Gayatri, Pavni, Bhanu, or Nikitha?',
      answer:
        'Yes! You can pick your preferred specialist right on our Book Appointment page, or choose "Any Available Professional".',
    },
  ] as FaqItem[],

  timeSlots: [
    '09:30 AM',
    '11:00 AM',
    '12:30 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
    '08:00 PM',
  ],

  ownerDemoAuth: {
    email: 'owner@royalvisionsalon.demo',
    passcode: 'royal2026',
  },

  sampleBookings: [
    {
      id: 'RV-1041',
      customerName: 'Ananya Sharma',
      phone: '98490 11223',
      email: 'ananya.demo@example.com',
      services: ['Skin-Type Customized Facial', 'Eyebrow Shaping & Hair Threading'],
      stylist: 'Pavni',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '11:00 AM',
      serviceMode: 'In-Salon',
      totalAmount: 1280,
      paymentMethod: 'Demo UPI / Google Pay',
      paymentStatus: 'Demo Paid',
      status: 'Confirmed',
      notes: 'Sensitive skin, prefers gentle cleanse.',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'RV-1042',
      customerName: 'Keerthi Reddy',
      phone: '99850 44556',
      email: 'keerthi.demo@example.com',
      services: ['South Indian Bridal Floral Braid & Gajra', 'Bridal & Wedding Makeup (In-Salon or Home)'],
      stylist: 'Jyothi',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '02:30 PM',
      serviceMode: 'Home Service (Bridal/Event)',
      totalAmount: 8300,
      paymentMethod: 'Pay at Salon',
      paymentStatus: 'Pay at Salon',
      status: 'Pending',
      notes: 'Wedding muhurtham trial + floral gajra check.',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'RV-1043',
      customerName: 'Srinivas Rao',
      phone: '90001 77889',
      email: 'srinivas.demo@example.com',
      services: ["Men's & Kids' Precision Haircut", 'Rose-Petal Luxury Spa Pedicure'],
      stylist: 'Bhanu',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '05:30 PM',
      serviceMode: 'In-Salon',
      totalAmount: 1000,
      paymentMethod: 'Demo Card',
      paymentStatus: 'Demo Paid',
      status: 'Completed',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'RV-1044',
      customerName: 'Meghana Verma',
      phone: '97012 33445',
      email: 'meghana.demo@example.com',
      services: ['Rejuvenating Hair Spa', 'Signature Haircut & U-Cut Styling'],
      stylist: 'Gayatri',
      date: '2026-12-02',
      timeSlot: '04:00 PM',
      serviceMode: 'In-Salon',
      totalAmount: 1300,
      paymentMethod: 'Demo UPI / Google Pay',
      paymentStatus: 'Demo Paid',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
  ] as BookingRecord[],
};
