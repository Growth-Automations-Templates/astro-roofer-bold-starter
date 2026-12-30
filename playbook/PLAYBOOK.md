# Roofing Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/roofing-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=roofing-launch-pack)

Built for local roofing contractors to win homeowner trust after wind or hail, qualify roof issues before rolling a truck, follow up high-ticket estimates cleanly, and grow neighborhood referrals.

## The 4-Lane Playbook Map

### Customer Lane

- **Homeowner requests a storm check or roof estimate**
  - Why: Collects roof issue, material, and town upfront before sending an estimator.
  - Uses: Roof inspection and estimate request, Quick local roofing callback
- **Homeowner picks an on-site roof inspection slot**
  - Why: Turns storm anxiety into a confirmed inspection window without phone tag.
  - Uses: On-site roof inspection

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Roofing Jobs
- **Two calm estimate check-ins run automatically**
  - Why: Keeps high-ticket roof quotes moving and stops the moment the owner replies.
  - Uses: Roofing estimate follow-up

### Owner & Team Lane

- **Send photos and written quote, then move job to Quoted**
  - Why: Starts the calm estimate follow-up automatically while crews stay on roofs.
  - Uses: Moving a job to Quoted starts estimate follow-up
- **Complete final cleanup, review ask, and referral follow-up**
  - Why: Builds local proof photos and neighborhood word of mouth from every roof.
  - Uses: Moving a job to Done starts review and referral checklist, Final cleanup, review, and neighbor referral check
- **Share weekly roof before-and-after photos and storm tips**
  - Why: Proves you are an active local crew long before the next hailstorm hits.
  - Uses: Weekly posting times

## Forms

### Roof inspection and estimate request

Captures roof issue, roof material, and address before sending an estimator.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Property town or ZIP code | `address_or_town` | text | Yes |
| What prompted your roof check? | `roof_issue` | select | Yes |
| Current roof material | `roof_type` | select | No |
| Anything helpful to know before we inspect? | `message` | textarea | Yes |

### Quick local roofing callback

Fast callback form for storm damage or urgent leak checks.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Town or ZIP code | `address_or_town` | text | Yes |
| Type of help | `need` | select | No |

## Booking Types

- **On-site roof inspection** (45 min) — A local roofer inspects shingles, flashing, and attic decking, shares clear photos of what we find, and gives an honest repair or replacement quote.

## Pipelines & Stages

### Roofing Jobs

| Order | Stage | Probability |
|---|---|---|
| 1 | New | 10% |
| 2 | Inspected | 35% |
| 3 | Quoted | 50% |
| 4 | Scheduled | 85% |
| 5 | Done | 100% |

## Automated Follow-Up Emails

### Roofing estimate follow-up

Two calm follow-ups after sending a roof quote: Day 2 and Day 6, stopping on reply.

#### Email 1 — Day 2
**Subject:** Checking in on your roof inspection and quote — {{businessName}}

```text
Hi {{firstName|there}},

Just making sure the roof photos and written options we sent arrived clearly. Happy to walk through shingle warranties, ventilation details, or repair vs. replacement scope anytime.

Reply here or call {{businessPhone}} with any questions.

{{businessName}}
```

#### Email 2 — Day 6
**Subject:** Still comparing roofing options?

```text
Hi {{firstName|there}},

One quick final check-in on your roof estimate from {{businessName}}. If you went another direction, no hard feelings — and if you would like to reserve a crew date or tweak the scope, reply here or call {{businessPhone}}.

{{businessName}}
{{businessPhone}}
```

## Stage Automations

- **Moving a job to Quoted starts estimate follow-up:** At stage **Quoted**, start **Roofing estimate follow-up**.
- **Moving a job to Done starts review and referral checklist:** At stage **Done**, start **Final cleanup, review, and neighbor referral check**.

## Team Checklists

### Final cleanup, review, and neighbor referral check

| Day | Task | Details |
|---|---|---|
| Day 1 | Complete nail magnet sweep, snap after-photos, and send Google review link | Clean yards and finished roof photos win both reviews and neighbors. |
| Day 14 | Check in after install to confirm clean cleanup and ask for neighbor referrals | Homeowners who just replaced a roof know which neighbors have aging shingles. |
| Day 365 | 12-month warranty and post-storm roof check courtesy note | Reinforces local longevity over out-of-town storm chasers. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:30 | facebook, linkedin |
| Thursday | 12:00 | facebook, instagram |
| Saturday | 09:30 | facebook |

## Setup Details Needed Before Launch

- **What is your roofing company called?** — Shown as the sender on your follow-up emails.
- **Best phone number for storm and inspection calls** — Printed in your emails so customers can call instead of replying.
- **Office or mailing address** — Emails to customers must show a postal address.
- **Primary town or service hub**
- **Standard inspection and office hours** — For example: Mon to Fri, 7 to 5.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **Roofing Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=roofing-launch-pack).
