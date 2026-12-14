import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, H2, LegalPage, P, UL } from "@/components/legalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using Refyul and the Refyul Rider app.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="14 December 2026">
      <P>
        These terms apply to your use of Refyul&rsquo;s website, ordering channels and the{" "}
        <strong>Refyul Rider</strong> app. By using them you agree to these terms and to our{" "}
        <Link href="/privacy" className="text-primary underline">
          Privacy Policy
        </Link>
        . Riders may also have a separate written agreement with Refyul; where that agreement differs
        from these terms, the agreement applies.
      </P>

      <H2>1. Rider accounts</H2>
      <UL>
        <li>Rider accounts are for riders approved by Refyul. You must be at least 18 and hold any licence and documents needed to ride and carry fuel or gas.</li>
        <li>Give accurate details and keep them up to date, including your vehicle and bank details.</li>
        <li>Keep your password and sign-in codes private. You are responsible for activity on your account. Tell us at once if you think someone else has used it.</li>
        <li>We may suspend or close an account that breaks these terms, puts people at risk, or is used fraudulently.</li>
      </UL>

      <H2>2. Going online, location and job offers</H2>
      <UL>
        <li>When you go online the app shares your location with Refyul so we can offer you nearby jobs and follow active deliveries. Going offline stops this.</li>
        <li>You choose whether to accept a job offer. Once you accept, complete the delivery as shown in the app, or cancel through the app or support as early as possible.</li>
        <li>Use the app only when it is safe. Do not handle your phone while riding; stop somewhere safe first.</li>
      </UL>

      <H2>3. Safety</H2>
      <P>
        Fuel and cooking gas are hazardous. Follow Refyul&rsquo;s safety training, use approved
        containers and equipment, obey traffic law and Lagos State fire-safety rules, and refuse any
        delivery you believe is unsafe.
      </P>

      <H2>4. Earnings and payment</H2>
      <P>
        The app shows what you earn for each completed delivery. Refyul pays earnings to the bank
        account in your profile on the schedule we tell you. If you believe a payment is wrong,
        contact support within 30 days.
      </P>

      <H2>5. Acceptable use</H2>
      <P>
        Do not misuse the app: no false locations or deliveries, no attempts to access other
        people&rsquo;s accounts or our systems, and no harassment of customers, staff or other
        riders.
      </P>

      <H2>6. The service</H2>
      <P>
        We work to keep the app available and accurate but cannot promise it will always be
        uninterrupted or error-free, for example during network outages. To the extent the law
        allows, Refyul is not liable for indirect or consequential losses arising from use of the
        app. Nothing in these terms limits rights you have under Nigerian law that cannot be
        excluded.
      </P>

      <H2>7. Ending your account</H2>
      <P>
        You can stop using the app at any time and ask us to delete your account; see{" "}
        <Link href="/delete-account" className="text-primary underline">
          Delete your Refyul Rider account
        </Link>
        .
      </P>

      <H2>8. Changes and law</H2>
      <P>
        We may update these terms and will change the date above; for significant changes we will
        tell riders in the app or by WhatsApp. These terms are governed by the laws of the Federal
        Republic of Nigeria.
      </P>

      <H2>9. Contact</H2>
      <P>
        Email{" "}
        <a href={`mailto:${CONTACT.email}`} className="text-primary underline">
          {CONTACT.email}
        </a>{" "}
        or WhatsApp{" "}
        <a href={CONTACT.whatsappUrl} className="text-primary underline">
          {CONTACT.whatsapp}
        </a>
        . Refyul, {CONTACT.address}.
      </P>
    </LegalPage>
  );
}
