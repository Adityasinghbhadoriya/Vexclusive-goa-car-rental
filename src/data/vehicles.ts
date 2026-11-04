import type { Vehicle, VehicleCategory } from "@/types/vehicle";

/**
 * The single fleet list used by the homepage and the /fleet page.
 * The four featured rates were supplied by the client. The other rates and
 * all specifications are placeholders; see docs/DESIGN_CHANGELOG.md.
 */
export const vehicles = [
  {
    id: "mercedes-coupe-convertible",
    name: "Mercedes Coupe Convertible",
    category: "Convertible",
    tagline: "Open-top elegance for coastal drives and sunset evenings.",
    imageSrc: "/images/vehicles/transparent/mercedes_coupe_left.webp",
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
    tagline: "A refined soft-top that makes every beach road feel special.",
    imageSrc: "/images/vehicles/transparent/audi_a3_left.webp",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 22000,
    featured: true,
  },
  {
    id: "range-rover-defender",
    name: "Range Rover Defender",
    category: "SUV",
    tagline: "Commanding presence and comfort for groups and hill drives.",
    imageSrc: "/images/vehicles/transparent/defender_left.webp",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    ratePerDay: 40000,
    featured: true,
  },
  {
    id: "mini-cooper-convertible",
    name: "MINI Cooper Convertible",
    category: "Convertible",
    tagline: "Playful, compact, and perfect for Goa's winding village lanes.",
    imageSrc: "/images/fleet/transparent/mini-convertible.webp",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 15000,
    featured: true,
  },
  {
    id: "bmw-3-series",
    name: "BMW 3 Series",
    category: "Luxury",
    tagline: "Executive comfort for business trips and special occasions.",
    imageSrc: "/images/fleet/transparent/bmw-3-series.webp",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    ratePerDay: 12000,
    featured: false,
  },
  {
    id: "hyundai-creta",
    name: "Hyundai Creta",
    category: "SUV",
    tagline: "A spacious, easy-to-drive SUV for families and friends.",
    imageSrc: "/images/fleet/transparent/creta.webp",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    ratePerDay: 4500,
    featured: false,
  },
  {
    id: "kia-carens",
    name: "Kia Carens",
    category: "7-Seater",
    tagline: "Three comfortable rows for larger groups and airport runs.",
    imageSrc: "/images/fleet/transparent/kia-carens.webp",
    seats: 7,
    transmission: "Manual",
    fuel: "Diesel",
    ratePerDay: 4000,
    featured: false,
  },
  {
    id: "maruti-suzuki-swift",
    name: "Maruti Suzuki Swift",
    category: "Hatchback",
    tagline: "Nimble and economical for quick trips around town.",
    imageSrc: "/images/fleet/transparent/swift.webp",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    ratePerDay: 2500,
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

export function formatRupees(amount: number) {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

export function vehicleBookingMessage(vehicle: Pick<Vehicle, "name">) {
  return `Hi V Exclusive Goa, I'd like to book the ${vehicle.name}. Could you share availability for my dates?`;
}
