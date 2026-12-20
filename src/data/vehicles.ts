import type {
  Vehicle,
  VehicleCategory,
  VehicleRoofType,
  VehicleTransmission,
} from "@/types/vehicle";

/**
 * The single fleet list used by the homepage and the /fleet page.
 * The four featured vehicles appear in the homepage FleetSection and must
 * retain their existing homepage data, order, and presentation.
 */
export const vehicles = [
  {
    id: "mercedes-coupe-convertible",
    name: "Mercedes Coupe Convertible",
    category: "Convertible",
    categories: ["Convertible", "Luxury"],
    tagline: "Open-top elegance for coastal drives and sunset evenings.",
    imageSrc: "/images/vehicles/transparent/mercedes_coupe_left.webp",
    imageAlt: "Teal Mercedes Coupe Convertible with its roof open, front three-quarter view",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 30000,
    featured: true,
  },
  {
    id: "audi-a3-convertible",
    name: "Audi A3 Convertible",
    category: "Convertible",
    categories: ["Convertible", "Luxury"],
    tagline: "A refined soft-top that makes every beach road feel special.",
    imageSrc: "/images/vehicles/transparent/audi_a3_left.webp",
    imageAlt: "White Audi A3 Convertible with its roof open, front three-quarter view",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 20000,
    securityDeposit: 30000,
    featured: true,
  },
  {
    id: "land-rover-defender",
    name: "Land Rover Defender",
    category: "SUV",
    categories: ["SUV", "Luxury"],
    tagline: "Commanding presence and comfort for groups and hill drives.",
    imageSrc: "/images/vehicles/transparent/defender_left.webp",
    imageAlt: "Dark grey Land Rover Defender SUV, front three-quarter view",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    ratePerDay: 40000,
    securityDeposit: 40000,
    featured: true,
  },
  {
    id: "mini-cooper-convertible",
    name: "MINI Cooper Convertible",
    category: "Convertible",
    categories: ["Convertible", "Luxury"],
    tagline: "Playful, compact, and perfect for Goa's winding village lanes.",
    imageSrc: "/images/fleet/transparent/mini-convertible.webp",
    imageAlt: "Grey-blue MINI Cooper Convertible with its roof open, front three-quarter view",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 15000,
    securityDeposit: 30000,
    featured: true,
  },
  {
    id: "bmw-z4-convertible",
    name: "BMW Z4 Convertible",
    category: "Convertible",
    categories: ["Convertible", "Luxury"],
    tagline: "Open-top sports roadster built for scenic coastal drives across Goa.",
    imageSrc: "/images/vehicles/BMW_Z4.webp",
    imageAlt: "White BMW Z4 Convertible with its roof open and tan seats, front three-quarter view",
    ratePerDay: 30000,
    securityDeposit: 30000,
    featured: false,
  },
  {
    id: "bmw-3-series",
    name: "BMW 3 Series",
    category: "Luxury",
    tagline: "Executive comfort for business trips and special occasions.",
    imageSrc: "/images/fleet/transparent/bmw-3-series.webp",
    imageAlt: "Blue BMW 3 Series saloon, front three-quarter view",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 12000,
    featured: false,
  },
  {
    id: "toyota-fortuner",
    name: "Toyota Fortuner",
    category: "SUV",
    tagline: "Bold, spacious SUV built for highway cruises and group travel across Goa.",
    imageSrc: "/images/vehicles/Fortuner.webp",
    imageAlt: "Grey Toyota Fortuner SUV, front three-quarter view",
    transmission: "Automatic",
    ratePerDay: 5500,
    securityDeposit: 5000,
    featured: false,
  },
  {
    id: "mahindra-thar",
    name: "Mahindra Thar",
    category: "SUV",
    tagline: "Iconic Goa off-roader available in Hard Top and Soft Top configurations.",
    imageSrc: "/images/vehicles/Thar_hard_top.webp",
    imageAlt: "Red Mahindra Thar SUV with a black hard top, front three-quarter view",
    ratePerDay: 3000,
    variants: [
      {
        id: "manual-hard-top",
        label: "Manual, Hard Top",
        transmission: "Manual",
        roofType: "Hard Top",
        ratePerDay: 3000,
        securityDeposit: 5000,
        imageSrc: "/images/vehicles/Thar_hard_top.webp",
        imageAlt: "Red Mahindra Thar SUV with a black hard top, front three-quarter view",
      },
      {
        id: "automatic-hard-top",
        label: "Automatic, Hard Top",
        transmission: "Automatic",
        roofType: "Hard Top",
        ratePerDay: 3300,
        securityDeposit: 5000,
        imageSrc: "/images/vehicles/Thar_hard_top.webp",
        imageAlt: "Red Mahindra Thar SUV with a black hard top, front three-quarter view",
      },
      {
        id: "manual-soft-top",
        label: "Manual, Soft Top",
        transmission: "Manual",
        roofType: "Soft Top",
        ratePerDay: 3000,
        securityDeposit: 5000,
        imageSrc: "/images/vehicles/Thar_soft_top.webp",
        imageAlt: "Red Mahindra Thar SUV with a black soft top, front three-quarter view",
      },
      {
        id: "automatic-soft-top",
        label: "Automatic, Soft Top",
        transmission: "Automatic",
        roofType: "Soft Top",
        ratePerDay: 3500,
        securityDeposit: 5000,
        imageSrc: "/images/vehicles/Thar_soft_top.webp",
        imageAlt: "Red Mahindra Thar SUV with a black soft top, front three-quarter view",
      },
    ],
    featured: false,
  },
  {
    id: "hyundai-creta",
    name: "Hyundai Creta",
    category: "SUV",
    tagline: "A spacious, easy-to-drive SUV with a sunroof for families and friends.",
    imageSrc: "/images/vehicles/Creta (2).webp",
    imageAlt: "Hyundai Creta SUV shown in black, red, and white finishes, front three-quarter view",
    highlights: ["Sunroof"],
    ratePerDay: 2500,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 2500,
        securityDeposit: 5000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 3500,
        securityDeposit: 5000,
      },
    ],
    featured: false,
  },
  {
    id: "toyota-innova-hycross",
    name: "Toyota Innova Hycross",
    category: "7-Seater",
    tagline: "Modern, spacious 7-seater designed for smooth airport transfers and family trips.",
    imageSrc: "/images/vehicles/Innova_hycross.webp",
    imageAlt: "Dark blue Toyota Innova Hycross, front three-quarter view",
    transmission: "Automatic",
    ratePerDay: 3500,
    securityDeposit: 5000,
    featured: false,
  },
  {
    id: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "7-Seater",
    tagline: "Trusted long-distance comfort with generous room for families and luggage.",
    imageSrc: "/images/vehicles/Innova_crysta.webp",
    imageAlt: "White Toyota Innova Crysta, front three-quarter view",
    ratePerDay: 3000,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 3000,
        securityDeposit: 5000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 3300,
        securityDeposit: 5000,
      },
    ],
    featured: false,
  },
  {
    id: "kia-carens",
    name: "Kia Carens",
    category: "7-Seater",
    tagline: "Three comfortable rows for larger groups and airport runs.",
    imageSrc: "/images/fleet/transparent/kia-carens.webp",
    imageAlt: "Dark blue Kia Carens, front three-quarter view",
    ratePerDay: 2300,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 2300,
        securityDeposit: 3000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 2800,
        securityDeposit: 3000,
      },
    ],
    featured: false,
  },
  {
    id: "maruti-suzuki-ertiga",
    name: "Maruti Suzuki Ertiga",
    category: "7-Seater",
    tagline: "Practical, easy-to-manoeuvre 7-seater for group outings around Goa.",
    imageSrc: "/images/vehicles/Ertiga.webp",
    imageAlt: "Red Maruti Suzuki Ertiga, front three-quarter view",
    ratePerDay: 2000,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 2000,
        securityDeposit: 3000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 2500,
        securityDeposit: 3000,
      },
    ],
    featured: false,
  },
  {
    id: "hyundai-i20",
    name: "Hyundai i20",
    category: "Hatchback",
    tagline: "Refined hatchback with a sunroof for relaxed coastal and town drives.",
    imageSrc: "/images/vehicles/Hyundai_i20.webp",
    imageAlt: "Red Hyundai i20 hatchback, front three-quarter view",
    highlights: ["Sunroof"],
    ratePerDay: 1500,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 1500,
        securityDeposit: 3000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 1700,
        securityDeposit: 3000,
      },
    ],
    featured: false,
  },
  {
    id: "maruti-suzuki-baleno",
    name: "Maruti Suzuki Baleno",
    category: "Hatchback",
    tagline: "Comfortable, roomy hatchback suited for everyday beach and city trips.",
    imageSrc: "/images/vehicles/Baleno.webp",
    imageAlt: "Blue Maruti Suzuki Baleno hatchback, front three-quarter view",
    ratePerDay: 1300,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 1300,
        securityDeposit: 3000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 1500,
        securityDeposit: 3000,
      },
    ],
    featured: false,
  },
  {
    id: "maruti-suzuki-swift",
    name: "Maruti Suzuki Swift",
    category: "Hatchback",
    tagline: "Nimble and economical for quick trips around town.",
    imageSrc: "/images/vehicles/New_swift.webp",
    imageAlt: "Silver Maruti Suzuki Swift hatchback, front three-quarter view",
    ratePerDay: 1200,
    variants: [
      {
        id: "manual",
        label: "Manual",
        transmission: "Manual",
        ratePerDay: 1200,
        securityDeposit: 3000,
      },
      {
        id: "automatic",
        label: "Automatic",
        transmission: "Automatic",
        ratePerDay: 1500,
        securityDeposit: 3000,
      },
    ],
    featured: false,
  },
] satisfies Vehicle[];

export const featuredVehicles = vehicles.filter((vehicle) => vehicle.featured);

export const vehicleCategories = [
  "Convertible",
  "SUV",
  "Luxury",
  "Hatchback",
  "7-Seater",
] satisfies VehicleCategory[];

export function vehicleMatchesCategory(
  vehicle: Vehicle,
  category: VehicleCategory,
): boolean {
  if (vehicle.category === category) {
    return true;
  }
  return vehicle.categories?.includes(category) ?? false;
}

export function formatRupees(amount: number) {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

export type VehicleBookingSelection = {
  transmission?: VehicleTransmission;
  roofType?: VehicleRoofType;
  ratePerDay: number;
};

export function vehicleBookingMessage(
  vehicle: Pick<Vehicle, "name">,
  selection?: VehicleBookingSelection,
) {
  if (!selection) {
    return `Hi V Exclusive Goa, I'd like to book the ${vehicle.name}. Could you share availability for my dates?`;
  }

  const configParts = [selection.transmission, selection.roofType].filter(
    Boolean,
  );
  const configText =
    configParts.length > 0 ? ` - ${configParts.join(", ")}` : "";

  return `Hi V Exclusive Goa, I'm interested in booking the ${vehicle.name}${configText} at ${formatRupees(selection.ratePerDay)}/day. Please share availability for my dates.`;
}
