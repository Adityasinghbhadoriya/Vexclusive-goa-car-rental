export type VehicleTransmission = "Automatic" | "Manual";

export type VehicleFuel = "Petrol" | "Diesel";

export type VehicleRoofType = "Hard Top" | "Soft Top";

export type VehicleCategory =
  | "Convertible"
  | "SUV"
  | "Luxury"
  | "Hatchback"
  | "7-Seater";

export type VehicleVariant = {
  id: string;
  label: string;
  transmission: VehicleTransmission;
  roofType?: VehicleRoofType;
  /** Daily rental rate in Indian rupees. */
  ratePerDay: number;
  /** Separate security deposit in Indian rupees. */
  securityDeposit: number;
  /** Optional variant-specific image override (e.g. Hard Top vs Soft Top). */
  imageSrc?: string;
  imageAlt?: string;
};

export type Vehicle = {
  id: string;
  name: string;
  /** Primary display category shown as the card eyebrow tag. */
  category: VehicleCategory;
  /** Optional list of all categories this vehicle belongs to for filtering. */
  categories?: VehicleCategory[];
  tagline: string;
  imageSrc: string;
  /** Describes what the photo shows. Written from the image itself. */
  imageAlt: string;
  /** Optional until confirmed for newly added models. */
  seats?: number;
  /** Default transmission for single-configuration vehicles. */
  transmission?: VehicleTransmission;
  /** Optional until confirmed for newly added models. */
  fuel?: VehicleFuel;
  /** Optional feature highlights such as "Sunroof". */
  highlights?: string[];
  /** Base or starting daily rate in Indian rupees. */
  ratePerDay: number;
  /** Separate security deposit in Indian rupees for single-configuration vehicles. */
  securityDeposit?: number;
  /** Selectable configurations for vehicles with multiple variants. */
  variants?: VehicleVariant[];
  /** Featured cars appear in the homepage fleet section. */
  featured: boolean;
};
