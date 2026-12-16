import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../_components/LegalPage";
import { LEGAL, PRODUCT_NAME } from "../_lib/site";

export const metadata: Metadata = {
  title: `Privacy policy — ${PRODUCT_NAME}`,
  description: `How ${PRODUCT_NAME} collects, stores and protects your data.`,
};

export default function PrivacyPage() {
  const mail = `mailto:${LEGAL.contactEmail}`;

  return (
    <LegalPage
      current="/privacy"
      eyebrow="Legal"
      title={
        <>
          Privacy <span className="text-mint">policy.</span>
        </>
      }
      intro={
        <p>
          This policy explains what data {PRODUCT_NAME} handles, why, and what
          control you have over it. We collect only what the app needs to work.
        </p>
      }
    >
      <h2>1. Who is responsible</h2>
      <p>
        {PRODUCT_NAME} (the mobile app, the desktop app and this website) is
        developed and run by <strong>{LEGAL.owner}</strong>, {LEGAL.address}{" "}
        (&quot;we&quot;, &quot;us&quot;). We are the controller of your
        personal data. You can reach us at{" "}
        <a href={mail}>{LEGAL.contactEmail}</a>.
      </p>

      <h2>2. Your agreement</h2>
      <p>
        By downloading, installing, creating an account in or otherwise using{" "}
        {PRODUCT_NAME}, you accept our <Link href="/terms">Terms of use</Link>{" "}
        and confirm that you have read this policy. You also understand that we
        store and process the data described below so that we can provide the
        app to you. If you do not agree, please do not use the app. You can
        stop at any time and{" "}
        <Link href="/delete-account">delete your account</Link>.
      </p>

      <h2>3. What we collect</h2>
      <h3>Data you give us</h3>
      <ul>
        <li>
          <strong>Account data</strong>: your email address, display name and
          sign-in credentials. If you sign in with Apple or Google, we receive
          the identifier and email address that provider shares with us. We
          never see your password for those services.
        </li>
        <li>
          <strong>Learning content</strong>: the words, translations, notes and
          word lists you save.
        </li>
        <li>
          <strong>Messages</strong>: anything you send us, such as support or
          deletion requests.
        </li>
      </ul>
      <h3>Data collected automatically</h3>
      <ul>
        <li>
          <strong>Technical data</strong>: app version, device type, operating
          system, language and crash reports. We use these to keep the app
          working and to fix bugs.
        </li>
        <li>
          <strong>Server logs</strong>: IP address and request times. These are
          kept for a short time for security and abuse prevention.
        </li>
      </ul>
      <p>
        We do <strong>not</strong> sell your data. We do not use it for
        advertising and do not build advertising profiles. We do not knowingly
        collect special categories of data, such as health or religious data.
      </p>

      <h2>4. Why we use it </h2>
      <ul>
        <li>
          <strong>To provide the app</strong> (performance of our contract with
          you, Art. 6(1)(b) GDPR): your account, syncing your words and progress
          between devices, and support.
        </li>
        <li>
          <strong>To keep the app safe and working</strong> (our legitimate
          interests, Art. 6(1)(f) GDPR): security, preventing abuse, fixing
          crashes and improving features.
        </li>
        <li>
          <strong>To meet legal duties</strong> (Art. 6(1)(c) GDPR), for
          example keeping records we are required to keep.
        </li>
        <li>
          <strong>With your consent</strong> (Art. 6(1)(a) GDPR), where we ask
          for it, for example for optional notifications. You can withdraw
          consent at any time in the app or your device settings.
        </li>
      </ul>

      <h2>5. Where your data is stored and who can see it</h2>
      <p>
        Your data is stored with hosting and infrastructure providers that
        process it only on our instructions, under data processing agreements.
        Where these providers are outside the EU/EEA or Switzerland, the
        transfer is protected by an adequacy decision or the European
        Commission&apos;s Standard Contractual Clauses. Apple and Google process
        data under their own privacy policies when you download the app from
        their stores or sign in with their accounts.
      </p>
      <p>
        We disclose data to authorities only when the law requires us to.
      </p>

      <h2>6. Security</h2>
      <p>
        Data is encrypted in transit (HTTPS/TLS). Access is restricted to what
        is needed to run the service. No system is completely secure, but we
        take reasonable technical and organisational measures to protect your
        data. If a data breach puts your rights at risk, we will notify you and
        the authorities as the law requires.
      </p>

      <h2>7. Your rights</h2>
      <p>
        Depending on where you live, you have the right to:
      </p>
      <ul>
        <li>access your data and get a copy of it,</li>
        <li>correct inaccurate data,</li>
        <li>
          delete your data. You can do this in the app or on our{" "}
          <Link href="/delete-account">account deletion page</Link>, without
          the app,
        </li>
        <li>restrict or object to processing,</li>
        <li>data portability,</li>
        <li>withdraw consent at any time, without affecting earlier processing,</li>
        <li>
          complain to your local data protection authority.
        </li>
      </ul>
      <p>
        To use any of these rights, email{" "}
        <a href={mail}>{LEGAL.contactEmail}</a>. We answer within one month.
        We may ask you to confirm that the account is yours before we act.
      </p>

      <h2>8. This website and cookies</h2>
      <p>
        This website is a static site. It sets <strong>no cookies</strong>. It
        uses no analytics, tracking pixels or third-party advertising. Fonts are
        served from this website itself, not loaded from Google. The host
        (GitHub Pages) may log your IP address for security purposes; see{" "}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
          GitHub&apos;s privacy statement
        </a>
        . Because there are no cookies, there is no cookie banner.
      </p>

    </LegalPage>
  );
}
