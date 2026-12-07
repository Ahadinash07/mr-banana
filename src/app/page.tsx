import type { Metadata } from "next";
import { ArrowLink, button, Container, CtaBand, ENQUIRY_URL, Eyebrow, h2, h3, Hero, IconTile, Intro, Lines, Photo, ProductCard, Svg, text16, text18, type Tone } from "@/components/ui";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MR BANANA - Fresh Fruits & Vegetables Trading LLC | Dubai, UAE",
  description:
    "Your trusted partner for fresh produce in Dubai and beyond. We supply quality fruits and vegetables to businesses with a focus on freshness, competitive pricing, and dependable service.",
  alternates: { canonical: "https://mrbanana.ae" },
};

const buyers = [
  ["wholesalers", "Wholesalers"],
  ["supermarkets", "Supermarkets"],
  ["restaurants", "Restaurants"],
  ["global", "Global Buyers"],
];

const products = [
  { image: "bananas-cavendish", name: "Fresh Bananas", text: ["Quality bananas for wholesale", "and retail supply."] },
  { image: "indian-bananas", name: "Indian Banana Varieties", text: ["A selection of popular Indian", "banana varieties."] },
  { image: "pineapples-grapes", name: "Pineapples & Grapes", text: ["Fresh fruit selections for your", "business needs."] },
  { image: "vegetables", name: "Fresh Vegetables", text: ["Quality vegetables for everyday", "business supply."] },
];

const pillars: { icon: string; tone: Tone; title: string; text: string[] }[] = [
  { icon: "quality", tone: "mint", title: "Quality-Focused Sourcing", text: ["We prioritize fresh produce and consistent", "quality standards."] },
  { icon: "pricing", tone: "sand", title: "Competitive Pricing", text: ["We work to provide value-driven pricing for", "business customers."] },
  { icon: "truck-sm", tone: "orchid", title: "Reliable Supply", text: ["Dependable sourcing and supply solutions to", "support your operations."] },
  { icon: "briefcase", tone: "orchid", title: "Business-Focused Service", text: ["We understand the needs of wholesale, retail,", "and food service businesses."] },
];

const steps = [
  { icon: "leaf-step", title: "Sourcing", text: ["We source fresh produce based", "on product availability and", "customer requirements."] },
  { icon: "check-step", title: "Quality Checks", text: ["We focus on maintaining", "quality standards throughout", "our supply process."] },
  { icon: "box-step", title: "Wholesale Distribution", text: ["We coordinate supply and", "distribution to meet the needs", "of our business customers."] },
  { icon: "clock-step", title: "Reliable Delivery", text: ["We work to ensure dependable", "supply through organized", "logistics and customer-", "focused service."] },
];

export default function HomePage() {
  return (
    <>
      <Hero
        badge="Fresh Fruits & Vegetables"
        title={["Freshness", "You Can Trust"]}
        subtitle="Quality Fruits & Vegetables, Supplied with Care."
        text={[
          "Your trusted partner for fresh produce in Dubai and beyond. We supply",
          "quality fruits and vegetables to businesses with a focus on freshness,",
          "competitive pricing, and dependable service.",
        ]}
        image={<Photo src="hero-market" alt="Bananas, pineapples, grapes and vegetables in wholesale crates" className="aspect-[16/10]" priority />}
      >
        <div className="flex flex-wrap gap-4 pt-1">
          <ArrowLink href="/products">Explore Our Products</ArrowLink>
          <Link href={ENQUIRY_URL} className={button("inverse")}>
            Request a Quote
          </Link>
        </div>
      </Hero>

      <Intro
        badge="Who We Are"
        title={["Fresh Produce.", "Reliable Partnerships."]}
        lead={[
          "MR BANANA Fresh Fruits & Vegetables Trading LLC is a Dubai-based fresh produce",
          "trading company committed to supplying quality fruits and vegetables to businesses",
          "of all sizes.",
        ]}
        text={[
          "From local wholesale distribution to international sourcing, we focus on delivering fresh",
          "produce, maintaining quality standards, and building lasting relationships with our customers.",
        ]}
      >
        <ul className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
          {buyers.map(([icon, label]) => (
            <li key={label} className="flex items-center gap-2 rounded-xl border border-line bg-mist p-4">
              <Svg name={icon} size={20} />
              <span className="text-[13px] leading-[18px] font-semibold tracking-[0.25px]">{label}</span>
            </li>
          ))}
        </ul>
      </Intro>

      <section className="bg-blush py-16 md:py-24">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-2">
              <Eyebrow>Featured Products</Eyebrow>
              <h2 className={h2}>Fresh Picks for Every Business</h2>
              <p className={`${text16} text-body`}>
                <Lines
                  text={[
                    "Discover our selection of fresh fruits and vegetables, carefully sourced to meet the needs",
                    "of wholesalers, retailers, supermarkets, and food service businesses.",
                  ]}
                />
              </p>
            </div>
            <ArrowLink href="/products" tone="outline">
              View All Products
            </ArrowLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Eyebrow>Why Choose Us</Eyebrow>
            <h2 className={h2}>
              <span className="sm:block">A Reliable Partner for </span>
              <span className="sm:block">Your Produce Business</span>
            </h2>
            <p className={`${text16} text-body`}>
              <Lines text={["Built around commercial buyers who depend on", "consistent grading, transparent pricing, and", "uninterrupted daily supply."]} />
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-8">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-6">
                <IconTile name={pillar.icon} tone={pillar.tone} size={44} />
                <div className="flex flex-col gap-1">
                  <h3 className={h3}>{pillar.title}</h3>
                  <p className={`${text16} text-body`}>
                    <Lines text={pillar.text} />
                  </p>
                </div>
              </article>
            ))}
            <article className="flex items-center gap-4 rounded-2xl border border-line bg-white p-6 md:col-span-2">
              <IconTile name="partnership" tone="mint" size={44} />
              <div className="flex flex-col gap-1">
                <h3 className={h3}>Long-Term Partnerships</h3>
                <p className={`${text16} text-body`}>We believe in building lasting relationships through trust and dependable service.</p>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Eyebrow>Our Supply Process</Eyebrow>
            <h2 className={h2}>From Sourcing to Supply, Made Simple</h2>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-4 rounded-2xl border border-line bg-mist p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-full bg-plum font-mono text-sm leading-5 font-medium text-petal">
                    0{i + 1}
                  </span>
                  <Svg name={step.icon} />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className={h3}>{step.title}</h3>
                  <p className={`${text16} text-body`}>
                    <Lines text={step.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-blush py-16 md:py-24">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-line bg-lilac p-px">
            <Photo src="warehouse" alt="Cold-chain produce pallets and export logistics hub in Dubai" className="aspect-[16/10]" />
          </div>
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{"Import & Export"}</Eyebrow>
            <h2 className={h2}>
              <span className="sm:block">Connecting Fresh </span>
              <span className="sm:block">Produce to Global Markets</span>
            </h2>
            <p className={`${text18} text-body`}>
              <Lines text={["We support fresh produce trading through international", "sourcing, import operations, wholesale distribution, and supply", "chain coordination."]} />
            </p>
            <p className={`${text16} text-body`}>
              <Lines text={["Our focus is on building dependable supply relationships and helping", "businesses access quality produce through reliable trading solutions."]} />
            </p>
            <ArrowLink href="/import-export" tone="plum">
              {"Explore Import & Export"}
            </ArrowLink>
          </div>
        </Container>
      </section>

      <CtaBand
        section="border-t border-line bg-mist"
        title={["Looking for a Reliable", "Fresh Produce Supplier?"]}
        lead={["Whether you are a wholesaler, retailer, supermarket, or restaurant, MR BANANA is ready", "to discuss your fresh produce requirements."]}
        text={["Get in touch with our team to enquire about product availability, wholesale supply, and", "business partnerships."]}
        action={<ArrowLink href={ENQUIRY_URL}>Request a Wholesale Quote</ArrowLink>}
      />
    </>
  );
}
