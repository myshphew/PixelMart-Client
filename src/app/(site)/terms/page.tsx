import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The rules for buying and selling on PixelMart.",
};

/*
 * TODO before launch: have someone qualified check this text and add the
 * company's legal name, the governing law and how sellers are paid out.
 */
const sections: LegalSection[] = [
  {
    id: "the-basics",
    title: "The basics",
    content: (
      <>
        <p>
          PixelMart is a marketplace. Independent sellers publish digital
          products here, and buyers purchase and download them. By using
          PixelMart, you agree to these terms.
        </p>
        <p>
          You must be old enough to make a binding agreement where you live, or
          have a parent or guardian agree for you.
        </p>
      </>
    ),
  },
  {
    id: "your-account",
    title: "Your account",
    content: (
      <ul>
        <li>Give your real details and keep them up to date.</li>
        <li>Keep your password private. Don’t share your account.</li>
        <li>
          If you think someone else has used your account,{" "}
          <Link href="/contact">tell us</Link> right away.
        </li>
      </ul>
    ),
  },
  {
    id: "buying",
    title: "Buying",
    content: (
      <>
        <p>
          Prices are in US dollars. You see the full amount before you pay. Your
          download unlocks when our payment provider confirms the payment, and
          your purchases stay in your account.
        </p>
        <p>
          If a product later leaves the shop, you can still download the copy
          you bought.
        </p>
      </>
    ),
  },
  {
    id: "licence",
    title: "What you can do with a product",
    content: (
      <>
        <p>
          The seller still owns the product. When you buy it, you get a licence
          to use it, which doesn’t end.
        </p>
        <p>
          <strong>You can:</strong>
        </p>
        <ul>
          <li>use it in your own personal and commercial projects</li>
          <li>use it in work you make for clients</li>
          <li>change it to fit your project</li>
        </ul>
        <p>
          <strong>You can’t:</strong>
        </p>
        <ul>
          <li>resell, share or give away the files, changed or not</li>
          <li>use them to make a product that competes with the original</li>
          <li>claim that you made the original</li>
        </ul>
        <p>
          If a product comes with its own licence, such as a font licence, that
          licence applies where the two differ.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    content: (
      <>
        <p>You have 14 days after buying to ask for a refund.</p>
        <ul>
          <li>
            <strong>Not downloaded yet:</strong> we refund you in full.
          </li>
          <li>
            <strong>Already downloaded:</strong> we refund you if the file is
            broken or isn’t what the product page described.
          </li>
        </ul>
        <p>
          <Link href="/contact">Write to us</Link> with your order ID and what
          went wrong. A refund ends your licence, so please delete the files.
          Your legal rights as a consumer always apply, even where they go
          further than this.
        </p>
      </>
    ),
  },
  {
    id: "selling",
    title: "Selling",
    content: (
      <>
        <p>
          You can sell once we approve your application. We also review each
          product before it appears, and again when you change its main details.
          If we reject something, we tell you why.
        </p>
        <ul>
          <li>
            Only sell work that you made or have the right to sell. This includes
            the fonts, images and code inside it.
          </li>
          <li>
            Describe it honestly: what is included, the file type and the
            software it needs.
          </li>
          <li>Don’t upload harmful files, or anything illegal or hateful.</li>
          <li>Don’t buy your own products or write fake reviews.</li>
        </ul>
        <p>
          You keep ownership of your work. You allow us to store it, show it on
          PixelMart and deliver it to buyers.
        </p>
      </>
    ),
  },
  {
    id: "commission",
    title: "Commission and earnings",
    content: (
      <>
        <p>
          Opening a store is free. From each sale, PixelMart keeps{" "}
          <strong>10%</strong> of the price the buyer paid and you earn{" "}
          <strong>90%</strong>. A product sold for $40 earns you $36.
        </p>
        <p>
          If a sale is refunded, neither of us keeps the money from it. You are
          responsible for any tax on your earnings.
        </p>
      </>
    ),
  },
  {
    id: "reviews",
    title: "Reviews",
    content: (
      <p>
        Only people who bought a product can review it. Be honest and stay on
        topic. We remove reviews that are abusive, fake or unrelated to the
        product, but not because they are negative.
      </p>
    ),
  },
  {
    id: "blocking",
    title: "Blocked accounts and removed products",
    content: (
      <>
        <p>
          We may remove a product or block an account that breaks these terms,
          commits fraud or puts others at risk. A blocked account is logged out
          and can’t log in, buy or sell.
        </p>
        <p>
          If you think we made a mistake, <Link href="/contact">write to us</Link>{" "}
          and we’ll look at it again.
        </p>
      </>
    ),
  },
  {
    id: "responsibility",
    title: "Our responsibility",
    content: (
      <p>
        We review products, but sellers are responsible for what they sell. We
        work to keep PixelMart running, but can’t promise that it will always be
        available or free of errors. Nothing here limits rights that the law
        gives you.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        When we change these terms, we update this page and the date at the top.
        Orders you already placed keep the terms from the day you bought. Our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle
        your data.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The rules for buying and selling on PixelMart."
      updatedAt="2026-12-23"
      sections={sections}
    />
  );
}
