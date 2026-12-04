/**
 * "Coming soon" pages (user, 2026-12-02: "Anubhav resort is coming soon"). Only facts the old site states, each marked for
 * review (copy/verify-register.md AN-01); nothing about rooms, prices or an opening date until the client gives them.
 */
export type ComingSoon = {
  slug: string;
  seo: { title: string; description: string };
  eyebrow: string;
  lede: string;
  expect: { heading: string; items: { title: string; text: string }[] };
  notify: { heading: string; text: string; cta: string };
  meanwhile: { heading: string; text: string; slugs: string[] };
};

export const comingSoon: ComingSoon[] = [
  {
    slug: "anubhav-resort-munnar",
    seo: {
      title: "Anubhav Resort, Munnar: coming soon · Citrine Hotels and Resorts",
      description: "Anubhav Resort, a hill retreat among the tea gardens and misty valleys of Devikulam, Munnar, is coming soon to Citrine. Ask us to tell you first.",
    },
    eyebrow: "Devikulam, Munnar · Kerala, India",
    lede: "A hill retreat among Munnar's tea gardens and misty valleys, coming soon to Citrine.",
    expect: {
      heading: "What waits in the hills",
      items: [
        { title: "Valley views", text: "Rooms that look out over the valley, with the hills beyond." },
        { title: "Tea country", text: "Tea gardens on the slopes all around Devikulam." },
        { title: "Misty mornings", text: "Cool air, and the mist lifting slowly off the valley." },
      ],
    },
    notify: {
      heading: "Be the first to know",
      text: "Leave us your name and number, and a Citrine representative will tell you as soon as Anubhav opens for enquiries.",
      cta: "Tell me first",
    },
    meanwhile: {
      heading: "Meanwhile, in the hills",
      text: "Our other stays in Kerala's hills and forests are open now.",
      slugs: ["vanya-nelliampathi", "le-crown-hotel-vagamon"],
    },
  },
];

export const findComingSoon = (slug: string) => comingSoon.find((c) => c.slug === slug);
