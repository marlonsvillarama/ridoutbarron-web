# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Individuals, families and small businesses in Calgary and southern Alberta (Red Deer, Lethbridge, Medicine Hat, Canmore, Okotoks, Airdrie, High River, Chestermere, Strathmore, Cochrane and surrounding areas) who need a lawyer. Many arrive mid-situation: served with a lawsuit, buying or selling property, starting or restructuring a business, planning an estate or handling a loved one's.

## Product Purpose

The marketing website of Ridout Barron, Barristers & Solicitors. It explains what the firm does, introduces the people, offers plain-language guides, and turns a visitor's situation into a first contact (form or phone). Success is a well-matched inquiry from someone who understands what happens next.

## Positioning

A small family practice with roots in Calgary law since 1913 (Barron and Barron; the Barron Building; a Privy Council appeal in 1938). Three lawyers and three staff: clients work directly with the lawyer handling their file rather than being passed down a chain.

## Operating Context

- Practice areas: Civil Litigation, Corporate & Commercial, Real Estate, Wills & Estates.
- People: Peter W.K. Ridout (Partner, litigation), Jacqueline A. Barron (Partner, wills & estates), Lilian J. Howard (Associate), Robin Ewing (Senior Real Estate Paralegal), Rana El Hajj Ahmad (Paralegal), Marielle Villarama (Office Manager).
- Office: 802 13th Avenue SW, Calgary; Monday to Friday, 9:00 am to 5:00 pm; +1-403-278-3730.
- Contact happens through the website form (`/inquire`, sent via Resend) or by phone.

## Capabilities and Constraints

- SvelteKit 2 / Svelte 5 site, prerendered, deployed on Vercel. Content in Markdown (mdsvex) under `src/content`.
- The firm does not promise a specific reply time; copy says "a member of our team will be in touch shortly".
- Contacting the firm does not create a lawyer-client relationship; visitors are told not to send confidential information until one exists (final wording pending the firm's approval).

## Brand Commitments

- Name: Ridout Barron (lowercase wordmark "ridout barron" in the header; boxed lockup with "Barristers & Solicitors" in the footer).
- Tagline: "Prairie Roots. Forward Thinking."
- Voice: plain, practical, human. "Clear advice · Practical options · People you can talk to."

## Evidence on Hand

- Real team portraits: `static/images/team/mid/*.webp`, `static/images/team/team_bw.webp`.
- History photos (Calgary 1928, 1943; Barron Building): `static/images/history/`, `static/images/barron_bldg.webp`.
- 20 plain-language guide articles: `src/content/posts/`.
- Three client testimonials (two estates, one general): `src/lib/components/home/testimonials.svelte`.
- Absent, never to be fabricated: case results, client counts, awards, fees, response-time guarantees.

## Product Principles

1. Lead with the visitor's situation, not the firm's taxonomy.
2. Name the people: a person, not a department, answers the inquiry.
3. Plain language over legal jargon; explain what happens next.
4. Earn trust with real history and real faces, never invented proof.
5. New copy is drafted for the firm's approval before it ships.

## Accessibility & Inclusion

WCAG 2.1 AA: contrast-checked colour tokens, visible keyboard focus, reduced-motion respected throughout.
