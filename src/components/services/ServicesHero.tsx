import { PageHero } from "@/components/ui";

export default function ServicesHero() {
  return (
    <PageHero
      title={
        <>
          Custom Software Built{" "}
          <span className="sm:block">Around Your Business.</span>
        </>
      }
      description="From internal operations systems to customer-facing web and mobile apps, we engineer reliable software that eliminates manual bottlenecks and scales with your team."
      primaryCta={{ label: "Start a Project", href: "/contact" }}
      secondaryCta={{ label: "View Our Portfolio", href: "/portfolio" }}
    />
  );
}
