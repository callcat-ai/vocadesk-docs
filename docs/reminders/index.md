---
title: Appointment reminders (phone calls)
summary: Let an agent phone patients before their Cliniko appointment to confirm or cancel it, and choose who is called, how they are checked and what is said.
tags:
  - reminders
  - bookings
  - clients
  - agents
  - settings
keywords:
  - appointment reminder
  - outbound call
  - confirm appointment
  - cancel appointment
  - shadow week
  - dry run
  - voicemail
  - cliniko
  - no-shows
help_key: reminders.overview
help_keys:
  - reminders.dry_run
  - reminders.agent
  - reminders.allow_actions
  - reminders.retry_after_voicemail
  - reminders.verify
  - reminders.overlap_policy
  - reminders.voicemail_mode
  - reminders.record_calls
  - reminders.say_appointment_type
  - reminders.remind_email_only
  - reminders.spoken_name
  - reminders.sensitive_specialty
  - reminders.neutral_agent
---

# Appointment reminders (phone calls) {#overview}

With **reminders**, an agent phones a patient before their appointment in
[Cliniko](https://www.cliniko.com). The agent says who is calling, checks it is the
right person, reads out the appointment and asks: can you make it?

The patient can **confirm** or **cancel**. If they want a different time, the agent
takes a message and your team follows up. Nothing is ever sold or offered on these calls.

This page is the reference for the **Reminders** settings of a [client](../clients.md).
Reminders build on [appointment bookings](../bookings/index.md), so connect Cliniko
there first.

| Page | What it covers |
|---|---|
| [Set up reminders](setup.md) | The onboarding checklist, from Cliniko's own reminders to the shadow week |
| [Privacy notice wording](privacy-notice.md) | Text you can paste into your privacy notice, and how patients stop the calls |

## Who sees the settings

Reminders are off until a super-admin switches them on for your operator (see
[Administration](../admin.md#reminders-operator)). Then operator admins see the reminder
settings on the client's **Bookings** tab. Regular users do not.

## What a reminder call does

1. About a day before the appointment, inside your calling hours, the agent phones the
   number Cliniko holds for the patient.
2. A short recorded line plays first: this is an automated call from your clinic's name.
3. The agent asks for the patient by first name and checks who it is (see
   [How patients are checked](#verify)).
4. Only after that does it read out the day, time and practitioner.
5. The patient confirms, cancels or asks for a call back. The agent says goodbye.

The agent never says the patient's name to someone who has not been checked. It never
leaves health details on a voicemail unless you choose that.

Anything that needs a person, such as a patient who did not answer or wants another
time, appears in your daily **needs attention** email.

## Shadow week {#dry-run}

New clients start in **shadow mode**. The system works out which reminders it would send
and shows them in the panel, but **places no calls**. Use it to check that the right
appointments are picked up and the times look sensible.

Turn shadow mode off only when you are happy with what you see. We suggest a gradual
start: a week in shadow mode, then calls to staff phones only, then real patients. The
[setup checklist](setup.md#shadow-week) has the steps.

## Reminder agent {#agent}

Choose which [agent](../agents/index.md) makes the calls. It must be a scenario-mode
agent in a language that reminder calls support, and it needs the reminders switch on the
agent itself.

- If the agent can take [bookings](../bookings/index.md#agent-switch), switch bookings on
  for it first.
- If it cannot take bookings in its language, you do not need them. Under the agent,
  choose its clinic locations (listed as **Businesses**), then switch reminders on. The
  locations must be bookable online and share one timezone.

The patient sees the agent's phone number as the caller. If they call back, they reach
the same agent. In the UK the number must be a **geographic or 03 number**. The panel
does not accept 07, 08 or 09 numbers, because patients must be able to call back at a
normal rate to stop the calls.

If your clinic uses a neutral spoken name (see the [checklist](setup.md#neutral-name)),
use a separate agent and number just for reminders. That agent greets callers with the
neutral name until they are checked.

## Name the agent says {#spoken-name}

The agent opens every call with "an automated call from" and this name. It is said
first, before the patient is checked, so whoever picks up hears it, even if they are not
the patient. Leave it empty to use your clinic name.

The name can use letters, numbers, spaces and `& ' . , -`, up to 60 characters. If your
clinic name reveals a sensitive specialty, set a neutral trading name here instead (see
[sensitive specialty](#sensitive-specialty)). The opening line is recorded in the reminder
agent's voice after you save, so the first words are played without a delay.

## Sensitive specialty {#sensitive-specialty}

Choose **sexual health**, **mental health** or **fertility** if your clinic works in one
of these. Anyone who answers a reminder call, or a patient's call back, must not be able
to tell what kind of clinic is calling.

When one is chosen, the panel needs three things before reminder calls can run:

- a **neutral name** in the name field that is not, and does not contain, your clinic
  name;
- a separate [reminder agent](#neutral-agent) with its own phone number;
- that agent's own greeting must use the neutral name too.

The panel lists whatever is still missing. Leave it as **None** for an ordinary clinic.

## Separate reminder agent {#neutral-agent}

Shown when a sensitive specialty is chosen. Pick an agent made only for reminders. It
must have reminders switched on, and a phone number. Its greeting uses the neutral name,
so a patient who calls the number back reaches an agent that does not name your clinic.
Ask us for a number if you do not have one.

## What the agent may offer {#allow-actions}

Three switches decide what a patient can do on the call:

- **Confirm.** On by default. The patient says they will come. We record it and show it
  in the panel and the daily email. We do not write anything into Cliniko.
- **Cancel.** On by default. The agent reads the cancellation back and only cancels
  after the patient says yes. If your clinic's late-notice rule blocks a cancellation,
  the agent says your team will deal with it and takes a message.
- **Change.** Off at first. While it is off, "I need another time" becomes a message for
  your team. A patient who calls back can move the appointment on the normal booking
  line.

For an agent that can take bookings, cancelling needs bookings changes to be on. If they
are not, a cancel request becomes a message instead. An agent that has reminders without
bookings (see [Reminder agent](#agent)) can also cancel. **Change** is not available to it.

## Voicemail

### What the agent says {#voicemail-mode}

When the call reaches an answering machine, the agent can:

- **Leave a short message (the default).** The caller name and a number to call back.
  It never says the patient's name or the appointment.
- **Leave the details.** Also says the day and time. Anyone who hears the voicemail could
  learn that the patient has an appointment with you. A warning shows in the panel when
  you choose this.
- **Leave no message.**

### Try again after voicemail {#retry-after-voicemail}

Off by default. When a call ends on voicemail, we stop trying for that appointment.
Switch this on to try once more, at least 24 hours later and still inside your calling
hours. Leave it off if patients find repeat calls annoying.

## How patients are checked {#verify}

Before the agent says anything about the appointment, the patient must prove who they
are. There are two options:

- **Date of birth (the default).** The patient says their date of birth. The system
  compares it with the Cliniko record and answers only yes or no. The agent never sees
  the real date of birth.
- **Name only.** The patient just says "yes, this is Sam". This is quicker but weaker,
  because someone else holding the phone can say yes. A warning shows in the panel. With
  this option the agent says only the day and time, not the practitioner.

After two wrong answers the agent ends the call politely, gives your number and says no
more. A wrong answer here never blocks the patient from the normal booking line.

## Cliniko's own reminders {#overlap-policy}

Cliniko can send its own email or text reminders. Patients should not get both.

- **Replace (the default).** CallCat's call replaces Cliniko's reminders for these
  appointment types. You turn Cliniko's reminders off for those types in Cliniko. See
  the [checklist](setup.md#turn-off-cliniko).
- Another option, calling only patients Cliniko did not remind, may be offered later.

The panel shows how many of your upcoming appointments Cliniko is already set to remind,
so you can see whether anything still overlaps.

## Say the appointment type {#say-appointment-type}

Off by default. The agent says the day, time and practitioner, but not the kind of
appointment. The type can be the most private detail, for example a counselling session.
Switch this on only if your patients expect it and your clinic is comfortable with the
risk that someone else hears it.

## Patients who only want email {#remind-email-only}

By default we call only patients whose Cliniko reminder setting includes text messages,
because that is the kind of contact they told you to expect. Patients set to **email
only** are skipped.

Switch this on to call email-only patients too. You must confirm that your patients have
been told about reminder calls (see [privacy notice wording](privacy-notice.md)).
Patients set to **none** are never called.

## Call recordings {#record-calls}

Reminder calls are **not recorded** by default. A recording of a health appointment call
is sensitive, and a patient would need to hear a recording notice first. Leave this off
unless your clinic has a reason and has told its patients.

Written transcripts are kept like those of booking calls. Dates of birth are removed.
They are deleted after the retention period you set for
[bookings](../bookings/index.md#retention).

## After the call

The daily email lists every reminder that needs a person: unanswered calls, voicemails,
people who asked for a call back, failed checks and refusals. Each line has the patient's
first name and last initial, the appointment time, what happened and why. It never has
the appointment type.

Patients who ask us to stop are never called again by your clinic. See
[privacy notice wording](privacy-notice.md#stop-calls).

## Limits and rules

- Calls happen only inside your calling hours and never on your quiet days.
- A reminder is tried twice at most, at least two hours apart.
- A daily cap limits how many calls your clinic can make in a day. If it is reached,
  the rest move to the next free slot or are listed in the daily email.
- No more than 3 calls to the same number in 24 hours, even across clinics.
- Group appointments and appointments of patients under the age you set (16 by default)
  are never called.
- Reminder calls never advertise or offer anything.
