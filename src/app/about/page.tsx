import type { Metadata } from "next";
import { ArrowLink, Container, CtaBand, ENQUIRY_URL, Badge, Eyebrow, h2, Hero, IconTile, Lines, Photo, text16, text18, type Tone } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us - Fresh Produce Built on Trust | MR BANANA",
  description:
    "Learn about MR BANANA Fresh Fruits & Vegetables Trading LLC — a Dubai-based B2B fresh produce company committed to quality, freshness, and dependable supply partnerships.",
  alternates: { canonical: "https://mrbanana.ae/about" },
};

const statements: { icon: string; tone: Tone; title: string; text: string[] }[] = [
  { icon: "flag", tone: "mint", title: "Our Mission", text: ["To supply quality fresh fruits and vegetables through", "dependable service, competitive pricing, and customer-focused", "business solutions."] },
  { icon: "eye", tone: "sand", title: "Our Vision", text: ["To build lasting business relationships and become a", "trusted partner for fresh produce trading across local and", "international markets."] },
];

const activities: { icon: string; tone: Tone; label: string[] }[] = [
  { icon: "leaf", tone: "mint", label: ["Fresh fruits and vegetables trading"] },
  { icon: "box-gold", tone: "sand", label: ["Wholesale supply and distribution"] },
  { icon: "globe-purple", tone: "orchid", label: ["International sourcing and import", "operations"] },
  { icon: "truck-sm", tone: "orchid", label: ["Supply chain and logistics", "coordination"] },
  { icon: "partnership", tone: "mint", label: ["Business-to-business produce solutions"] },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        badge="About MR BANANA"
        title={["Fresh Produce.", "Built on Trust."]}
        text={["Your dependable partner in fresh fruits and vegetables trading, serving", "businesses from Dubai with a commitment to quality, reliability, and", "lasting partnerships."]}
        image={
          <div className="relative aspect-[16/10] overflow-hidden rounded-[inherit]">
            <Photo src="logistics-hub" alt="Fresh produce trading facility in Dubai" className="!absolute inset-x-0 top-1.5 h-full" priority />
          </div>
        }
      />

      <section className="border-b border-line bg-white py-16 md:py-24">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Badge tone="mint">Company Overview</Badge>
            <h2 className={h2}>
              <span className="sm:block">A Fresh Approach </span>
              <span className="sm:block">to Produce Trading</span>
            </h2>
            <p className={text18}>
              <Lines text={["MR BANANA Fresh Fruits & Vegetables Trading LLC is a fresh produce", "trading company based in Ras Al Khor, Dubai, UAE."]} />
            </p>
            <p className={`${text16} text-body`}>
              <Lines text={["We specialize in supplying quality fruits and vegetables to wholesalers, retailers,", "supermarkets, restaurants, and other business customers. Our approach", "combines quality-focused sourcing, competitive pricing, and dependable", "service to support the needs of our customers."]} />
            </p>
            <p className={`${text16} text-body`}>
              <Lines text={["We aim to build long-term business relationships by understanding our", "customers' requirements and providing reliable supply solutions."]} />
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line bg-lilac p-px">
            <Photo src="warehouse" alt="Fresh produce quality inspection in Dubai" className="aspect-[4/3]" />
          </div>
        </Container>
      </section>

      <section className="bg-blush py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {statements.map((item) => (
            <article key={item.title} className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-8">
              <IconTile name={item.icon} tone={item.tone} />
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-[28px] leading-9 font-bold tracking-[-0.25px]">{item.title}</h2>
                <p className={`${text18} text-body`}>
                  <Lines text={item.text} />
                </p>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Eyebrow>Our Business Activities</Eyebrow>
            <h2 className={h2}>
              <span className="lg:block">Supporting Every </span>
              <span className="lg:block">Stage of Fresh </span>
              <span className="lg:block">Produce Trading</span>
            </h2>
          </div>
          <ul className="grid content-start gap-4 md:grid-cols-2 lg:col-span-8">
            {activities.map((activity, i) => (
              <li
                key={activity.icon}
                className={`flex min-h-[94px] items-center gap-4 rounded-2xl border border-line bg-white p-6 ${i === 4 ? "md:col-span-2" : ""}`}
              >
                <IconTile name={activity.icon} tone={activity.tone} size={44} />
                <h3 className={`${text16} font-semibold`}>
                  <Lines text={activity.label} />
                </h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        section="bg-white"
        eyebrow="Our Commitment"
        title={["Quality in Every Connection"]}
        lead={["We believe successful produce trading begins with trust. From sourcing to supply, we", "focus on maintaining quality standards, understanding customer requirements, and", "delivering dependable service."]}
        text={["Our commitment is to create long-term partnerships that support the growth of our", "customers and our business."]}
        action={<ArrowLink href={ENQUIRY_URL}>Partner With Us</ArrowLink>}
      />
    </>
  );
}
