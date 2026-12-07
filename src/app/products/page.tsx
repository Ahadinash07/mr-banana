import type { Metadata } from "next";
import { ArrowLink, Badge, button, Container, CtaBand, ENQUIRY_URL, Hero, Icon, Intro, Lines, Photo, ProductCard, text18, WHATSAPP_URL } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Products - Fresh Produce for Every Business | MR BANANA",
  description:
    "Browse MR BANANA's range of fresh fruits and vegetables — bananas, tropical fruits, and seasonal vegetables — available for wholesale, retail, and food service businesses.",
  alternates: { canonical: "https://mrbanana.ae/products" },
};

const products = [
  { image: "bananas-market", name: "Fresh Bananas", text: ["Quality bananas for wholesale distribution,", "retail supply, and food service businesses."] },
  { image: "indian-bananas", name: "Indian Banana Varieties", text: ["A selection of Indian banana varieties for", "different customer and market requirements."] },
  { image: "bananas-cavendish", name: "Cavendish Bananas", text: ["Fresh Cavendish bananas for business supply", "and distribution."] },
  { image: "pineapples", name: "Pineapples", text: ["Fresh pineapples for retailers, wholesalers,", "and food service customers."] },
  { image: "grapes", name: "Grapes", text: ["Fresh grapes for a variety of business", "supply requirements."] },
  { image: "vegetables", name: "Fresh Vegetables", text: ["A selection of fresh vegetables to support the", "daily needs of business customers."] },
];

export default function ProductsPage() {
  return (
    <>
      <Hero
        badge="Our Products"
        title={["Fresh Produce for", "Every Business"]}
        text={["Explore our range of fresh fruits and vegetables, sourced to support the", "everyday requirements of wholesale, retail, supermarket, and food", "service businesses."]}
        image={
          <div className="relative aspect-[16/10] overflow-hidden rounded-[inherit]">
            <Photo src="logistics-hub" alt="Wholesale fresh produce logistics hub in Dubai" className="!absolute top-1.5 right-[5px] -left-[5px] h-full" priority />
          </div>
        }
      >
        <ArrowLink href={ENQUIRY_URL}>Enquire About Products</ArrowLink>
      </Hero>

      <Intro
        badge="Wholesale Catalog"
        title={["A Range of Fresh Produce,", "Ready for Your Business"]}
        lead={["From everyday essentials to seasonal selections, we supply a variety of fresh fruits", "and vegetables to meet different business requirements."]}
        text={["Contact our team to discuss product availability, varieties, and wholesale supply options."]}
      />

      <section className="bg-blush py-16 md:py-24">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
          <article className="grid overflow-hidden rounded-2xl border border-line bg-white p-px sm:col-span-2 md:grid-cols-2 lg:col-span-3">
            <Photo src="pineapples-grapes" alt="Seasonal fruit assortment" className="min-h-[212px] bg-lilac" />
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
              <Badge tone="sand">Seasonal Availability</Badge>
              <h3 className="font-display text-[28px] leading-9 font-bold tracking-[-0.25px]">Seasonal Fruits</h3>
              <p className={`${text18} text-body`}>
                <Lines text={["Explore seasonal fruit selections based on availability and", "customer requirements."]} />
              </p>
            </div>
          </article>
        </Container>
      </section>

      <CtaBand
        section="border-t border-line bg-mist"
        eyebrow="Product Enquiry"
        title={["Looking for a Specific Product?"]}
        lead={["Tell us what your business needs. Our team will help you enquire about product", "availability, varieties, and wholesale supply options."]}
        action={
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={button("gold")}>
            <Icon name="chat" />
            Enquire on WhatsApp
          </a>
        }
      />
    </>
  );
}
