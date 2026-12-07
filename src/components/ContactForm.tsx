"use client";

import { useState } from "react";
import { button, EMAIL, EMAIL_URL, Icon, Svg, WHATSAPP_URL } from "./ui";

const productOptions = [
  "Fresh Bananas",
  "Indian Banana Varieties",
  "Fresh Pineapples",
  "Grapes",
  "Fresh Tomatoes",
  "Capsicum / Bell Peppers",
  "Fresh Cucumbers",
  "Mixed Vegetables",
  "Other / Custom Requirement",
];

export default function ContactForm() {
  const [enquiry, setEnquiry] = useState("");

  // No mail server: the enquiry opens as a ready-written email in the visitor's own mail app.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      ["Full Name", "fullName"],
      ["Company Name", "companyName"],
      ["Business Email", "email"],
      ["Contact Number", "phone"],
      ["Product of Interest", "product"],
      ["Estimated Quantity", "quantity"],
      ["Enquiry Details", "message"],
    ]
      .map(([title, name]) => `${title}: ${data.get(name) || "-"}`)
      .join("\n");
    setEnquiry(text);
    const subject = `Website enquiry: ${data.get("product")} - ${data.get("companyName")}`;
    window.location.href = `${EMAIL_URL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }

  const field =
    "h-[46px] w-full border border-line bg-white px-4 text-base tracking-[0.1px] text-ink placeholder:text-hint focus:border-plum-deep focus:outline-2 focus:outline-plum-deep/30";
  const label = "text-[13px] leading-[18px] font-semibold tracking-[0.25px]";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1">
        <span className={label}>Full Name</span>
        <input name="fullName" required autoComplete="name" placeholder="Enter your full name" className={field} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Company Name</span>
        <input name="companyName" required autoComplete="organization" placeholder="Your company or business name" className={field} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Business Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="name@company.ae" className={field} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Contact Number</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" className={`${field} placeholder:font-mono placeholder:text-sm placeholder:font-medium`} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Product of Interest</span>
        <span className="relative">
          <select name="product" className={`${field} appearance-none pr-10`}>
            {productOptions.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
            <Svg name="chevron" size={24} />
          </span>
        </span>
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Estimated Quantity</span>
        <input name="quantity" placeholder="e.g. 500 cartons / weekly" className={field} />
      </label>
      <label className="flex flex-col gap-1 sm:col-span-2">
        <span className={label}>Enquiry Details</span>
        <textarea
          name="message"
          placeholder="Share your delivery schedule, packaging preferences, or import/wholesale requirements..."
          className={`${field} h-[118px] resize-none py-2.5 leading-6`}
        />
      </label>
      <div className="pt-1 sm:col-span-2">
        <button type="submit" className={`${button("plum")} !px-8`}>
          Submit Enquiry
          <Icon name="send" />
        </button>
        {enquiry && (
          <p role="status" className="mt-4 text-sm leading-5 text-body">
            Your email app should now be open. Press <strong>Send</strong> there to deliver your enquiry. If nothing opened,{" "}
            <a href={`${WHATSAPP_URL}?text=${encodeURIComponent(enquiry)}`} target="_blank" rel="noopener noreferrer" className="text-plum-deep underline">
              send it on WhatsApp
            </a>{" "}
            or email us at <span className="break-all select-all">{EMAIL}</span>.
          </p>
        )}
      </div>
    </form>
  );
}
