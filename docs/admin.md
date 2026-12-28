---
title: Administration & roles
summary: What admins and super-admins can do — roles, operator approval, plan pricing, impersonation, and restricted features.
tags:
  - administration
  - settings
  - team
  - billing
keywords:
  - roles
  - admin
  - super admin
  - permissions
  - operator approval
  - plan pricing
  - impersonation
  - restricted features
help_key: admin.overview
help_keys:
  - admin.hebrew_enabled
  - admin.pronunciation_lists
  - admin.order_taking_enabled
  - admin.decision_tree_enabled
  - admin.bookings_enabled
  - admin.reminders_kill_switch
  - admin.reminders_operator
  - admin.reminder_limits
  - admin.reminder_max_live
  - admin.reminder_pricing
  - admin.carrier_orders
  - admin.carrier_outbound
---

# Administration & roles

callcat.ai has three roles. Most people are `user`s; `admin` and `super_admin` unlock
progressively more.

## Roles

| Role | Can do |
|---|---|
| `user` | Day-to-day work — manage [clients](clients.md), [agents](agents/index.md), and review [calls](calls.md). |
| `admin` | Everything a user can, plus operator-level administration of your workspace. |
| `super_admin` | Platform-wide administration across operators (see below). |

Assign roles when you [invite teammates](settings.md#team-roles).

## Super-admin capabilities

Super-admins administer the platform itself, not just one workspace:

- **Approve new operators.** When a business signs up, a super-admin reviews and
  activates the operator — and sets its billing **currency** at that point (see
  [Billing → Multi-currency](billing.md)).
- **Tune plan pricing.** Super-admins maintain a per-operator **plan catalog** —
  adding, renaming, reordering, and retuning the plans (base fee, included minutes,
  per-minute, overage, and forwarding rates) an operator's clients can be put on. This
  is the editable layer on top of the default plan templates.
- **Impersonate an operator.** To support or troubleshoot, a super-admin can view a
  specific operator's workspace as if inside it, scoped to that operator's data.
- **Free-week packages.** From the operator row's menu, set how many
  [free weeks](billing.md#free-weeks) an operator may give its clients (default 5) and
  the cap per week (platform default 10 in the operator's currency), see the weeks
  already given, and void one early.

!!! note "Currency is set at approval"
    An operator's billing currency is chosen when it's approved, before any billing
    exists. Everything defaults to GBP. See [Billing](billing.md).

## Operator feature switches {#operator-switches}

Four features are off for every new operator. A super-admin turns each one on per
operator, in the **Super Admin dashboard** (one switch per operator in the table).
Regular users and admins cannot change them. Turning a switch off later hides the
feature again but does not delete anything already built.

### Hebrew {#hebrew-enabled}

Lets the operator pick **Hebrew agent personas** and use the dashboard in Hebrew.
Hebrew agents that already exist keep working whether the switch is on or off. The
same switch is on the operator's own Settings page, visible to super-admins only.

### Order taking {#order-taking-enabled}

Shows the **Catalog / product info** and **Order taking** cards in the agent page for
that operator. See [Catalog & order taking](agents/catalog-and-orders.md). Without
this switch an operator cannot add a menu or let an agent take orders.

### Decision tree {#decision-tree-enabled}

Adds the **Decision tree** mode to the
[conversation design](agents/conversation-design.md#decision-tree-advanced) switcher
for every agent of that operator. Use it for fully scripted calls.

### Bookings {#bookings-enabled}

Shows the **Bookings** tab on every [client](clients.md) of that operator, where an admin
connects Cliniko and lets agents move and cancel appointments by phone. See
[Appointment bookings](bookings/index.md). While the switch is off, operator admins don't see
the tab at all (super-admins still do, with a banner, but can't connect or save
settings). The switch is checked on every booking request, so turning it off stops
bookings for that operator's agents straight away, even mid-call. Nothing is deleted:
turn it back on and the connection and settings are as they were.

## Appointment reminders {#reminders}

Reminders are outgoing phone calls that confirm or cancel an appointment (see
[Appointment reminders](reminders/index.md)). Everything in this section is for
super-admins only. Four layers must all be on before a call is placed: the platform
switch, the operator switch, the client's switch and the agent's switch.

### Platform switch {#reminders-kill-switch}

One switch for the whole platform. Off means no reminder call is placed anywhere,
whatever the other settings say. It is checked before every call. It is off until you
turn it on. Use it as the emergency stop.

### Operator switch {#reminders-operator}

Shows the reminder settings on the **Bookings** tab of every client of that operator.
Off by default. Turning it off stops that operator's reminder calls and hides the
settings. Nothing is deleted.

### Call limits {#reminder-limits}

Settings that cap how many calls can happen. The daily call cap per clinic starts at
200 and an admin can lower it for a client, up to the limit you set here. A clinic's
dialling also stops for the day if too many calls end without anyone to talk to.
Patients who are abandoned this way get an information message and are not called again
for 72 hours.

### Live calls at once {#reminder-max-live}

The most reminder calls that may be live at the same moment, across all clinics. It
starts at 4. Keep it below the number of call slots left over after normal incoming
calls, so reminders never crowd out callers. If the limit is reached, a call waits and
is tried again at the next opportunity.

### Reminder prices {#reminder-pricing}

Set the prices clinics pay for reminders: a monthly fee per active reminder agent, a
price per **answered** reminder, a lower price per **unanswered** one, and optionally the
first unanswered call free. Reminders are billed separately and do not use included plan
minutes.

At month end each clinic's invoice gets one line for answered reminders, one for
unanswered attempts and one for the monthly fee (per active reminder agent). The invoice
is in the operator's currency, so set the reminder prices in that same currency: a
price in another currency is left off the invoice. Attempts that never connect because
of a CallCat fault, and attempts with no outcome, are never charged. Billing is handled
outside the dashboard, so there is no card or payment screen here.

## Carrier numbers {#carrier-numbers}

Some countries' numbers are not bought automatically: the customer requests one, and
staff order it from an outside phone carrier and record each step in the **Carrier
numbers** tab of the super-admin dashboard. Only super-admins see the tab. Rows that
wait for you are listed first, with the next step.

### Who can order numbers {#carrier-orders}

| Setting | What happens |
|---|---|
| **Off** | Nobody can request a new number. Numbers already ordered or live carry on, and cancellations still run. |
| **Staff only** | Only super-admins can request a number. Use it for testing. |
| **Everyone** | Customers can request a number too. |

Staff only and Everyone stay unavailable while a setting is missing; the reasons are
listed below the choice. Off can always be chosen.

### Outgoing calls over the carrier {#carrier-outbound}

There is one switch per carrier. When it is **off**:

- calls to the customer's staff (escalations and transfers) go over Twilio, and show a
  CallCat number;
- reminder calls from the carrier's numbers wait;
- incoming calls keep working.

A switch cannot be turned on while something is missing (the reasons are listed beside
it). It can always be turned off.

### One number, from request to cancelled {#carrier-steps}

1. The customer requests the number. It waits for staff.
2. Check the documents the number needs, the price and the minimum term. Then press
   **Place order**, **before** you order anything at the carrier. Depending on the
   carrier, this sends the order email, or you now order in the carrier's portal. If the
   email failed, ask the carrier whether it arrived before you send it again.
3. When you get the number, press **Enter number**: carrier, number (with `+` and
   country code), setup fee, monthly fee and currency. From now on we pay for it. If you
   used another carrier, confirm that the first one ordered nothing.
4. Call the number and check that the test call arrived. Check that the carrier's call
   and channel limits are set. Then press **Mark connected**. The number is now a normal
   phone number of the customer, who chooses an agent.
5. If it cannot be supplied, press **Mark failed** and pick the reason. After the order
   was placed, confirm that nothing was ordered.
6. A cancellation starts when the customer cancels the order or the number is deleted,
   or when the customer is removed. An order that was never placed is cancelled at once.
   Otherwise a carrier that takes orders by email gets the cancellation email by itself;
   at any other carrier, cancel in its portal. Press **Confirm cancelled** only once the
   carrier has confirmed.

If a customer has gone missing without a deliberate removal, the number is held for 72
hours and then cancelled. For a connected number, **Link to a customer** stops this.

The tab also shows the month's fees per number in their own currency, each carrier's
fixed account charge, and prepaid balances. Enter each prepaid balance weekly: a missing
one, or one older than 8 days, is flagged.

## Pronunciation lists {#pronunciation-lists}

The super-admin dashboard has a **Pronunciation** tab. Its switch **Use pronunciation
lists on calls** turns the feature on or off for every Hebrew agent on the next
call. See [Pronunciation list](agents/pronunciation-lists.md) for what clients see.

- **Shared list.** Words every agent should say the same way, with the vowel-marked
  sound, an "also with prefixes" tick (on by default) and a note. It holds up to
  500 entries and 90 KB. Each save is logged with who changed what.
- **Seeding.** Staff add the first entries from reviewed calls. Listen on each row
  before saving.
- **Curation rule.** No business-specific names in the shared list. Those belong in
  that business's own list on the agent.
- **Before saving a new shared entry with prefixes ticked**, run the collision
  scan over stored agent turns. If it hits a different word, untick prefixes for
  that entry.
- **Rollback.** Switch it off. Calls stop using both lists from the next call, and
  nothing is deleted.
- The tab also shows the 30-day cost of client Listen presses.

## Restricted features

A few capabilities are limited to super-admins:

- The **Decision tree** [conversation design](agents/conversation-design.md#decision-tree-advanced)
  mode.
- Certain restricted **personas / voices** (for example native Hebrew voices) in the
  [voice picker](agents/voices.md).

Regular users won't see these options; that's expected.

## Related

- Invite your team and set roles → [Settings](settings.md#team-roles)
- Pricing your clients are billed on → [Billing](billing.md)
