import { contact, officeLine } from "../config/contact.ts";

/**
 * The legal pages (user, 2026-12-05): Privacy Policy, Terms of Use, Cookie Policy and Cookie settings. DRAFTS for review
 * by a lawyer: written from what the site actually does (legal/data-inventory.md), not from another company's text.
 * `[[…]]` marks a fact only Citrine or its lawyer can give; the page shows it as "To confirm". Gaps: legal/compliance-gaps.md.
 */
export type LegalBlock = { p: string } | { list: string[] } | { table: { caption: string; head: string[]; rows: string[][] } };
export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };
export type LegalDoc = { path: string; title: string; description: string; summary: string; sections: LegalSection[] };

/** Shown on every legal page; set `draft` to false once a lawyer has approved the text and every [[…]] is filled. */
export const legalMeta = { version: "0.6", updated: "9 December 2026", draft: false };
/** The legal pages' hero: Hondaafushi's palms at dawn, a quiet photo (user, 2026-12-06: a full-screen hero on every page). */
export const legalHero = { src: "/images/hondaafushi/hondaafushi-beach-palms-dawn.webp", position: "50% 60%" };

const company = contact.company;
const email = contact.email;
const p = (text: string): LegalBlock => ({ p: text });
const list = (...items: string[]): LegalBlock => ({ list: items });

const cin = "U74999KL2018PTC054900";
// the grievance officer (client, 2026-12-07); the address is the registered office (client, 2026-12-07)
const grievance = { name: "Mr Samson Benedict", role: "Chief Operating Officer and Director", email: "samson@citrinehotels.com" };

/**
 * Written to Indian law first (user, 2026-12-08): section 43A of the Information Technology Act, 2000 and the SPDI Rules,
 * 2011, in force now; the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025, whose main duties apply
 * from about May 2027. Rule numbers of the DPDP Rules are not cited: commentators number them differently.
 */
export const privacy: LegalDoc = {
  path: "/privacy",
  title: "Privacy Policy",
  description: "How Citrine Hotels and Resorts collects, uses, shares and protects personal data, and the rights of guests and visitors under Indian law.",
  summary: "How we collect, use, share and protect your personal data when you visit this website, send an enquiry, call, message or email us; the legal basis for each use; and your rights under Indian law.",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      blocks: [
        p(`1.1 This Privacy Policy (“Policy”) is issued by ${company}, a company incorporated under the Companies Act, 2013 (CIN ${cin}), having its registered office at ${officeLine}, India (“Citrine”, “we”, “us” or “our”).`),
        p("1.2 This Policy is published in accordance with section 43A of the Information Technology Act, 2000 (“IT Act”) and rule 4 of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (“SPDI Rules”). It is also the notice that we give you under section 5 of the Digital Personal Data Protection Act, 2023 (“DPDP Act”) and the Digital Personal Data Protection Rules, 2025 (“DPDP Rules”), to the extent those provisions are in force."),
        p("1.3 This Policy is an electronic record within the meaning of the IT Act and the rules made under it, and does not require a physical or digital signature."),
        p("1.4 Please read this Policy together with our Terms of Use and Cookie Policy. By using this website or sending us an enquiry, you acknowledge that you have read and understood this Policy. Where we rely on your consent, we ask for it separately and you may withdraw it at any time, as set out below."),
      ],
    },
    {
      id: "definitions",
      heading: "2. Definitions",
      blocks: [
        list(
          "“Personal data” means any data about an individual who is identifiable by or in relation to that data.",
          "“Data Principal”, “you” or “your” means the individual to whom the personal data relates and, where that individual is a child or a person with a disability, includes the parent or lawful guardian acting on their behalf.",
          "“Data Fiduciary” means the person who alone or with others determines the purpose and means of processing personal data. Citrine is the Data Fiduciary for the processing described in this Policy.",
          "“Processing” means any wholly or partly automated operation on personal data, including collection, recording, storage, use, sharing, disclosure, restriction, erasure or destruction.",
          "“Website” means citrinehotels.com and its pages; “Places” means the hotels, resorts and other properties presented on the Website.",
        ),
      ],
    },
    {
      id: "scope",
      heading: "3. Scope",
      blocks: [
        p("3.1 This Policy applies to personal data that we process when you visit the Website, send an enquiry through it, use the WhatsApp chat on it, or contact us by telephone, WhatsApp or email in connection with a stay or an event."),
        p("3.2 It does not apply to websites, applications or services of third parties that the Website links to or displays, such as WhatsApp, Google Maps, YouTube, Instagram, LinkedIn and Facebook, which are governed by their own privacy policies."),
        p("3.3 When you stay at a Place, the Place may collect and process personal information required under applicable Indian laws or the laws of the country where the Place is located. This may include identity documents, residential address, nationality, passport and visa details, and other information required for guest registration. For foreign nationals, the Place may also collect and report prescribed particulars to the relevant immigration authorities, in accordance with applicable legal requirements. This processing is further explained in the guest privacy notice provided at check-in."),
      ],
    },
    {
      id: "what-we-collect",
      heading: "4. Personal data we collect",
      blocks: [
        p("4.1 We collect only the personal data that is necessary for the purposes described in section 5, namely:"),
        {
          table: {
            caption: "Personal data we collect",
            head: ["Category", "When it is collected", "Purpose"],
            rows: [
              ["Stay enquiry: the Place, your dates, the number of adults and children, your name, your mobile number and any notes you write", "When you send a stay enquiry", "To respond to your enquiry and arrange your stay"],
              ["Event enquiry: the type of event and occasion, dates, guest numbers, rooms and nights, the venue or place you have in mind, your company, your requirements, an optional budget per person, your name, mobile number, email address and notes", "When you send a wedding, meeting or event enquiry", "To respond to your enquiry, plan the event and send a proposal"],
              ["WhatsApp chat: the answers you choose in the chat on the Website", "When you use the WhatsApp chat", "The chat only drafts a message in your browser. Nothing is stored or sent to us until you send the message yourself in WhatsApp, which then shares your WhatsApp number and the message with us"],
              ["Communications: your telephone number, WhatsApp number or email address, and the content of your communication", "When you call, message or email us", "To answer you and provide what you ask for"],
              ["Technical data: your IP address, browser and device type, the pages requested and the time of each request", "When you visit the Website", "To deliver the Website, keep it secure and prevent misuse (server logs kept by our hosting provider)"],
              ["Bot-check data: your IP address and browser characteristics", "When you send an enquiry form", "To confirm that the enquiry is sent by a person and not an automated program (Cloudflare Turnstile)"],
              ["Usage data: pages viewed, clicks, scrolling, time on page, how you arrived at the Website, your approximate location derived from your IP address, and your device and browser", "Only if you consent to Analytics", "To understand how the Website is used and to improve it (Google Analytics, Microsoft Clarity)"],
              ["Advertising data: the fact that you visited the Website or sent an enquiry, linked by Meta to your Meta account if you have one", "Only if you consent to Marketing", "To show our Places to you in advertisements on Facebook and Instagram and to measure those advertisements (Meta Pixel)"],
              ["Your cookie choices, with the date and version of the choice", "When you choose in the cookie banner or Cookie settings", "To respect and evidence your choice (see the Cookie Policy)"],
            ],
          },
        },
        p("4.2 Sensitive personal data or information. We do not ask for passwords, financial information such as bank account or card details, biometric information or identity documents through the Website. If you choose to tell us of a medical condition, disability or dietary need so that we can prepare your stay, you consent to our using that information, and sharing it with the Place concerned, for that purpose only."),
        p("4.3 Information about others. If you give us personal data about another person, such as a guest travelling with you, you confirm that you are authorised to do so and that you have told that person about this Policy."),
        p("4.4 You are not obliged to give us any personal data. If you do not provide the details marked as required in a form, we may be unable to respond to your enquiry."),
      ],
    },
    {
      id: "purposes",
      heading: "5. Purposes and legal basis",
      blocks: [
        p("5.1 We process personal data only for the following purposes and on the following bases:"),
        list(
          "(a) Responding to enquiries and arranging stays and events: on the basis that you have voluntarily provided the personal data for that specified purpose (section 7(a) of the DPDP Act) and, under the SPDI Rules, with your consent given by submitting the enquiry. Where the EU General Data Protection Regulation (“GDPR”) applies, the basis is the taking of steps at your request before entering into a contract.",
          "(b) Operating and securing the Website, and keeping the records of processing that the law requires: on the basis of compliance with law, including the duty under the DPDP Rules to retain logs of processing and to take reasonable security safeguards. Where the GDPR applies, the basis is our legitimate interest in a functioning and secure website.",
          "(c) Analytics and advertising: only with your consent, given in the cookie banner or in Cookie settings, which you may withdraw at any time.",
          "(d) Complying with our legal obligations, including tax, accounting and company-law record-keeping once a booking is made, and responding to lawful requests from courts, government agencies and other competent authorities.",
          "(e) Establishing, exercising or defending legal claims.",
        ),
        p("5.2 We do not use personal data for automated decisions that produce legal or similarly significant effects for you, and we do not sell personal data."),
        p("5.3 Marketing communications. We do not send promotional messages to people who have only sent an enquiry. If we offer to keep you informed of offers, we will ask for your separate consent, and any promotional calls or messages will comply with the Telecom Commercial Communications Customer Preference Regulations, 2018 and your registered preferences. You may withdraw your consent at any time."),
      ],
    },
    {
      id: "consent",
      heading: "6. Consent and its withdrawal",
      blocks: [
        p("6.1 Where we rely on your consent, it is free, specific, informed, unconditional and unambiguous, and is limited to the personal data necessary for the stated purpose."),
        p("6.2 You may withdraw your consent at any time, with the same ease with which you gave it: for analytics, advertising and maps, in Cookie settings; for anything else, by writing to us at the address in section 15. Withdrawal does not affect the lawfulness of processing carried out before it. Once you withdraw, we and the processors acting for us will stop processing the personal data concerned within a reasonable time, unless the law requires or permits us to retain it."),
        p("6.3 When Consent Managers registered with the Data Protection Board of India become available, you may also give, manage, review and withdraw your consent through one of them."),
      ],
    },
    {
      id: "sharing",
      heading: "7. Disclosure of personal data",
      blocks: [
        p("7.1 We disclose personal data only as follows, and only to the extent necessary:"),
        list(
          "(a) To the Place you enquire about, so that it can confirm and prepare your stay or event.",
          `(b) To service providers who process personal data on our behalf under a contract that requires them to protect it and to use it only on our instructions (Data Processors): our website host, Vercel Inc. (United States), whose servers may be located in or outside India; Cloudflare, Inc., for the bot check on enquiry forms; Resend, Inc. (United States), the email service that delivers enquiries from the Website, which delivers them only to our reservations team and our Chief Operating Officer; and WhatsApp (Meta Platforms) when you message us on WhatsApp.`,
          "(c) If you consent, to Google LLC (Google Analytics, Google Tag Manager and Google Maps), Microsoft Corporation (Clarity) and Meta Platforms, Inc. (Meta Pixel). Google and Meta may also process this data as independent controllers for their own purposes, as their privacy policies explain.",
          "(d) To courts, government agencies, law-enforcement and regulatory authorities, where we are required to do so by law or by a lawful order.",
          "(e) To a successor entity in the event of a merger, amalgamation, demerger or transfer of all or part of our business, subject to that entity being bound by obligations no less protective than this Policy.",
        ),
        p("7.2 We do not sell, rent or trade personal data."),
      ],
    },
    {
      id: "transfers",
      heading: "8. Transfers outside India",
      blocks: [
        p("8.1 Our Places are located in more than one country. If you enquire about a Place outside India, we share your enquiry with that Place in that country. Our service providers, including Vercel, Cloudflare, Resend, Google, Microsoft and Meta, may process personal data outside India, including in the United States."),
        p("8.2 We transfer personal data outside India only as permitted by section 16 of the DPDP Act, and not to any country or territory that the Central Government restricts by notification. Under rule 7 of the SPDI Rules, we transfer personal data only to entities that ensure the same level of data protection as we do."),
        p("8.3 Where the GDPR applies, we implement appropriate safeguards to protect personal data transferred outside the European Economic Area (EEA), in accordance with applicable data protection laws. These safeguards may include the European Commission’s Standard Contractual Clauses (SCCs), adequacy decisions, or other legally recognised transfer mechanisms, as applicable."),
      ],
    },
    {
      id: "retention",
      heading: "9. Retention",
      blocks: [
        p("9.1 We retain personal data only for as long as is necessary for the purpose for which it was collected, or as required by law, and then erase it. In particular:"),
        list(
          "(a) Enquiries that do not lead to a booking: 30 days from our last contact with you, after which they are erased.",
          "(b) Enquiries that lead to a booking: for the duration of the stay or event and thereafter for the period for which Indian law requires booking, invoicing and accounting records to be preserved, including under the Companies Act, 2013 (eight financial years) and the Central Goods and Services Tax Act, 2017.",
          "(c) Logs of processing and associated traffic data: for at least one year, as the DPDP Rules require, or longer where another law requires it.",
          "(d) Analytics data: we set each analytics service to keep data for the shortest period it allows, which for Google Analytics is two months. Microsoft Clarity and Meta keep data for the periods set out in their own policies.",
        ),
        p("9.2 Where we are no longer required to retain personal data, we will erase it, and will ensure that the processors acting for us do the same. Before erasing personal data under the DPDP Rules on the ground that the purpose is no longer being served, we will give you advance notice where the Rules require it."),
      ],
    },
    {
      id: "security",
      heading: "10. Security",
      blocks: [
        p("10.1 We maintain reasonable security practices and procedures within the meaning of Section 43A of the Information Technology Act, 2000, and Rule 8 of the SPDI Rules, 2011, together with reasonable security safeguards under Section 8(5) of the Digital Personal Data Protection Act, 2023, as applicable. These measures are designed to protect personal data against unauthorised access, disclosure, alteration, loss or misuse. They include:"),
        list(
          "Serving the Website exclusively over encrypted HTTPS connections.",
          "Implementing verification mechanisms on enquiry forms to prevent automated abuse and spam submissions.",
          "Restricting access to personal data through role-based access controls, ensuring that only authorised personnel whose responsibilities require such access can view or process enquiries.",
          "Maintaining appropriate access permissions and authentication controls for systems containing personal data.",
          "Monitoring and reviewing access to relevant systems through logs, where supported.",
          "Applying appropriate administrative and technical safeguards to protect stored information and prevent unauthorised disclosure.",
        ),
        p("10.2 Access to guest enquiries and other personal information is limited to designated personnel involved in reservations, operations, customer support and management, strictly to the extent necessary for their assigned responsibilities."),
        p("10.3 No method of transmission over the internet is completely secure. If a personal data breach occurs, we will inform the Data Protection Board of India and each affected Data Principal as the DPDP Act and DPDP Rules require, report cyber-security incidents to CERT-In within the time its directions prescribe, and, where the GDPR applies, notify the competent supervisory authority within 72 hours where required."),
      ],
    },
    {
      id: "your-rights",
      heading: "11. Your rights",
      blocks: [
        p("11.1 Subject to applicable law, you have the right to:"),
        list(
          "(a) obtain a summary of the personal data we process about you and the processing activities undertaken, and the identities of the Data Fiduciaries and Data Processors with whom it has been shared, with a description of the personal data shared (section 11 of the DPDP Act);",
          "(b) have your personal data corrected, completed, updated or erased (section 12 of the DPDP Act; rule 5(6) of the SPDI Rules);",
          "(c) withdraw any consent you have given (section 6(4) of the DPDP Act; rule 5(7) of the SPDI Rules);",
          "(d) have readily available means of grievance redressal (section 13 of the DPDP Act);",
          "(e) nominate another individual to exercise your rights in the event of your death or incapacity (section 14 of the DPDP Act);",
          "(f) where the GDPR applies, also restrict or object to processing and receive your personal data in a portable format.",
        ),
        p(`11.2 To exercise any of these rights, write to ${email} or to the Grievance Officer named in section 15, identifying yourself and the right you wish to exercise. We may ask for information reasonably necessary to verify your identity. We will respond within one month of receiving your request, which is within the periods the SPDI Rules, the DPDP Rules and the GDPR allow.`),
      ],
    },
    {
      id: "your-duties",
      heading: "12. Your duties",
      blocks: [
        p("12.1 Under section 15 of the DPDP Act, when exercising your rights you must comply with applicable law; must not impersonate another person while providing personal data; must not suppress any material information when providing personal data for a document or proof issued by the State; must not register a false or frivolous grievance or complaint; and must furnish only verifiably authentic information when exercising the right to correction or erasure."),
      ],
    },
    {
      id: "children",
      heading: "13. Children and persons with disabilities",
      blocks: [
        p("13.1 The Website is intended for adults planning travel and is not directed at children. A “child” means an individual who has not completed eighteen years of age. An enquiry may state the number of children travelling, as given by the adult making the enquiry; we do not otherwise knowingly process personal data of a child."),
        p("13.2 We do not process personal data of a child, or of a person with a disability who has a lawful guardian, except with the verifiable consent of the parent or lawful guardian, and we do not undertake tracking, behavioural monitoring or targeted advertising directed at children. If you believe that a child has provided us with personal data, please contact us and we will erase it."),
      ],
    },
    {
      id: "cookies-links",
      heading: "14. Cookies and third-party services",
      blocks: [
        p("14.1 The Website stores a small number of settings in your browser and, only with your consent, loads analytics, advertising and map services. The details, and how to change your choices, are set out in our Cookie Policy and in Cookie settings."),
        p("14.2 Google reviews and video reviews shown on the Website are published by their authors on Google and YouTube. When a page shows Google reviews, the reviewers’ profile pictures load from Google’s servers, which receive your IP address."),
      ],
    },
    {
      id: "grievance",
      heading: "15. Grievance Officer and complaints",
      blocks: [
        p("15.1 In accordance with rule 5(9) of the SPDI Rules and section 8(9) of the DPDP Act, we have designated the following person to address grievances and to answer questions about the processing of your personal data:"),
        list(`Name: ${grievance.name}`, `Designation: ${grievance.role}`, `Email: ${grievance.email}`, `Address: ${company}, ${officeLine}, India`),
        p("15.2 We will acknowledge your grievance promptly and resolve it within one month of receipt."),
        p("15.3 If you are not satisfied with our response, you may, after exhausting the grievance redressal mechanism above, file a complaint with the Data Protection Board of India in the manner it prescribes. If you are in the European Union, you may also complain to your local data protection authority (in Spain, the Agencia Española de Protección de Datos). In Malaysia, you may contact the Personal Data Protection Commissioner."),
      ],
    },
    {
      id: "language",
      heading: "16. Language of this Policy",
      blocks: [p(`16.1 This Policy is published in English. In accordance with section 5(3) of the DPDP Act, you may request it in any language specified in the Eighth Schedule to the Constitution of India by writing to ${email}.`)],
    },
    {
      id: "changes",
      heading: "17. Changes to this Policy",
      blocks: [
        p("17.1 We may amend this Policy to reflect changes in law or in our processing. The version number and date at the top of this page show when it was last amended. Where a change is material, we will make it prominent on the Website and, where the law requires, seek your consent again."),
      ],
    },
    {
      id: "law",
      heading: "18. Governing law",
      blocks: [p("18.1 This Policy is governed by the laws of India. Nothing in it limits any right that you have under the data protection law of the country in which you live and which cannot be excluded by agreement.")],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/terms",
  title: "Terms of Use",
  description: "The terms on which Citrine Hotels and Resorts makes its website available, including enquiries, offers, content and liability.",
  summary: "The terms on which you may use this website. An enquiry is not a booking and is free of charge; a stay or event is booked only when our reservations team confirms it to you in writing.",
  sections: [
    {
      id: "acceptance",
      heading: "1. Acceptance of these Terms",
      blocks: [
        p(`1.1 This website, citrinehotels.com (the “Website”), is owned and operated by ${company}, a company incorporated under the Companies Act, 2013 (CIN ${cin}), having its registered office at ${officeLine}, India (“Citrine”, “we”, “us” or “our”).`),
        p("1.2 These Terms of Use (“Terms”) govern your access to and use of the Website. By accessing or using the Website, you agree to be bound by these Terms, our Privacy Policy and our Cookie Policy. If you do not agree, you must not use the Website."),
        p("1.3 These Terms are an electronic record within the meaning of the Information Technology Act, 2000 and the rules made under it, and do not require a physical or digital signature."),
      ],
    },
    {
      id: "eligibility",
      heading: "2. Eligibility",
      blocks: [
        p("2.1 You may send an enquiry through the Website only if you are at least eighteen years of age and competent to contract under the Indian Contract Act, 1872. If you send an enquiry on behalf of a company or another person, you confirm that you are authorised to do so."),
      ],
    },
    {
      id: "enquiries",
      heading: "3. Enquiries are not bookings",
      blocks: [
        p("3.1 The Website provides information about the Places and allows you to send an enquiry. It does not accept bookings or payments."),
        p("3.2 Submitting an enquiry through our Website is free of charge and does not constitute a reservation, booking or legally binding contract for accommodation or other services."),
        p("3.3 A reservation for a stay or event shall be considered confirmed only when our reservations team issues written confirmation specifying the applicable rates, taxes, booking conditions, payment requirements and cancellation policy."),
        p("3.4 All confirmed bookings are subject to the specific booking terms and cancellation conditions communicated at the time of confirmation. These property-specific terms shall govern the relevant reservation and take precedence over these general Website Terms to the extent they relate to the booking, payment, modification or cancellation of the services concerned."),
        p("3.5 You agree to provide accurate and complete information in an enquiry, and to include personal data of another person only with that person’s authority."),
      ],
    },
    {
      id: "offers",
      heading: "4. Offers, packages and prices",
      blocks: [
        p("4.1 Offers and packages shown on the Website are invitations to enquire and not offers capable of acceptance. They are subject to availability, to the conditions stated with each of them, and to confirmation in writing by our reservations team."),
        p("4.2 Prices shown with an offer are indicative. The price payable, including applicable taxes, is the price stated in the written confirmation. We may amend or withdraw an offer at any time before a booking is confirmed; this does not affect bookings already confirmed."),
      ],
    },
    {
      id: "information",
      heading: "5. Information on the Website",
      blocks: [
        p("5.1 We take reasonable care to keep the information on the Website accurate and current, but it is provided for general information and may change without notice. Photographs illustrate a Place and may not depict the specific room or facilities allocated to you. Facilities, activities and services may be seasonal, may depend on the weather, may require advance reservation and may be changed or withdrawn by the Place. Please confirm any matter that is important to you before your booking is confirmed."),
      ],
    },
    {
      id: "use",
      heading: "6. Acceptable use",
      blocks: [
        p("6.1 You agree not to:"),
        list(
          "(a) use the Website for any purpose that is unlawful or prohibited by these Terms, or send any false, fraudulent or misleading enquiry;",
          "(b) impersonate any person or misrepresent your identity or your affiliation with any person;",
          "(c) gain or attempt to gain unauthorised access to any part of the Website, its servers or any connected system, or interfere with or disrupt the Website;",
          "(d) introduce any virus, malicious code or other harmful material;",
          "(e) copy, scrape, harvest or extract content or data from the Website by automated or manual means, except as permitted in section 7; or",
          "(f) use the Website in a manner that infringes the rights of any person or violates the Information Technology Act, 2000 or any other applicable law.",
        ),
      ],
    },
    {
      id: "ip",
      heading: "7. Intellectual property",
      blocks: [
        p("7.1 The Website and its content, including text, photographs, videos, logos, trade marks, names of the Places, designs and software, are owned by Citrine or by its licensors, including the owners of the Places, and are protected by the Copyright Act, 1957, the Trade Marks Act, 1999 and other applicable law."),
        p("7.2 You may view the Website and share links to its pages for your personal, non-commercial use. No other right or licence is granted to you. Any other use, reproduction or adaptation requires our prior written consent."),
      ],
    },
    {
      id: "third-parties",
      heading: "8. Reviews, links and third-party services",
      blocks: [
        p("8.1 Google reviews on the Website are displayed as their authors published them on Google, without alteration. Video reviews are the work of their creators and play from YouTube. They express the opinions of their authors and not of Citrine."),
        p("8.2 The Website contains links to, and displays content from, services operated by third parties, including WhatsApp, Google Maps, YouTube and social networks. Their own terms and privacy policies govern your use of them. We do not control and are not responsible for those services."),
      ],
    },
    {
      id: "disclaimer",
      heading: "9. Disclaimer",
      blocks: [
        p("9.1 The Website is provided on an “as is” and “as available” basis. To the fullest extent permitted by applicable law, we make no representation or warranty, express or implied, that the Website will be uninterrupted, timely, secure or free of errors or harmful components, or that information on it is complete or accurate."),
      ],
    },
    {
      id: "liability",
      heading: "10. Limitation of liability",
      blocks: [
        p("10.1 To the fullest extent permitted by applicable law, Citrine shall not be liable for any indirect, incidental, special, exemplary or consequential loss or damage, including loss of profits, revenue, business opportunities, goodwill, anticipated savings or data, arising out of or in connection with your access to, use of, or inability to use the Website, or your reliance on any information, content or material made available through it."),
        p("10.2 Citrine’s obligations and responsibilities in relation to any accommodation, event or other service shall be governed by the applicable written booking confirmation and the specific terms and conditions communicated in connection with that booking."),
        p("10.3 Nothing in these Terms shall exclude, restrict or limit any liability, obligation or consumer right that cannot lawfully be excluded, restricted or limited under applicable law. Nothing herein shall affect your statutory rights under the Consumer Protection Act, 2019, or applicable consumer protection legislation in the jurisdiction where you reside."),
      ],
    },
    {
      id: "indemnity",
      heading: "11. Indemnity",
      blocks: [
        p("11.1 You agree to indemnify Citrine against any claim, loss, liability or reasonable expense (including legal fees) arising from your breach of these Terms or your misuse of the Website, to the extent caused by that breach or misuse."),
      ],
    },
    {
      id: "privacy",
      heading: "12. Privacy and cookies",
      blocks: [p("12.1 Our processing of personal data is described in our Privacy Policy, and what the Website stores in your browser in our Cookie Policy. You may change your choices at any time in Cookie settings.")],
    },
    {
      id: "force-majeure",
      heading: "13. Events beyond our control",
      blocks: [p("13.1 We shall not be liable for any failure or delay in making the Website available, or in responding to an enquiry, caused by events beyond our reasonable control, including natural disasters, epidemics, acts of government, failure of telecommunications or power networks, or cyber attacks.")],
    },
    {
      id: "grievance",
      heading: "14. Grievances",
      blocks: [
        p("14.1 Any complaint about the Website or these Terms may be addressed to our Grievance Officer:"),
        list(`Name: ${grievance.name}`, `Designation: ${grievance.role}`, `Email: ${grievance.email}`, `Address: ${company}, ${officeLine}, India`),
        p("14.2 We will acknowledge your complaint promptly and resolve it within one month of receipt."),
      ],
    },
    {
      id: "law",
      heading: "15. Governing law and jurisdiction",
      blocks: [
        p("15.1 These Terms shall be governed by and construed in accordance with the laws of India. Subject to Clause 15.2 and applicable statutory provisions, the courts of competent jurisdiction in Thiruvananthapuram, Kerala, India, shall have exclusive jurisdiction over disputes arising out of or in connection with these Terms or the use of the Website."),
        p("15.2 Nothing in this section limits your right, as a consumer, to file a complaint before a Consumer Disputes Redressal Commission having jurisdiction under the Consumer Protection Act, 2019, or any non-excludable right under the law of the country in which you live."),
      ],
    },
    {
      id: "general",
      heading: "16. General",
      blocks: [
        list(
          "(a) Severability. If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall continue in full force and effect.",
          "(b) Waiver. No failure or delay by us in exercising any right under these Terms operates as a waiver of it.",
          "(c) Assignment. We may assign or transfer our rights and obligations under these Terms to a successor entity. You may not assign yours without our prior written consent.",
          "(d) Entire agreement. These Terms, with the Privacy Policy and the Cookie Policy, constitute the entire agreement between you and us regarding your use of the Website. A booking is governed by its written confirmation.",
          `(e) Notices. Notices to us must be sent to ${email} or to our registered office. We may give notices to you at the contact details you provided or by publishing them on the Website.`,
        ),
      ],
    },
    {
      id: "changes",
      heading: "17. Changes to these Terms",
      blocks: [p("17.1 We may amend these Terms at any time by publishing the amended version on the Website. The version number and date at the top of this page show when they were last amended. Your continued use of the Website after an amendment constitutes acceptance of it.")],
    },
  ],
};

/** Every key this site stores in the browser. lib/content.test.ts checks the code sets no key that is missing here. */
export const storageKeys = [
  { name: "citrine-consent", where: "Local storage", purpose: "Remembers your choices in Cookie settings", kind: "Strictly necessary", lasts: "Until you clear this site’s data" },
  { name: "citrine-hero-paused", where: "Session storage", purpose: "Remembers that you paused the homepage slideshow", kind: "Strictly necessary", lasts: "Until you close the tab" },
  { name: "citrine-intro", where: "Session storage", purpose: "Remembers that the opening logo has been shown, so it plays only once a visit", kind: "Strictly necessary", lasts: "Until you close the tab" },
  { name: "citrine-featured-closed", where: "Session storage", purpose: "Remembers that you closed the featured offer", kind: "Strictly necessary", lasts: "Until you close the tab" },
  { name: "citrine-featured-turn", where: "Local storage", purpose: "Shows a different featured offer on your next visit", kind: "Preferences (you can turn it off)", lasts: "Until you clear this site’s data" },
  { name: "citrine-review", where: "Cookie", purpose: "Turns on the review mode Citrine’s team uses to check the website; set only when someone opens a review link", kind: "Strictly necessary", lasts: "Until you close the browser" },
];

export const cookies: LegalDoc = {
  path: "/cookies",
  title: "Cookie Policy",
  description: "The cookies and similar technologies the Citrine Hotels and Resorts website uses, why, and how to give or withdraw consent.",
  summary: "What this website stores in your browser, the analytics, advertising and map services it loads only with your consent, the content it shows from other companies, and how to change your choice.",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      blocks: [
        p(`1.1 This Cookie Policy is issued by ${company} (“Citrine”, “we”, “us” or “our”) and forms part of our Privacy Policy. Terms defined in the Privacy Policy have the same meaning here.`),
        p("1.2 “Cookies” are small text files placed on your device by a website. This Policy also covers similar technologies, such as local storage, session storage and scripts that collect information from your browser, all of which we refer to as “cookies”."),
        p("1.3 Other than strictly necessary cookies, nothing described in this Policy is placed on your device or loaded from another company until you consent to it. Rejecting non-essential cookies is as easy as accepting them, and the Website works fully either way."),
      ],
    },
    {
      id: "ours",
      heading: "2. What the Website stores",
      blocks: [
        {
          table: {
            caption: "What this website stores in your browser",
            head: ["Name", "Where", "What it does", "Type", "How long"],
            rows: storageKeys.map((k) => [k.name, k.where, k.purpose, k.kind, k.lasts]),
          },
        },
        p("2.1 None of these contain your name or contact details, and none are sent to us or to anyone else. Strictly necessary items are used only to provide what you ask for and to remember your consent choices, and do not require your consent."),
      ],
    },
    {
      id: "with-consent",
      heading: "3. Analytics and advertising, with your consent",
      blocks: [
        p("3.1 The following services load only if you allow their group in the cookie banner or in Cookie settings. Their cookies are set by the companies that provide them, which determine how long those cookies last and may change them."),
        {
          table: {
            caption: "Analytics and marketing cookies",
            head: ["Tool", "Group", "What it does", "Cookies it sets"],
            rows: [
              ["Google Analytics", "Analytics", "Counts visits and shows how the Website is used and how visitors found it", "_ga, _ga_<id>"],
              ["Google Tag Manager", "Analytics", "Loads the Google tags we use, under the same consent; it sets no cookies of its own", "None"],
              ["Microsoft Clarity", "Analytics", "Heatmaps and recordings of how pages are used, without what you type into forms", "_clck, _clsk"],
              ["Meta Pixel", "Marketing", "Shows our advertisements to visitors on Facebook and Instagram and measures them", "_fbp"],
            ],
          },
        },
        p("3.2 When a visitor sends an enquiry, the Website tells the analytics and advertising services that an enquiry was sent, if you have allowed them. It does not send them your name, telephone number, email address or what you wrote."),
      ],
    },
    {
      id: "others",
      heading: "4. Content from other companies",
      blocks: [
        list(
          "(a) Google Maps. Pages with a map load it from Google only if you allow Google Maps; Google may then set cookies and receives your IP address. Until then the page shows a link to Google Maps instead.",
          "(b) Google reviews. Pages that show Google reviews load the reviewers’ profile pictures from Google’s servers when the page opens, so Google receives your IP address and browser details. No Google cookies are set by these pictures.",
          "(c) YouTube. Video reviews show a preview image from YouTube’s image server. The video itself loads from youtube-nocookie.com only when you press play; once it plays, YouTube may store data in your browser.",
          "(d) Cloudflare Turnstile. The enquiry forms load a check from Cloudflare that distinguishes people from automated programs, usually without asking you anything. It sets no cookies; Cloudflare receives your IP address and browser details for the check.",
          "(e) WhatsApp and social networks. Their links open their own applications or websites, which use their own cookies.",
        ),
        p("4.1 These companies explain their processing in their own privacy and cookie policies."),
      ],
    },
    {
      id: "choices",
      heading: "5. Giving and withdrawing consent",
      blocks: [
        p("5.1 You may give, change or withdraw your consent at any time in Cookie settings, which is linked from the footer of every page. Withdrawal takes effect immediately for the future; it does not affect processing carried out before it. We record your choice, with its date and version, in your browser so that we can respect it and show that we did."),
        p("5.2 You may also delete or block cookies and site data in your browser’s settings. The Website will continue to work, but it will not remember your choices."),
      ],
    },
    {
      id: "changes",
      heading: "6. Changes and contact",
      blocks: [p(`6.1 We may amend this Policy when the Website’s use of cookies changes. If we add a service that requires consent, we will ask for your consent again. Questions may be sent to ${email} or to the Grievance Officer named in the Privacy Policy.`)],
    },
  ],
};

export const cookieSettings = {
  path: "/cookie-settings",
  title: "Cookie settings",
  description: "Choose what the Citrine Hotels and Resorts website may store in your browser and load from Google.",
  summary: "Choose what this website may store in your browser and what it may load from other companies. Nothing beyond the strictly necessary loads until you allow it. Your choice is saved in this browser and applies straight away.",
  options: [
    { key: "necessary", title: "Strictly necessary", text: "Remembers your choices here and things you ask for, such as pausing the slideshow. These are always on.", fixed: true },
    { key: "analytics", title: "Analytics", text: "Google Analytics, Google Tag Manager and Microsoft Clarity: how the website is used, so we can improve it.", fixed: false },
    { key: "marketing", title: "Marketing", text: "The Meta Pixel: shows our places to you in ads on Facebook and Instagram, and measures those ads.", fixed: false },
    { key: "maps", title: "Google Maps", text: "Shows the map on stay pages. Google may set cookies and receives your IP address when the map loads.", fixed: false },
    { key: "prefs", title: "Preferences", text: "Shows a different featured offer on each visit.", fixed: false },
  ],
} as const;

export const legalPages = [privacy, terms, cookies];
export const legalLinks = [
  { label: "Privacy Policy", href: privacy.path },
  { label: "Terms of Use", href: terms.path },
  { label: "Cookie Policy", href: cookies.path },
  { label: "Cookie settings", href: cookieSettings.path },
];
