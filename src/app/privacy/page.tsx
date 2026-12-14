import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, H2, LegalPage, P, UL } from "@/components/legalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Refyul collects, uses and protects personal data, including in the Refyul Rider app.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="14 December 2026">
      <P>
        Refyul (&ldquo;Refyul&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) runs an on-demand fuel and
        cooking-gas delivery service in Lagos, Nigeria. This policy explains what personal data we
        collect, why, who we share it with, and the choices you have. It covers our website, our
        customer ordering channels and the <strong>Refyul Rider</strong> app used by our delivery
        riders. We process personal data in line with the Nigeria Data Protection Act 2023.
      </P>

      <H2>1. Data we collect from riders (Refyul Rider app)</H2>
      <UL>
        <li>
          <strong>Account details:</strong> your name, phone number and, if you set one, a password.
          We store only a one-way encrypted (bcrypt) form of your password, never the password itself.
        </li>
        <li>
          <strong>Sign-in codes:</strong> when you sign in with a one-time code we send it to your
          phone number on WhatsApp. We store only an encrypted form of the code, and it expires after
          a few minutes.
        </li>
        <li>
          <strong>Profile photo</strong> you upload, and <strong>vehicle details</strong> (type,
          plate number, colour).
        </li>
        <li>
          <strong>Bank details</strong> (bank name, account name, account number) so we can pay your
          earnings.
        </li>
        <li>
          <strong>Location:</strong> while you are <em>online</em>{" "}in the app, including when the app
          is in the background or the screen is off, the app reads your device&rsquo;s precise
          location and sends it to us about every 30 seconds. We keep your latest location, not a
          history of your movements. Location is not collected while you are offline, and going
          offline (or signing out) stops it. Android shows a notification the whole time this is
          running.
        </li>
        <li>
          <strong>Deliveries and earnings:</strong> the jobs offered to you, which you accepted,
          declined or completed, delivery status updates, and the amounts you earned.
        </li>
        <li>
          <strong>Device data:</strong> a push-notification token so we can send you job offers, and
          basic technical information (such as app version and error reports) needed to run the
          service.
        </li>
      </UL>

      <H2>2. Data we collect from customers</H2>
      <P>
        When you order, we collect your name, phone number, delivery address or location, what you
        ordered, and payment status. We use it to fulfil and support your order.
      </P>

      <H2>3. How we use data</H2>
      <UL>
        <li>To sign you in and keep your account secure, including limiting repeated wrong sign-in attempts.</li>
        <li>To match riders with nearby orders and to follow active deliveries.</li>
        <li>To send job offers and delivery updates by push notification or WhatsApp.</li>
        <li>To calculate and pay rider earnings.</li>
        <li>To provide customer and rider support, prevent fraud and meet legal, tax and accounting obligations.</li>
      </UL>
      <P>
        We do not sell personal data, and we do not use rider location for advertising.
      </P>

      <H2>4. Who we share data with</H2>
      <P>We use trusted service providers who process data on our behalf:</P>
      <UL>
        <li><strong>Google Firebase</strong> (sign-in, server functions, push notifications)</li>
        <li><strong>Supabase</strong> (database and photo storage)</li>
        <li><strong>Meta WhatsApp Business</strong> (sending sign-in codes and messages)</li>
        <li><strong>Google Maps</strong> (showing maps and directions in the app)</li>
      </UL>
      <P>
        During a delivery, the customer and the rider see the details needed to complete it (for
        example the rider&rsquo;s name and the delivery address). We may also disclose data when the
        law requires it, or to protect the safety of riders, customers or the public. Some providers
        store data outside Nigeria; where they do, we rely on safeguards permitted by the Nigeria Data
        Protection Act.
      </P>
      <P>
        Your profile photo is stored at a web link that is not secret: anyone who has the link can
        view the photo.
      </P>

      <H2>5. Security</H2>
      <P>
        Data is sent over encrypted connections. Passwords and sign-in codes are stored only in
        encrypted form, and access to our database is restricted to our own servers and authorised
        staff.
      </P>

      <H2>6. How long we keep data</H2>
      <P>
        We keep your account data while your account is active. When you delete your account we
        delete or anonymise your personal data within 30 days, except records we must keep by law,
        such as completed delivery and payment records needed for tax and accounting, which we keep
        only as long as the law requires.
      </P>

      <H2>7. Your rights and choices</H2>
      <P>
        You can ask to access, correct or delete your personal data, or object to how we use it. Riders
        can update their vehicle, bank and photo details in the app, and can turn off location at any
        time by going offline. To delete your rider account and data, see{" "}
        <Link href="/delete-account" className="text-primary underline">
          Delete your Refyul Rider account
        </Link>
        . You may also complain to the Nigeria Data Protection Commission.
      </P>

      <H2>8. Children</H2>
      <P>Our services are not intended for anyone under 18, and riders must be at least 18.</P>

      <H2>9. Changes</H2>
      <P>
        We may update this policy. We will change the date at the top and, for significant changes,
        tell riders in the app or by WhatsApp.
      </P>

      <H2>10. Contact us</H2>
      <P>
        Email{" "}
        <a href={`mailto:${CONTACT.email}`} className="text-primary underline">
          {CONTACT.email}
        </a>
        , WhatsApp{" "}
        <a href={CONTACT.whatsappUrl} className="text-primary underline">
          {CONTACT.whatsapp}
        </a>
        , or write to Refyul, {CONTACT.address}.
      </P>
    </LegalPage>
  );
}
