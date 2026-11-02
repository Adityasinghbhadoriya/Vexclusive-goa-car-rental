import { Star } from "lucide-react";
import { customerReviews, driverReviews } from "@/data/reviews";
import { ReviewTabs } from "@/components/reviews/review-tabs";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export function ReviewsSection() {
  return (
    <Section id="reviews" labelledBy="reviews-heading" tone="surface">
      <Reveal>
        <SectionHeading
          id="reviews-heading"
          eyebrow="Reviews"
          title="Loved by guests across Goa"
          description="Honest words from travellers who rented with us, and from guests who travelled with our chauffeurs."
          action={
            <div className="flex items-center gap-4 rounded-[20px] bg-paper px-5 py-4 shadow-card">
              <span className="font-heading text-4xl font-medium text-ink">4.9</span>
              <span>
                <span className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-4 w-4 fill-sun text-sun" />
                  ))}
                </span>
                <span className="mt-1 block text-xs text-muted">Average from 500+ reviews</span>
              </span>
            </div>
          }
        />
      </Reveal>
      <div className="mt-12">
        <ReviewTabs
          tabs={[
            { id: "customers", label: "Customer reviews", reviews: customerReviews },
            { id: "chauffeurs", label: "Chauffeur reviews", reviews: driverReviews },
          ]}
        />
      </div>
    </Section>
  );
}
