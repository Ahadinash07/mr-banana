import type { Metadata } from "next";
import { ArrowLink, Container, CtaBand, ENQUIRY_URL, Eyebrow, h2, h3, Hero, IconTile, Intro, Lines, Photo, text16, text18, type Tone } from "@/components/ui";

export const metadata: Metadata = {
  title: "Import & Export - Connecting Fresh Produce to Global Markets | MR BANANA",
  description:
    "MR BANANA supports international fresh produce trading through sourcing, import operations, wholesale distribution, and supply chain coordination across global markets.",
  alternates: { canonical: "https://mrbanana.ae/import-export" },
};

const services: { icon: string; tone: Tone; title: string; text: string[] }[] = [
  { icon: "globe", tone: "mint", title: "International Sourcing", text: ["We source fresh produce based on customer requirements, product", "availability, and business needs."] },
  { icon: "ship", tone: "sand", title: "Import Operations", text: ["We support fresh produce import operations as part of our trading and", "supply activities."] },
  { icon: "box", tone: "orchid", title: "Wholesale Distribution", text: ["We supply fresh fruits and vegetables to wholesalers, retailers,", "supermarkets, and other business customers."] },
  { icon: "truck", tone: "orchid", title: "Supply Chain & Logistics", text: ["We coordinate supply chain and logistics activities to support", "dependable produce distribution."] },
];

export default function ImportExportPage() {
  return (
    <>
      <Hero
        badge="Import & Export"
        title={["Connecting", "Fresh Produce to", "Global Markets"]}
        text={["Supporting international sourcing, import operations, and wholesale", "distribution through dependable supply chain solutions."]}
        image={<Photo src="logistics-hub" alt="International cold-chain produce logistics hub in Dubai" className="aspect-[16/10]" priority />}
      >
        <ArrowLink href={ENQUIRY_URL}>Discuss Your Requirements</ArrowLink>
      </Hero>

      <Intro
        badge="Global Trade"
        title={["Your Partner in Fresh", "Produce Trading"]}
        lead={["MR BANANA supports fresh produce trading through international sourcing and", "import operations, connecting business customers with the products they need."]}
        text={["Based in Dubai, we focus on building reliable supply relationships and providing customer-", "focused trading solutions."]}
      />

      <section className="bg-blush py-16 md:py-24">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className={h2}>Fresh Produce Trading Solutions</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-8">
                <IconTile name={service.icon} tone={service.tone} />
                <div className="flex flex-col gap-1">
                  <h3 className={h3}>{service.title}</h3>
                  <p className={`${text16} text-body`}>
                    <Lines text={service.text} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-mist py-16 md:py-24">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-line bg-lilac p-px">
            <Photo src="port" alt="Refrigerated containers and export pallets at a Dubai terminal" className="aspect-[4/3]" />
          </div>
          <div className="flex flex-col gap-4">
            <Eyebrow>Why Work With Us?</Eyebrow>
            <h2 className={h2}>
              <span className="sm:block">Reliable Trading. </span>
              <span className="sm:block">Stronger Partnerships.</span>
            </h2>
            <p className={text18}>
              <Lines text={["We understand the importance of quality, competitive pricing, and", "dependable supply in fresh produce trading."]} />
            </p>
            <p className={`${text16} text-body`}>
              <Lines text={["Our focus is on developing long-term business relationships and supporting", "customers with sourcing and supply solutions that meet their requirements."]} />
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        section="bg-white"
        eyebrow="Business Partnership"
        title={["Let's Discuss Your Trading Requirements"]}
        lead={["Whether you are looking for a fresh produce supplier or exploring a business partnership,", "we welcome your enquiry."]}
        action={<ArrowLink href={ENQUIRY_URL}>Contact Our Team</ArrowLink>}
      />
    </>
  );
}
