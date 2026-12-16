export const PRODUCT_NAME = "MDictionary";

export const LINKS = {
  // Primary direct download (put the file in /public/downloads or point to a CDN).
  download: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/downloads/mdictionary-latest.zip`,
  // Secondary store links.
  appStore: "https://apps.apple.com/app/id0000000000",
  googlePlay: "https://play.google.com/store/apps/details?id=com.example.mdictionary",
} as const;

export const LEGAL = {
  owner: "mykhaylo zhovkevych",
  address: "[St. Gallen, Switzerland]",
  country: "[Switzerland]",
  contactEmail: "mzovkevic@gmail.com",
  deletionEndpoint: "https://mydictionary-7qll.onrender.com/api/auth/delete-account",
  effectiveDate: "16 December 2026",
} as const;

export const SAMPLE_WORDS = [
  {
    word: "petrichor",
    phonetic: "/ˈpɛtrɪkɔː/",
    kind: "noun",
    meaning: "The pleasant, earthy smell after rain falls on dry ground.",
  },
  {
    word: "ephemeral",
    phonetic: "/ɪˈfɛm(ə)rəl/",
    kind: "adjective",
    meaning: "Lasting for a very short time.",
  },
  {
    word: "sonder",
    phonetic: "/ˈsɒndə/",
    kind: "noun",
    meaning: "The realization that each passerby has a life as vivid as your own.",
  },
  {
    word: "halcyon",
    phonetic: "/ˈhalsɪən/",
    kind: "adjective",
    meaning: "Denoting a period of time in the past that was idyllically happy.",
  },
  {
    word: "lucid",
    phonetic: "/ˈluːsɪd/",
    kind: "adjective",
    meaning: "Expressed clearly; easy to understand.",
  },
  {
    word: "vellichor",
    phonetic: "/ˈvɛlɪkɔː/",
    kind: "noun",
    meaning: "The strange wistfulness of used bookshops.",
  },
] as const;
