import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../_components/LegalPage";
import { LEGAL, PRODUCT_NAME } from "../_lib/site";

export const metadata: Metadata = {
  title: `Dictionary sources — ${PRODUCT_NAME}`,
  description: `Where ${PRODUCT_NAME}'s definitions come from, with attribution and licences.`,
};

type Source = {
  name: string;
  url: string;
  owner: string;
  license: string;
  licenseUrl?: string;
  body: React.ReactNode;
};

const SOURCES: Source[] = [
  {
    name: "Wiktionary",
    url: "https://www.wiktionary.org",
    owner: "Wiktionary contributors",
    license: "Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    body: (
      <>
        <p>
          Many definitions, pronunciations, word classes and example sentences
          in {PRODUCT_NAME} are taken or adapted from{" "}
          <a href="https://en.wiktionary.org" target="_blank" rel="noopener noreferrer">
            Wiktionary, the free dictionary
          </a>
          , written by{" "}
          <a href="https://en.wiktionary.org/wiki/Special:ListUsers" target="_blank" rel="noopener noreferrer">
            Wiktionary contributors
          </a>
          . Each entry&apos;s full author history is available on the
          &quot;View history&quot; tab of that entry&apos;s Wiktionary page.
        </p>
        <p>
          <strong>Changes:</strong> the text has been shortened, reformatted
          and combined with other data for display in the app.
        </p>
        <p>
          <strong>Share-alike:</strong> Wiktionary-based definitions in{" "}
          {PRODUCT_NAME}, including our adaptations, are licensed under CC BY-SA
          4.0. You may copy and adapt them under that licence, as long as you
          give the same attribution and share your changes under the same
          licence. Our proprietary <Link href="/licenses">licence</Link> does
          not apply to this content. It covers only the app itself.
        </p>
        <p>
          Wiktionary content is provided without warranty. Wiktionary and the
          Wikimedia Foundation do not endorse {PRODUCT_NAME}.
        </p>
      </>
    ),
  },
];

export default function SourcesPage() {
  return (
    <LegalPage
      current="/sources"
      eyebrow="Resources"
      title={
        <>
          Dictionary <span className="text-mint">sources.</span>
        </>
      }
      intro={
        <p>
          {PRODUCT_NAME} relies on the work of dictionary makers and volunteer
          editors. These are the sources behind the definitions, with the
          attribution and licence each one requires.
        </p>
      }
    >
      {SOURCES.map((s) => (
        <section key={s.name}>
          <h2>{s.name}</h2>
          <ul>
            <li>
              <strong>Source:</strong>{" "}
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.url.replace(/^https?:\/\//, "")}
              </a>
            </li>
            <li>
              <strong>Rights holder:</strong> {s.owner}
            </li>
            <li>
              <strong>Licence:</strong>{" "}
              {s.licenseUrl ? (
                <a href={s.licenseUrl} target="_blank" rel="noopener noreferrer">
                  {s.license}
                </a>
              ) : (
                s.license
              )}
            </li>
          </ul>
          <div className="mt-4 space-y-4">{s.body}</div>
        </section>
      ))}

      <h2>Your own words</h2>
      <p>
        Words, translations and notes you add yourself are your content. They
        are not taken from any of the sources above.
      </p>

      <h2>Corrections and rights questions</h2>
      <p>
        Found a wrong definition or a missing attribution? Or are you a rights
        holder with a concern? Email{" "}
        <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> and
        we will look into it promptly.
      </p>
    </LegalPage>
  );
}
