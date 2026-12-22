import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What PixelMart knows about you, why, and what you can do.",
};

/*
 * TODO before launch: name the payment, AI, image and file storage providers
 * once they are connected, and have someone qualified check this text.
 */
const sections: LegalSection[] = [
  {
    id: "what-we-collect",
    title: "What we collect",
    content: (
      <>
        <p>We only keep what PixelMart needs to work:</p>
        <ul>
          <li>
            <strong>Your account:</strong> name, email address and password. Your
            password is stored in a scrambled form that we can’t read. You can
            also add a photo, phone number and short bio.
          </li>
          <li>
            <strong>Google login:</strong> if you use it, Google gives us your
            name, email address and photo. We never see your Google password.
          </li>
          <li>
            <strong>Your logins:</strong> the time, IP address and browser of
            each login.
          </li>
          <li>
            <strong>Seller applications:</strong> store name, description,
            category, portfolio link and phone number.
          </li>
          <li>
            <strong>Your activity:</strong> your purchases, downloads and
            reviews, and the products you sell.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    content: (
      <ul>
        <li>To log you in and keep your account safe.</li>
        <li>To deliver your purchases and pay sellers their share.</li>
        <li>To review seller applications and products.</li>
        <li>To answer you when you write to us.</li>
        <li>To find and stop fraud and abuse.</li>
      </ul>
    ),
  },
  {
    id: "payments",
    title: "Payments",
    content: (
      <p>
        You pay on our payment provider’s page, not on ours. We never see or
        store your card details. The provider tells us whether the payment
        worked, the amount and a transaction number, which we keep with your
        order.
      </p>
    ),
  },
  {
    id: "ai-finder",
    title: "The AI finder",
    content: (
      <p>
        What you type into the AI finder is sent to an AI provider to find
        matching products. We don’t send your name or email with it, so please
        don’t include personal details in your description.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <>
        <p>
          We use one main cookie. It keeps you logged in, lasts 7 days and is
          renewed while you keep using PixelMart. Logging out removes it. If you
          log in with Google, a short-lived cookie also protects that step.
        </p>
        <p>We don’t use advertising or tracking cookies.</p>
      </>
    ),
  },
  {
    id: "who-can-see-it",
    title: "Who can see it",
    content: (
      <>
        <ul>
          <li>
            <strong>Everyone</strong> can see a seller’s store name, photo, bio
            and products, and the name and photo on a review.
          </li>
          <li>
            <strong>Sellers</strong> can see which of their products were sold,
            but not your email address or payment details.
          </li>
          <li>
            <strong>Our admins</strong> can see accounts, applications and
            orders, so they can run the marketplace.
          </li>
          <li>
            <strong>Companies that work for us</strong> handle hosting, our
            database, payments, file storage and AI. They get only what their
            job needs.
          </li>
        </ul>
        <p>
          We don’t sell your data. We may have to share it when the law requires
          us to.
        </p>
      </>
    ),
  },
  {
    id: "how-long-we-keep-it",
    title: "How long we keep it",
    content: (
      <p>
        We keep your details for as long as you have an account. If you ask us
        to delete it, we remove your personal details, except for order and
        payment records that we must keep for accounting or legal reasons.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>send you a copy of the data we have about you</li>
          <li>correct anything that is wrong</li>
          <li>delete your account and personal details</li>
          <li>stop using your data in a certain way</li>
        </ul>
        <p>
          <Link href="/contact">Write to us</Link> from the email address on
          your account, so we know it’s you. Depending on where you live, you
          may have more rights, including the right to complain to your data
          protection authority.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        When we change this policy, we update this page and the date at the top.
        Questions? <Link href="/contact">Get in touch</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="What we know about you, why, and what you can do about it."
      updatedAt="2026-12-23"
      sections={sections}
    />
  );
}
