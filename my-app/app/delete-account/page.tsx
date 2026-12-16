import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../_components/LegalPage";
import DeleteAccountForm from "./DeleteAccountForm";
import { PRODUCT_NAME } from "../_lib/site";

export const metadata: Metadata = {
  title: `Delete your account — ${PRODUCT_NAME}`,
  description: `Request deletion of your ${PRODUCT_NAME} account and data, without the mobile app.`,
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      current="/delete-account"
      eyebrow="Your data"
      title={
        <>
          Delete your <span className="text-mint">account.</span>
        </>
      }
      intro={
        <p>
          You can delete your {PRODUCT_NAME} account here, even if you no longer
          have the app installed. You don&apos;t need a reason.
        </p>
      }
    >
      <h2>Delete now</h2>
      <p>
        Sign in with the email and password of your {PRODUCT_NAME} account. Your
        account is deleted immediately.
      </p>
      <DeleteAccountForm />


      <h2>What gets deleted</h2>
      <ul>
        <li>Your account and sign-in details (email, name, linked Apple or Google ID)</li>
        <li>All words, translations, notes and lists you saved</li>
        <li>Game results, flashcard history, streaks and settings</li>
      </ul>

      <h2>Timing</h2>
      <p>
        Your account and data are deleted from our live systems as soon as you
        confirm. Copies in backups expire within 90 days. Uninstalling
        the app alone does <strong>not</strong> delete your account. If you
        bought anything through the App Store or Google Play, deleting your
        account does not cancel it. Manage purchases in your store account
        settings.
      </p>
      <p>
        More details are in our <Link href="/privacy">Privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
