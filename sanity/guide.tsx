"use client";
/** The Studio's "Start here" page: how editing works, in plain words, for people new to it (user, 2026-12-08). */
import { Box, Card, Heading, Stack, Text } from "@sanity/ui";

const steps = [
  ["Pick what to change", "Choose it from the list on the left: a place, an offer, a job, the homepage and so on."],
  ["Change the words or photos", "Click into a box and type, or drag a photo in. Nothing is on the website yet: you are working on a private draft."],
  ["Press Publish", "The button at the bottom right. The website updates about a minute later. Open the page to check."],
  ["Made a mistake?", "Before you publish: ⋯ next to Publish → Discard changes. After: ⋯ at the top right of the document → History, restore an earlier version, then Publish."],
];

const where = [
  ["A place: its card, its page, rooms, dining, photos, how to get there", "Our places → the place"],
  ["A place's weddings and meetings details", "Our places → the place → Weddings & events tab"],
  ["A place's videos and photo gallery", "Our places → the place → Videos & gallery tab"],
  ["An offer or package (the only place a price may appear)", "Offers & packages"],
  ["A job on the Careers page", "Job openings"],
  ["Any words on the homepage", "Homepage"],
  ["The questions at the bottom of the homepage", "Homepage questions"],
  ["Our Story, Partner with us, Careers page words", "Brand pages"],
  ["The team cards and profiles", "Team"],
  ["A journal story", "Journal articles"],
];

const rules = [
  "Red message: the website's rules stop this from being published (for example “Check availability”, “managed by”, or a count like “seven resorts”). Change the words and it goes away.",
  "Yellow message: a warning, for example a price outside an offer. You can still publish, but check it first.",
  "Every photo needs a short description of what it shows, for people who can't see it.",
  "Photos are shown whole: there is no cropping. Upload a good, large photo; if one sits badly on the page, ask the web team.",
  "To take something off the website without deleting it: click Published at the top of it, then the red Unpublish button at the bottom right.",
  "Only write facts you are sure of: no guessed room counts, capacities or prices.",
];

export function Guide() {
  return (
    <Box padding={5} style={{ maxWidth: 760 }}>
      <Stack gap={5}>
        <Heading as="h1" size={3}>
          How editing works
        </Heading>
        <Card padding={4} radius={3} tone="primary">
          <Stack gap={4}>
            {steps.map(([title, text], i) => (
              <Stack key={title} gap={2}>
                <Text weight="semibold">
                  {i + 1}. {title}
                </Text>
                <Text muted>{text}</Text>
              </Stack>
            ))}
          </Stack>
        </Card>
        <Heading as="h2" size={1}>
          Where to find things
        </Heading>
        <Card padding={4} radius={3} border>
          <Stack gap={4}>
            {where.map(([what, place]) => (
              <Stack key={what} gap={2}>
                <Text>{what}</Text>
                <Text muted size={1}>
                  {place}
                </Text>
              </Stack>
            ))}
          </Stack>
        </Card>
        <Heading as="h2" size={1}>
          Good to know
        </Heading>
        <Card padding={4} radius={3} border>
          <Stack gap={4}>
            {rules.map((r) => (
              <Text key={r}>{r}</Text>
            ))}
          </Stack>
        </Card>
        <Text muted size={1}>
          The design, colours and page layout, the legal pages and the Weddings & Events page words are not edited here: ask the web team.
          Fields under a place's Advanced tab are rarely needed.
        </Text>
      </Stack>
    </Box>
  );
}
