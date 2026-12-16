import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../_components/LegalPage";
import { LEGAL, PRODUCT_NAME } from "../_lib/site";

export const metadata: Metadata = {
  title: `Terms of use — ${PRODUCT_NAME}`,
  description: `The terms that apply when you download or use ${PRODUCT_NAME}.`,
};

export default function TermsPage() {
  const mail = `mailto:${LEGAL.contactEmail}`;

  return (
    <LegalPage
      current="/terms"
      eyebrow="Legal"
      title={
        <>
          Terms of <span className="text-mint">use.</span>
        </>
      }
      intro={
        <p>
          Please read these terms before you use {PRODUCT_NAME}. They form a
          binding agreement between you and {LEGAL.owner}.
        </p>
      }
    >
      <h2>1. Acceptance</h2>
      <p>
        By downloading, installing, accessing or using {PRODUCT_NAME} (the
        mobile apps, the desktop app and this website, together the
        &quot;Service&quot;), you agree to these Terms and to our{" "}
        <Link href="/privacy">Privacy policy</Link>. That includes the storage
        and processing of your data described there. If you do not agree, do
        not download or use the Service.
      </p>

      <h2>2. Who may use the Service</h2>
      <p>
        You must be at least 13 years old, or the minimum age of digital
        consent in your country if that is higher. If you are under the age of
        majority, a parent or guardian must agree to these Terms for you.
      </p>

      <h2>3. Your account</h2>
      <ul>
        <li>Give accurate information and keep your sign-in details secret.</li>
        <li>You are responsible for everything done through your account.</li>
        <li>
          Tell us right away at <a href={mail}>{LEGAL.contactEmail}</a> if
          you think someone else has used your account.
        </li>
        <li>
          You can delete your account at any time, in the app or on the{" "}
          <Link href="/delete-account">account deletion page</Link>.
        </li>
      </ul>

      <h2>4. Licence to use the app</h2>
      <p>
        We grant you a personal, limited, non-exclusive, non-transferable,
        revocable licence to install and use {PRODUCT_NAME} on devices you own
        or control, for your own non-commercial learning. Nothing else is
        licensed. All rights not expressly granted are reserved. See{" "}
        <Link href="/licenses">Licenses</Link> for details.
      </p>

      <h2>5. What you must not do</h2>
      <ul>
        <li>
          Copy, modify, distribute, sell, rent, sublicense or publish the
          Service or any part of it.
        </li>
        <li>
          Decompile, disassemble or reverse engineer the Service, except where
          the law expressly allows this.
        </li>
        <li>
          Scrape, harvest or bulk-download dictionary content, or use the
          Service to build a competing product or dataset, including for
          training AI or machine learning models.
        </li>
        <li>
          Get around security, rate limits or access controls, or interfere
          with the Service or its servers.
        </li>
        <li>
          Use the Service for anything unlawful, abusive or that infringes
          someone else&apos;s rights.
        </li>
        <li>
          Remove copyright, trademark or attribution notices, including
          dictionary source attributions.
        </li>
      </ul>

      <h2>6. Your content</h2>
      <p>
        Words, notes and lists you create stay yours. You give us permission to
        store, process and display them only as needed to run the Service for
        you, for example to sync them between your devices. You confirm you have
        the right to any content you add.
      </p>

      <h2>7. Dictionary content</h2>
      <p>
        Some definitions come from third-party sources, listed on{" "}
        <Link href="/sources">Dictionary sources</Link>. They are provided under
        their own licences, which apply to that content in addition to these
        Terms. Definitions are for general learning only. We do not guarantee
        that they are complete or correct.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        The Service, including its code, design, logo, name, graphics, texts,
        games and their compilation, is owned by {LEGAL.owner} and protected by
        copyright, trademark and other laws. Third-party material belongs to its
        respective owners. Apple and App Store are trademarks of Apple Inc.
        Google Play is a trademark of Google LLC.
      </p>

      <h2>9. App stores</h2>
      <p>
        If you got the app from the Apple App Store or Google Play, that
        store&apos;s terms also apply. These Terms are between you and us, not
        Apple or Google. Apple and Google are not responsible for the app or
        for supporting it. Apple and its subsidiaries are third-party
        beneficiaries of these Terms and may enforce them against you.
      </p>

      <h2>10. Changes and availability</h2>
      <p>
        We may change, suspend or stop the Service or any feature at any time.
        We may update these Terms. If a change is material, we will notify you
        in the app or by email before it takes effect. If you keep using the
        Service after that, you accept the new Terms.
      </p>

      <h2>11. Termination</h2>
      <p>
        You may stop using the Service at any time. We may suspend or close
        your account if you seriously or repeatedly break these Terms, or if
        the law requires it. When the Terms end, your licence to use the app
        ends too.
      </p>

      <h2>12. Disclaimer</h2>
      <p>
        The Service is provided <strong>&quot;as is&quot;</strong> and{" "}
        <strong>&quot;as available&quot;</strong>, without warranties of any
        kind, to the extent the law allows. We do not promise that it will be
        uninterrupted, error-free or free of harmful components.
      </p>

      <h2>13. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect,
        incidental, special or consequential damages, or for lost data, profits
        or goodwill. Our total liability for any claim is limited to the amount
        you paid us for the Service in the 12 months before the claim, or EUR 50
        if you paid nothing. None of this limits liability that cannot be
        limited by law, such as for intent, gross negligence or injury to life
        or health. It also does not affect your mandatory rights as a consumer.
      </p>

      <h2>14. Governing law</h2>
      <p>
        These Terms are governed by the laws of {LEGAL.country}, unless the
        mandatory consumer protection laws of your country of residence give
        you more protection. If any part of these Terms is invalid, the rest
        stays in force.
      </p>

    </LegalPage>
  );
}
