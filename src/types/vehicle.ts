export type VehicleTransmission = "Automatic" | "Manual";

export type VehicleFuel = "Petrol" | "Diesel";

export type VehicleCategory =
  | "Convertible"
  | "SUV"
  | "Luxury"
  | "Hatchback"
  | "7-Seater";

export type Vehicle = {
  id: string;
  name: string;
  category: VehicleCategory;
  tagline: string;
  imageSrc: string;
  seats: number;
  transmission: VehicleTransmission;
  fuel: VehicleFuel;
  /** Daily rate in Indian rupees. */
  ratePerDay: number;
  /** Featured cars appear in the homepage fleet section. */
  featured: boolean;
};
