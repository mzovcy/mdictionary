import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../_components/LegalPage";
import { LEGAL, PRODUCT_NAME } from "../_lib/site";

export const metadata: Metadata = {
  title: `Licenses — ${PRODUCT_NAME}`,
  description: `Copyright and licence terms for ${PRODUCT_NAME}, plus third-party notices.`,
};


export default function LicensesPage() {
  const mail = `mailto:${LEGAL.contactEmail}`;

  return (
    <LegalPage
      current="/licenses"
      eyebrow="Legal"
      title={
        <>
          Licen<span className="text-mint">ses.</span>
        </>
      }
      intro={
        <p>
          {PRODUCT_NAME} is proprietary software. All rights are reserved,
          except for the personal right to use the app described below.
        </p>
      }
    >
      <h2>1. Copyright</h2>
      <p>
        © 2026 {LEGAL.owner}. <strong>All rights reserved.</strong>
      </p>
      <p>
        The {PRODUCT_NAME} name and logo, the source code and compiled
        binaries, the user interface, graphics, screenshots, texts, games and
        the selection and arrangement of content are protected by copyright,
        trademark and other intellectual property laws. This applies to the
        mobile apps, the desktop app and this website.
      </p>

      <h2>2. No licence except personal use</h2>
      <p>
        No part of {PRODUCT_NAME} may be used, copied, reproduced, modified,
        translated, distributed, published, displayed, sold, rented, lent,
        sublicensed, reverse engineered, decompiled, disassembled, scraped,
        mirrored, framed or used to create derivative works, or to train AI or
        machine learning systems, in any form or by any means, without the
        prior written permission of {LEGAL.owner}.
      </p>
      <p>
        The only exception is the limited, personal, non-commercial,
        non-transferable and revocable right to install and use the official app
        for your own learning, as set out in the{" "}
        <Link href="/terms">Terms of use</Link>. Publishing the source code
        anywhere does not grant a licence to it. Making the app freely
        downloadable does not grant one either.
      </p>
      <p>
        To ask for permission, email <a href={mail}>{LEGAL.contactEmail}</a>.
      </p>

      <h2>3. What this licence does not cover</h2>
      <p>
        Third-party material in {PRODUCT_NAME} stays under its own licence, and
        nothing on this page restricts the rights those licences give you:
      </p>
      <ul>
        <li>
          <strong>Dictionary content</strong> from open sources such as
          Wiktionary is licensed under Creative Commons Attribution-ShareAlike.
          You may reuse that content under its licence. Details and attribution
          are on <Link href="/sources">Dictionary sources</Link>.
        </li>
        <li>
          <strong>Other online dictionaries</strong> such as the Cambridge
          Dictionary are opened on their publishers&apos; own websites. Their
          content belongs to those publishers and is not part of{" "}
          {PRODUCT_NAME}.
        </li>
        <li>
          <strong>Open-source software</strong> used to build {PRODUCT_NAME} is
          listed below.
        </li>
      </ul>

    </LegalPage>
  );
}
