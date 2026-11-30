# Systelligence Landing Page Copy

Final copy (v1) for the systelligence.io homepage, ready for development, written top to bottom in page order. Main copy is about 800 words. Updated 29 November 2026.

**Files in this hand-off**

- `systelligence-landing-page-copy.md` (this file): all page copy, design notes and the booking flow.
- `case-method-flow.html`: a working prototype of the animated CASE Method component for section 4. Open it in a browser to see it. Rebuild it in the site's own stack, colours and fonts.

**How to read this file**

- **Plain text** = copy that goes on the page.
- **"Note:"** = design or build guidance, not shown on the page.
- **\[Square brackets\]** = placeholders to fill with real facts before launch. Never publish a placeholder or an invented number.
- **Every button** opens the same booking calendar: one goal for the whole page.

## 1. Sticky header and hero

**Sticky header** (stays visible on scroll, especially on mobile)

- Logo: Systelligence
- Links: The CASE Method · Offers · Guarantee · FAQ
- Button: **Get 50 free law firms**

**Eyebrow** (small text above the headline)

GTM engineering for legal tech companies

**Headline**

# The outbound system that finds, reaches and books law firm owners for you

**Subhead**

You build the product. We find the law firms that need it, reach their owners and book qualified meetings on your calendar. You own every domain, list and sequence.

**Primary button**

Send me 50 law firms that fit my ICP

**Under the button**

Free. Book a 15-min call. Within 3 days, get 50 verified law firm decision-makers and a ready-to-send email sequence.

**Guarantee line**

On our Pipeline Engine: 8 qualified meetings in 45 days, or we keep working for free.

**Hero VSL** (the only video on the page)

- A 3–5 min founder-to-camera video beside or just under the headline. Script to be decided later.
- Click-to-play with a thumbnail: founder's face + "How we book law firm owners (4 min)". Captions on.
- The headline, subhead, button and guarantee line stay visible above the fold. The video never pushes the button down.

Note: no other videos on the page for now (no walkthrough or testimonial clips).

## 2. Problem

**Section heading**

You built a product lawyers need. Getting in front of them is the hard part.

**Pain cards** (4 short cards, icon + line)

1. **You're still the only one selling.** Demos, follow-ups and prospecting all run through your calendar, while the roadmap waits.
2. **Front desks block your calls.** Law firm receptionists are trained to say no. The owner never hears your name.
3. **Your emails sound like everyone else's.** Partners get 15+ cold pitches a week. They delete anything that reads like SaaS spam.
4. **You've been burned before.** An agency blasted your market, burned your domain, and booked meetings with nobody who could buy.

Note: no button here. The section leads straight into the next one. Keep each card to one bold line plus one sentence.

## 3. Why the usual fixes fail

**Section heading**

The three usual fixes, and why they stall

|  | Hire an SDR | Hire a generic agency | Do it yourself |
| --- | --- | --- | --- |
| Cost | $70K–100K a year, plus tools | $3K–10K a month | Your evenings and weekends |
| Time to first meeting | 3–6 months of ramp | Weeks, if they find the right people | Whenever you find time |
| Knows law firms? | Only what you teach them | No. Same copy for dentists and lawyers | Yes, but no time to use it |
| Risk | Leaves, and takes the know-how with them | Burns your domain and your name | Pipeline stops when you're busy |

**Bridge line**

There's a fourth option: a system built only for selling to law firms, that you own from day one. We call it the CASE Method.

Note: show the comparison as a clean table on desktop; on mobile, stack it as three cards (one per option).

## 4. The CASE Method

**Section heading**

How we fill your calendar: the CASE Method

**Subhead**

Behind every booked meeting is a lot of careful work. Here's the whole machine, and what each part does for you.

**Toggle**

Simple view · Under the hood

**Component**

The animated CASE flow (see `case-method-flow.html`): four lanes, data flowing from 8 sources to a booked meeting, one highlighted firm travelling the whole path. Hover or tap any step for a one-line explanation.

**Captions** (one under each lane; on mobile, these are the simple-view cards)

- **C · Chart your ICP.** We map exactly which law firms buy from you: practice area, size, state and who decides. Built only for legal tech, one practice area at a time.
- **A · Assemble verified data.** We pull firms from many sources, find the owner (not the front desk) and verify every email twice. Bad data gets thrown out.
- **S · Send safely.** Plain-text emails written for lawyers go out in small batches of 50–100 firms, from warmed domains registered in your name.
- **E · Engage and book.** Every reply is sorted within hours. Interested owners land on your calendar, and results sharpen the next batch.

**Ownership line**

You own every domain, list and sequence. Leave anytime, keep it all.

Button: **Send me 50 law firms that fit my ICP**

Under button: Free. 15-min call. Your list and sequence in 3 days.

**How this section fits the page** (design notes)

- **It answers the section before it.** "Why the usual fixes fail" ends with "We call it the CASE Method", and the next screen shows it. Problem, failed fixes, our method, offers: one story.
- **One frame, three layers.** Heading, then the component in a card with the same corner radius and border as the offer cards, then the captions aligned under each lane. The eye moves from the complex picture down to the plain words.
- **No new colours or fonts.** The flow uses the page's own accent for the C, A, S and E markers and the moving dots; red appears only on "Rejected". It should look like it was designed with the page, not dropped in.
- **Fits one screen on desktop.** About 640px tall for the diagram, so heading, diagram and captions are seen together.
- **Mobile: simple first.** Phones show the four simple cards by default; "Under the hood" opens the full diagram in a side-scrolling frame.
- **Motion with restraint.** Start the animation only when the section scrolls into view, and turn it off for visitors who prefer reduced motion.
- **The name repeats in three places, so it feels like one system:** the VSL's mechanism part, this section, and a short "Runs on the CASE Method" line on both offer cards.

## 5. Offers

**Section heading**

Two ways to work with us

**Card 1: Pipeline Engine** (label: Most popular · We run it for you)

*Qualified law firm meetings on your calendar, every month.*

Runs on the CASE Method.

- Your ICP mapped by practice area, firm size and state
- 2,000–5,000 law firms with verified owner and partner emails
- Sending domains set up in your name, warmed and protected
- Email + LinkedIn sequences written for lawyers, approved by you
- Replies handled and meetings booked within hours
- Weekly report: sends, replies, meetings, pipeline

Best for: founders still doing all the selling.

Button: **Send me 50 law firms that fit my ICP**

Under button: 8 qualified meetings in 45 days, or we keep working for free.

**Card 2: System Build** (label: We build it, your team runs it)

*Your own tested outbound machine, live in 30 days.*

Runs on the CASE Method.

- ICP, buyer personas and objection playbook for your market
- Reusable Clay tables for finding and enriching law firms
- 1,000–2,000 verified contacts, ready to load
- Domains, inboxes and warm-up done right
- Sequence library + HubSpot pipeline and routing
- A live 2-week test campaign, SOPs, Looms and 2 training calls

Best for: teams with a first SDR or growth hire.

Button: **Send me 50 law firms that fit my ICP**

Under button: Under a 2% reply rate on the test? We rewrite the messaging and run it again, free.

Note: show the two cards side by side on desktop, stacked on mobile. Both buttons go to the same free-list booking.

## 6. Your first 30 days

**Section heading**

From first call to booked meetings in about 4 weeks

1. **15-min ICP call (day 1).** We map who you sell to: practice areas, firm size, states, decision-makers.
2. **Your free 50-firm sample (by day 3).** 50 verified law firm decision-makers plus a full email sequence. Yours to keep.
3. **Build (weeks 1–3).** Lists, domains, warm-up, copy and CRM, all set up in your name.
4. **Launch (week 4).** Researched batches go out. Replies get handled. Meetings land on your calendar.

Text link: **See if you're a fit →** (opens the booking calendar)

Note: draw this as a horizontal 4-step line with the day or week marked on each step.

## 7. Proof

**Section heading**

Messages from the people we've built for

**Screenshot wall**

A scrolling wall of real screenshots of Slack, WhatsApp and email messages from our clients. Fahim will supply the screenshots.

Note: real messages only, used with each client's permission. Blur any private details (phone numbers, emails, client names they don't want shown). Two rows scrolling in opposite directions, pausing on hover.

Button: **Send me 50 law firms that fit my ICP**

Under button: Free. 15-min call. Your list and sequence in 3 days.

## 8. Guarantee

**Section heading**

8 qualified meetings in 45 days. Or we keep working, free.

**Body**

We take the risk, not you. If our Pipeline Engine doesn't put 8 qualified meetings on your calendar within 45 days of launch, we keep running it at no cost until it does.

**What counts as a qualified meeting**

- The firm matches the ICP we agree on together (practice area, size, location)
- You meet a decision-maker: owner, partner, managing partner or firm administrator
- The meeting actually happens. No-shows don't count; we rebook them
- They agreed to talk about your product, not a general chat

**Small print** (in plain words)

The 45 days start at launch (week 4). You approve copy within 3 business days and take the meetings we book.

**For System Build clients**

We promise a 2%+ reply rate on your 2-week test campaign. If it comes in under 2%, we rewrite the messaging and run a second test free.

Button: **Send me 50 law firms that fit my ICP**

Note: give this section a strong visual treatment (a badge or a bordered box). It's the page's biggest trust moment.

## 9. Pricing and founding client offer

**Section heading**

Founding client pricing: 7 of 10 spots left

**Intro line**

We're taking on 10 founding legal tech clients at a lower price, in return for a case study once we deliver.

|  | Pipeline Engine | System Build |
| --- | --- | --- |
| Founding price | $1,500 setup + $2,000/month | $3,500 one-time |
| Standard price | $2,500 setup + $3,000/month | $5,000–7,500 |
| Term | 3 months, then month-to-month | 30 days + 30 days support |
| Guarantee | 8 qualified meetings in 45 days | 2%+ reply rate or free rewrite |
| You own | Domains, lists, sequences, CRM data | Everything, plus SOPs and training |

**Value line**

Three months of Pipeline Engine costs less than three months of an SDR's salary. And it's live in 4 weeks, not 4 months.

Button: **Claim a founding spot**

Under button: Starts with a free 15-min call and your free 50-firm list.

Note: show the full price table, exactly as above. Tools and data (about $300–500/month) are billed separately, as the FAQ says. The spots count must stay true: make it easy to edit, and update it whenever a founding client signs.

## 10. FAQ

**Will cold outreach hurt our reputation with lawyers?** Not the way we do it. We send small, researched batches in plain text, written for each practice area. You approve every sequence before it goes out.

**What if our domain gets flagged?** We never send from your main domain. We set up separate domains in your name, warm them for 2–3 weeks, verify every email and keep bounces under 2%.

**Why not just hire an SDR?** You can, and later you probably should. An SDR costs $70K–100K a year and takes months to ramp, often with no playbook. Our System Build gives your first hire a working machine on day one.

**How fast will we see meetings?** Campaigns launch in week 4, once domains are warm. The 45-day guarantee starts then.

**Do you know how law firms buy?** It's all we focus on. At small firms, the owner usually decides alone, front desks block cold calls, and partners respond to revenue, not "hours saved". Our process is built around that.

**Who owns the domains, lists and copy?** You do. Everything is set up in your name. If you leave, you keep it all.

**What does the free 50-firm list include?** 50 law firms that match your ICP, with verified decision-maker contacts, plus a full email sequence written for them. It's yours to keep, even if we never work together.

**Are tools included in the price?** Tools and data (about $300–500/month) are billed separately, in your name, so you keep access.

**Which law firms can you reach?** Solo, small and mid-size US firms in any practice area: PI, immigration, family, estate planning, employment and more.

Note: use an accordion (click to expand) to keep the page short.

## 11. Final CTA

**Heading**

Get back to building. We'll find, reach and book the law firms.

**Body**

Start with a free 15-minute call. We'll map your ICP, then send you 50 verified law firm decision-makers and a ready-to-send email sequence within 3 days.

Button: **Send me 50 law firms that fit my ICP**

Under button: Free · 15 minutes · Yours to keep, even if we never work together.

Guarantee line: On our Pipeline Engine, 8 qualified meetings in 45 days, or we keep working for free.

**Footer**

Systelligence · GTM engineering for legal tech · \[email\] · \[LinkedIn\] · \[postal address\] · Privacy policy

Note: footer details will be supplied by Fahim. The postal address also keeps us consistent with the CAN-SPAM details used in our own outreach.

## 12. Booking flow and emails

Every button opens the calendar directly (Calendly or Cal.com). No separate form page.

**The flow**

1. Visitor clicks any button → calendar opens with 15-min slots in US business hours.
2. They pick a time and fill in 3 fields: name, work email, company website. One optional field: "Anything we should know?"
3. Confirmation page and email.
4. Before the call: we research their website and check the disqualifier list.
5. **Call 1 (15 min): ICP call.** Map practice areas, firm size, states, buyers. No pitch.
6. **Within 3 business days:** build 50 firms + sequence; book Call 2.
7. **Call 2 (20 min): walkthrough.** Present the list and sequence, then: "Want us to run this for you?"

**Calendar event title**

Your free 50-firm list: ICP call with Systelligence

**Confirmation page**

You're booked. On the call, we'll map who you sell to. Within 3 days of it, you'll get 50 verified law firm decision-makers and a ready-to-send email sequence. Free, and yours to keep.

**Confirmation email**

- Subject: Your free 50-firm list starts \[day, time\]
- Body:

> Hi \[first name\],
>
> You're booked for \[day, time\]. It's a 15-minute call to map who you sell to: practice areas, firm size, states and decision-makers.
>
> Within 3 business days, we'll send you 50 verified law firm contacts that match, plus a full email sequence written for them.
>
> To make the call faster, think about your 3 best customers and why they bought.
>
> See you then,
> Fahim, Systelligence

**Reminder, 24 hours before**

- Subject: Tomorrow: your 50-firm list
- Body: Quick reminder: we're mapping your ICP tomorrow at \[time\]. Need a different time? \[Reschedule link\]

**Reminder, 1 hour before**

- Subject: Starting in 1 hour
- Body: We start at \[time\]. Here's the link: \[meeting link\]

**No-show email** (send once)

- Subject: Missed you today
- Body: No problem, things come up. Your free 50-firm list is still waiting. Grab a new time here: \[link\]

Note: if they miss a second time, stop following up.

## 13. Open items before launch

- [ ] Screenshots of real client messages, with permission (section 7)
- [ ] Write and record the hero VSL (section 1)
- [ ] Build the CASE flow component in the site's own colours and fonts (section 4)
- [ ] Booking tool (Calendly or Cal.com), US time slots, reminders switched on (section 12)
- [ ] Business email, LinkedIn and postal address for the footer (section 11)
- [ ] Keep the founding spots count accurate (section 9)
- [ ] Ask 3–5 founders to say back what we do after 5 seconds on the page
