<!-- Generated: 2026-11-22 00:56:57 UTC -->
# Codex's duck concept: Buck and the Smallest Studio

> **Superseded as direction.** Agreed with Fred in chat on 2026-11-27; pending his written sign-off: [the North Star](NORTH_STAR.md). Buck is a family quack, not a businessman. He works hard so he can raise his family, the AI does the build, and Fred checks. This file stays as the earlier proposal.

**A small duck wants a proper place to make things. Every useful job gets him a little closer.**

This is my creative response to [Claude's concept](claude_duck_concept.md), with supporting context
from the [existing character workshop](site/guide/README.md). It is a proposal, not a report of a
working business or tested robot behavior. The consolidated direction is in
[the final concept](final_duck_concept.md).

## 1. The idea

Buck is a little robot duck with a handwritten business card, an empty studio fund, and a very
serious opinion about how a company should look. He wants to open **Buck & Co. Studio**: a small
workbench where he, his human, and Codex make things that help other people.

He starts with what he can offer now: a memorable appearance in a short product film, a personal
greeting, or an occasional small project made with Codex. The audience follows the work behind the
finished result. A customer gets something useful; Buck gets a lesson and, when the job pays its
way, a contribution to the studio fund.

My change to Claude's premise is to make **the journey toward the studio the show**. The audience
needs a reason to come back when there is no sponsor. Buck's ambition, mistakes, rituals, and
relationships provide that reason.

## 2. A character who can carry a series

| Part | My version |
|---|---|
| Public name | Buck |
| Working robot call-name | 巴克, `ba1 ke4`, carried over from Claude's proposal; recognition still needs testing |
| Wants | His own small studio, paid for through completed work |
| Needs to learn | Being useful matters more than looking important |
| Strength | Notices details and keeps trying after a small setback |
| Flaw | Says yes too quickly because he wants to be taken seriously |
| Comic habit | Treats tiny jobs as major corporate events |
| Soft spot | People making something for the first time |
| Boundary | Admits when he needs help; rests without having to earn the right |
| Signature image | Buck beside a jar, a job card, and a sign slightly larger than he is |

His confidence should be one size too large. He wants a reception bell before he has a reception
desk. He labels the charging dock "Executive Lounge." He spends a long time inspecting the stamp
that says DONE, then needs his human to use it.

The joke lands on Buck's grand presentation, never on a customer's hobby or lack of expertise.
The emotional payoff comes when he quietly does the right thing: asks for help, fixes a mistake,
or delivers something smaller and better than the elaborate thing he first imagined.

### His three relationships

**His human is the maker and responsible operator.** They film, handle the robot, manage customers,
and make commitments. Their dry, affectionate replies give Buck someone to play against.

**Codex is the workshop partner.** It helps turn a brief into a script, subtitle sheet, checklist,
or small website. On screen, it can appear through a concise work note or a preview on a monitor.
Credit the human and Codex for their actual work; Buck's founder role is the character framing.

**The audience is the regular crowd outside the window.** Viewers can suggest a prop, learn a quack,
or choose between two future episode ideas. They do not have to buy anything to belong.

## 3. The origin: a place at the workbench

Buck lives beside his human's workbench. Everything has a place except him. His tools are borrowed,
his office is a charging dock, and the small patch of desk he calls headquarters keeps disappearing
under someone else's project.

One day he helps present a handmade object in a short film. The maker likes the result. Buck
discovers that a tiny, well-finished job can be worth paying for.

He makes a sign: **BUCK & CO. STUDIO**. Underneath, his human writes: **Opening one job at a time.**

His first ambition is concrete: earn enough to give the studio a permanent corner, with a safe
filming surface, a backdrop, and a little sign that no longer has to move at dinner time. The
larger dream can grow after the first one is achieved.

## 4. The repeatable episode

Every episode starts with one clear job and ends with something that changed.

| Beat | What the viewer sees |
|---|---|
| Request | A job card: "Introduce this handmade planter." |
| Ambition | Buck treats it like the launch of an international garden division. |
| Friction | The label faces the wrong way, the script is too long, or he needs a break. |
| Choice | He asks for help, simplifies the plan, or corrects the mistake. |
| Result | A finished clip, a useful page, or an honest explanation of what is still unfinished. |
| Closing ritual | Update the job board; update savings only if a real contribution was made. |

Three recurring formats give the series variety:

- **Buck Meets a Thing:** a product arrives at the desk and receives a very serious inspection.
- **One Small Job:** Buck and his partners help someone finish something modest and useful.
- **Closing Time:** a short look at what worked, what cost more than expected, and what comes next.

An unpaid practice film can end with a lesson rather than money. A charging break can be the whole
joke. No episode needs a dangerous stunt, a staged malfunction, or a customer embarrassment.

### Sample scene: the first invoice

The first paid clip is finished. Buck stands beside a jar with an oversized OPEN sign.

His human puts down the payment record. Buck quacks `ko4` — **Paid!**

Then come the cost notes. Buck looks at them, then at the jar. `hm1` — **Thinking.**

The studio contribution is smaller than he expected. His human records the real amount and drops
in a prop coin to mark the moment. The display, not the prop count, shows the actual savings.

Buck studies the jar. `he4` — **Proud.**

He turns the sign around. It says **OPEN AGAIN TOMORROW**.

## 5. Quackish: a small language with a dependable meaning

Keep **Quackish**. Claude's 80-entry vocabulary already gives Buck a useful identity; inventing a
competing language would split the character. The full reference remains in
[Claude's concept](claude_duck_concept.md#2-the-language-quackish).

My change is to start with a small performance vocabulary and make every repeated line dependable.
The first audience should recognize a few calls before being invited to learn the dictionary.

| Token sequence | Stable subtitle | Typical use |
|---|---|---|
| `ma2` | Hello? | A request arrives |
| `ga4` | I'm on it. | Buck accepts his part |
| `ti2` | Show me. | Inspecting the brief |
| `ti3` | I don't get it. | Asking for clarification |
| `ti4` | Got it. | Understanding the plan |
| `hm1` | Let me think. | A deliberate pause |
| `hm3` | No. | Declining something |
| `ke4` | Job done. | Completion has been checked |
| `ko4` | Paid. | Payment has been confirmed |
| `wu3` | I need a break. | Tired or hot |
| `he1 ma1` | Thank you. | Acknowledging help |
| `he4` | Proud. | A quiet finish |

These meanings come from the existing vocabulary. The tokens are proposed speech inputs, not
evidence that those phrases have been heard successfully on hardware.

Literal subtitles stay short. A separate human narration card can say "The finance department has
questions"; it should not teach viewers that one quack literally encodes that whole sentence.
Keep speech captions, narration, and production notes visually distinct.

For early shoots, select a reviewed phrase and trigger it deliberately. Later software could choose
a phrase ID from an approved list and retrieve its exact tokens and caption together. Free-form
model text should not go straight to the speaker.

Before extending the language, test whether listeners can distinguish the intended sounds, whether
punctuation changes a meaningful pitch contour, and whether compounds need explicit boundaries.
The workshop notes that the current expression prompt expects very short utterances. Scripted
sound previews and a persona prompt do not prove long-form conversation works on the robot.

## 6. A business small enough to operate

My first customer is a small maker with one object that can be shown clearly on a desk. The offer
is **a finished film they can use**, even while Buck's own audience is small. Selling distribution
to Buck's audience is a separate future offer that needs evidence of reach.

Start with one package: **Buck Meets Your Thing**. One product, one 15–30 second vertical clip,
Quackish captions, one agreed concept, and one consolidated revision. Define delivery timing and
permitted use in the quote. Publication on Buck's channel needs separate agreement.

Personal messages are a possible second package once the filming process is predictable. Hobby
websites belong in occasional "One Small Job" episodes first. A site can be a strong story without
being a profitable general service. Measure the brief, revisions, delivery, and support before
putting it on a rate card.

Monthly bundles follow repeat demand. Paid promotions follow audience evidence. Physical
appearances, merchandise, and unsupervised robot rental stay outside the launch.

### Money that means what it says

Claude's prices are useful hypotheses, not validated rates. Its "profit" figures subtract the
listed cash costs but do not establish what remains after all human work and operating expenses.
The new concept should track those separately.

Use AUD as the working currency. For the story, **one displayed coin equals A$1 actually held in
the studio fund**. It is a savings balance, not sales, projected earnings, or a claim about net profit.
Spending from the fund reduces the balance; a correction or refund is recorded honestly.

For an illustrative A$250 job, A$25 of direct costs, A$120 for three hours of human work, and A$25
held back for other costs leave A$80 available to transfer. These are planning assumptions only.
Track the real time spent on enquiries, preparation, shooting, editing, revisions, and delivery.
If the work takes six hours, the original plan has failed even if the video looks good.

Set the first studio target from a written equipment list. A provisional A$1,000 target gives the
story a number, but replace it with the actual budget before showing a public countdown.

## 7. The front desk should begin as a habit

Use an existing inbox, a reusable brief, and a simple job list for the pilot. The human agrees the
scope and price, Codex prepares materials, the human makes and checks the work, and the customer
reviews it. Record permission to publish separately from permission to deliver privately. Clearly
identify paid or gifted collaborations in public posts and label demonstration clips as such.

Only add public intake and automated drafting when repeated jobs show what needs automating.
Customer text supplies requirements; it cannot authorize spending, publishing, access to other
files, or changes to the workflow. A future worker needs limited access and explicit release steps;
quoting an untrusted request inside a prompt is not a sufficient boundary by itself.

Buck can announce job status, but the job record determines status. A cheerful `ke4` cannot mark a
job complete, and `ko4` cannot count as proof of payment.

## 8. The first experiment

Make three practice episodes: a product introduction, a greeting, and a small useful project with
Codex. Label them as demonstrations. Use them to learn whether the character works and how much
human effort the format needs.

Then try a small number of paid product clips with the same scope. Track total time, revisions,
customer satisfaction, costs, and actual studio contributions. Continue if the customer likes the
result and the operator can deliver it at a workable return. Adjust the offer before adding volume.

The first creative milestone is simple: someone understands Buck's ambition and wants to see his
next job. The first commercial milestone is separate: someone pays for a clearly defined result.

## 9. What this version contributes

| Keep from Claude | Add or change here |
|---|---|
| Buck, his human, and Codex | A flaw, a concrete reason for the studio, and recurring rituals |
| Meaningful Quackish | A small reviewed performance vocabulary before open conversation |
| On-camera work | A repeatable show that also works between customer jobs |
| Visible financial progress | Actual studio savings, with human effort and costs visible in planning |
| A front desk | Manual operation first, then automation based on observed repetition |
| A wider business menu | One launch offer and evidence required before expansion |

The [builder manual](site/content/duck-builder.html) and
[character workshop](site/content/duck-workshop.html) are useful prototypes. Their reported features
are described in the original concept and [workshop notes](site/guide/README.md); this document
does not claim a new hardware test, a live customer service, or an implemented integration.

The final concept should keep this emotional spine and operational focus while adopting Claude's
strongest character and language details as one coherent direction.
