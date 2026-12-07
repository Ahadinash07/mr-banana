import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

export const EMAIL = "mrbananainternational@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL}`;
export const PHONE = "+971 58 177 9626";
export const PHONE_URL = "tel:+971581779626";
export const WHATSAPP_URL = "https://wa.me/971581779626";
export const ENQUIRY_URL = "/contact#enquiry";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Reproduces the design's line breaks at 1280px and up, and wraps naturally below. */
export function Lines({ text }: { text: string[] }) {
  return text.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && (
        <>
          {" "}
          <br className="hidden xl:block" />
        </>
      )}
      {line}
    </Fragment>
  ));
}

export function Icon({ name }: { name: string }) {
  return (
    <span className="msym" aria-hidden="true">
      {name}
    </span>
  );
}

export function Svg({ name, size = 22 }: { name: string; size?: number }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} className="shrink-0" />;
}

const tileTones = { mint: "bg-mint", sand: "bg-sand", orchid: "bg-orchid" };
export type Tone = keyof typeof tileTones;

export function IconTile({ name, tone, size = 48 }: { name: string; tone: Tone; size?: 44 | 48 }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl ${tileTones[tone]} ${size === 44 ? "size-11" : "size-12"}`}
    >
      <Svg name={name} />
    </div>
  );
}

export function Badge({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "mint" | "sand" }) {
  const tones = { gold: "bg-gold text-gold-ink", mint: "bg-mint text-leaf-ink", sand: "bg-sand text-gold-ink" };
  return (
    <span
      className={`inline-block self-start rounded-full px-3 py-1 text-xs leading-4 font-semibold tracking-[0.6px] uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, gold = false }: { children: ReactNode; gold?: boolean }) {
  return (
    <p
      className={`text-[13px] leading-[18px] font-semibold tracking-[0.65px] uppercase ${gold ? "text-gold" : "text-leaf"}`}
    >
      {children}
    </p>
  );
}

export const h2 = "font-display text-[28px] leading-9 font-bold tracking-[-0.5px] md:text-4xl md:leading-[44px]";
export const h3 = "text-xl leading-7 font-semibold";
export const text16 = "text-base leading-6 tracking-[0.1px]";
export const text18 = "text-lg leading-7";

const buttonTones = {
  gold: "bg-gold text-gold-ink hover:bg-[#eeaa10] px-6 py-3",
  plum: "bg-plum-deep text-white hover:bg-plum px-6 py-3",
  inverse: "border border-petal/40 bg-plum-deep text-white hover:bg-[#4d1a69] px-6 py-3",
  outline: "border border-line bg-white text-plum-deep hover:bg-mist px-6 py-3",
  green: "bg-leaf text-white hover:bg-[#15591d] px-6 py-3",
};
export const button = (tone: keyof typeof buttonTones) =>
  `inline-flex items-center justify-center gap-2 text-[15px] leading-5 font-semibold tracking-[0.1px] transition-colors ${buttonTones[tone]}`;

export function ArrowLink({
  href,
  tone = "gold",
  children,
}: {
  href: string;
  tone?: keyof typeof buttonTones;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={button(tone)}>
      {children}
      <Icon name="arrow_forward" />
    </Link>
  );
}

export function Hero({
  badge,
  title,
  subtitle,
  text,
  image,
  children,
}: {
  badge: string;
  title: string[];
  subtitle?: string;
  text: string[];
  image: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-plum py-12 md:py-[72px]">
      <Container className="grid items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <Badge>{badge}</Badge>
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[40px] leading-[46px] font-extrabold tracking-[-1px] text-white sm:text-[56px] sm:leading-[62px]">
              {title.map((line) => (
                <span key={line} className="sm:block">
                  {line}{" "}
                </span>
              ))}
            </h1>
            {subtitle && <p className="font-display text-lg leading-7 font-bold text-gold sm:text-[22px] sm:leading-[30px]">{subtitle}</p>}
          </div>
          <p className={`${text18} text-petal`}>
            <Lines text={text} />
          </p>
          {children}
        </div>
        <div className="overflow-hidden rounded-3xl border border-petal/20 bg-plum-deep p-px">{image}</div>
      </Container>
    </section>
  );
}

export function Photo({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={`/images/${src}.webp`}
        alt={alt}
        fill
        className="object-cover"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}

export function Intro({
  badge,
  title,
  lead,
  text,
  children,
}: {
  badge: string;
  title: string[];
  lead: string[];
  text: string[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-white py-16 md:py-24">
      <Container className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <Badge tone="mint">{badge}</Badge>
          <h2 className={h2}>
            {title.map((line) => (
              <span key={line} className="sm:block">
                {line}{" "}
              </span>
            ))}
          </h2>
        </div>
        <div className={`flex flex-col lg:col-span-7 ${children ? "gap-6" : "gap-4"}`}>
          <p className={text18}>
            <Lines text={lead} />
          </p>
          <p className={`${text16} text-body`}>
            <Lines text={text} />
          </p>
          {children}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  section,
  eyebrow,
  title,
  lead,
  text,
  action,
}: {
  section: string;
  eyebrow?: string;
  title: string[];
  lead: string[];
  text?: string[];
  action: ReactNode;
}) {
  return (
    <section className={`py-16 md:py-24 ${section}`}>
      <Container>
        <div className="grid items-center gap-8 rounded-3xl bg-plum-deep p-6 sm:p-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            {eyebrow && <Eyebrow gold>{eyebrow}</Eyebrow>}
            <h2 className={`${h2} text-white`}>
              {title.map((line) => (
                <span key={line} className="sm:block">
                  {line}{" "}
                </span>
              ))}
            </h2>
            <p className={`${text18} text-petal`}>
              <Lines text={lead} />
            </p>
            {text && (
              <p className={`${text16} text-petal`}>
                <Lines text={text} />
              </p>
            )}
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">{action}</div>
        </div>
      </Container>
    </section>
  );
}

export function ProductCard({
  image,
  name,
  text,
}: {
  image: string;
  name: string;
  text: string[];
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white p-px">
      <Photo src={image} alt={name} className="aspect-[4/3] bg-lilac" />
      <div className="flex flex-col gap-1 p-6">
        <h3 className={h3}>{name}</h3>
        <p className={`${text16} text-body`}>
          <Lines text={text} />
        </p>
      </div>
    </article>
  );
}
