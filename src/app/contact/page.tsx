import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Badge, Container, EMAIL, EMAIL_URL, Eyebrow, h2, h3, IconTile, Lines, PHONE, PHONE_URL, Photo, Svg, text16, text18, type Tone } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us - Wholesale & B2B Enquiries | MR BANANA",
  description:
    "Get in touch with MR BANANA Fresh Fruits & Vegetables Trading LLC for wholesale pricing, import enquiries, and B2B supply partnerships. Based in Ras Al Khor, Dubai UAE.",
  alternates: { canonical: "https://mrbanana.ae/contact" },
};

const MAP_URL = "https://maps.google.com/?q=Ras+Al+Khor+Dubai+UAE";

const channels: { icon: string; tone: Tone; title: string; value: string; href?: string; style: string }[] = [
  { icon: "phone", tone: "mint", title: "Call Us", value: PHONE, href: PHONE_URL, style: "font-mono text-sm leading-5 font-medium text-plum-deep" },
  { icon: "email", tone: "sand", title: "Email Us", value: EMAIL, href: EMAIL_URL, style: `${text18} text-plum-deep md:max-lg:text-[15px]` },
  { icon: "pin", tone: "orchid", title: "Visit Us", value: "Ras Al Khor, Dubai, UAE", style: `${text18} text-body` },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-plum py-12 md:py-[72px]">
        <Container className="flex flex-col items-start gap-6">
          <Badge>Contact Us</Badge>
          <h1 className="font-display text-[40px] leading-[46px] font-extrabold tracking-[-1px] text-white sm:text-[56px] sm:leading-[62px]">
            {"Let's Talk Fresh Produce"}
          </h1>
          <p className={`${text18} text-petal`}>
            <Lines text={["Have a product enquiry, wholesale requirement, or business proposal? Get in touch with MR", "BANANA. Our team is ready to discuss your requirements."]} />
          </p>
        </Container>
      </section>

      <section className="border-b border-line bg-mist py-14 md:py-[72px]">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <Eyebrow>Direct Contact</Eyebrow>
            <h2 className={h2}>{"We're Here to Help"}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {channels.map((channel) => (
              <article key={channel.title} className="flex min-w-0 flex-col items-start gap-4 rounded-2xl border border-line bg-white p-8 md:max-lg:p-5">
                <IconTile name={channel.icon} tone={channel.tone} />
                <div className="flex max-w-full flex-col gap-1">
                  <h3 className={h3}>{channel.title}</h3>
                  {channel.href ? (
                    <a href={channel.href} className={`${channel.style} [overflow-wrap:anywhere] hover:underline`}>
                      {channel.value === EMAIL ? (
                        <>
                          {EMAIL.split("@")[0]}
                          <wbr />@{EMAIL.split("@")[1]}
                        </>
                      ) : (
                        channel.value
                      )}
                    </a>
                  ) : (
                    <p className={channel.style}>{channel.value}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="enquiry" className="bg-blush py-16 md:py-24">
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 rounded-3xl border border-line bg-white p-5 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-1">
              <Eyebrow>{"Wholesale & B2B Enquiry"}</Eyebrow>
              <h2 className={h2}>Send Us Your Enquiry</h2>
              <p className={`${text16} text-body`}>
                <Lines text={["Please share your business requirements, and our team will get in touch to discuss", "your enquiry."]} />
              </p>
            </div>
            <ContactForm />
          </div>

          <div className="overflow-hidden rounded-3xl border border-line bg-white p-px lg:col-span-5">
            <div className="flex flex-col gap-1 border-b border-line p-5 sm:p-8">
              <Eyebrow>Our Location</Eyebrow>
              <h2 className="font-display text-[28px] leading-9 font-bold tracking-[-0.25px]">Find Us in Dubai</h2>
              <p className={`${text16} text-body xl:-mr-4`}>
                <Lines text={["Visit MR BANANA Fresh Fruits & Vegetables Trading LLC", "in Ras Al Khor, Dubai, UAE."]} />
              </p>
            </div>
            <div className="relative">
              <Photo src="map" alt="Map of Ras Al Khor, Dubai" className="aspect-[4/3] bg-lilac" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-line bg-white p-3 sm:inset-x-4 sm:bottom-4 sm:p-4">
                <div className="flex items-center gap-2">
                  <Svg name="pin" />
                  <div>
                    <p className="text-[15px] leading-5 font-semibold tracking-[0.1px]">MR BANANA Trading LLC</p>
                    <p className="text-sm leading-5 tracking-[0.15px] text-body">Ras Al Khor, Dubai, UAE</p>
                  </div>
                </div>
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 bg-plum-deep px-3 py-1.5 text-xs leading-4 font-semibold tracking-[0.5px] text-white"
                >
                  Open Map
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
