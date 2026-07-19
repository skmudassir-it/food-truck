import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faUtensils, faGlassCheers, faBuilding, faCalendarCheck,
  faTruck, faStar, faHeart, faQuoteRight,
  faMapMarkerAlt, faPhone, faEnvelope, faClock
} from "@fortawesome/free-solid-svg-icons";

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: IconDefinition;
  image: string;
  features: string[];
  pricing: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: IconDefinition;
  details: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const services: ServiceItem[] = [
  {
    slug: "private-events",
    title: "Private Events",
    tagline: "Weddings, birthdays & celebrations",
    description: "Make your special occasions unforgettable with our gourmet food truck service. We bring the restaurant experience to your venue with freshly prepared dishes, professional service, and a menu customized to your preferences.",
    icon: faGlassCheers,
    image: "/images/services/private-events.jpg",
    features: [
      "Customized menus for any occasion",
      "Professional on-site catering team",
      "Full setup and cleanup included",
      "Dietary accommodations available",
      "Flexible service styles (buffet, plated, stations)"
    ],
    pricing: "Starting at $25/person"
  },
  {
    slug: "corporate-catering",
    title: "Corporate Catering",
    tagline: "Office lunches & business events",
    description: "Elevate your corporate events with our premium food truck catering. From boardroom lunches to team celebrations, we deliver fresh, delicious meals that impress clients and energize your team.",
    icon: faBuilding,
    image: "/images/services/corporate-catering.jpg",
    features: [
      "Boxed lunches and buffet options",
      "Scheduled recurring service available",
      "Breakfast, lunch, and dinner menus",
      "Corporate invoicing and accounts",
      "Quick setup for tight schedules"
    ],
    pricing: "Starting at $18/person"
  },
  {
    slug: "food-truck-catering",
    title: "Food Truck Catering",
    tagline: "Full-service mobile kitchen experience",
    description: "Our signature offering — the complete food truck experience at your location. Watch our chefs prepare your meals fresh on-site while your guests enjoy the theater of open-kitchen cooking and irresistible aromas.",
    icon: faTruck,
    image: "/images/services/food-truck-catering.jpg",
    features: [
      "Full mobile kitchen with professional chefs",
      "Live cooking adds entertainment value",
      "Customizable menu for any cuisine",
      "Serves 50-500+ guests",
      "Indoor and outdoor setups available"
    ],
    pricing: "Starting at $1,500/event"
  },
  {
    slug: "meal-prep",
    title: "Meal Prep Service",
    tagline: "Weekly healthy meals delivered",
    description: "Skip the cooking and enjoy chef-prepared, nutritionally balanced meals delivered to your door each week. Choose from our rotating menu of protein-packed, veggie-forward dishes made with locally sourced ingredients.",
    icon: faUtensils,
    image: "/images/services/meal-prep.jpg",
    features: [
      "5, 7, or 10 meals per week",
      "Rotating seasonal menu",
      "Macro-balanced and portion-controlled",
      "Locally sourced, fresh ingredients",
      "Free delivery within city limits"
    ],
    pricing: "Starting at $65/week"
  },
  {
    slug: "festival-fairs",
    title: "Festival & Fair Service",
    tagline: "Street food at its finest",
    description: "Take your festival, fair, or community event to the next level with UrbanBite. We thrive in high-volume environments, serving hundreds of happy customers with speed, consistency, and our signature gourmet street food.",
    icon: faCalendarCheck,
    image: "/images/services/festival-fairs.jpg",
    features: [
      "High-volume service capacity",
      "Quick service — minimal wait times",
      "Festival-friendly handheld menu items",
      "Permit and health compliance support",
      "Branded setup that draws crowds"
    ],
    pricing: "Revenue share or flat rate"
  }
];

export const projects: ProjectItem[] = [
  {
    slug: "techcorp-summer-bash",
    title: "TechCorp Summer Bash",
    category: "Corporate",
    description: "Full-service food truck catering for 350 employees with three cuisine stations and live cooking.",
    image: "/images/projects/techcorp-summer-bash.jpg",
    icon: faBuilding,
    details: ["350 guests", "3 cuisine stations", "4-hour service", "Live cooking demos"]
  },
  {
    slug: "sarah-mike-wedding",
    title: "Sarah & Mike's Wedding",
    category: "Wedding",
    description: "Gourmet food truck reception for 120 guests featuring a custom farm-to-table menu and dessert bar.",
    image: "/images/projects/sarah-mike-wedding.jpg",
    icon: faGlassCheers,
    details: ["120 guests", "Custom menu", "Dessert bar", "Full bar service"]
  },
  {
    slug: "downtown-food-fest",
    title: "Downtown Food Festival",
    category: "Festival",
    description: "Served 800+ portions over two days at the city's largest food festival with our street taco concept.",
    image: "/images/projects/downtown-food-fest.jpg",
    icon: faCalendarCheck,
    details: ["800+ portions", "2-day event", "Street taco concept", "5-star reviews"]
  },
  {
    slug: "launchpad-startup-weekly",
    title: "LaunchPad Startup Lunches",
    category: "Recurring",
    description: "Weekly meal prep and on-site lunch service for a 40-person startup team, now in its second year.",
    image: "/images/projects/launchpad-startup-weekly.jpg",
    icon: faUtensils,
    details: ["40 people weekly", "2-year partnership", "Rotating menu", "98% satisfaction"]
  },
  {
    slug: "riverside-charity-gala",
    title: "Riverside Charity Gala",
    category: "Nonprofit",
    description: "Provided premium passed hors d'oeuvres and a gourmet dinner station for 200 guests at a waterfront gala.",
    image: "/images/projects/riverside-charity-gala.jpg",
    icon: faHeart,
    details: ["200 guests", "Passed hors d'oeuvres", "Waterfront venue", "Fundraiser success"]
  },
  {
    slug: "greenfield-school-carnival",
    title: "Greenfield School Carnival",
    category: "Community",
    description: "Family-friendly food service with kid-approved menu and allergen-conscious options for a school fundraiser.",
    image: "/images/projects/greenfield-school-carnival.jpg",
    icon: faStar,
    details: ["500+ families", "Kid-friendly menu", "Allergen-safe prep", "School fundraiser"]
  }
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Jennifer M.",
    role: "Bride & Private Event Client",
    quote: "UrbanBite made our wedding reception absolutely perfect. The food was incredible, the team was professional, and our guests haven't stopped talking about the gourmet taco bar!",
    rating: 5
  },
  {
    name: "David K.",
    role: "HR Director, TechCorp",
    quote: "We've used UrbanBite for our quarterly team events for over a year. Consistent quality, on-time service, and they handle our dietary restrictions flawlessly every time.",
    rating: 5
  },
  {
    name: "Maria R.",
    role: "Festival Organizer",
    quote: "The most popular vendor at our food festival two years running. Their street food concept draws crowds and the quality keeps them coming back. A pleasure to work with.",
    rating: 5
  },
  {
    name: "Alex T.",
    role: "Meal Prep Subscriber",
    quote: "I've tried every meal prep service in the city and UrbanBite is hands-down the best. The food actually tastes fresh, the portions are perfect, and I love the rotating menu.",
    rating: 5
  },
  {
    name: "Lisa C.",
    role: "Office Manager, LaunchPad",
    quote: "Our team looks forward to UrbanBite lunch day every week. The variety keeps it interesting and the quality is consistently excellent. Highly recommend their corporate program.",
    rating: 5
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Private Event",
    price: "$25/person",
    description: "Perfect for weddings, birthdays, and celebrations",
    features: [
      "Custom menu design",
      "Professional service team",
      "Full setup & cleanup",
      "Dietary accommodations",
      "Tableware included"
    ]
  },
  {
    name: "Corporate",
    price: "$18/person",
    description: "Ideal for office lunches and business events",
    features: [
      "Boxed lunch or buffet",
      "Recurring scheduling",
      "Corporate invoicing",
      "Quick 30-min setup",
      "Breakfast & dinner options"
    ],
    popular: true
  },
  {
    name: "Full-Service Catering",
    price: "$1,500/event",
    description: "The complete food truck experience",
    features: [
      "Full mobile kitchen",
      "Live cooking experience",
      "Up to 500+ guests",
      "Customizable cuisine",
      "Branded setup & signage"
    ]
  },
  {
    name: "Meal Prep",
    price: "$65/week",
    description: "Healthy chef-prepared meals delivered weekly",
    features: [
      "5-10 meals per week",
      "Rotating seasonal menu",
      "Macro-balanced portions",
      "Free local delivery",
      "Cancel anytime"
    ]
  }
];

export const contactInfo = {
  phone: "(555) 234-5678",
  email: "hello@urbanbiteft.com",
  address: "123 Food Truck Lane, Portland, OR 97201",
  hours: [
    { day: "Monday - Friday", time: "11:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 9:00 PM" },
    { day: "Sunday", time: "11:00 AM - 6:00 PM" }
  ]
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" }
];

export const businessInfo = {
  name: "UrbanBite Food Truck Co.",
  tagline: "Gourmet Eats, Wherever You Are",
  description: "UrbanBite brings restaurant-quality cuisine to the streets, your office, and your special events. Our chef-driven food truck serves bold, globally inspired flavors made from fresh, locally sourced ingredients.",
  founded: 2019,
  stats: [
    { label: "Events Catered", value: "750+" },
    { label: "Happy Clients", value: "500+" },
    { label: "Meals Served", value: "50,000+" },
    { label: "5-Star Reviews", value: "200+" }
  ]
};
