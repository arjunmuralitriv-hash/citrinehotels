/**
 * One child policy for every property (client, 2026-12-07). The percentage of the room rate for ages 6 to 12 is not given
 * yet, so no number is stated. Torres de Selma takes guests aged 18 and over only, so its page keeps its own answer.
 * Cancellation is also one policy for every property (client, 2026-12-07), but its terms are not given yet: pending.
 */
export const childPolicy = {
  tip: { icon: "child" as const, title: "Children", text: "Children up to 6 years stay free. From 6 to 12, a child pays a percentage of the room rate. Above 12, a guest counts as an adult." },
  faq: { q: "What is the child policy?", a: "Children up to 6 years stay free. From 6 to 12, a child pays a percentage of the room rate; ask us for it when you enquire. Above 12, a guest counts as an adult." },
  rows: [
    { label: "Children up to 6 years", value: "Stay free" },
    { label: "Children aged 6 to 12", value: "A percentage of the room rate" },
    { label: "Guests above 12", value: "Counted as adults" },
  ],
};
