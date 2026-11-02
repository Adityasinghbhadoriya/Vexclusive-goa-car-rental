import { ArrowRight } from "lucide-react";
import { featuredVehicles, vehicles } from "@/data/vehicles";
import { VehicleCard } from "@/components/fleet/vehicle-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function FleetSection() {
  return (
    <Section id="fleet" labelledBy="fleet-heading" tone="mint">
      <Reveal>
        <SectionHeading
          id="fleet-heading"
          eyebrow="Our fleet"
          title="Signature cars for your stay"
          description="Every car is serviced, insured, and detailed before each rental. One clear daily rate, delivered to your door."
          action={
            <div className="hidden sm:block">
              <ButtonLink href="/fleet" variant="secondary">
                View all {vehicles.length} cars
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          }
        />
      </Reveal>
      <div className="mt-12 flex flex-col gap-6 sm:mt-14">
        {featuredVehicles.map((vehicle, index) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            index={index}
            imageFirst={index % 2 === 0}
            highlight={index === 1}
          />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <ButtonLink href="/fleet">
          Explore the full fleet
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  );
}
