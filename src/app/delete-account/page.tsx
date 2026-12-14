import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT, H2, LegalPage, P, UL } from "@/components/legalPage";

export const metadata: Metadata = {
  title: "Delete your Refyul Rider account",
  description: "How to delete your Refyul Rider account and what data is deleted.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your Refyul Rider account" updated="14 December 2026">
      <P>
        This page explains how riders using the <strong>Refyul Rider</strong> app (by Refyul) can
        ask us to delete their account and personal data.
      </P>

      <H2>How to request deletion</H2>
      <P>Use any one of these:</P>
      <UL>
        <li>
          <strong>In the app:</strong> open <em>Profile</em>, tap <em>Delete account</em>, and send
          the WhatsApp message the app prepares for you.
        </li>
        <li>
          <strong>WhatsApp:</strong> message{" "}
          <a href={CONTACT.whatsappUrl} className="text-primary underline">
            {CONTACT.whatsapp}
          </a>{" "}
          with &ldquo;Delete my rider account&rdquo;, your full name and the phone number you sign
          in with.
        </li>
        <li>
          <strong>Email:</strong> write to{" "}
          <a href={`mailto:${CONTACT.email}`} className="text-primary underline">
            {CONTACT.email}
          </a>{" "}
          with the subject &ldquo;Delete my rider account&rdquo;, your full name and phone number.
        </li>
      </UL>
      <P>
        To protect you, we may confirm the request by sending a message to the phone number on the
        account before deleting anything.
      </P>

      <H2>What we delete</H2>
      <P>Within 30 days of confirming your request, after any unpaid earnings are settled, we delete:</P>
      <UL>
        <li>your name, phone number, password and sign-in records</li>
        <li>your profile photo</li>
        <li>your vehicle details and bank details</li>
        <li>your location data and push-notification tokens</li>
      </UL>

      <H2>What we keep, and for how long</H2>
      <P>
        Records of completed deliveries and payments made to you may be kept, with your personal
        details removed where possible, for as long as Nigerian tax and accounting law requires. We
        do not use them for anything else.
      </P>

      <H2>Customers</H2>
      <P>
        If you order from Refyul as a customer, you can ask us to delete your data the same way, by
        WhatsApp or email.
      </P>

      <P>
        For more about how we handle data, read our{" "}
        <Link href="/privacy" className="text-primary underline">
          Privacy Policy
        </Link>
        .
      </P>
    </LegalPage>
  );
}
