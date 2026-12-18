// Trend Dashboard V4 Test data model. (Copied from V3; the header said V3 until now, which is
// misleading while both sites are served side by side for comparison.)
// Folder convention: weeks/<W##>/... for weekly-bundled reports, singles/... for standalone reports.
// report.file is ROOT-RELATIVE (resolved against the site root, used by report-viewer.html as an iframe src).

const PERIOD_LABEL = "2026-09-21 – 2026-12-13"; // 2026-12-19: 11-15 (W46) -> 11-22 (W47) -> 11-23 (KEYENCE single) -> 12-06 (W49) -> 12-13 (W50 week end)

// V4 TEST — homepage synthesis narrative tying the current Top Signals together into one
// throughline, instead of leaving three independent cards for the reader to connect themselves.
// Rewrite this each sync to reflect whatever the actual current Top 3 are.
// V4 TEST — now structured so the narrative claim is backed by a real number, not just prose.
// `tension` splits the current Top Signals into the two sides of the throughline's argument;
// the evidence-count bar rendered from it is computed live, not hand-typed, so it can't drift
// out of sync with the actual TOP_SIGNALS data the way a hand-typed stat could.
const PERIOD_NARRATIVE = {
  // LENGTH NOTE — the thesis renders at display size and the detail sits directly under it, so
  // both are read before anyone has decided to read the page. Earlier V5 drafts ran 37 and 159
  // words; at that length the thesis stops being a claim and becomes a paragraph. Held to roughly
  // 20 and 70. Everything cut from here is still argued in full on the theme blocks and in
  // V5_CHANGES.md — this is the headline, not the evidence.
  // REWRITTEN 2026-11-16 (W46 sync). The displayed top three are unchanged in identity, but
  // "Visible Sensing State" went from three cases to five, so the examples here are restated from
  // the strongest current ones rather than left on the W45 set.
  // REWRITTEN AGAIN 2026-11-18, for comprehension and for one factual error.
  // Was: "The cue aimed at a bystander is moving into hardware — a moulded boundary, a deleted
  // feature, a dock that covers the lens." Three faults in the site's single most-read sentence:
  //   · "the cue aimed at a bystander" made the reader assemble the subject themselves — what cue,
  //     aimed at whom, about what;
  //   · "a moulded boundary" has no object. A boundary around what? Only the detail paragraph said;
  //   · "a deleted feature" is WRONG. Ray-Ban Meta Audio ships with no camera at all — it was never
  //     fitted, not fitted and removed. The masthead caption beside this headline already said
  //     "the camera is absent, not disabled", so the page contradicted itself in two adjacent
  //     elements.
  // The three examples are kept — they are what the masthead picture illustrates — but each now
  // names its own object, and the subject is the plain thing the period is actually about.
  // CLAUSES REORDERED 2026-11-18. The content did not change; the sequence did, and the sequence was
  // the bug. The thesis names three mechanisms and the masthead picture beside it can only show one
  // of them — it shows the third, the Drone Cam over its dock. A reader's eye lands on the FIRST
  // example and pairs it with the picture, so the page appeared to illustrate "a moulded edge around
  // the lens" with a photograph containing no such edge, and the question it drew was exactly that:
  // what has this got to do with that. The caption underneath said "the dock closes over the camera"
  // and still did not rescue it — a caption is read after the pairing has already failed.
  // Whichever clause leads has to be the one in the frame. Changing the PICTURE instead was the
  // alternative and it was worse: the moulded-edge case is Ring 2026 Cameras, whose usable frames
  // are a white cutout render and an image now carrying an ai trend, and Ring would have appeared
  // three times at large size on one page again.
  // Ending on "a camera left out" is also the stronger close — deletion is the most surprising of
  // the three.
  // "A MOULDED EDGE/BOUNDARY" REMOVED 2026-11-18 — it was never what the report said.
  // It came from the Ring 2026 Camera Family heading "A lens with a physical boundary", read as a
  // styling feature in the housing. The body of that same analytical card says what the boundary
  // actually is: "the optical face in a compact upright body with A REMOVABLE LENS COVER. That
  // cover provides a physical, visible barrier independent of software status." The boundary IS
  // the cover. A moulded rim around a lens communicates nothing on its own — raised as exactly
  // that in review — and worse, it was not a third mechanism at all: a cover over the lens and a
  // dock that covers the lens are the same move, so the thesis was listing two things and calling
  // them three. An earlier caption on this page compounded it by claiming the boundary "is in the
  // housing, so it cannot be switched off"; a removable cover is neither.
  // The three clauses are now three genuinely different mechanisms, each from an analytical card:
  //   · Ring Robotics, "Docking closes the camera" — "the Drone rests inside a low docking
  //     enclosure, with its camera covered when not flying… a physical privacy cue that does not
  //     depend on interpreting an app icon";
  //   · Ray-Ban Meta Audio, "No lens-corner camera eye" — a camera-free frame that "reads as
  //     ordinary eyewear" (the report's own caveat: the microphones are still there);
  //   · Samsung Intelligent Eyewear, "Bold frames expose hardware" — "the form makes the equipment
  //     visible instead of disguising it as a conventional wire frame".
  // SUBJECT CORRECTED 2026-11-18, third pass and the last substantive one. The clauses were fixed
  // against the reports first; this fixes the sentence they hang off, which did not describe them.
  // "Telling people they're being recorded" promises three ways of announcing active capture, and
  // not one of the three examples does that:
  //   · a dock that covers the lens says it is NOT recording right now;
  //   · a camera never fitted says it CANNOT record at all;
  //   · electronics shown instead of disguised says only that this is a device which might.
  // All three answer one question — can this thing see me — and none of them answers "am I being
  // recorded". The subject now asks the question the evidence actually answers. It also matches the
  // signal these reports feed, whose own statement is about SENSING state, not recording state:
  // "Sensing and recording state must be unmistakable, confirmed by a physical cue, not software."
  thesis: "Whether a device can see you is becoming visible on the object itself — a dock that covers the lens, a camera never fitted, electronics shown instead of disguised.",
  // Rewritten with the thesis on 2026-11-18. The old opening — "Ring moulds a boundary around the
  // lens instead of offering an app toggle" — carried the same misreading corrected above, and it
  // also split one Ring mechanism across two clauses as if they were two findings.
  // The closing scope note is kept because it is the honest part, but "five themes below" was
  // wrong on its own terms: the themes are the five bars ABOVE this paragraph, not below it, and
  // they are not rendered as cards anywhere on this page.
  // ===== REWRITTEN 2026-11-18, THIRD TIME, AND THIS ONE IS A SCOPE FIX, NOT A WORDING FIX. =====
  // Reported as「這邊主要在說主要的三個，跟總表的連結性比較低」. Checking it, the problem was worse
  // than the report: the block is titled "What connects the three" and the paragraph did not
  // describe the three at all. The three cards are whatever `pickTopSignals` returns — pure
  // evidence-count descending — which today is The Surviving Button Declares Mode (8 reports),
  // The Chassis Is a Mounting Platform (7) and Visible Sensing State (5). The old paragraph's
  // examples were Ring's Drone Cam, Ray-Ban Meta Audio and Samsung Intelligent Eyewear: all five
  // of those products sit inside the THIRD card alone. So the paragraph expanded one card and
  // called it the throughline of three.
  // How it got that way is worth recording, because it is a failure mode, not a typo. `thesis`
  // and `detail` are written as a pair, and the thesis is pinned to the masthead photograph —
  // which is a Ring camera. Rewriting the thesis to match that picture (correctly: the picture
  // and the sentence have to agree) quietly dragged the detail onto the same three products,
  // and nothing in the file or the page checks that `detail` still covers the cards it sits
  // under. The lesson: `thesis` answers to the masthead image; `detail` answers to
  // `pickTopSignals`. They are not the same obligation and must be checked separately.
  // The second half now also places the remaining tracked signals, because the block renders
  // directly BELOW the full index and said nothing about it. Counts verified by reading all
  // eleven entries, not estimated — re-count them every sync, they are not computed:
  //   state declared by the object (6) — State Has to Be Readable Mid-Task, Mode Is Declared by
  //     Changing Shape, The Surviving Button Declares Mode, Visible Sensing State, The Robot's
  //     Body Reports Its Task, Concealed Systems Legible at the Point of Use
  //   body as a control / attachment / tether surface (3) — One Physical Surface Several Working
  //     Roles, The Chassis Is a Mounting Platform, The Tether Is Part of the Product
  //   outside it (2) — Robots Are Being Issued Governed Credentials (whose own entry says the
  //     legible half is still only a recommendation), and A Suggestion Is Shown Beside Its Source,
  //     the one signal in the list about a screen rather than a housing.
  // No total is written into the sentence on purpose. "Five themes" was hard-typed in the version
  // before this one and was wrong about its own direction ("below" for a chart that is above).
  detail: "All three cards above answer, on the housing itself, a question that used to be left to a menu, a spec sheet or an app: which mode is live, what can be bolted on, whether the thing can see you. Sigma appears in two of them — a labelled STILL/CINE switch, and a chassis covered in 1/4-20 threads — the same decision taken twice on one body. In the list above, six signals make that argument about state and three concern the body as a control, attachment or connection surface. Two sit outside it: robots issued governed credentials, where both reports say visible authority is still only a recommendation, and the one signal about a screen rather than a housing — generated output shown beside the source it came from.",
  // ===== `tension` REMOVED 2026-11-04 (V5) =====================================================
  // It was a two-sided bar splitting the top signals into "state declared by hardware" against
  // "state declared by the system". Three things were wrong with it and none could be fixed by
  // relabelling:
  //   · The axis was not real. "Visible Sensing State" sat on the system side, but both of its
  //     cases are hardware decisions — Meta ships a camera-free SKU, Ring moulds a lens boundary
  //     instead of offering an app toggle. Filed correctly, the split became 3 against 1, which
  //     is a one-sided finding wearing a two-sided chart.
  //   · Hardware is part of the system, so the two sides were never mutually exclusive, and two
  //     reports were being counted on both sides at once (review doc §7.1).
  //   · It read as a market verdict — "this period runs 17 to 6" — off 21 of 46 reports that we
  //     chose to write up. Editorial sample size is not market share (§7.1, §10.3).
  // What replaces it is `evidenceScale` below: how strongly each research theme is actually
  // sourced, measured in INDEPENDENT BRANDS rather than report count, so the chart answers "how
  // much should I trust this" instead of implying a contest between two camps.
  //
  // `brands` is not stored here — the renderer reads it from THEMES, so this cannot drift out of
  // sync with the themes it describes. All this needs is the order and the caption.
  evidenceScale: {
    caption: "Independent brands behind each theme — not report counts. Six Stellantis marques from one press day is one occasion, not six datapoints.",
    disclaimer: "This measures how well sourced each theme is in our own reading, not how widely adopted it is in the market. We write up what we choose to write up."
  }
};

// V5 — THESE ARE HYPOTHESES TO VALIDATE, NOT WORK TO SCHEDULE.
// The review document's §8.1 is the reason. The top item here was marked "act this cycle" and
// specified binding the active DataWedge profile to the application LED — a named API, a named
// LED, on named devices. Nothing in this corpus establishes that the problem it solves exists:
//   · Which workflow actually switches to the wrong profile?
//   · What is it that the worker does not know at that moment?
//   · What does the error cost — rework, a mis-ship, a safety event, nothing?
//   · Would an LED be seen, understood and remembered under real workload?
//   · Does it collide with the feedback those devices already give?
// None of those were answered, and this analysis did NOT re-verify the DataWedge API or the LED
// capability of each model against current documentation, so it cannot serve as an implementation
// spec. A further caution from §8.1 worth keeping in view: a capability missing from public
// documentation is not proof it is absent from every Zebra model or customer build.
//
// So `urgency` no longer means "how soon to build". It means how ready the idea is to be TESTED:
//   "now"   — the question is well formed and testable with existing hardware this cycle
//   "next"  — worth testing, but the problem statement needs sharpening first
//   "watch" — too few independent cases; monitor rather than prototype
// Each entry carries `validate`: what has to be true for the idea to be worth building at all.
// Do not promote an entry to a build request until those are answered with evidence.
//
// §8.2 ALSO APPLIES, AND CUTS THE OTHER WAY. The baseline gate below drops a candidate when
// Zebra already ships the obvious version. That is right for avoiding fake novelty and wrong as
// a blanket rule: viewing angle, glove recognition, cross-product consistency, cleaning, repair,
// accessory coexistence and failure recovery are all real design opportunities ON TOP OF an
// existing capability. A dropped candidate should be re-read for that before it is discarded —
// see the note on DROPPED_PRIORITIES below.
//
// ===== THE ZEBRA BASELINE GATE =================================================================
// A priority used to be derived from the report corpus alone. That is only half the job, and it
// produced three items that Zebra had already shipped: "give every handheld a physical control"
// (the TC53 has six remappable keys and a gun-style trigger handle), "give accessories a legible
// state cue" (the DS3600's LEDs wrap the housing specifically so they read from any angle), and a
// third that merely restated the first. A recommendation that describes the current product is
// not a recommendation.
//
// So every entry now has to clear a second gate, and carries the evidence that it did:
//   `zebraBaseline.ships` — what Zebra ALREADY does in this area, checked on zebra.com, not from
//                           memory. Assume Zebra has already solved the obvious version.
//   `zebraBaseline.source` — the zebra.com page that says so, so the claim is auditable.
//   `zebraBaseline.gap`   — the specific thing that is still missing once `ships` is accounted
//                           for. This, not the trend, is what the title must argue for.
// If no gap survives, the priority is DROPPED rather than reworded. That is the normal outcome
// for most candidates and it is not a failure — see the note under `droppedCandidates` below.
// Re-run the check each sync: Zebra ships product, so a real gap can close between periods.
// ==============================================================================================
// `image` is a MECHANISM shot pulled from the body of one of the cited reports (not that report's
// cover hero, which is a product beauty shot chosen to represent a whole report and can't evidence
// a claim about a specific control). Each one is picked so the photo literally shows the thing the
// title argues for. Candidates come from the figures in weeks/**/*.html + singles/*.html, which
// already carry an alt/tag/h3 describing the mechanism — re-harvest those when the priorities
// change. If `image` is absent the renderer falls back to deriving a hero from the evidence set.
const ZEBRA_PRIORITIES = [
  {
    // RESCOPED 2026-11-04 (V5). Was "Bind the active capture profile to the application LED these
    // devices already ship" at urgency "now" — an implementation instruction naming an API and a
    // specific LED. The title now states the thing to find out, because the underlying problem has
    // never been shown to occur. If `validate` comes back saying mode confusion is rare or cheap,
    // the right outcome is to drop this, not to build a smaller version of it.
    title: "Find out whether workers lose track of the active capture profile — and what it costs",
    urgency: "now",
    validate: [
      "Which workflows switch profile without the worker initiating it, and how often does the wrong one end up active? Obtainable from DataWedge profile-switch logs against task logs — no new hardware.",
      "When it goes wrong, what does the worker see? Establish whether they discover it at the trigger pull, at the next scan, or not until a downstream exception.",
      "What does one occurrence cost — a re-scan, a mis-pick, a returned shipment? If it is a re-scan, this whole item is not worth an LED.",
      "If a cue is justified, is an LED the right channel at all? It competes with the decode LED, the beeper and the haptic already firing on the same event.",
      "Re-verify the premise before any build: this analysis did not re-check the Get Active Profile intent's current behaviour or per-model application-LED capability against Zebra's live documentation."
    ],
    rationale: "Zebra is not short of controls — six remappable keys on the TC53, six more behind the VC8300's Blue modifier, four on the WS50. They are all momentary, so none of them declares anything. Mode itself lives in a DataWedge profile that switches per app with no indicator at all. The unassigned application LED is the cheapest surface to put it on.",
    // "Light Became a State Channel" dropped here on 2026-11-04: it is no longer a signal. The
    // Signode case that backed it survives in OBSERVATIONS, and it is the single closest analogue
    // to Zebra's own floor, so this priority's argument is unaffected — but it now rests on one
    // observed case rather than a trend, which is worth knowing before acting on it.
    relatedSignals: ["The Surviving Button Declares Mode"],
    zebraBaseline: {
      ships: "Dual dedicated scan buttons, a dedicated PTT key and a remappable key map on TC53/TC58; six programmable keys doubled by the Blue modifier on VC8300-10; four programmable buttons on WS50; a gun-style Trigger Handle accessory.",
      source: "https://www.zebra.com/us/en/products/spec-sheets/mobile-computers/handheld/tc53-tc58.html",
      gap: "Every one of those controls is momentary, and mode lives in DataWedge profiles that switch per-app. Zebra ships no built-in indicator of the active profile — it is only obtainable through a Get Active Profile intent, which Zebra's own developer blog warns returns the wrong answer unless called from a foreground service. The worker cannot see which profile is live. The hardware to show it is already fitted and unassigned: VC8300's blue application-programmable LED, WS50's two multi-colour application LEDs."
    },
    // Signode AMR · "Color becomes a configurable safety signal" — an illuminated state band on
    // an AMR in a real warehouse aisle: the mechanism this priority asks for, on the closest
    // analogue to Zebra's own floor. Three rejected alternates: "Light and sound cover blind
    // sides" is the same report's cover hero, so it would collide with the Top Signal card above;
    // Antigravity's "A Blue LED Does the Talking" is the purest illustration but is a
    // white-background cutout the hero rule excludes; Tesla's "Tie light cues to state" reads as
    // a car reveal rather than work equipment.
    // IMAGE CHANGED TWICE ON 2026-11-18. It began as a Signode forklift — the operating ENVIRONMENT,
    // not the claim. It was then a front-on TOUGHBOOK 34, which was wrong twice over: the photo
    // contains no control, no LED and no indicator, so it failed this field's own rule a few lines
    // up ("a MECHANISM shot… picked so the photo literally shows the thing the title argues for"),
    // and the Rugged Devices domain card lower down the same page is also a TOUGHBOOK 34. That
    // collision could not be solved from the other end either: the industrial domain holds exactly
    // one report in the whole corpus, so its card has to be TOUGHBOOK.
    //
    // This is the Sigma fp2 top plate: a two-position CINE | STILL switch, labelled, beside the
    // power dial. The switch POSITION is the mode — which is precisely what this card says Zebra's
    // six momentary keys cannot do, and what a DataWedge profile with no indicator cannot do either.
    // Analytical figure (h3 2 of 16), not an apply card. Legible at 300×294.
    //
    // KNOWN LIMITATION in the de-duplication that let the TOUGHBOOK collision through: the product
    // key resolves a URL to a report only when it matches that report's `hero` EXACTLY. A different
    // frame of the same product falls back to its host, so two images of one product can carry two
    // different keys and pass the check. Authoring a `product` field beside these image fields would
    // close it properly; until then, check large-image collisions by eye as well.
    image: "https://petapixel.com/assets/uploads/2026/10/DSC_9325-800x533.jpg"
  },
  {
    title: "Make capture state legible to the person in frame, not just the operator",
    urgency: "next",
    validate: [
      "Who is actually in frame of a fixed Zebra scanner or machine-vision camera — staff, customers, or nobody for most of the shift? The answer decides whether this is a design question or a compliance one.",
      "Is this already governed by site signage or regional notice requirements rather than by product design? If so the product cue is redundant and the real work is elsewhere.",
      "Ray-Ban's capture LED answers a consumer-privacy question in a public setting. Test whether the same cue reads as reassurance or as surveillance in a workplace, where the person in frame cannot walk away.",
      "Structural beats electronic per this period's strongest finding — so ask first whether a moulded or mechanical indication of the sensing envelope would serve better than another LED."
    ],
    rationale: "Zebra over-delivers here already — but every cue it ships faces the operator, confirming to whoever holds the device that the read worked. Ray-Ban Meta's capture LED exists for the other person. Fixed scanners and machine-vision cameras now sit in shared workspaces, and nothing in that line indicates anything to the people in front of them.",
    relatedSignals: ["Visible Sensing State", "Concealed Systems, Legible at the Point of Use"],
    zebraBaseline: {
      ships: "DS3600 LEDs wrap the housing so they read from any position, plus beeper and vibration; CS60 adds a good-decode LED, adjustable tone, haptics and a Direct Decode Indicator projected onto the barcode itself; FS40 carries 360° decode-status lights.",
      source: "https://www.zebra.com/us/en/products/spec-sheets/scanners/ultra-rugged-scanners/ds36x8-hp.html",
      gap: "All of it is operator feedback — it answers \"did my scan work\", aimed at the hand holding the device. None of it answers \"is this thing capturing me\" for the person on the other side of the lens, which is the job Ray-Ban Meta's capture LED and Ring's indicators are built to do. The exposure is growing on its own: Zebra's FS40/FS70/FS80 scanners and CV60/CV70 and VS40/VS70 cameras are fixed installations in shared workspaces, where there is no operator present to read an operator-facing cue."
    },
    // Ray-Ban Meta Gen 3 · "Camera and signal share the front" — the capture indicator module
    // itself, aimed outward at the subject rather than back at the wearer.
    image: "https://cdn.mos.cms.futurecdn.net/CKfFyaXRjUXvbfG8nEpFJA-1200-80.jpg"
  },
  {
    // ===== NEW 2026-11-18, and the first focus item on this site to come from software behaviour
    // rather than from a housing. Added after「zebra該著墨的東西都沒有ai相關的嗎?」— a fair question,
    // because the honest answer was no, nothing. Zebra ships AI; this page had never asked a
    // question about it. See the signal "A Suggestion Is Shown Beside Its Source" for how the
    // evidence was assembled out of three fragments already in the corpus.
    //
    // KEPT AS A QUESTION, per the V5 rule at the top of this array. "Add citations to Companion"
    // would be an implementation instruction, and nothing here establishes that a worker ever
    // acts wrongly on an untraceable answer, or what it costs when they do.
    title: "Show a frontline worker where an agent's answer came from, before they act on it",
    urgency: "next",
    validate: [
      "Does a worker act on an agent's answer they cannot trace? Obtainable from the Companion early-access pilots — compare what the agent returned against what was actually done, without any product change.",
      "What does one wrong acceptance cost — a re-pick, a mis-ship, a safety event, a returned order? If the answer is \"they check anyway\", this item is about trust in a product that is already trusted, and should be dropped.",
      "Which Companion replies carry a consequential action rather than information? Three of this period's cases draw the line there — motorola's report puts \"a reversible action path\" specifically on the step that proposes something, not on the answer itself.",
      "Would a source citation survive the setting? Note Assist works because a tablet has room for two panes. A worker holding a TC53 one-handed in an aisle does not, and a voice reply through \"Hey Zebra\" has no pane at all — so test whether the answer is spoken provenance, a second screen state, or nothing.",
      "Re-verify the premise before acting: the gap below rests on Zebra's public product pages read on 2026-11-18. Companion is an early-access product and its shipped interface was not inspected."
    ],
    rationale: "Three brands this period put generated output next to the material it came from and made accepting it a separate act. Zebra's own answer surface argues the opposite case — that the answer is grounded in your data, so it can be trusted. Nothing published says what a worker sees of where it came from.",
    relatedSignals: ["A Suggestion Is Shown Beside Its Source"],
    zebraBaseline: {
      ships: "Zebra Companion, a set of GenAI agents reached by voice (\"Hey Zebra, where can I find…\"), which Zebra describes as grounded in your business — your inventory, your operating procedures, your product catalogs; the Knowledge agent delivers context-aware guidance from a company's own SOPs. Alongside it, Frontline AI Enablers put trained on-device vision models, sample applications and APIs on Zebra mobile computers.",
      source: "https://www.zebra.com/us/en/software/ai-software/zebra-companion.html",
      gap: "Every published claim on both pages is about the answer being RIGHT — grounded, tailored, accurate, fast, less training. Neither page describes anything the worker sees of where a given answer came from, how an uncertain one is marked, or what the confirm-and-undo path is when an agent proposes a consequential step. That is precisely the half this period's evidence is about: Samsung keeps the source pane open beside the summary, motorola warns that proximity makes uncertain output look final, Aina keeps the confirmation explicit. Per §8.2, a marketing page not mentioning a feature is not proof it is absent from the product — this is a gap in what is published, and the first validation question is whether it is a gap in the interface."
    },
    // Galaxy Tab S12 Ultra · "AI output remains beside source material", section 02 card 1 — the
    // split-pane view itself: dense source document on the left, generated summary on the right.
    // Picked by rendering the four candidates at the real 300×294 `.wz-thumb-wrap` crop: the other
    // three fail this field's "the photo literally shows the thing the title argues for" rule —
    // Aina's meeting shot has no interface in frame, Aina's three-ring shot is a white cutout the
    // hero background rule excludes, and the DeX frame shows a desktop, not a source/summary pair.
    // Verified at card size: the two panes read as two panes even though the text does not.
    // motorola's "Contextual AI interface" frame would also show the mechanism but is blocked —
    // motorola signature 27 is already the Mobile domain card on this same page.
    // Noted and accepted: Samsung is on the page twice as a BRAND (the W46 Intelligent Eyewear
    // report card). Not a repeat under the rule, which is about one product read twice — a tablet
    // UI and eyewear on a face share nothing visually. Flagged here so the next sync re-judges it.
    image: "https://img.global.news.samsung.com/au/wp-content/uploads/2026/09/Note-Assist-1024x576.jpg"
  }
];

// Candidates that this period's signals supported but that did NOT clear the baseline gate.
// Published rather than deleted, because "we checked and Zebra already does this" is a real
// finding, and because silently dropping to two items would otherwise look like thin research.
// Rendered under the focus list so the reader can see what was considered and rejected.
//
// V5 CAVEAT, per review doc §8.2. "Zebra already ships it" is a reason to reject a claim of
// NOVELTY. It is not a reason to reject a design question. Shipping an LED does not settle
// whether it is visible at the angle the work happens at, recognisable through a glove, the same
// colour as the one on the next device in the kit, cleanable, replaceable, still legible with an
// accessory fitted, or useful when the thing it reports has failed. Each entry below was dropped
// on novelty; before it is discarded entirely it should be re-read against that list, because a
// capability that exists can still be the wrong capability. Also from §8.2: public documentation
// not mentioning a feature does not prove it is missing from every model and customer build —
// the three `reason` fields below rest on published pages only.
const DROPPED_PRIORITIES = [
  {
    title: "Prototype a handheld whose existing switch or grip replaces menu-based mode switching",
    reason: "A near-duplicate of the first item above, and the shipped half is already done: the TC53's Trigger Handle, the MC9400's trigger plus keypad scan button and the WS50's trigger all put capture on an existing physical element. What was actually missing is mode visibility, which the first item now covers directly."
  },
  {
    title: "Give fixed scanners and machine-vision cameras a light channel that reports state to the floor",
    reason: "Already shipped. The FS40 carries 360° LED lights that show decode status plus five camera status LEDs, and the FS80 has Power, User, Status and Ethernet LEDs with a 360° status option.",
    source: "https://www.zebra.com/content/dam/zebra_dam/en/spec-sheets/fs40-spec-sheet-en-us.pdf"
  },
  {
    title: "Use light to make one device findable and identifiable across a shared floor",
    reason: "Already shipped in software. Device Tracker plays a customisable chirp on the lost device and can alert nearby devices by audio, vibration or LED, with blue as the default; Bluetooth scanners get separate beep and LED find options.",
    source: "https://techdocs.zebra.com/devicetracker/latest/guide/use/"
  },
  {
    title: "Give autonomous equipment a legible authority/credential state",
    reason: "Dropped as unverified rather than disproven. The Fetch Freight100 base already advertises at-a-glance Wi-Fi, battery, run-stop and Fetch Core status lights; whether any of them expresses operating authority is not documented publicly, and the signal behind it rests on only three reports. Re-check when the AMR line's own documentation is to hand."
  }
];

const DOMAINS = [
  { id: "automotive", name: "Automotive & Mobility", accent: "#D40000", // Ferrari red
    // BLURB REWRITTEN 2026-11-16, all eight domains. They had grown into roll-calls of every
    // report in the domain — one 150-word sentence naming fifteen products, which is the index
    // the page already shows underneath. A domain summary should say what kind of product sits
    // here and what question it keeps raising; the evidence belongs to the trend cards. Keep
    // these to roughly 35 words and resist adding this period's products to them.
    blurb: "Cars, concept cabins, motorcycles and aircraft interiors — anywhere a person operates a machine while moving. The recurring question is where the mode change physically happens, and whether a setting follows the person.",
    // EVIDENCE FIX 2026-11-04 (V5) — three of the seven brands named in this sentence did not
    // support it. BRABUS BODO's only control claim is its apply card "Keep frequent actions
    // physically distinct"; DS F3VER's analytical text is entirely exterior volume, light and
    // finish; Red Bull RB22 was a single-seat race car whose report was about the occupied zone
    // and the surrounding crew — and that report has since been withdrawn from the corpus
    // entirely (2026-11-08, too niche a subject). The four that remain all state it in their
    // analytical sections, and
    // Citroën and Alfa Romeo were added because they do too — Alfa's "Steer-by-wire does not
    // remove every analogue cue" is the clearest statement of this in the whole corpus.
    application: "Physical controls survive even as automotive cabins go fully digital. Ferrari, Tesla and the Stellantis concepts keep distinctly shaped controls for the actions that matter; Citroën and Toyota declare repair and dirty-versus-clean boundaries on the body; Yamaha keeps its riding-mode change a physical, unmistakable act, and Polestar makes one tunnel shifter carry a change the seat and steering feel as well as the screen. Rivian's D2 shows the arriving rider's initials on the side glass, so a shared vehicle says who it is for before the door opens. For Zebra: glove-test the control that carries a mode, make the impact boundary readable without a teardown, and keep mode changes something the hand performs rather than something a menu records.",
    // CARD IMAGE RE-CURATED 2026-11-18. All eight of these were pinned and none had ever been
    // revisited, so the domain strip on the dashboard looked identical every week no matter how many
    // reports landed — reported as "有好幾張圖感覺一直都沒有變". Each pin was compared against the
    // newest report in its domain, rendered at the card's real 567×284. Three were beaten and are
    // updated; five were not and are kept, with the reason recorded, because switching every card to
    // "newest report hero" wholesale would have made three of them WORSE (ai → a portrait headshot,
    // wearables → an airport scene with no device in frame, consumer → a promo banner with marketing
    // copy baked into the image). Freshness is not the test; suitability is. Re-check these each sync.
    // TWO RULES ADDED THE SAME DAY, both from review and both now part of the check:
    //   · a car reads as a car from the OUTSIDE — an automotive card takes an exterior frame, not an
    //     interior one, however good the interior argument is;
    //   · no image with headline or marketing copy burnt into it. This is what disqualified the
    //     SwitchBot candidate for `consumer` ("Two Curtains, One Command" plus a legal footnote set
    //     in the artwork) — a card is the site's own typography, not the vendor's.
    // automotive: was the Ferrari F80 hero, a single-report April screenshot. Polestar was tried next
    // and reverted — twice. First its interior, under the exterior rule above; then its exterior,
    // because Polestar is THIS WEEK'S automotive report and so already holds a report card on the
    // dashboard, which put the same product in two large slots.
    // THIRD RULE, and the stable one: a domain card must not come from the current week's reports at
    // all. Those six already have their own cards directly below the strip. Picking the newest report
    // for a domain card guarantees the clash every single week; picking the best representative from
    // OUTSIDE the current week never does, and does not churn when the week rolls over.
    // Toyota Snowhunter (W44) was replaced 2026-12-19 (W50 sync): the Chassis signal's evidence strip on
    // the same page shows the Snowhunter thumbnail, so the card repeated a product.
    // Alpine A310 VISION (W42) — lit-studio exterior, three-quarter front, reads as "automotive" in one
    // glance and carries no burnt-in text. Checked at the .cat-img crop (50% 22%).
    cardImage: "https://media.alpinecars.com/wp-content/uploads/2026/10/b00e6ee15e01bd060e8ac0d8a64119f5-l.jpg.webp" },
  { id: "ai",         name: "Sensing & Capture Devices", accent: "#81D8D0", // Tiffany blue
    blurb: "Glasses, cameras, doorbells and microphones — products whose job is to sense, and whose state matters to people other than the owner. The recurring question is how capture state is made unmistakable without an app.",
    application: "Sensing state has to be unmistakable to the wearer and everyone nearby. Ray-Ban Meta and Ring pair a physical capture cue with swappable fit parts, Samsung puts an outward capture LED on a frame whose thick temple admits what it contains, XREAL and Sony show that fit calibration matters as much as the sensor, and AURA publishes the tether as a replaceable USB-C part rather than a captive assembly, while PICO's separate compute unit makes cable routing and a clear mode indicator essential. Xiaomi ships two frame shapes and a hinge that absorbs head width, VITURE sets display alignment at the bridge with four pad sizes and joins the host by a detachable magnetic lead, and Revopoint's detachable screen shows scan coverage where the operator can read it. Arlo adds the installation-time version of the same honesty: the power path, not the model name, decides whether pre-event footage exists. For Zebra: a bystander-legible capture cue, fit measured at hour eight rather than at fitting, the most-flexed cable kept as a stock line, and capability differences stated at the first setup screen.",
    cardImage: "https://images.ctfassets.net/a3peezndovsu/54lfzLXdIk48j3MEALH8Vy/50d100a828eef652c87f8cf33c49f360/ring_pan-tilt_indoor_cam_2K_lifestyle_atf_1500x1500_03.jpg?w=1100&q=80" },
  { id: "wearables",  name: "Wearable Devices",       accent: "#8B5CF6", // purple
    // EVIDENCE FIX 2026-11-04 (V5) — "Logitech's swappable pads and batteries" was not observed.
    // The Zone Vibe Pro report's serviceability claim is its apply card "Serviceability appears in
    // the parts story"; its analytical sections cover the boomless form, a soft contact band on a
    // load-bearing structure, and the pairing sequence. The replacement claim — structure and
    // contact surface designed as separate parts — is the stronger finding anyway, and is actually
    // in the report.
    blurb: "Watches, rings, headsets and worn remotes — hardware that has to survive being on a body all day. The recurring question is how load, contact and power get divided between separate parts.",
    // LEAD SHORTENED 2026-11-16 — the first sentence renders as this domain page's Key Takeaway
    // and ran 15 words / 85 characters, over the 12-word, 80-character limit (§7.7). Pre-existing;
    // caught by running the whole checklist this sync rather than only the entries W46 touched.
    application: "What touches the body and what carries the load are separate parts. Logitech splits the load-bearing structure from the soft contact band so each can be tuned alone, Amazfit makes power recovery continuous and readable in direct sun, and Aina narrows a finger-worn interface to one action at a time with the confirmation kept explicit, and Nothing gives its earbud case separate Talk and Record buttons so that capture is a physical act rather than an app command. For Zebra: does one part currently do both jobs, do state cues survive the lighting workers actually stand in, and does every gesture path keep a gloved hardware fallback?",
    cardImage: "https://us.amazfit.com/cdn/shop/files/T-Rex_Dual_Solar__Lifestyle_15.jpg?v=1789715426&width=3840" },
  { id: "robotics",   name: "Robotics",               accent: "#38BDF8", // sky blue
    // EVIDENCE FIX 2026-11-04 (V5) — "legible and correctable" was the whole problem here. In the
    // ANYmal report "Make authorization state legible" is apply card 02, and in the Sharpa report
    // "Make feedback mean a task state" is apply card 01 — so both halves of the old summary were
    // Zebra suggestions written up as finished robot behaviour, and the clause "distinguishing a
    // clean grasp, a low-confidence read and a required retry" paraphrased the apply card almost
    // word for word. Sharpa's analytical text supports only a hardware spec, and the report itself
    // cautions that more intensity levels do not prove a wearer can tell them apart.
    blurb: "Quadrupeds, drones, AMRs and humanoids — machines that move and decide on a floor shared with people. The recurring question is whether permission, readiness and the current task are readable without a dashboard.",
    // LEAD SHORTENED 2026-11-16 — the previous first sentence ran 82 visible characters, over the
    // 80 the heading policy sets for a Key Takeaway. Same claim, two characters of slack to spare.
    application: "Permission, readiness and visibility are designed as deliberately as motion. ANYmal joins the building's existing identity system instead of carrying its own, Skydio makes the dock establish readiness before a mission starts, DJI is judged on whether the next person can act on what it brought back, Apollo 2 puts task and charge state on the chest where a passing worker reads it rather than in a fleet console, and NOETIX's Boomy groups a red emergency stop with its I/O ports and quick-swap battery on the rear. For Zebra: a request-grant-deny path that reuses site access control, a cradle that establishes shift-readiness rather than displaying it, a capture a worker can hand on without the scene being rebuilt, and one fixed place on every machine where its current job reads at standing distance.",
    // robotics: was the ANYmal power-grid frame from W39, pinned since the domain was created.
    // The Ring Rover office shot was tried first and REVERTED the same day — it is the Ring Robotics
    // report hero, so it was already on the dashboard as that report's card, and the ai domain card
    // is a Ring camera, which would have put two Ring products in the eight-card strip. The rule is
    // per-PAGE, and the dashboard is one page: a domain card competes with the report cards and the
    // signal banners on it, not just with the other seven domain cards.
    // DJI Matrice 5T (W45) is the frame nothing else on the dashboard uses. Apollo 2 and Ring were
    // both blocked by their own report cards; Signode already appears in the lede thumbnail. A drone
    // is named in this domain's own blurb, the shot is in-context with a person for scale, and it
    // carries no burnt-in text.
    cardImage: "https://www-cdn.djiits.com/dps/e58cff7e9706bb80687cef1f6067ebe9.png" },
  { id: "industrial", name: "Rugged Devices",     accent: "#b9ff43", // unchanged
    blurb: "Rugged handhelds and vehicle-mounted computers, built for gloves, drops and whole shifts. The recurring question is whether the physical interaction and the service path survive the conditions the device is specified for.",
    // "validates hardware buttons with real gloves" softened 2026-11-04 (V5): the report states
    // that gloves belong in the primary interaction, which is a design position. It does not
    // report a test, and saying it does would be inventing a verification result.
    application: "Gloved, physical interaction still belongs at the center of rugged computing. The TOUGHBOOK 34 treats glove operation as the primary input case rather than an accommodation, exposes a defined service bay instead of hidden disassembly, treats battery exchange as a state the workflow passes through, and protects existing accessory and connector investments even as it adopts new standards. Zebra can apply the same dedicated buttons, explicit service access, and genuine structural (not decorative) expression of both legacy compatibility and durability to its next rugged tablet.",
    // TOUGHBOOK 34 image replaced 2026-12-19 (W50 sync): the same photo already appears in the signal
    // evidence strips on the home page. KEYENCE BT-A800 (single report): forklift operator aiming at
    // pallet labels — in-context, rugged/logistics at a glance, no burnt-in text.
    cardImage: "https://www.keyence.com/Images/series_bt-a800_features_02-02_2325612.jpg" },
  { id: "sports",     name: "Sports Industry",        accent: "#F76900", // Nike orange
    blurb: "Performance footwear and equipment that form part of a mechanical system and get adjusted mid-use. The recurring question is which geometry must be defended from styling, and whether adjustment is reachable in the real posture.",
    // EVIDENCE FIX 2026-11-04 (V5) — "glove-tested" removed: no test is reported. The analytical
    // heading is "Place adjustment where it can be reached", and the testing language belongs to
    // the apply cards ("Prototype adjustment with the whole load path", "Make correct fit visible
    // and tangible"). The genuinely strong finding — binding geometry protected from styling — was
    // missing from this summary entirely and is now the lead.
    application: "An interface can be defended against the rest of the design. adidas reserves the binding geometry, so the one surface that must mate with another product is off-limits to styling, puts adjustment where a hand reaches it on a slope, and treats grip, impact and attachment as separately engineered zones. For Zebra: which mount geometry is currently negotiable in a styling review and should not be, and is adjustment reachable in the posture the work is actually done in?",
    cardImage: "https://cdn.road.cc/wp-content/uploads/2026/09/Adidas-Freerider-Whistler.jpg" },
  { id: "mobile",     name: "Mobile & Handheld Devices", accent: "#FFD60A", // gold
    blurb: "Phones, tablets, e-readers and controllers — held in the hand and reconfigured by accessories. The recurring question is whether the surface and the outline tell a hand where to go and which mode is live.",
    application: "Attachments and controls deserve their own tested state, not an assumption. Galaxy Tab, Kindle and OPPO treat attachment and control placement as decisions the maker owns, Turtle Beach lets the outline declare which input mode is live, motorola designs finish, camera architecture and grip as one system so the surface says where the hand belongs, and Huawei's Mate X8 treats the folded and open states as two primary working surfaces, with a camera grip as an optional accessory. For Zebra: glove-test the control layout, design in-hand and docked as separate targets, and check a refined finish still tells a gloved hand where to hold.",
    // mobile: was a Kindle frame from W40. motorola signature 27 (W45) replaces it — a phone held in
    // the hand is the plainest statement of what this domain is, and it is six weeks newer.
    cardImage: "https://assets.motorola.com/global/zeus_2027/motorola_signature_27_pdp_form_factor_03_d_.jpg" },
  { id: "consumer",   name: "Consumer Electronics", accent: "#14B8A6", // teal
    blurb: "Cameras, audio, room systems and smart-home hardware, mostly installed once and then lived with. The recurring question is whether one physical element can carry the interface, and whether what needs servicing stays reachable.",
    // FABRICATION REMOVED 2026-11-08 — this blurb previously ended "publishing an optical
    // envelope as a hard dimension", the same invented Sony specification §4.12 removed from the
    // application paragraph below and §10.6 removed from the consumer domain trend. See those
    // notes for the word-count verification against the source report.
    // LEAD SHORTENED 2026-11-16 — 84 characters, over the 80-character Key Takeaway limit (§7.7).
    application: "Consumer electronics treat one physical element as the whole interface. Sigma's STILL/CINE switch and Teenage Engineering's handle replace menu depth, Logitech makes room status readable before anyone walks in, Apple adapts a shared screen to who is approaching, Fujifilm puts a preview before film is spent and gives its X-T6 a second function as its own physical ring rather than another button, and Nikon's Z70 puts frequent settings on a rotary selector and shows recording state on a front tally. SwitchBot adds the other half of that honesty — it says in millimetres where it will not fit, and keeps the part needing regular attention reachable without undoing the install. For Zebra: one dedicated switch instead of a menu, an availability signal readable from outside the room, a review step in front of anything a worker cannot undo, and a published mounting envelope a site can fail before it buys.",
    // FABRICATION REMOVED 2026-11-04 (V5). The previous version of this paragraph said Sony
    // "publishes its usable viewing distance, angle and ambient-light range as hard numbers and
    // derives the cradle angle and body size from them", and the Zebra line asked Zebra to
    // "publish a viewing envelope for every mounted display the way it publishes a drop rating".
    // The ELF-MN1 report contains none of this. Searched the full file: "viewing distance",
    // "ambient", "angle", "lux", "degree" and "cm" do not occur anywhere in it, in any section.
    // This was not an apply card misread as a fact — it was a specification that does not exist,
    // and a Zebra recommendation built on top of it. Worth recording as its own failure mode: the
    // other defects in V5 came from quoting the wrong part of a real report, this one came from
    // nowhere in the report at all, so no heading-position check would ever have caught it. What
    // catches it is searching the source file for the specific words a claim depends on.
    // CARD IMAGE CHANGED 2026-11-18, reported as "重點被擋住". The Logitech Rally Bar frame put its
    // subject along the BOTTOM of the picture, under a wall-mounted TV. `.cat-img` crops with
    // `object-position:center 22%` — it keeps the top of a frame, which is right for most product
    // photography and wrong for this one — so the tile showed the television's black screen and
    // what little of the bar survived was then covered by the name's gradient. The rule the tile
    // relies on is "the subject sits in the upper half"; this image broke it.
    // instax mini Evo 2, "Grip and lens": camera held in both hands, subject in the upper-middle
    // where the crop keeps it and the gradient does not reach, with colour and depth behind it.
    // Picked by rendering every unused consumer frame at the real 273×156 crop WITH the gradient
    // and the name overlaid, rather than judging the full picture.
    cardImage: "https://asset.fujifilm.com/www/py/files/2026-10/21d93ef851f936232bab9fea2fa6d6dc/news_14132_07_en.jpg" }
];

const WEEKS = [
  // ===== W50 ADDED 2026-12-19 from 01_Weekly Report\W50 ("Interfaces that travel with the work"). Six standalone
  // reports; the generator's index.html is kept and given the Dashboard back link, as for W49. Dates were looked up
  // externally (the reports print none): Nothing 8 Dec; Rivian D2 9 Dec (Autonomy & AI Day); Xiaomi, VITURE, Maserati
  // 10 Dec; Revopoint teased 1 Dec in a forum post and opened pre-orders 10 Dec - 10 Dec is used, so the card sits in
  // the week the report was filed. Xiaomi AI Glasses Pro is a China-only launch so far.
  // DOMAIN CALLS: Revopoint -> ai (handheld scanners sit there: Creality Raptor Pro Max, Bambu Lab S1); Xiaomi glasses and
  // VITURE -> ai (XREAL, Meta precedent); Nothing Ear (note) -> wearables (earbuds are worn; its argument about capture
  // is not its subject); Rivian D2 and Maserati -> automotive. Slate: ai 3, automotive 2, wearables 1; two of six are
  // glasses. Report-side category labels were Industrial 3D capture / Smart eyewear / Autonomous mobility / Spatial
  // computing / Audio productivity / Vehicle HMI concept.
  {
    id: "W50", year: 2026, label: "W50", dateRange: "7 – 13 Dec 2026",
    indexFile: "weeks/W50/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W50_07-13_Dec_2026.zip",
    reports: [
      { title: "Revopoint MetroZ", date: "2026-12-10", domain: "ai",
        blurb: "A handheld blue-laser scanner becomes a field-to-desk inspection system through a battery grip, a detachable display, software review and model-specific fixtures.",
        hero: "https://www.revopoint3d.com/cdn/shop/files/mz--appliacation-4.png?v=1796820837&width=896",
        file: "weeks/W50/01_Revopoint_MetroZ.html",
        tags: ["ai device","3d scanner","handheld scanner","detachable display","battery grip","inspection","revopoint"] },
      { title: "Xiaomi AI Glasses Pro", date: "2026-12-10", domain: "ai",
        blurb: "Gaze sensing in the nose pads, scene sensing at the front and a deliberate capture key on the temple make this eyewear a test of targeting, consent and recovery, not just camera resolution.",
        hero: "https://cdn.cnbj1.fds.api.mi-img.com/product-images/new-product-images/xiaomi-ai-glasses-pro_92285/images/swiper0_2_1.JPEG",
        file: "weeks/W50/02_Xiaomi_AI_Glasses_Pro.html",
        tags: ["ai device","smart glasses","eye tracking","temple control","capture","fit","xiaomi"] },
      { title: "Rivian D2", date: "2026-12-09", domain: "automotive",
        blurb: "A shared robotaxi must identify itself, welcome the right rider and reset for the next one, through exterior light, window identity, rear controls and a cleanable cabin.",
        hero: "https://riviantrackr.com/wp-content/uploads/2026/12/261207_JEFF-OGDEN_AI-DAY-UBER-D2_L1030744-FINAL-1024x682.jpg",
        file: "weeks/W50/03_Rivian_D2.html",
        tags: ["automotive","robotaxi","shared vehicle","rider identification","fleet","rear controls","rivian"] },
      { title: "VITURE Luma Cyber Ultra", date: "2026-12-10", domain: "ai",
        blurb: "XR glasses put spatial tracking, nine-level lens tint, display and audio on the frame while keeping the host connection a detachable lead.",
        hero: "https://cyberpunk.viture.com/assets/img/design-temple-1232.webp",
        file: "weeks/W50/04_VITURE_Luma_Cyber_Ultra.html",
        tags: ["ai device","xr glasses","spatial tracking","electrochromic tint","magnetic cable","fit","viture"] },
      { title: "Nothing Ear (note)", date: "2026-12-08", domain: "wearables",
        blurb: "Earbuds whose charging case becomes a visible, button-operated recording instrument, with a separate workspace where the audio becomes transcripts and tasks.",
        hero: "https://cdn.sanity.io/images/gtd4w1cq/production/8a9423a39e2bb0fc26bf58958be341a72efec763-3840x2160.webp?auto=format&fit=max&w=1080",
        file: "weeks/W50/05_Nothing_Ear_note.html",
        tags: ["wearable","earbuds","recording case","physical button","transcript","audio","nothing"] },
      { title: "Maserati Tridente Concept Car", date: "2026-12-10", domain: "automotive",
        blurb: "A four-seat gullwing GT concept stages mechanical entry, sculpted Blu Nettuno surfaces and an on-demand interface as one experience, with production feasibility unproven.",
        hero: "https://cdn.mos.cms.futurecdn.net/qjqZMAyUiKw2bGiEqFHzNa.jpg",
        file: "weeks/W50/06_Maserati_Tridente_Concept_Car.html",
        tags: ["automotive","concept car","gullwing","on-demand interface","four-seat gt","maserati"] }
    ]
  },
  // ===== W49 + W48 ADDED 2026-12-08 from 01_Weekly Report\W49 and \W48 (both dropped in at 16:21 on
  // 8 Dec; byte-identical to the 04_GPT_Weekly Report copies). A separate two-production situation
  // exists again for W49: a six-topic GPT edition (this one, which the site reads) and a Claude
  // scheduled production in 03_Claude_Weekly Report\...\Weekly_W49_Production with different topics.
  // Dates are each product's own announcement date, looked up 2026-12-08 — the reports print none:
  //   W48: Bambu S1 26 Nov (formal launch; teased 12 Oct) · Bambu P3C 24 Nov · ZSA Wireless Voyager 24 Nov
  //        · HUAWEI Mate X8 24 Nov (CHINA launch; no global date announced) · NOETIX Boomy 24 Nov
  //        (Kickstarter launch, ships Jan 2027 and crowdfunding fulfilment is not guaranteed)
  //   W49: PICO Space Pro 2 Dec (CHINA launch; overseas 2027) · Insta360 Ace Pro 3 1 Dec (China and
  //        Taiwan only so far) · Fujifilm X-T6 2 Dec · Shark Jet 1 Dec · Honda Alpha 2 Dec (INDIA
  //        unveil; deliveries Jan 2027) · Nikon Z70 3 Dec
  // So five of the eleven are regional first launches. They are in on the strength of the reports'
  // own evidence, but "new" for them means new to this corpus, not available to a Zebra customer.
  // Domains follow the report's SUBJECT (§8): handheld 3D scanner → ai (beside Creality Raptor);
  // desktop tool-changer printer, split keyboard and the three photography cameras and the dryer →
  // consumer (cameras already live there: Sigma fp2, instax); foldable → mobile; humanoid → robotics;
  // head-worn compute → ai (XREAL AURA and Meta VR Glasses are filed there); EV → automotive.
  // W49 is camera-heavy — three of six are cameras (Insta360, Fujifilm, Nikon), four of six land in
  // `consumer`. That is the slate diversity gate (feedback_slate_diversity_gate) failing softly; it is
  // the user's chosen edition, so it is synced and the lopsidedness is recorded, not hidden.
  {
    id: "W49", year: 2026, label: "W49", dateRange: "30 Nov – 6 Dec 2026",
    indexFile: "weeks/W49/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W49_30_Nov-06_Dec_2026.zip",
    reports: [
      { title: "PICO Space Pro", date: "2026-12-02", domain: "ai",
        blurb: "A 264 g visor tethered to a 390 g compute puck by a 4.2 mm optical fibre makes the cable, strap and carrier the designed parts of a head-worn computer.",
        hero: "https://lf16-statics.picovr.com/obj/pico-fe-sg/official-website/static/image/card-street.6cb39074ff.webp",
        file: "weeks/W49/01_PICO_Space_Pro.html",
        tags: ["ai device","xr","head-worn","mixed reality","compute puck","tether","pico"] },
      { title: "Insta360 Ace Pro 3", date: "2026-12-01", domain: "consumer",
        blurb: "An action camera that changes role by changing hardware: a mechanical-aperture Leica lens, clip-on lens mods and a grip with dials, instead of menu modes.",
        hero: "https://petapixel.com/assets/uploads/2026/12/insta360-ace-pro-3-black-white-outdoors.jpg",
        file: "weeks/W49/02_Insta360_Ace_Pro_3.html",
        tags: ["consumer electronics","camera","action camera","modular","lens mods","grip","insta360"] },
      { title: "Fujifilm X-T6", date: "2026-12-02", domain: "consumer",
        blurb: "The SLR silhouette stays and everything the thumb touches is rebuilt: recessed sub-dials, a locking drive dial and a machined-aluminium shutter button.",
        hero: "https://petapixel.com/assets/uploads/2026/12/Fujifilm-X-T6-Review-Autofocus-Fujifilms-Final-Hurdle-Has-Been-Cleared.jpg",
        file: "weeks/W49/03_Fujifilm_X-T6.html",
        tags: ["consumer electronics","camera","mirrorless","dials","physical controls","thumb reach","fujifilm"] },
      { title: "Shark Jet", date: "2026-12-01", domain: "consumer",
        blurb: "A compact dryer closes its handle into a D: a rear grip to dry, a front grip under the nozzle to aim, which turns holding into part of steering.",
        hero: "https://images.fastcompany.com/image/upload/f_jpg,q_auto,c_fit,w_1024/wp-cms-2/2026/11/p-1-91649813-sharkninja-hair-dryer.jpg",
        file: "weeks/W49/04_Shark_Jet.html",
        tags: ["consumer electronics","hair dryer","handheld","grip","ergonomics","shark"] },
      { title: "Honda Alpha", date: "2026-12-02", domain: "automotive",
        blurb: "Honda keeps climate and seat-vent buttons under the vents, moves the selector to a column stalk and gives the screen tiles, so pressing and reading are separate.",
        hero: "https://cdn.cartoq.com/photos/alpha_tvc_featured_50d31501b1.webp",
        file: "weeks/W49/05_Honda_Alpha.html",
        tags: ["automotive","car","ev","electric vehicle","cabin","physical controls","column stalk","honda"] },
      { title: "Nikon Z70", date: "2026-12-03", domain: "consumer",
        blurb: "A new rotary selector, visible recording signals and configurable controls combine fast capture with a clearer physical path through still and video work.",
        hero: "https://images.contentstack.io/v3/assets/blt0e5ec1de4817c440/blt4c3ec4671fbc9a28/6afc78e9657dd0aeabea79ed/hero_dekstop.jpg",
        file: "weeks/W49/06_Nikon_Z70.html",
        tags: ["consumer electronics","camera","mirrorless","rotary selector","recording signal","configurable controls","nikon"] }
    ]
  },
  {
    id: "W48", year: 2026, label: "W48", dateRange: "23 – 29 Nov 2026",
    indexFile: "weeks/W48/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W48_23-29_Nov_2026.zip",
    reports: [
      { title: "Bambu Lab S1", date: "2026-11-26", domain: "ai",
        blurb: "A 710 g wireless scanner puts grip, controls and live feedback in one body, while scene presets and edit tools turn capture into a guided end-to-end workflow.",
        hero: "https://storage.ghost.io/c/8d/d9/8dd9f85b-21c3-4782-bba8-8778cd8f2f93/content/images/size/w1200/2026/11/S1-000.jpg",
        file: "weeks/W48/bambu-lab-s1.html",
        tags: ["ai device","3d scanner","handheld scanner","wireless","scene presets","grip","bambu lab"] },
      { title: "Bambu Lab P3C", date: "2026-11-24", domain: "consumer",
        blurb: "A seven-position tool rack, enclosed material handling and a touchscreen workflow in a smaller desktop machine, exposing service and loading tradeoffs behind rapid material changes.",
        hero: "https://storage.ghost.io/c/8d/d9/8dd9f85b-21c3-4782-bba8-8778cd8f2f93/content/images/size/w1200/2026/11/P3C-001.jpg",
        file: "weeks/W48/bambu-lab-p3c.html",
        tags: ["consumer electronics","3d printer","tool changer","modular","material loading","service access","bambu lab"] },
      { title: "ZSA Wireless Voyager", date: "2026-11-24", domain: "consumer",
        blurb: "A split wireless keyboard combines adjustable posture, replaceable cells, attachable trackball and trackpad, and software-disclosed key states for a serviceable workstation ecosystem.",
        hero: "https://www.yankodesign.com/images/design_news/2026/11/zsas-wireless-voyager-split-keyboard-makes-room-for-replaceable-batteries/zsa-wireless-voyager-split-ergo-keyboard-08.jpg",
        file: "weeks/W48/zsa-wireless-voyager.html",
        tags: ["consumer electronics","keyboard","split keyboard","modular","replaceable battery","trackball","zsa"] },
      { title: "HUAWEI Mate X8", date: "2026-11-24", domain: "mobile",
        blurb: "The foldable shifts from pocket phone to wide workspace, using hinge structure, app continuity and optional camera and pen accessories to extend a single mobile device across tasks.",
        hero: "https://consumer.huawei.com/content/dam/huawei-cbg-site/cn/mkt/pdp/phones/mate-x8/img/design/design-color-1-2x.webp",
        file: "weeks/W48/huawei-mate-x8.html",
        tags: ["mobile","phone","foldable","hinge","workspace","camera module","huawei"] },
      { title: "NOETIX Boomy", date: "2026-11-24", domain: "robotics",
        blurb: "Boomy packages movement, vision, voice and an open programming path in a compact robot, with visible safety, battery and I/O details that make the hardware ecosystem part of the experience.",
        hero: "https://b.kickoffpages.com/assets/114484/45f6fa3d-0364-42ad-89c2-02d24f3b0c45/2b910964-f686-4199-96f1-5e65661c32a4/noetix-fb-banner-1640-856px-1.jpg",
        file: "weeks/W48/noetix-boomy.html",
        tags: ["robotics","humanoid","programmable","emergency stop","quick-swap battery","education","noetix"] }
    ]
  },
  // ===== W47 ADDED 2026-11-26 from 01_Weekly Report\W47 (ZIP "Physical Controls"). Five standalone
  // topics, no launch event. NOTE there are two W47 productions: this five-topic one (the one the
  // user placed in 01_Weekly Report, which is what the site reads) and a two-topic scheduled Claude
  // run in 03_Claude_Weekly Report that recorded a selection shortfall. This sync follows the former.
  // Dates are each product's own announcement date, found on 2026-11-26 from the maker's page or
  // dated press coverage — the reports themselves print no announcement date:
  //   Creality Raptor Pro Max 19 Nov (PR Newswire, Notebookcheck); Teenage Engineering EP/BC-1 20 Nov
  //   (Gizmodo, Engadget, Synth Anatomy); VW ID. Polo GTI Clubsport Concept 20 Nov (VW newsroom, world
  //   premiere); Xiaomi Clip 17 Nov (GLOBAL launch — it debuted in China in May 2026, so "new" here
  //   means new to this market, not a new product); Amflow UE Carbon Pro 17 Nov (Amflow release page).
  // Domains follow the report's SUBJECT (§8): a handheld scanner is a sensing/capture device (ai);
  // EP/BC-1 sits beside EP-35 (consumer); an e-bike is mobility, filed with the motorcycles (automotive);
  // an open-ear earbud is worn (wearables), beside Logitech Zone Vibe Pro.
  // SITE-SIDE EDIT to the copies in weeks/W47: the generator wrote one filler sentence ("The product
  // evidence makes this design choice observable in context.") 3–5 times into four of the five reports
  // (17 occurrences). No earlier edition has it. It says nothing, so it was deleted from the site copies
  // only — nothing was added in its place and the originals in 01_Weekly Report are untouched.
  {
    id: "W47", year: 2026, label: "W47", dateRange: "16 – 22 Nov 2026",
    indexFile: "weeks/W47/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W47_Physical_Controls.zip",
    reports: [
      { title: "Creality Raptor Pro Max", date: "2026-11-19", domain: "ai",
        blurb: "A 400 g scanner combines one-hand controls, wide laser coverage and a scan-to-inspect workflow for mobile reverse engineering.",
        hero: "https://compress-file.creality.com/images/raptorpromax/1b7eff7d-c667-4306-8262-3eacd872671e.webp",
        file: "weeks/W47/01_creality-raptor-pro-max.html",
        tags: ["ai device","3d scanner","handheld scanner","scan-to-inspect","one-hand controls","laser coverage","creality"] },
      { title: "Teenage Engineering EP/BC–1", date: "2026-11-20", domain: "consumer",
        blurb: "An exposed CD transport becomes a tactile performance surface with cue, jog, varispeed and digital output.",
        hero: "https://assets.teenage.engineering/_img/6b006cf7807fcc26c28116ab_2048.webp",
        file: "weeks/W47/02_teenage-engineering-ep-bc-1.html",
        tags: ["consumer electronics","audio","cd player","exposed transport","jog wheel","physical controls","teenage engineering"] },
      { title: "Volkswagen ID. Polo GTI Clubsport Concept", date: "2026-11-20", domain: "automotive",
        blurb: "A track-focused EV concept uses steering, instrument, seat and harness cues to organize a physical cockpit without a working infotainment system.",
        hero: "https://uploads.vw-mms.de/system/production/images/vwn/089/069/images/84df7ab789403cd099f255f7aaa9df31ad464cf3/DB2026AU01240_retina_2400.jpg?1795165084",
        file: "weeks/W47/03_volkswagen-id-polo-gti-clubsport-concept.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","cockpit","physical controls","volkswagen"] },
      { title: "Xiaomi Clip", date: "2026-11-17", domain: "wearables",
        blurb: "An open-ear clip combines a spring bridge, small case and companion settings, with hands-on testing revealing fit and left-right onboarding tradeoffs.",
        hero: "https://i02.appmifile.com/mi-com-product/fly-birds/xiaomi-clip/pc/bg-screen09-v2.png?f=webp",
        file: "weeks/W47/04_xiaomi-clip.html",
        tags: ["wearable","open-ear","earbuds","audio","fit","gesture controls","xiaomi"] },
      { title: "Amflow UE Carbon Pro", date: "2026-11-17", domain: "automotive",
        blurb: "A step-through commuter e-bike links handlebar control, automatic shifting, removable power and modular load carrying.",
        hero: "https://cdn.amflowbikes.com/stormsend/uploads/c09ee3a5-bad4-4faf-8f2c-c091b931dd90/default/xl.webp",
        file: "weeks/W47/05_amflow-ue-carbon-pro.html",
        tags: ["automotive","e-bike","micromobility","modular","removable battery","handlebar control","amflow"] }
    ]
  },
  // ===== W46 ADDED 2026-11-16 from the promoted edition in 01_Weekly Report\W46. Six standalone
  // topics, no launch event: nothing in the 9–15 Nov window produced two or more independently
  // qualifying products from one real-world occasion. Dates are each product's own announcement
  // date, taken from the Sources section of its own report, not the week label.
  // Domains follow §8 of environment-overrides.md — the report's SUBJECT, not its argument. That
  // is why Ring Robotics sits in `robotics` and not beside the W41 Ring camera family in `ai`:
  // the subject here is a machine that drives and flies around a building, which is the same kind
  // of subject as the Skydio F10 and the DJI Matrice 5T. Arlo's doorbell is the opposite case —
  // a fixed camera, so it files under `ai` exactly where the W41 Ring cameras are.
  {
    id: "W46", year: 2026, label: "W46", dateRange: "9 – 15 Nov 2026",
    indexFile: "weeks/W46/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W46.zip",
    reports: [
      { title: "Ring Robotics", date: "2026-11-10", domain: "robotics",
        blurb: "A camera can leave its fixed viewpoint, but a moving sensor must make its route, state and privacy legible.",
        hero: "https://images.ctfassets.net/a3peezndovsu/6Di2XFU6XFz3bJY4D6ugrH/efab294cbf7be348742c5e84f6150213/ring_rover-cam_lifestyle_office_1500x1500.jpg",
        file: "weeks/W46/01_ring-robotics.html",
        tags: ["robotics","security","mobile camera","patrol","docking","privacy state","ring"] },
      { title: "Samsung Intelligent Eyewear", date: "2026-11-12", domain: "ai",
        blurb: "The November full-lineup disclosure pairs everyday frame choice with hands-free AI and explicit signals for people nearby.",
        hero: "https://images.samsung.com/is/image/samsung/assets/us/mobile/intelligent-eyewear/1_us_narrative_ft03_pc_05-2.jpg?$1920_N_JPG$",
        file: "weeks/W46/02_samsung-intelligent-eyewear.html",
        tags: ["ai device","wearable","smart glasses","eyewear","frame choice","capture cue","samsung"] },
      { title: "SwitchBot Curtain Track 4", date: "2026-11-11", domain: "consumer",
        blurb: "A small retrofit mechanism makes installation, power access and manual override central to the experience.",
        hero: "https://us.switch-bot.com/cdn/shop/files/1600_09_2x_80244139-bcc8-4ab0-996d-bdab805df601.webp?v=1794227537",
        file: "weeks/W46/03_switchbot-curtain-track-4.html",
        tags: ["smart home","consumer electronics","retrofit","installation","removable battery","manual override","switchbot"] },
      { title: "Apptronik Apollo 2", date: "2026-11-10", domain: "robotics",
        blurb: "A modular humanoid enters a factory kitting pilot where task state and operator handoff have to stay legible in real work.",
        hero: "https://cdn.prod.website-files.com/6a0dd86942776facbc2f6ba4/6a2b2e86a38ddbf2ccdeb2e9_Apollo2-3PL-1.jpg",
        file: "weeks/W46/04_apollo-2.html",
        tags: ["robotics","humanoid","warehouse","task state","service access","shared aisle","apptronik"] },
      { title: "Arlo Video Doorbell (3rd Gen)", date: "2026-11-11", domain: "ai",
        blurb: "One entryway product family offers two power architectures, while its app turns a wide camera view into prioritized events.",
        hero: "https://us.arlo.com/cdn/shop/files/Video_Doorbell_3rd_Gen-hero-desktop.jpg?v=1790635507&width=2800",
        file: "weeks/W46/05_arlo-video-doorbell-3rd-gen.html",
        tags: ["ai device","camera","doorbell","entryway","power architecture","event hierarchy","arlo"] },
      { title: "Polestar Formula 2030", date: "2026-11-10", domain: "automotive",
        blurb: "A future-facing cockpit gives physical controls, adaptable information and material honesty distinct roles in one legible driving experience.",
        hero: "https://www.polestar.com/dato-assets/94392/1794218641-polestar-formula2030-17-d.png?fm=webp&only-imgix=true&fit=min&q=80&w=1000",
        file: "weeks/W46/06_polestar-formula-2030.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","mode change","tactile controls","polestar"] }
    ]
  },
  // ===== W45 REPLACED 2026-11-10 — the promoted edition in 01_Weekly Report\W45 is a different
  // production ("Designing for Field Readiness"), not an update of the earlier one. Four standalone
  // topics plus the EICMA launch event, which is one card on the week index and lives at
  // launch-events/EICMA_2026_Milan/. Honda RN0 and Yamaha are the event's reports, not week topics.
  // Dates are each product's own announcement date, not the research cutoff printed in the files.
  {
    id: "W45", year: 2026, label: "W45", dateRange: "2 – 8 Nov 2026",
    indexFile: "weeks/W45/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W45_2026-11-02_to_2026-11-08.zip",
    reports: [
      { title: "DJI Matrice 5T", date: "2026-11-05", domain: "robotics",
        blurb: "A compact aircraft turns difficult field observations into coordinated visual, thermal and spatial evidence.",
        hero: "https://www-cdn.djiits.com/dps/e58cff7e9706bb80687cef1f6067ebe9.png",
        file: "weeks/W45/dji-matrice-5t.html",
        tags: ["drone","sensing","lidar","thermal imaging","field evidence","inspection","dji"] },
      { title: "motorola signature 27", date: "2026-11-05", domain: "mobile",
        blurb: "A slim flagship uses material, camera architecture and task assistance to make a powerful phone feel like one coherent object.",
        hero: "https://assets.motorola.com/global/zeus_2027/motorola_signature_27_pdp_form_factor_03_d_.jpg",
        file: "weeks/W45/motorola-signature-27.html",
        tags: ["mobile","phone","smartphone","material","grip","camera","motorola"] },
      { title: "Singapore Airlines Next-Generation Cabins", date: "2026-11-06", domain: "automotive",
        blurb: "A cabin system shifts between privacy, shared use, work and rest while remembering settings across journeys.",
        hero: "https://mainlymiles.com/wp-content/uploads/2026/11/SQ-2027-F-Pair-Small-Singapore-Airlines.jpg",
        file: "weeks/W45/singapore-airlines-cabins.html",
        tags: ["transport interior","cabin","aviation","seating","reconfigurable","persistent settings","singapore airlines"] },
      { title: "Aina Ring", date: "2026-11-05", domain: "wearables",
        blurb: "A finger-worn display and thumb control reduce the steps between a suggested action and a deliberate response.",
        hero: "https://www.aina.com/_next/static/immutable/media/aina-usecase-cues.3t-u1iygc8ny9.webp",
        file: "weeks/W45/aina-ring.html",
        tags: ["wearable","smart ring","ai device","worn interface","thumb control","confirmation","aina"] }
    ]
  },
  {
    id: "W44", year: 2026, label: "W44", dateRange: "26 Oct – 1 Nov 2026",
    indexFile: "weeks/W44/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W44_2026-10-26_to_2026-11-01.zip",
    reports: [
      { title: "Apple iPad mini and MacBook Pro", date: "2026-10-28", domain: "mobile",
        blurb: "The hand-held iPad and the touch-enabled MacBook Pro expose two different physical postures for the same direct input, and the controls that survive in each.",
        hero: "https://platform.theverge.com/wp-content/uploads/sites/2/2026/10/268836_iPad_Mini_OLED_handson_ADiBenedetto_0012.jpg?quality=90&strip=all",
        file: "weeks/W44/apple-ipad-mini-macbook-pro.html",
        tags: ["mobile","tablet","laptop","touch","handheld","posture","apple","direct input"] },
      { title: "Sony ELF-MN1", date: "2026-10-28", domain: "consumer",
        // FABRICATION REMOVED 2026-11-08 — was "...desk tool, with the optical envelope
        // published as a dimension." Third and last instance of the invented Sony spec; see §10.6.
        blurb: "A six-inch glasses-free spatial display turns a 3D object into a compact, single-viewer desk tool by steering light to each eye and tracking the observer.",
        hero: "https://sony.scene7.com/is/image/sonyglobalsolutions/original_ELF-MN1_005?$jpMediumStaticMainImage$",
        file: "weeks/W44/sony-elf-mn1.html",
        tags: ["consumer electronics","display","spatial","glasses-free 3d","eye tracking","desk object","sony"] },
      { title: "XREAL AURA", date: "2026-10-28", domain: "ai",
        blurb: "A light optical display and a separate compute puck move spatial work off the face, with the cable between them published as part of the product.",
        hero: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/ManinOffice_V2.width-1300.png",
        file: "weeks/W44/xreal-aura.html",
        tags: ["ai device","wearable","smart glasses","spatial computing","android xr","tethered compute","xreal"] },
      { title: "Toyota Snowhunter Concept Family", date: "2026-10-27", domain: "automotive",
        blurb: "Five tracked SEMA concepts carry one winter-expedition equipment language across different vehicle sizes, organising cargo, protection and access the same way on each.",
        hero: "https://i0.wp.com/gearheaddaily.com/wp-content/uploads/2026/10/toyota-snowhunter-concept-sema-2026-tundra-tacoma-4runner-gallery-43.jpg",
        file: "weeks/W44/toyota-snowhunter.html",
        tags: ["automotive","concept car","sema","tracked vehicle","modular cargo","equipment language","toyota"] },
      { title: "instax mini Evo 2", date: "2026-10-27", domain: "consumer",
        blurb: "A hybrid instant camera puts a preview step between capture and print, so committing film becomes its own deliberate, visible action.",
        hero: "https://asset.fujifilm.com/www/py/files/2026-10/b233641728c6fac08fb1a9232b216fd9/news_14132_06_en.jpg",
        file: "weeks/W44/instax-mini-evo-2.html",
        tags: ["consumer electronics","camera","instant print","hybrid","tactile dial","preview","fujifilm"] },
      { title: "Turtle Beach Stealth Flip Wireless Controller", date: "2026-10-27", domain: "mobile",
        blurb: "A mechanical flip turns stick modules into capacitive touchpads, making the active thumb-input mode readable from the shape of the controller itself.",
        hero: "https://cdn.shopify.com/s/files/1/0556/5795/5430/files/1_Stealth_Flip_Wireless_Controller_2400x1350-DTC_LOGO_1.png?v=1790958290",
        file: "weeks/W44/turtle-beach-stealth-flip.html",
        tags: ["handheld","controller","input","touchpad","reconfigurable","thumb control","turtle beach"] }
    ]
  },
  {
    id: "W43", year: 2026, label: "W43", dateRange: "19 – 25 Oct 2026",
    indexFile: "weeks/W43/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W43_2026-10-19_to_10-25.zip",
    reports: [
      { title: "Sigma fp2", date: "2026-10-23", domain: "consumer",
        blurb: "A physical STILL/CINE switch, a dedicated Color button and 1/4-20 mounts across the chassis replace menu depth with choices a thumb can find without looking.",
        hero: "https://petapixel.com/assets/uploads/2026/10/11_PPhoto_FP_Beauty_Top_50mm_F2_Black_4000px_ecom-800x600.jpg",
        file: "weeks/W43/01_Sigma_fp2.html",
        tags: ["camera","consumer electronics","modular","physical switch","sigma","full-frame"] },
      { title: "Antigravity A1 Follow Me Bundle", date: "2026-10-20", domain: "wearables",
        blurb: "A 44.7g touchscreen watch and an 8.2g single-button ring replace goggles and a joystick, wagering that gesture control plus GNSS tracking can out-simplify a traditional controller.",
        hero: "https://cdn.dronexl.co/wp-content/uploads/2026/10/antigravity-a1-follow-me-bundle-cyclist-watch-ring-remote.webp",
        file: "weeks/W43/02_Antigravity_A1_Follow_Me.html",
        tags: ["drone","wearable","gesture control","wrist remote","antigravity","hardware fallback"] },
      { title: "Teenage Engineering EP-35", date: "2026-10-22", domain: "consumer",
        blurb: "A carry handle houses every input and becomes the entire control surface, while a rear storage hatch lights itself the moment it opens.",
        hero: "https://assets.teenage.engineering/_img/6ada1e46982c0e6e3c49faf7_4096.webp",
        file: "weeks/W43/03_TE_EP-35.html",
        tags: ["audio","consumer electronics","industrial design","modular","teenage engineering","amplifier"] },
      { title: "Signode AMR Portfolio", date: "2026-10-22", domain: "robotics",
        blurb: "Five new AMR vehicle classes join Signode's lineup, sharing one navigation, docking and blue-LED status language across a shared-aisle warehouse floor.",
        hero: "https://spnews.com/downloads/11387/download/Untitled-4.png?cb=561e960248a96d8f011aeefe5308fd53",
        file: "weeks/W43/04_Signode_AMR_Portfolio.html",
        tags: ["robotics","amr","warehouse automation","fleet","signode","safety"] },
      { title: "Jetta M6", date: "2026-10-22", domain: "automotive",
        blurb: "FAW-Volkswagen's first battery-electric sedan pairs a \"Bamboo Aesthetics\" surface language with one shared body shell and a dual-screen cockpit, split across three trims.",
        hero: "https://cnevpost.com/wp-content/uploads/2026/10/2026102210152997.jpg",
        file: "weeks/W43/05_VW_Jetta_M6.html",
        tags: ["automotive","car","ev","electric vehicle","volkswagen","jetta","shared platform"] },
      { title: "OPPO Find X10 Series", date: "2026-10-21", domain: "mobile",
        blurb: "A Hasselblad-engineered triple-200MP camera system and a factory-built Tilta Khronos creator rig turn the phone into two different products depending on which accessories are attached.",
        hero: "https://www.oppo.com/content/dam/oppo_com/oppo/product-asset-library/find-x/find-x10-series-en/find-x10-pro-max/en/white-gray/v1/assets/eye-care-en-characters-bg.jpg.avif",
        file: "weeks/W43/06_OPPO_Find_X10_Series.html",
        tags: ["mobile","smartphone","camera","oppo","hasselblad","modular accessory"] }
    ]
  },
  {
    id: "W42", year: 2026, label: "W42", dateRange: "12 – 18 Oct 2026",
    indexFile: "weeks/W42/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W42_2026-10-12_to_10-18.zip",
    reports: [
      { title: "XREAL 1 Pro+", date: "2026-10-18", domain: "ai",
        blurb: "A targeted refresh connects optical performance to physical fit: the virtual screen becomes useful only when the product stays aligned, comfortable and understandable throughout a session.",
        hero: "https://mmx.prnewswire.com/media/MS2014604/XREAL-Product-Image.jpg?id=OA3022510&p=medium",
        file: "weeks/W42/01_XREAL_1_Pro_Plus.html",
        tags: ["wearable","ai","ai device","spatial display","smart glasses","xreal","fit"] },
      { title: "Apple HomeView", date: "2026-10-18", domain: "consumer",
        blurb: "HomeView brings a shared screen, spatial placement and personal context into one product, exposing the right information to only the right person.",
        hero: "https://www.apple.com/newsroom/images/2026/10/meet-apple-homeview-a-new-way-to-enjoy-entertainment-and-manage-the-home/article/Apple-HomeView-FaceTime-Center-Stage-261013_big.jpg.large.jpg",
        file: "weeks/W42/02_Apple_HomeView.html",
        tags: ["smart home","shared display","consumer electronics","identity","apple","proximity"] },
      { title: "Sony ECM-W5", date: "2026-10-18", domain: "ai",
        blurb: "ECM-W5 treats microphones, receiver, charging case and camera connection as one capture workflow, with automatic readiness and an intelligible recovery path when wireless recording becomes uncertain.",
        hero: "https://d1ncau8tqf99kp.cloudfront.net/PDP/DI/Accessories/ECM-W5/desktop/hero.jpg",
        file: "weeks/W42/03_Sony_ECM_W5.html",
        tags: ["audio","ai device","wireless microphone","modular","sony","capture"] },
      { title: "Renault E-Space Concept", date: "2026-10-18", domain: "automotive",
        blurb: "E-Space begins with the people and activities inside the cabin: reconfigurable seats, separated display and input zones, and a visually light enclosure make spatial organization the central proposition.",
        hero: "https://media.renault.com/wp-content/uploads/2026/10/64d08e9acf342f2c2d326fb7f8189df2-l.jpg.webp",
        file: "weeks/W42/04_Renault_E_Space_Concept.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","renault","modular interior"] },
      { title: "Alpine A310 VISION", date: "2026-10-18", domain: "automotive",
        blurb: "Alpine reinterprets the A310 through geometry, layered surfaces and an architectural centerline, carrying recognizable identity into new construction possibilities.",
        hero: "https://media.alpinecars.com/wp-content/uploads/2026/10/b00e6ee15e01bd060e8ac0d8a64119f5-l.jpg.webp",
        file: "weeks/W42/05_Alpine_A310_VISION.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","alpine","heritage design"] },
      { title: "Tesla Roadster", date: "2026-10-18", domain: "automotive",
        blurb: "The redesigned Roadster combines a restrained outer envelope with increasingly complex active systems, explaining capability, operating state and configuration boundaries as modes multiply.",
        hero: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Roadster-04-World-Desktop.jpg",
        file: "weeks/W42/06_Tesla_Roadster_2026.html",
        tags: ["automotive","car","active aerodynamics","ev","electric vehicle","tesla","concealed systems"] }
    ]
  },
  {
    id: "W41", year: 2026, label: "W41", dateRange: "5 – 11 Oct 2026",
    indexFile: "weeks/W41/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W41_2026-10-05_to_10-11.zip",
    reports: [
      { title: "Amazon Alexa Tablets", date: "2026-10-11", domain: "mobile",
        blurb: "A premium aluminum tablet family makes reading, touch, pen and voice feel like deliberate modes of one portable work surface.",
        hero: "https://media.wired.com/photos/6ac61dacb08b32ac78ec37d0/master/w_1600%2Cc_limit/DSC_9818.jpg",
        file: "weeks/W41/01_Alexa_Tablets.html",
        tags: ["tablet","mobile","handheld","pen","amazon","alexa","android"] },
      { title: "Ring 2026 Camera Family", date: "2026-10-11", domain: "ai",
        blurb: "A camera family distributes imaging across walls, rooms and power conditions without losing a common visual vocabulary.",
        hero: "https://assets.aboutamazon.com/da/01/499bedff40f989fc37e1cece41ad/freya-pr-ring-family-1-2000x1126.jpg",
        file: "weeks/W41/02_Ring_Camera_Family.html",
        tags: ["camera","ai","ai device","sensing","security camera","smart home","ring"] },
      { title: "Logitech Rally Bar 2", date: "2026-10-11", domain: "consumer",
        blurb: "A low-profile meeting bar turns camera, audio, sensing and service access into one managed room component.",
        hero: "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/rally-bar-2/gallery/rally-bar2-video-bar-graphite-gallery1.png?v=1",
        file: "weeks/W41/03_Logitech_Rally_Bar_2.html",
        tags: ["consumer electronics","enterprise","video conferencing","room device","serviceable","logitech","fleet management"] },
      { title: "Logitech Rally System 2 Pro", date: "2026-10-11", domain: "consumer",
        blurb: "A distributed meeting system treats the room as a reconfigurable network of capture, audio and compute modules.",
        hero: "https://resource.logitech.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/business/products/video-conferencing/rally-system-2-pro/rally-system-2-pro-smarter-video-better-audio-key-feature-1.jpg?v=1",
        file: "weeks/W41/04_Logitech_Rally_System_2_Pro.html",
        tags: ["consumer electronics","enterprise","modular","video conferencing","room system","logitech","fleet management"] },
      { title: "Skydio F10 Lightrunner", date: "2026-10-11", domain: "robotics",
        blurb: "A fixed-wing robot combines long-range speed with docked launch and an operator interface designed around exceptions.",
        hero: "https://cdn.sanity.io/images/mgxz50fq/production-v3-red/f1f49fd419a54fb24a2e204b050ddc1ef156f977-1920x1920.png?w=1200&fit=max&fm=jpg",
        file: "weeks/W41/05_Skydio_F10_Lightrunner.html",
        tags: ["robot","robotics","drone","autonomous","aerial robot","ai robot"] }
    ]
  },
  {
    id: "W40", year: 2026, label: "W40", dateRange: "28 Sep – 4 Oct 2026",
    indexFile: "weeks/W40/index.html",
    zipName: "Weekly_TR_W40_2026-09-28_to_2026-10-04_Merged_6_Topics.zip",
    reports: [
      { title: "Galaxy Tab S12 Ultra", date: "2026-10-04", domain: "mobile",
        blurb: "A thin, sealed tablet becomes a configurable work surface through a pen, keyboard and desktop-style interface.",
        hero: "https://img.global.news.samsung.com/au/wp-content/uploads/2026/09/Thin-and-light-3-728x410.jpg",
        file: "weeks/W40/01_Galaxy_Tab_S12_Ultra.html",
        tags: ["tablet","mobile","productivity","pen","android","samsung","handheld"] },
      { title: "Kindle 2026 Family", date: "2026-10-04", domain: "mobile",
        blurb: "A flush-front reader separates a calm default device from optional tactile controls for different ways of holding it.",
        hero: "https://platform.theverge.com/wp-content/uploads/sites/2/2026/09/P1011575.jpg?w=800",
        file: "weeks/W40/02_Kindle_2026.html",
        tags: ["e-reader","mobile","reader","kindle","amazon","handheld"] },
      { title: "Logitech Zone Vibe Pro", date: "2026-10-04", domain: "wearables",
        blurb: "A work headset can remain comfortable and repairable while moving between calls, focused work and everyday listening.",
        hero: "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-lifestyle-gallery-2.jpg",
        file: "weeks/W40/03_Logitech_Zone_Vibe_Pro.html",
        tags: ["wearable","headset","audio","office","enterprise","logitech"] },
      { title: "Panasonic TOUGHBOOK 34", date: "2026-10-02", domain: "industrial",
        blurb: "A field workstation connects gloved interaction, detachable postures and replaceable modules without hiding the operator's next action.",
        hero: "https://cdn.mos.cms.futurecdn.net/xFyyTAsRTt2BeMc8uKE4nB-1200-80.jpg",
        file: "weeks/W40/Panasonic_TOUGHBOOK_34.html",
        tags: ["industrial","rugged","rugged device","rugged computer","field computer","toughbook","durable","gloved","tablet"] },
      { title: "Sharpa D01 · W02 · AE01", date: "2026-10-02", domain: "robotics",
        blurb: "A robot body, dexterous hand and haptic glove form one contact loop: sense the object, communicate its state and learn the operator's adjustment.",
        hero: "https://www.sharpa.com/cdn/shop/files/D01-banner.png?v=1790739804&width=3840",
        file: "weeks/W40/Sharpa_Tactile_Platform.html",
        tags: ["robot","robotics","humanoid","haptic","dexterous hand","teleoperation","ai","ai robot"] },
      { title: "adidas FREERIDER 2027", date: "2026-10-02", domain: "sports",
        blurb: "A single footwear family differentiates grip, closure and impact protection around the rider's actual contact with the pedal and terrain.",
        hero: "https://cdn.road.cc/wp-content/uploads/2026/09/Adidas-Freerider-Whistler.jpg",
        file: "weeks/W40/adidas_FREERIDER_2027.html",
        tags: ["wearable","footwear","shoe","cycling","sports gear","adjustable"] }
    ]
  },
  {
    id: "W39", year: 2026, label: "W39", dateRange: "21 – 27 Sep 2026",
    indexFile: "weeks/W39/index.html",
    zipName: "Weekly_Design_Trend_Report_2026-W39_2026-09-21_to_09-27_Visual_Repair.zip",
    reports: [
      { title: "Ray-Ban Meta Audio", date: "2026-09-27", domain: "ai",
        blurb: "Removing the camera makes the frame lighter and socially different, while leaving audio, microphones, battery and serviceable fit as the true design problem.",
        hero: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/010ade5c-b241-4310-b8c3-b4b700a6f2fe/0RW7004__601_1M__P21__shad__qt.png",
        file: "weeks/W39/01_Ray_Ban_Meta_Audio.html",
        tags: ["wearable","ai","ai glasses","ai device","smart glasses","audio wearable","eyewear","meta"] },
      { title: "Meta VR Glasses", date: "2026-09-27", domain: "ai",
        blurb: "A 100 g facial display shifts compute to a tethered puck, turning VR into a wearable cinema and workspace.",
        hero: "https://about.fb.com/wp-content/uploads/2026/09/04_VRGlasses_Inline_NBA.jpg?resize=960%2C768",
        file: "weeks/W39/02_Meta_VR_Glasses.html",
        tags: ["wearable","ai","ai device","vr","virtual reality","smart glasses","immersive","meta"] },
      { title: "ANYmal Door Access", date: "2026-09-27", domain: "robotics",
        blurb: "The breakthrough is not a new robot body but the permission to cross a controlled threshold.",
        hero: "https://assets.newatlas.com/dims4/default/5b61d73/2147483647/strip/true/crop/6629x3480+0+469/resize/1200x630!/quality/90/?url=https%3A%2F%2Fnewatlas-brightspot.s3.ap-southeast-2.amazonaws.com%2F85%2Fc9%2Fd8d7d55441838b767a3d41fc73b9%2Fanymal-autonomous-inspection-power-grid.jpg",
        file: "weeks/W39/03_ANYmal_Autonomous_Door_Access.html",
        tags: ["robot","robotics","quadruped","industrial robot","access control","autonomous"] },
      { title: "Amazfit T-Rex Dual Solar", date: "2026-09-27", domain: "wearables",
        blurb: "Dual-sided solar charging turns a rugged outdoor watch into a study of power recovery.",
        hero: "https://us.amazfit.com/cdn/shop/files/T-Rex_Dual_Solar__Lifestyle_15.jpg?v=1789715426&width=3840",
        file: "weeks/W39/04_Amazfit_T_Rex_Dual_Solar.html",
        tags: ["wearable","smartwatch","watch","outdoor","solar","fitness","rugged"] },
      { title: "Ray-Ban Meta (Gen 3)", date: "2026-09-27", domain: "ai",
        blurb: "A slimmer capture-enabled glasses family places fit, tactile control and visible sensing state at the center of everyday wear.",
        hero: "https://images2.ray-ban.com//prod-onecp-record-files/pieyewear/3725658c-ff83-4293-a212-b4750075f7c2/0RW4016__6905M4__P21__shad__qt.png",
        file: "weeks/W39/05_Ray_Ban_Meta_Gen_3.html",
        tags: ["wearable","ai","ai glasses","ai device","smart glasses","camera glasses","eyewear","meta"] }
    ]
  }
];

const SINGLE_REPORTS = [
  // ===== KEYENCE BT-A800 ADDED 2026-11-26 from 00_Single Report\KEYENCE_BT-A800_Industrial_Form.zip.
  // `date` is the REPORT date (23 Nov 2026), like the other singles; the product's own dates are in the
  // report's Sources: Japan introduction 24 Aug 2026, US listing 9 Nov 2026, official Aim Assist film
  // 18 Nov 2026 — so this is not a launch-week product and "new" means new to this corpus, not to the market.
  // Filed under `industrial` by SUBJECT: a rugged handheld computer, the same kind of thing as TOUGHBOOK 34
  // and the direct category of Zebra's own mobile computers. The domain had one report before this.
  // Hero is KEYENCE's in-context warehouse key visual (device in hand, scan beam on a pallet-rack label),
  // not a black or white cutout. Images: 18 listed, all load, all byte-distinct (checked 2026-11-26).
  { title: "KEYENCE BT-A800", date: "2026-11-23", domain: "industrial",
    blurb: "A handheld computer with a three-camera head, thumb keys and a docking system, built so the optics, controls and fleet accessories work as one task loop.",
    hero: "https://www.keyence.com/Images/series_bt-a800_keyvisual_2325636.jpg",
    file: "singles/KEYENCE_BT-A800.html", zip: "KEYENCE_BT-A800_Industrial_Form.zip",
    tags: ["industrial","rugged","handheld computer","mobile computer","barcode","scan head","keyence"] },
  { title: "Ferrari F80", date: "2026-10-02", domain: "automotive",
    blurb: "A driver-first \"1+\" cabin turns hybrid power, active geometry and tactile control into one tightly integrated architecture.",
    hero: "https://vrrb-prod-s3.s3.us-west-1.amazonaws.com/strapi/Screenshot_2026_04_01_165401_7665b911db.jpg",
    file: "singles/Ferrari_F80.html", zip: "Ferrari_F80_Trend_Report_2026-10-02.zip",
    tags: ["automotive","car","hypercar","hybrid","ferrari","driver-first"] },
  { title: "BRABUS BODO", date: "2026-10-01", domain: "automotive",
    blurb: "A bespoke carbon body builds a new identity around an established operating architecture.",
    hero: "https://media.brabus.com/_Resources/Persistent/3/5/5/8/3558070213588965d4b2b2339a180daf9f7da516/BRABUS%20BODO_in%20Monaco_Steffen%20Miethke_web%20%2817%29-960x640.jpg",
    file: "singles/BRABUS_BODO.html", zip: "BRABUS_BODO_Trend_Report_2026-10-01.zip",
    tags: ["automotive","car","supercar","coachbuilt","gt","carbon body","brabus"] },
  // REPORT WITHDRAWN 2026-11-08 — "Red Bull RB22". Pulled from the single-report set as too niche
  // a subject: a single-seat F1 car is not a product anyone buys, configures or services, so its
  // design decisions transfer to Zebra hardware only by analogy. It was already the weakest
  // report in the corpus on evidence grounds — V5 had to remove it from two separate claims (the
  // automotive control sentence and "Control Authority Reaches the Second Row") because its
  // single-seat architecture could not support either. Every citation of it is removed below and
  // the counts it fed are restated, rather than left to resolve to a missing report at render
  // time. The HTML still sits in singles/ unreferenced — see V5_CHANGES.md §10.
  { title: "iPhone Duo", date: "2026-10-01", domain: "mobile",
    blurb: "A foldable phone becomes useful when display, posture and feedback behave as one continuous task system.",
    hero: "https://www.apple.com/newsroom/images/2026/09/apple-unveils-iphone-duo/article/Apple-iPhone-Duo-colors-260909_big.jpg.large.jpg",
    file: "singles/iPhone_Duo.html", zip: "iPhone_Duo_Trend_Report_2026-10-01.zip",
    tags: ["mobile","phone","smartphone","foldable","handheld","apple","ai device"] },
  { title: "Tesla Model Y", date: "2026-09-30", domain: "automotive",
    blurb: "Juniper refines a familiar crossover through light, comfort and software.",
    hero: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-Y-Premium-Hero-Desktop-NA.jpg",
    file: "singles/Tesla_Model_Y.html", zip: "Tesla_Model_Y_Trend_Report_2026-09-30_Remote.zip",
    tags: ["automotive","car","ev","electric vehicle","crossover","tesla"] },
  { title: "Ferrari Luce", date: "2026-09-28", domain: "automotive",
    blurb: "Ferrari's first fully electric car turns the four-door, five-seat brief into a tactile grand tourer.",
    hero: "https://hips.hearstapps.com/hmg-prod/images/49b4cefb-f99d-4c4b-a95c-774fd2b732a7.jpg?crop=0.703xw:0.700xh;0.136xw,0.180xh&resize=1400:*",
    file: "singles/Ferrari_Luce.html", zip: "Ferrari_Luce_2026-09-28_Previous_Version.zip",
    tags: ["automotive","car","ev","electric vehicle","sedan","grand tourer","ferrari"] }
];

const LAUNCH_EVENTS = [
  // ===== EICMA 2026 REPLACED 2026-11-10 — two reports in the promoted edition, not three. It sits
  // inside 2026-W45: the week index carries one card for it, linking here.
  {
    id: "eicma-2026-milan", name: "EICMA 2026 · Fiera Milano Rho", shortName: "EICMA 2026",
    dateRange: "3 – 8 Nov 2026", eventDate: "2026-11-03",
    week: "W45",
    indexFile: "launch-events/EICMA_2026_Milan/index.html",
    zipName: "EICMA_2026_Milan_Three_Full_Reports.zip",
    reports: [
      { title: "Honda RN0", date: "2026-11-03", domain: "automotive",
        blurb: "An electric-assist trail bicycle integrates status, power and structure around an active riding posture.",
        hero: "https://www.honda.co.uk/content/dam/central/motorcycles/electric/emtb/tested.jpg",
        file: "launch-events/EICMA_2026_Milan/honda-rn0.html",
        tags: ["bicycle","e-mtb","frame-mounted display","riding posture","service access","eicma","honda"] },
      { title: "Yamaha RW700 EXPLORE", date: "2026-11-03", domain: "automotive",
        blurb: "A gasoline adventure scooter pairs tactile switching, adjustable body contact and legible riding modes for mixed terrain.",
        hero: "https://www.motorrad-bilder.at/thumbs/992x661xfarx272a2c00/slideshows/291/025841/s02-ebd22c7295-2027_YAM_RW700DX_EU_MDNLM2_DET_007_03.jpg",
        file: "launch-events/EICMA_2026_Milan/yamaha-rw700-explore.html",
        tags: ["motorcycle","scooter","riding modes","tactile switching","adjustable contact","eicma","yamaha"] }
    ]
  },
  {
    id: "stellantis-mondial-2026", name: "Stellantis · Mondial de l'Auto 2026 Special Edition", shortName: "Stellantis Mondial 2026",
    dateRange: "11 Oct 2026", eventDate: "2026-10-11",
    // WEEK KEY ADDED 2026-11-18. It was simply missing — EICMA has had one since it was created.
    // Only events carrying a `week` are folded into that week's `totalReports`, so this event's six
    // reports were absent from the week axis: the axis summed to 46 under a header reading 57, and
    // W41 — the single densest evidence week in the corpus, six reports from one press day —
    // rendered as one of the quietest columns on the strip. Every momentum sparkline on the site is
    // drawn against that axis, so the error was not confined to one chart.
    // 11 Oct 2026 falls inside W41 (5–11 Oct); it is the last day of it.
    week: "W41",
    indexFile: "launch-events/Stellantis_Mondial_2026/index.html",
    zipName: "Stellantis_Mondial_2026_Six_Full_Reports.zip",
    reports: [
      { title: "Alfa Romeo Cuorerosso", date: "2026-10-11", domain: "automotive",
        blurb: "A driver-centred manifesto that connects sculptural mass, moving instruments and tactile controls.",
        hero: "https://images.autoexpress.co.uk/autoexpress/2026/10/Alfa%20Romeo%20Cuorerosso-9.jpg?w=1260&h=710&fit=crop&q=75&auto=format%2Ccompress&dpr=1",
        file: "launch-events/Stellantis_Mondial_2026/01_Alfa_Romeo_Cuorerosso.html",
        tags: ["automotive","car","concept car","grand tourer","alfa romeo","tactile controls","stellantis"] },
      { title: "Citroën 2 CV Concept", date: "2026-10-11", domain: "automotive",
        blurb: "A small electric concept that turns affordability into a design discipline, with separate impact pieces and portable everyday objects.",
        hero: "https://images.autoexpress.co.uk/autoexpress/2026/10/Citroen%202CV%20Concept-4.jpg?w=1260&h=710&fit=crop&q=75&auto=format%2Ccompress&dpr=1",
        file: "launch-events/Stellantis_Mondial_2026/02_Citroen_2_CV_Concept.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","citroen","affordable","repairable","stellantis"] },
      { title: "DS F3VER", date: "2026-10-11", domain: "automotive",
        blurb: "A compact electric concept where integrated assemblies and dimensional lighting let fewer visible pieces create a stronger identity.",
        hero: "https://images.autoexpress.co.uk/autoexpress/2026/10/DS%20F3VER%20concept.jpg?w=1260&h=710&fit=crop&q=75&auto=format%2Ccompress&dpr=1",
        file: "launch-events/Stellantis_Mondial_2026/03_DS_F3VER.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","ds automobiles","integrated lighting","stellantis"] },
      { title: "FIAT Multiplay", date: "2026-10-11", domain: "automotive",
        blurb: "A family-mobility laboratory that changes configuration as the task changes, combining passenger space with an open load bed.",
        hero: "https://www.stellantis.com/content/dam/stellantis-corporate/news/press-releases/2026/october/11-10-2026/FIAT-Arnaud-Belloni.jpg",
        file: "launch-events/Stellantis_Mondial_2026/04_FIAT_Multiplay.html",
        tags: ["automotive","car","concept car","fiat","modular","configurable","family vehicle","stellantis"] },
      { title: "Opel STX Concept", date: "2026-10-11", domain: "automotive",
        blurb: "An electric estate study that links cargo-friendly volume with a low aerodynamic silhouette and moving rear aero elements.",
        hero: "https://stellantis3.dam-broadcast.com/medias/domain12808/media110639/3191769-ns5x5nf6iu-xlarge.jpg",
        file: "launch-events/Stellantis_Mondial_2026/05_Opel_STX_Concept.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","opel","estate","active aero","stellantis"] },
      { title: "Peugeot RCZ Vision", date: "2026-10-11", domain: "automotive",
        blurb: "An electric GT manifesto connecting a glass-bubble silhouette with selective information and tactile controls.",
        hero: "https://images.autoexpress.co.uk/autoexpress/2026/10/Peugeot%20RCZ%20Vision%202026-3.jpg?w=1260&h=710&fit=crop&q=75&auto=format%2Ccompress&dpr=1",
        file: "launch-events/Stellantis_Mondial_2026/06_Peugeot_RCZ_Vision.html",
        tags: ["automotive","car","concept car","ev","electric vehicle","peugeot","grand tourer","hypersquare","stellantis"] }
    ]
  }
];
// Newest event always sorts first, by the event's own date — independent of array insertion
// order or when reports get added/edited within an event, so this holds even as new events
// (or late-added reports on existing events) are appended to the array above over time.
LAUNCH_EVENTS.sort((a,b) => new Date(b.eventDate) - new Date(a.eventDate));

// A week's report count includes any launch event that belongs to it (ev.week): the event shows as
// one card on the week index, but its reports are part of that week's output, so a count of the
// topic cards alone understates the week. `reports` itself is left untouched, so the sidebar and
// the index still list the standalone topics plus one event row rather than flattening them.
WEEKS.forEach(w => { w.totalReports = w.reports.length + LAUNCH_EVENTS.filter(e => e.week === w.id).reduce((n,e) => n + e.reports.length, 0); });

// Flatten everything into one searchable pool, tagging each with its source.
const ALL_REPORTS = [];
WEEKS.forEach(w => w.reports.forEach(r => ALL_REPORTS.push({ ...r, source: { type: "week", week: w.id, dateRange: w.dateRange, indexFile: w.indexFile } })));
SINGLE_REPORTS.forEach(r => ALL_REPORTS.push({ ...r, source: { type: "single", zip: r.zip } }));
LAUNCH_EVENTS.forEach(ev => ev.reports.forEach(r => ALL_REPORTS.push({ ...r, source: { type: "event", event: ev.id, dateRange: ev.dateRange, indexFile: ev.indexFile } })));
ALL_REPORTS.sort((a,b) => new Date(b.date) - new Date(a.date));

const TOP_SIGNALS = [
  // ===== W45 REBUILT 2026-11-10 after the W45 edition was replaced. The two entries written for
  // the earlier edition are gone, not retitled: "Ruggedness Stopped Looking Rugged" rested on
  // IP68/IP69/MIL-STD-810H and IP55 figures that the replacement motorola and DJI reports do not
  // contain, so it had no evidence left. What survives is merged into one entry rather than kept
  // as two overlapping ones. Every clause below traces to a takeaway in the cited report.
  {
    keyword: "State Has to Be Readable Mid-Task",
    domain: "wearables",
    statement: "State is placed where the body already is, so reading it does not require stopping the task.",
    detail: "Honda puts the RN0's readout in the frame, in the sightline a rider already has while moving. Yamaha makes its mode changes physical and unmistakable rather than a setting to look up. Aina puts one proposed action on the finger with an explicit confirmation step. Zebra's worn state cues still mostly assume a worker who can stop and look.",
    evidence: ["Honda RN0", "Yamaha RW700 EXPLORE", "Aina Ring"] },
  {
    // The escalation of "The Surviving Button Declares Mode" below, not a duplicate of it:
    // there the last surviving control is spent on declaring mode; here the mechanism's own
    // geometry changes, so mode is readable with no control involved at all.
    keyword: "Mode Is Declared by Changing Shape",
    domain: "mobile",
    statement: "The product physically reconfigures, so the live mode is readable across a room.",
    detail: "Turtle Beach's stick modules mechanically flip over into capacitive touchpads, so which thumb-input mode is live is readable from the controller's silhouette rather than from a setting. Apple's touch MacBook Pro and hand-held iPad mini expose two different working postures for the same direct input. XREAL moves the screen off the face entirely, making the wearer's working state legible from outside.",
    evidence: ["Turtle Beach Stealth Flip Wireless Controller", "Apple iPad mini and MacBook Pro", "XREAL AURA"],
    heroOverride: "https://cdn.shopify.com/s/files/1/0556/5795/5430/files/1_Stealth_Flip_Wireless_Controller_2400x1350-DTC_LOGO_1.png?v=1790958290"
  },
  {
    keyword: "The Tether Is Part of the Product",
    domain: "ai",
    statement: "Move compute off the device and the cable gets designed, not hidden.",
    detail: "XREAL frames glasses, cable and compute puck together as one object and makes the lead a standard, user-replaceable USB-C part rather than a captive assembly. Sony routes a single USB-C cord behind a transparent plinth so power and video arrive without a visible harness. Meta's VR Glasses set the pattern a month earlier with a tethered puck. VITURE's Luma Cyber Ultra keeps tracking on the frame but joins the host through a detachable magnetic lead.",
    evidence: ["XREAL AURA", "Sony ELF-MN1", "Meta VR Glasses", "VITURE Luma Cyber Ultra"],
    // MERGED 2026-12-19 (W50): VITURE Luma Cyber Ultra added on its analytical card "The cable completes the silhouette" (a magnetic
    // connector makes the host lead a detachable boundary). Not extended with PICO Space Pro (W49): its off-head compute point is an apply card.
    heroOverride: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/ManinOffice_V2.width-1300.png"
  },
  {
    keyword: "The Surviving Button Declares Mode",
    domain: "automotive",
    statement: "Where one physical control survives a screen-first redesign, it is the one that declares which mode the product is in.",
    // EVIDENCE FIX 2026-11-04 (V5) — Jetta M6 removed from the detail sentence and from `evidence`.
    // The claim read "Jetta's single remaining dial ... state the operating mode". Neither half is in
    // the report. The only passage in the Jetta file that mentions a dial is the LAST of its four h3s
    // — "Keep One Dial Beside the Glass" — which is a What-Zebra-Can-Apply recommendation, not an
    // observed feature, and even there the dial is for the most-used function, not for mode. "Single
    // remaining" is unsourced. Per the review doc §10.3: an apply card is never citable as a product
    // fact. Sigma's STILL/CINE switch and Ferrari's drive-mode rotary are both genuine analytical-
    // section facts, so the signal stands on them.
    detail: "Sigma's STILL/CINE switch and Ferrari's drive-mode rotary both do one narrow job: state the operating mode before any menu is involved. Kindle goes further and moves tactile input off the device into an optional cover. Apple's first touch Mac makes the point from the opposite direction — touch arrives on the panel and the keyboard, trackpad and Touch ID key all stay.",
    evidence: ["Sigma fp2", "Ferrari Luce", "Tesla Model Y", "Panasonic TOUGHBOOK 34", "Antigravity A1 Follow Me Bundle", "Kindle 2026 Family", "Amazon Alexa Tablets", "Apple iPad mini and MacBook Pro"],
    heroOverride: "https://ferrari-cdn.thron.com/delivery/public/image/ferrari/d368f0c9-8dde-433a-b097-26b77421e8b6/bocxuw/std/1920x1080/d368f0c9-8dde-433a-b097-26b77421e8b6?quality=high"
  },
  {
    // MERGED 2026-11-16 (W46) — Ring Robotics and Samsung Intelligent Eyewear added rather than
    // opening a second capture-cue entry. Both make the same move this signal already names: the
    // cue is carried by the product's shape or its range, not by an indicator the firmware owns.
    // Cited from analytical sections only. Ring Robotics: "Docking closes the camera" and "Two
    // forms make two states clear". Samsung: the section statement "Frame styling must acknowledge
    // embedded sensing", under it "Bold frames expose hardware" and "One platform supports
    // different looks" (six Gentle Monster styles and three Warby Parker designs), and from
    // "Controls sit along the arm" the one capture fact the report states as Samsung's own spec:
    // an outward-facing LED signals image capture. The stronger bystander claim — that covering
    // the light stops the camera — is NOT cited: this report does not make it, and its own
    // bystander language, "Signal capture to both sides", is apply card 03, a recommendation.
    keyword: "Visible Sensing State",
    domain: "ai",
    statement: "Bystander legibility moved from an indicator-light decision to a product-line decision — the answer is a different SKU, not a brighter LED.",
    detail: "Privacy LEDs are a decade old. What is new is Meta shipping an entire camera-free Ray-Ban line whose design argument is the absent lens corner, and Ring answering with a physical lens boundary rather than an app toggle. W46 extends it in two directions. Ring's Drone Cam sits in a dock that covers its camera, so the off state is a position anyone can see rather than an icon to interpret. Samsung spreads one sensing platform across thirty frames whose thick temples show the equipment instead of disguising it, with an outward LED for capture.",
    evidence: ["Ray-Ban Meta Audio", "Ray-Ban Meta (Gen 3)", "Ring 2026 Camera Family", "Ring Robotics", "Samsung Intelligent Eyewear"],
    // Ray-Ban Meta Audio · "No lens-corner camera eye" — the absent lens is the whole argument,
    // and it keeps this off the shot the priority card already uses.
    heroOverride: "https://cdn.mos.cms.futurecdn.net/swENUj8ALYwGWMt996y6Rd-1200-80.jpg"
  },
  {
    // ===== NEW 2026-11-16 (W46). Two independent brands, so it clears the OBSERVATIONS bar below
    // and belongs here rather than there. Deliberately NOT merged into "Visible Sensing State":
    // that signal is about whether a sensor is capturing, this one is about what a machine is
    // doing and where it is going — Apollo 2 has no privacy argument at all, it has a kitting
    // task and an aisle full of people. Deliberately NOT merged into "State Has to Be Readable
    // Mid-Task" either: that entry is about the operator's own body carrying their state, this is
    // about everyone else in the room reading a machine's.
    // Analytical sections only. Ring Robotics: "A camera becomes a visible actor", "The screen
    // announces its role", "Flight is deliberately noticeable", "Light and display signal
    // escalation", "Two forms make two states clear". Apollo 2: "The chest gives status a home",
    // "The face simplifies robot intent", "An aisle is a shared space". The Zebra-facing versions
    // of this ("Map robot routes to people", "Show an unambiguous pause") are apply cards in those
    // reports and are not cited as shipped behaviour.
    keyword: "The Robot's Body Reports Its Task",
    domain: "robotics",
    statement: "A machine working beside people carries its state on its own body, where the floor can read it.",
    detail: "Ring turns the Rover's front display outward, toward the people in the room rather than the remote owner, and says the screen and LEDs indicate recording; the Drone's propellers are audible by design, so operation is apparent indoors. Apollo 2 gives status a fixed home on the chest and simplifies the face so intent reads at a glance in a shared aisle. In both, the person nearby is the audience, not an operator at a dashboard.",
    evidence: ["Ring Robotics", "Apptronik Apollo 2"],
    heroOverride: "https://images.ctfassets.net/a3peezndovsu/UQhuO0fanFFT9AZwTGZPH/4e1ed5935eeaf7b2da1618cddd88770c/ring_rover-cam_5050_patrolling_1500x1500.jpg"
  },
  {
    // EVIDENCE FIX 2026-11-04 (V5) — the old title "Credentialed, Legible Autonomy" fused a real
    // product fact with a recommendation, in one phrase. Checked against the ANYmal file: "Give
    // devices governed credentials" is APPLY card 01 and "MAKE AUTHORIZATION STATE LEGIBLE" is APPLY
    // card 02 — the "legible" half of the title was quoting a Zebra suggestion as if it had shipped.
    // What the analytical sections DO state is narrower and still interesting: "Credential, access
    // policy and door motor form a single audited interaction", via dormakaba ED100/250 operators.
    // So the credential claim stays and the legibility claim goes.
    //
    // Sharpa dropped from `evidence`. The old detail said "Sharpa's haptics communicate task state".
    // The report's analytical text supports only a hardware spec — five LRA motors, 256 levels per
    // fingertip — and the meaning-bearing part is APPLY card 01, "Make feedback mean a task state".
    // The report even argues against the old wording: "a larger number of intensity levels is not
    // proof that users can reliably interpret them."
    keyword: "Robots Are Being Issued Governed Credentials",
    domain: "robotics",
    statement: "Autonomous machines are starting to carry managed identity on the same access infrastructure that governs people.",
    detail: "ANYmal's breakthrough is permission rather than mobility: credential, access policy and door motor are described as one audited interaction, using installed dormakaba ED100/250 operators rather than a robot-specific door. Skydio's F10 makes readiness a property the dock establishes before a mission is allowed to start. Whether that authorisation state is also made legible to bystanders is, so far, a recommendation in both reports — not a shipped feature.",
    evidence: ["ANYmal Door Access", "Skydio F10 Lightrunner"],
    heroOverride: "https://www.gevernova.com/news/sites/default/files/inline-images/aui-anybotics_0.png"
  },
  {
    // ===== NEW 2026-11-18. The site had no AI entry anywhere above the domain pages — raised as
    // 「趨勢的走向，或是zebra該著墨的東西都沒有ai相關的嗎?」 — and the answer turned out to be that
    // the pattern was already in the corpus, split into one-report fragments in two different
    // domain silos where neither could ever clear the two-brand bar:
    //   · DOMAIN_TRENDS.mobile    "AI Output Stays Inspectable Beside the Source"  — 1 report
    //   · DOMAIN_TRENDS.wearables "One Action at a Time, Confirmed Explicitly"     — 1 report
    // and a third case, motorola's "Contextual AI interface", which was in NO trend entry at all:
    // that report's only entry, "Material Tells the Hand Where to Go", is about grip and finish.
    // Three independent brands once merged, so this clears the bar the way "The Robot's Body
    // Reports Its Task" (2) does. Exactly the failure the cross-domain fragment scan exists for.
    // The two domain-page entries are deliberately KEPT: a domain trend is that domain's own
    // reading of its own reports, and deleting them would strip the Mobile and Wearables pages of
    // a finding that is genuinely theirs. This entry is the cross-domain statement they add up to.
    //
    // ALL THREE CITATIONS ARE ANALYTICAL, checked by reading the section each card sits in:
    //   · Galaxy Tab S12 Ultra — "AI output remains beside source material", section 02
    //     (Technology / Product Architecture), card 1 of 4: "The paired panes put an AI-produced
    //     summary next to material a person can inspect. This layout can make acceptance or
    //     correction more deliberate because the source is still visible."
    //   · motorola signature 27 — "Contextual AI interface", section 03 card 4 of 4: "proximity
    //     can reduce app switching, but it also risks making uncertain output look final. Clear
    //     labels and a reversible action path are essential whenever the interface proposes a
    //     consequential step."
    //   · Aina Ring — section 02's own statement is "Make adaptive actions visible before
    //     execution"; under it, "The user must still recognize which mode has control before a
    //     blind flick" and "leaving a call needs stronger protection than toggling mute."
    // NOT cited, and each is an apply card in its own report: Galaxy Tab's "Keep AI output
    // inspectable", Aina's "Keep field approvals brief and reversible", Ray-Ban Gen 3's
    // "State visibility". The wording below is taken only from the analytical passages above.
    //
    // HONESTY NOTE the Samsung report makes about itself and this entry inherits: the Note Assist
    // image "illustrates a workflow intention, not measured accuracy of the generated text". This
    // is a claim about how the interface is arranged, not about whether the output is any good.
    //
    // NEWNESS: passes. None of this was sayable in 2023 — it is about generated output appearing
    // in the industrial-design and interface story of shipping hardware, with the act of accepting
    // it treated as a separate design problem from producing it.
    //
    // MOMENTUM will render "No new case this week": the cases are W40 and W45, none in W46. That
    // is accurate and should be left alone rather than padded with a W46 report.
    // No heroOverride — with 3 reports this sits in the index, not in a card, and `signalHero`
    // falls back to the newest evidence hero if it ever rises into the top three.
    // DOMAIN: follows the SUBJECTS, not the argument — two of the three products are tablets and
    // phones. It is not filed under `ai`, which on this site is named "Sensing & Capture Devices"
    // and is about who can see you, not about generated output.
    keyword: "A Suggestion Is Shown Beside Its Source",
    domain: "mobile",
    statement: "Where a product proposes an action, the source stays in view and accepting it is made a separate, reversible step.",
    detail: "Samsung's Note Assist splits the screen so a generated summary sits beside the material it came from, which its report reads as making acceptance or correction more deliberate because the source is still visible. motorola places assistant output next to the active task and names the cost in the same breath: proximity cuts app switching but risks making uncertain output look final. Aina narrows a worn agent to one proposed action and keeps the confirmation explicit. All three separate producing an answer from accepting it.",
    evidence: ["Galaxy Tab S12 Ultra", "motorola signature 27", "Aina Ring"]
  },
  {
    keyword: "Concealed Systems, Legible at the Point of Use",
    domain: "automotive",
    statement: "Hiding a complex or active system behind a calm surface only works if its real state becomes obvious exactly where someone needs to check it.",
    detail: "Tesla's Roadster hides high-energy aerodynamic hardware behind a minimal shell, while Sony's ECM-W5 puts pairing, gain and backup-recording state on a screen exactly where the operator already holds the kit.",
    evidence: ["Tesla Roadster", "Sony ECM-W5"],
    heroOverride: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Roadster-04-World-Desktop.jpg"
  },
  {
    keyword: "One Physical Surface, Several Working Roles",
    domain: "consumer",
    statement: "An existing physical element — a switch, a handle, a factory rig — is repurposed as the primary interface instead of adding a new control surface.",
    detail: "Sigma's STILL/CINE switch, Teenage Engineering's carry handle and OPPO's Tilta Khronos rig all turn a structural or functional part the user already touches into the main point of control, rather than layering menus or new buttons on top.",
    evidence: ["Sigma fp2", "Teenage Engineering EP-35", "OPPO Find X10 Series"],
    heroOverride: "https://assets.teenage.engineering/_img/6ada1e46982c0e6e3c49faf7_4096.webp"
  },
  // DEMOTED 2026-11-04 (V5) — "Light Became a State Channel" was removed from TOP_SIGNALS and now
  // lives in OBSERVATIONS below as a single-case note. It claimed seven products; re-checked
  // against each report's analytical sections (per the review doc §3.2, which requires state
  // feedback, brand identity and work lighting to be counted separately), exactly one survived.
  // The audit is recorded on the OBSERVATIONS entry itself so the removal is auditable rather
  // than silent.
  {
    keyword: "The Chassis Is a Mounting Platform",
    domain: "consumer",
    statement: "The body is being published as an attachment interface — threads, rails, pogo pins, clips — so accessories become product architecture.",
    detail: "Sigma covers the fp2 chassis in 1/4-20 threads, OPPO ships a factory Tilta rig where one mount accepts lens, light and fan, and Teenage Engineering's clips turn the case into a rack. Toyota scales the same idea to a vehicle: five Snowhunter concepts share one cargo, protection and access interface across different body sizes. The interface is documented, not left to third parties. Insta360's Ace Pro 3 (front lens mods) and ZSA's Wireless Voyager (clip-on pointing modules) apply the same idea at smaller scale.",
    // MERGED 2026-12-08 (W48/W49): Insta360 Ace Pro 3 and ZSA Wireless Voyager added to the evidence of this
    // existing signal rather than given their own entry. Both cite analytical-section headings ("Optics that
    // attach in front of the lens"; "Bring pointer travel under the hand"). Evidence 7 -> 9. Bambu Lab P3C and
    // HUAWEI Mate X8 were NOT added: a tool rack and an optional camera module are theme cases, not a chassis
    // published as an interface.
    evidence: ["Sigma fp2", "OPPO Find X10 Series", "Teenage Engineering EP-35", "Antigravity A1 Follow Me Bundle", "Amazon Alexa Tablets", "Panasonic TOUGHBOOK 34", "Toyota Snowhunter Concept Family", "Insta360 Ace Pro 3", "ZSA Wireless Voyager"],
    heroOverride: "https://www.oppo.com/content/dam/oppo_com/oppo/product-asset-library/find-x/find-x10-series-en/find-x10-pro-max/en/white-gray/v1/assets/video-professionism-en-4.jpg.avif"
  }
];

// ===== OBSERVATIONS ===========================================================================
// NEW IN V5. A trend needs independent cases; a single well-evidenced case is still worth
// carrying, but it is not a trend and must not be counted or displayed as one. Before this array
// existed there was nowhere to put a claim that survived verification but only in one product, so
// such claims stayed in TOP_SIGNALS and got padded with cases that did not actually support them.
// That padding is the specific failure the review document catalogues.
//
// An entry here is a candidate, not a conclusion. Promote it to TOP_SIGNALS only when a second
// INDEPENDENT case appears — independent meaning a different brand, not a second product in the
// same family and not a second report about the same launch event.
const OBSERVATIONS = [
  {
    keyword: "Light Became a State Channel",
    domain: "robotics",
    statement: "Signode specifies colour and light on its AMRs as a configurable safety signal — light doing state work rather than brand work.",
    detail: "A vertical blue LED strip runs along the mast as a live status light, with a dome LED readable from several angles, and the same report describes blue status LEDs, 360° rings and yellow hazard striping as one shared language for a mixed human/robot aisle. One brand, one portfolio, one report.",
    evidence: ["Signode AMR Portfolio"],
    // ----- WHY THIS IS NOT A TREND -------------------------------------------------------------
    // It was a TOP_SIGNAL in V3/V4 citing seven products. Each was re-read in its ANALYTICAL
    // sections only (the last four h3s of every report are "What Zebra Can Apply" and are
    // recommendations, never product facts), and the review doc's §3.2 separation was applied:
    // state feedback, brand identity and work lighting are three different things.
    notSupporting: [
      { case: "Tesla Roadster",      why: "The only light-and-state text in the file is the apply card 'Tie light cues to state', phrased as an instruction. No observed feature." },
      { case: "Alpine A310 VISION",  why: "The illuminated rear wordmark reveals brand identity on activation. That is the OLD job this claim said was being inverted, so it argues against the trend rather than for it." },
      { case: "Teenage Engineering EP-35", why: "'A hatch that lights itself' is task illumination for seeing inside a case — work lighting, not a state report." },
      { case: "Ring 2026 Camera Family",   why: "Floodlight plus capture LED; the analytical text covers illumination and lens placement. 'Expose sensor state' is an apply card." },
      { case: "Skydio F10 Lightrunner",    why: "'Readiness is a fleet property' is about the dock establishing readiness. No light cue is described." },
      { case: "Antigravity A1 Follow Me Bundle", why: "No LED-as-state anywhere in the analytical text. The blue LED appears only in an image caption on the charging grip." }
    ],
    limits: "One brand means no independent corroboration, and Signode sells into exactly the shared-aisle warehouse context where status lighting is longest established — so this may be mature practice in that segment rather than a new direction. Resolving that needs competitor AMR teardowns, which this corpus does not contain.",
    // The strongest image in this corpus — an AMR with its blue state band lit in a real aisle —
    // is deliberately NOT used here. It is spent on ZEBRA_PRIORITIES item 01, whose argument is
    // specifically about a warehouse status LED and which needs it more. Per the image rule: when
    // two cards want one shot, it goes to the narrower argument.
    heroOverride: "https://www.signode.com/Signode/media/Signode/Automation/Application-by-Forklift.png"
  }
];

// ===== THEMES — THE LAYERED RESEARCH STRUCTURE ================================================
// NEW IN V5. This is the review document's §10.2 structure and its §10.4 deliverable 4: a shape
// that keeps product fact, vendor claim, visible structure, analyst inference and Zebra
// recommendation in SEPARATE FIELDS so they cannot be blended into one persuasive sentence. Every
// evidence defect fixed in V5 — Roadster, Jetta, RB22, ELF-MN1, ANYmal, the TE cables, the Zone
// Vibe spare parts — had the same root cause: TOP_SIGNALS has one `detail` string, so a fact and
// a recommendation written into it become indistinguishable the moment the sentence is read.
// Here they cannot be, because they are different keys.
//
// HOW EACH CASE IS ANCHORED. `at` quotes the report's own section heading verbatim. Every report
// in this corpus ends with exactly four "What Zebra Can Apply" h3s, so a heading can be checked
// mechanically: if it is one of the last four, it is a recommendation and may NOT appear as a
// fact. That rule is what the re-clustering below was run against — all 46 reports then in the
// corpus (45 since the RB22 withdrawal on 2026-11-08), analytical
// sections only.
//
// WHY THESE FIVE. They are the review doc's §9 candidates, kept because the corpus supports them
// and NOT padded to a round number. Reports were allowed to land in no theme; eight did, and they
// are listed in UNCLUSTERED below rather than quietly dropped.
//
// `counts` deliberately separates reports from brands, families and events, because reports are
// an editorial sample. Six Stellantis marques from one Mondial press day is one event, not six
// datapoints — stating it as six would be the §10.3 prohibition on reading sample size as market
// strength. Read `brands` as the real strength of a theme; `reports` only measures our coverage.
//
// STATUS. This array is the content layer. The renderer does not read it yet — wiring the eight
// domain pages (step 4) and the home page (step 5) to it is the remaining work. Nothing here is
// displayed, so nothing here is claimed to be live.
const THEMES = [
  {
    id: "physical-controls-for-critical-actions",
    name: "Which Actions Earn a Physical Control",
    problem: "Every physical control costs money, space and sealing. So which actions are worth keeping off the glass?",
    productPractice: "The surviving control is consistently spent on an action that is either frequent, mode-setting, or must work when attention and hands are committed elsewhere. It is almost never spent on a feature that is merely important.",
    cases: [
      // ===== W45 ADDED 2026-11-10 =====
      // Yangwang Altior removed 2026-11-10 with the W45 edition change — that report is not in the
      // replacement edition. The two surviving cases are rewritten to what the new reports say.
      { report: "Yamaha RW700 EXPLORE", at: "Make the mode change a physical act", layer: "product-fact",
        note: "Y-AMT transmission choices, road and gravel settings, adjustable footrests, heated contact points and a centre stand: the controls that survive are the ones a rider operates while moving, and the report's own rule is that a mode change should be physical and unmistakable." },
      { report: "Aina Ring", at: "One control for the decision that matters", layer: "product-fact",
        note: "A small OLED paired with a thumb-operated shifter, with the interface narrowed to one relevant action at a time and the confirmation kept explicit rather than implied." },
      { report: "Sigma fp2",                    at: "A switch states intent before menus do",        layer: "product-fact",      note: "A STILL/CINE switch sets the operating mode ahead of any menu. The same body also keeps thirteen looks on one physical button and two dials carrying the information load." },
      { report: "Panasonic TOUGHBOOK 34",       at: "Gloves belong in the primary interaction",      layer: "product-fact",      note: "Glove operation is treated as the primary input case, not an accessibility mode; 'Keep frequent actions outside the menu' states the selection rule explicitly." },
      { report: "Ferrari F80",                  at: "Return critical actions to physical buttons",   layer: "product-fact",      note: "A reversal: controls that had migrated to the screen were moved back. The report separates these from secondary functions, which get a stable but non-physical home." },
      { report: "Ferrari Luce",                 at: "Keep frequent driving actions under the fingers", layer: "product-fact",    note: "Frequency, not criticality, is the stated selection rule. 'A visible control makes state changes deliberate' adds a second rule: a state change should cost a deliberate physical act." },
      { report: "Alfa Romeo Cuorerosso",        at: "Steer-by-wire does not remove every analogue cue", layer: "product-fact",   note: "The clearest statement of the theme in the corpus: removing the mechanical linkage did not remove the tactile anchors. 'Instruments physically change the information level' is a physical control over information density." },
      { report: "Peugeot RCZ Vision",           at: "Important settings keep distinguishable hardware", layer: "product-fact",   note: "Distinguishable by touch, not merely present — the control has to be findable without looking." },
      { report: "Citroën 2 CV Concept",         at: "A visible handle keeps the action understandable", layer: "product-fact",   note: "Legibility of the action, not speed of access, is the argument." },
      { report: "Tesla Model Y",                at: "Minimal surfaces still need a tactile anchor",  layer: "product-fact",      note: "From the most screen-committed brand in the corpus, which makes it the strongest single datapoint against the idea that this is nostalgia." },
      { report: "Antigravity A1 Follow Me Bundle", at: "One Button, Even With Gloves",               layer: "product-fact",      note: "The whole control scheme reduced to one button plus a wrist screen; glove operation is the stated constraint that produced it." },
      { report: "Teenage Engineering EP-35",    at: "The handle is the dashboard",                   layer: "visible-structure", note: "An existing structural part carries the controls, rather than a control area being added. 'One knob swaps the whole effect' is the mode-setting case." },
      { report: "instax mini Evo 2",            at: "Rotary choice",                                 layer: "product-fact",      note: "Physical rotary selection kept alongside a live digital preview — the two are not presented as alternatives." },
      { report: "Kindle 2026 Family",           at: "Buttons live in an optional cover",             layer: "product-fact",      note: "THE INFORMATIVE EXCEPTION. Amazon agreed the control was worth keeping and then refused to pay for it on the base device, moving it into an accessory. Any Zebra read of this theme has to account for this case, not just the ones that confirm it." },
      { report: "Apple iPad mini and MacBook Pro", at: "Retain physical control paths",              layer: "product-fact",      note: "Touch was added to the MacBook and the keyboard, trackpad and Touch ID key all stayed — addition rather than replacement." },
      // ===== W46 ADDED 2026-11-16 =====
      { report: "Polestar Formula 2030", at: "The console keeps controls in reach", layer: "product-fact",
        note: "Eight physical controls sit directly below the portrait screen, and Polestar says they can be exchanged and reassigned — the selection rule is handed to the owner rather than frozen at design time. 'The tunnel concentrates mode choice' keeps the mode shifter distinguished from the functions beside it." },
      // ===== W47 ADDED 2026-11-26 — three cases, each a statement of the FREQUENCY rule rather than
      // the mode rule. All three headings are analytical-section headings (§01–03), not the four
      // apply cards. Teenage Engineering is a second brand-report here (EP-35 is already a case), so
      // the brand count rises by two, not three.
      { report: "Teenage Engineering EP/BC–1", at: "Cue controls at hand", layer: "product-fact",
        note: "Cue keys beside a red time display let the user set and trigger cue points directly; the report's own reason is that a physical cue makes a repeated action faster than reopening a menu. Numbered keys for direct track entry and a dedicated varispeed dial make the same choice for two more frequent actions." },
      { report: "Creality Raptor Pro Max", at: "Controls at the grip", layer: "product-fact",
        note: "Four peripheral keys around a central action sit on the grip so frequent capture actions do not need a trip back to the computer screen. The stated reason is frequency, not a working constraint; the report does not say why the keys had to be on the grip." },
      { report: "Amflow UE Carbon Pro", at: "Direct thumb action", layer: "product-fact",
        note: "A small 1.4-inch touchscreen is paired with physical buttons for frequent ride actions, operated without releasing the handlebar. The report states the physical buttons are for the frequent ride actions; it does not say which actions those are." },
      // ===== W48/W49 ADDED 2026-12-08 — two camera cases. Both are from a category where dials were never replaced by glass,
      // so they SUPPORT the rule but cannot show a screen-first brand keeping a control; read them as weaker than Ferrari or Tesla.
      { report: "Fujifilm X-T6", at: "Top-plate map", layer: "product-fact",
        note: "Exposure choices are laid out left to right as a physical map on the top plate, with a locking drive dial and a second ring stacked under the main dial. The report reads this as a control hierarchy; why these controls and not others is our inference, not a statement the report makes." },
      { report: "Nikon Z70", at: "Recording control", layer: "product-fact",
        note: "A dedicated red-marked recording button sits apart from the other top controls, while a rear rotary selector handles the next setting under the thumb. One key for the action that changes what the camera is doing." },
      // ===== W50 ADDED 2026-12-19 =====
      { report: "Xiaomi AI Glasses Pro", at: "Capture has its own key", layer: "product-fact",
        note: "A dedicated capture control sits on the temple, which the report says starts a camera action faster than finding a phone command. It adds that a glove-ready variant would need a distinguishable press and explicit capture feedback, so it does not show the control surviving gloves." },
      { report: "VITURE Luma Cyber Ultra", at: "Controls divide by task", layer: "product-fact",
        note: "Physical controls on the frame are divided between audio, lens tint and spatial actions, so frequently adjusted settings sit in tactile places. The report adds that the wearer should be able to recenter or switch modes without hunting through a menu." },
      { report: "Nothing Ear (note)", at: "Two buttons, two intentions", layer: "product-fact",
        note: "Talk and Record are separate physical actions on the case, with nearby lights, so capture has its own key rather than an app command. The report warns that a bystander should be able to tell recording from conversation." }
    ],
    // `inferenceShort` and `limitShort` are the one-line versions shown on the dashboard; the full
    // `inference` and `limits` below are for V5_CHANGES.md and for anyone auditing the theme.
    // Added 2026-11-05 after the first build put every field on the page at once and made the
    // domain pages unreadable. Keep these to roughly 25 words — they sit in a single line slot.
    inferenceShort: "The rule is not “keep the important controls” — it is keep the one that is frequent, sets a mode, or survives committed hands.",
    limitShort: "Fifteen of twenty-four are filed as consumer or automotive and almost all the rest are consumer products too, where a physical control is also a premium cue — some of this may be priced rather than reasoned.",
    inference: "Across these cases the selection rule is observable and consistent, and it is not 'keep the important controls'. It is: keep the control whose action is frequent, sets a mode, or has to survive committed hands. Three brands state the rule in their own words rather than leaving it to be inferred.",
    notSupporting: [
      { case: "Jetta M6",           why: "Cited in V3/V4 as 'the single remaining dial that declares mode'. The report's only dial is in an apply card, and it is for the most-used function. Removed from the site in V5." },
      { case: "Galaxy Tab S12 Ultra", why: "'Keyboard changes working posture' is about posture, not about which action keeps a control. Belongs to the posture theme." },
      { case: "Turtle Beach Stealth Flip Wireless Controller", why: "Controls are relocated and duplicated, not selected — the report is about reconfiguration, not about what earns a control." },
      { case: "Volkswagen ID. Polo GTI Clubsport Concept", why: "Added 2026-11-26 and deliberately NOT counted. It looks like the obvious W47 case — a track cockpit built around the wheel — but the report says the show car has no working infotainment system and that its cockpit 'documents control placement rather than software menu behavior'. A styled mock-up with nothing behind the screen cannot show which actions were kept physical and which were moved to glass, so it is not a selection decision." }
    ],
    counts: { reports: 24, brands: 20, families: 24, events: 22,
      note: "Alfa Romeo, Peugeot and Citroën are three Stellantis marques from one Mondial press day; Kindle is Amazon. W45 adds Yamaha and Aina, W46 adds Polestar, and W47 adds Creality and Amflow as new brands plus a second Teenage Engineering report (EP/BC–1 after EP-35, a month apart, a different product line). W49 adds Fujifilm and Nikon on their own occasions (2 and 3 Dec), both new brands here. W50 adds Xiaomi (new to this theme), VITURE and Nothing, each on its own occasion. Twenty independent brands across twenty-two independent occasions is the honest figure." },
    limits: "Fifteen of the twenty-four are filed as consumer or automotive, and almost all the rest are consumer products too, where a physical control is also a premium cue — so some of this may be priced rather than reasoned. TOUGHBOOK and the A1 are the only cases where the stated driver is a working constraint (gloves) rather than feel; the three W47 cases all state frequency instead, and the two W49 cameras (Fujifilm, Nikon) state exposure state and a dedicated record key. The three W50 cases are all consumer eyewear or audio: Xiaomi and Nothing each state a dedicated capture or record key, and VITURE assigns frequently adjusted settings to tactile locations — frequency and commitment again, none of them a working constraint. Cameras kept their dials through the touchscreen era, so those two cannot show a screen-first brand deciding to keep one. The corpus still contains no case of a brand REMOVING a control, so the rule is derived only from survivors; that is a survivorship bias we cannot correct from these reports. A deletion case was briefly recorded here from an earlier W45 edition and was withdrawn on 2026-11-10 when that edition was replaced — the replacement Yamaha report does not describe a clutch lever or gear pedal being removed.",
    zebraQuestions: [
      "Zebra handhelds already carry six or more remappable keys, so the question is not whether to have physical controls — it is whether the current assignment follows the rule these products follow. Which Zebra key is spent on a mode rather than a momentary action?",
      "The Kindle case is the one to test commercially: is a control worth keeping if it ships in an accessory rather than the base device? Zebra already sells Trigger Handles, so this is a question about what belongs in the box, not about feasibility.",
      "Glove operation is the only working constraint stated in the corpus. Does it change which control wins, or only how big it has to be?"
    ]
  },
  {
    id: "accessories-make-a-work-platform",
    name: "The Body Is Published as an Attachment Interface",
    problem: "One device, several jobs. Build variants, or publish the interface and let accessories carry the difference?",
    productPractice: "The chassis is given documented, repeated attachment points — threads, pogo pins, rails, clips, a shared mount — and the accessory range, not the device range, carries task variation.",
    cases: [
      { report: "Sigma fp2",              at: "Chassis becomes a rigging platform",        layer: "product-fact",      note: "1/4-20 threads across the body; the EVF attaches rather than embeds, and the hot shoe is shared across brands. The interface is an existing open standard, not a proprietary one." },
      { report: "OPPO Find X10 Series",   at: "One mount accepts lens, light and fan",     layer: "product-fact",      note: "A single mount serving three unrelated accessory types is the strongest form of the claim. 'A cage adds hand controls the phone lacks' — the accessory supplies a capability the device deliberately omits." },
      { report: "Teenage Engineering EP-35", at: "Clips turn the case into a rack",        layer: "visible-structure", note: "'One port, several swappable roles' — one physical interface is re-roled in software, which is a different strategy from adding ports." },
      { report: "Amazon Alexa Tablets",   at: "Pogo pins expose modular intent",           layer: "visible-structure", note: "The pins are visible on the outside of the device; the report reads their visibility as a deliberate declaration that the interface exists." },
      { report: "Panasonic TOUGHBOOK 34", at: "Concentrate change in defined modules",     layer: "product-fact",      note: "The rugged case: variation is confined to named modules rather than spread across SKUs, which is the enterprise version of this strategy." },
      { report: "Sony ECM-W5",            at: "Extend capability through a clear interface", layer: "product-fact",    note: "'Give the case a second workflow' — even the charging case is given an operational role rather than being storage only." },
      { report: "Antigravity A1 Follow Me Bundle", at: "A Kit Built From Swappable Parts", layer: "product-fact",      note: "Sold as a bundle of parts rather than a configured product." },
      { report: "Toyota Snowhunter Concept Family", at: "External storage",                layer: "visible-structure", note: "The same idea at vehicle scale: five concepts share one cargo, protection and access interface across different body sizes." },
      { report: "FIAT Multiplay",         at: "A spoiler can become a carrying tool",      layer: "product-fact",      note: "A structural part given a second, unrelated job — the inverse of adding an accessory mount." },
      { report: "adidas FREERIDER 2027",  at: "Reserve geometry for the mechanical connection", layer: "product-fact", note: "Binding interface geometry is protected from styling. The clearest statement in the corpus that an interface has to be defended against the rest of the design." },
      // ===== W47 ADDED 2026-11-26 — three cases, one of which meets the 'published' bar. The MIK HD
      // check was run 2026-11-26 rather than assumed: MIK / MIK HD is a rack-and-bag mounting
      // standard used across many makers (cyclingelectric.com guide; retailer compatibility lists
      // for Basil, Topeak, VAUDE and others — retailer lists are not independent verification).
      { report: "Amflow UE Carbon Pro",   at: "Cargo attachment",                          layer: "product-fact",
        note: "The rear rack uses the MIK HD interface for compatible quick-release cargo, a mounting standard that other makers' racks and bags also follow — so the interface is borrowed from outside the brand, the same strategy as Sigma's hot shoe. The report names the interface but does not say the standard is shared; that comes from a separate check." },
      { report: "Creality Raptor Pro Max", at: "Bridge attachment",                        layer: "product-fact",
        note: "The scan head seats on a separate Scan Bridge grip that Creality sells, including as a bundle. The report is careful that the manual diagram shows the Raptor family rather than a Pro Max photograph. A maker-supplied accessory, so it counts as a proprietary mount rather than a published interface." },
      { report: "Teenage Engineering EP/BC–1", at: "Stacked with amplifier",                layer: "product-fact",
        note: "The player attaches to the K.O.–AMP 35, combining playback and amplification into one compact system. Same brand as the EP-35 already cited above, so it adds a report but not a new brand." },
      // ===== KEYENCE BT-A800 ADDED 2026-11-26 (single report, 23 Nov). A rugged handheld, so the first case from the category this theme is ultimately about.
      { report: "KEYENCE BT-A800", at: "Two receiving stations", layer: "product-fact",
        note: "One handset outline is received by a forklift receiver (BT-FM8, with a separate OP-89110 mount arm) and by a four-bay charging cradle (BT-UC84), so vehicle parking and fleet return share an envelope. The report is explicit that identical locking features or electrical contacts are NOT established by the views. Every part is KEYENCE-supplied, so this is a proprietary system, not a published interface." },
      // ===== W48/W49 ADDED 2026-12-08 — four cases, ALL maker-supplied. None meets the "published" bar, so the strong version stays at four.
      { report: "Insta360 Ace Pro 3", at: "Optics that attach in front of the lens", layer: "product-fact",
        note: "Four lens mods in different shapes attach in front of the camera lens, and a grip with dials changes how the body is held. The report frames this as a camera whose role changes by changing parts rather than menu modes. Everything is Insta360-supplied." },
      { report: "ZSA Wireless Voyager", at: "Bring pointer travel under the hand", layer: "product-fact",
        note: "A red trackball sits in a slim module that attaches against the inner edge of a keyboard half, and a trackpad module can sit beside the other. The pointing device is chosen per task and clipped on; ZSA sells the modules, so this is a proprietary interface." },
      { report: "Bambu Lab P3C", at: "Tool identity by form", layer: "visible-structure",
        note: "The P3C tool head is pictured beside another maker tool for scale, and seven tools park in a rack above the build space. Variation between materials is carried by swappable tools, not by separate machines. The report treats the tool rack as the product and flags loading and access as real costs." },
      { report: "HUAWEI Mate X8", at: "A separate imaging device", layer: "product-fact",
        note: "A standalone camera module is pictured away from the phone body, so imaging capability is carried by an optional accessory rather than built in — the same strategy as the OPPO cage. A Huawei-supplied accessory, so proprietary." }
    ],
    inferenceShort: "What separates this from an ordinary accessory range is that the interface is published — made standard or documented — rather than left to be reverse-engineered.",
    limitShort: "Only four of the eighteen genuinely publish anything. The rest are proprietary mounts the maker alone supplies, which is an accessory business and decades old.",
    inference: "The difference from ordinary accessory ranges is that the interface is being published — made visible, standard, or documented — rather than left for third parties to reverse-engineer. Sigma using an existing hot shoe and adidas protecting binding geometry are the two cases where this is unambiguous.",
    notSupporting: [
      { case: "Kindle 2026 Family", why: "Buttons in a cover is a cost decision about one control, not a published attachment interface. It belongs to the physical-controls theme as its exception." },
      { case: "Galaxy Tab S12 Ultra", why: "'Pen input starts without an add-on' argues the opposite — capability moved INTO the device rather than out to an accessory." }
    ],
    counts: { reports: 18, brands: 16, families: 18, events: 17,
      note: "Amazon appears once here. FIAT is Stellantis/Mondial. W47 adds Amflow and Creality as new brands and a second Teenage Engineering report (EP/BC–1, after EP-35), each on its own occasion; KEYENCE (23 Nov single report) is a further new brand. W48/W49 add Insta360, ZSA, Bambu Lab and Huawei, each a new brand on its own occasion. Sixteen independent brands." },
    limits: "'Published' is doing real work in this claim and only four cases genuinely meet it — Sigma's standard hot shoe, adidas's protected binding geometry, Toyota's shared range interface and, from W47, Amflow's use of the MIK HD rack standard. The rest show a proprietary mount that the maker alone supplies, which is an accessory business, not an open interface, and has been true for decades. Treat the strong version of this theme as resting on four cases, not eighteen. The four cases added in W48/W49 are all maker-supplied, so the gap between the strong version and the whole set is now the widest it has been. Amflow is also the first published-interface case from a bicycle, where borrowed mounting standards are long established — so it supports the pattern without being evidence that the pattern is new.",
    zebraQuestions: [
      "Zebra already ships hand straps, Trigger Handles, Boots and Cradles against the same device. Which of those four interfaces could physically be shared, and which must stay separate because of load path or sealing? This is answerable with existing hardware and a fit study — no new product needed.",
      "Is Zebra's accessory interface documented to the level a customer could design against, or only to the level they can buy against? That distinction is what separates the three strong cases from the other seven.",
      "OPPO's cage supplies controls the phone deliberately omits. Is there a Zebra capability currently in the base device that would be better placed in an accessory — and what would that do to the base price?"
    ]
  },
  {
    id: "service-access-as-architecture",
    name: "Where the Product Comes Apart Is Designed, Not Hidden",
    problem: "Parts wear out and get swapped mid-shift. Is that access hidden behind a panel, or part of the exterior design?",
    productPractice: "The split line, the service bay and the replaceable part are located, shaped and finished deliberately — and in several cases are visible from the outside rather than concealed.",
    cases: [
      // ===== W46 ADDED 2026-11-16 — two cases, and the first genuinely new ones since W44. Both
      // are access-PATH cases rather than styled-boundary cases, which shifts the balance the
      // `inference` below describes: that split is now four to two rather than three to two.
      // ===== W48 ADDED 2026-12-08 — three cases. Two are access-PATH cases; the third (Bambu P3C) is cited because its own report records that the access path costs the user.
      { report: "ZSA Wireless Voyager", at: "Make battery access unambiguous", layer: "product-fact",
        note: "An underside photograph shows a screw marked for battery access beside a raised rear housing for a standard user-replaceable cell. The access point is labelled on the product itself. Outside the report, ZSA and the trade press describe the cell as a standard 18650, which would make it a stock part; the report itself does not say so." },
      { report: "NOETIX Boomy", at: "Ports and stop together", layer: "visible-structure",
        note: "The rear view groups a red physical emergency stop with the I/O ports and a quick-swap battery area. Battery access, connectors and the hard stop share one zone, which is a deliberate location rather than a styled boundary. Runtime is stated as up to three hours, so swapping is a routine act, not a rare one." },
      { report: "Bambu Lab P3C", at: "Rack within reach", layer: "product-fact",
        note: "With the front door open the seven parked tools sit directly above the build space. The report is explicit that independent hands-on coverage finds manual loading and access to the docked tools remain real operating costs — so this is an access path that exists and a cost that was measured by others, not a clean win." },
      // ===== W47 ADDED 2026-11-26 — one access-PATH case, and an honest caveat on its novelty.
      { report: "Amflow UE Carbon Pro", at: "Battery handoff", layer: "product-fact",
        note: "The 600 Wh pack is withdrawn from the frame with both hands and charged away from the bicycle, so the frequent service action — charging — is separated from the vehicle. The same decision as SwitchBot's, on a product that moves. The report's own wording about the release is a recommendation, not a finding, so no claim is made here about how the latch behaves." },
      { report: "SwitchBot Curtain Track 4", at: "Charge without removing the motor", layer: "product-fact",
        note: "The battery module detaches while the motor stays on the rail, so the frequent service action is separated from undoing the installation — the same decision Logitech makes at room scale, taken on a device mounted above head height." },
      { report: "Apptronik Apollo 2", at: "A rear pack exposes service intent", layer: "visible-structure",
        note: "The battery module and back structure are presented as their own zone, with swappable batteries and opportunity charging as the stated uptime strategy. 'The joints are separate service objects' extends it to the actuators — though the report is explicit that a photograph cannot prove maintainability." },
      // Sony MDR-3R case removed 2026-11-10 — that report is not in the replacement W45 edition,
      // so this theme gains nothing from W45 and returns to its earlier six cases.
      { report: "Panasonic TOUGHBOOK 34", at: "Battery exchange is a workflow state",      layer: "product-fact",      note: "The strongest framing in the corpus: a swap is treated as a state the workflow passes through, not a maintenance event. 'Map service zones across the rear' locates them deliberately." },
      { report: "Logitech Rally Bar 2",   at: "Parts are designed to separate",            layer: "product-fact",      note: "'A mount can expose the rear' and 'The cable side is intentionally reachable' — access is designed into the installed orientation, not just the bench condition." },
      { report: "Ring 2026 Camera Family", at: "Replacement is a designed action",         layer: "product-fact",      note: "'The bracket defines service access' — the mount, not the body, governs serviceability, which is a different and more durable decision." },
      { report: "Logitech Rally System 2 Pro", at: "Each module has a clear job",          layer: "visible-structure", note: "'Standard cable carries expansion' — a commodity cable rather than a proprietary loom is what makes field reconfiguration possible." },
      { report: "adidas FREERIDER 2027",  at: "Place adjustment where it can be reached",  layer: "product-fact",      note: "Reach is evaluated in the real posture — on a slope, gloved — not at the bench." },
      { report: "Citroën 2 CV Concept",   at: "The bumper announces its separate job",     layer: "visible-structure", note: "The boundary is styled onto the exterior. NOTE THE LIMIT: a visible boundary is not evidence of repairability (§10.3) — this case supports only the visual claim." },
      // ===== W50 ADDED 2026-12-19 =====
      { report: "Revopoint MetroZ", at: "The screen has its own mounting interface", layer: "product-fact",
        note: "A detachable screen gives the display its own mount and repair boundary, so a damaged one need not mean replacing the optical head. The report states that only on the condition that power and data interfaces stay standardized, which is not shown, and it says the latch, cable and wireless fallback must make attachment state unambiguous. Maker-supplied." },
      { report: "VITURE Luma Cyber Ultra", at: "The cable completes the silhouette", layer: "product-fact",
        note: "A magnetic connector makes the host lead a detachable boundary, joined at the temple without a large permanent cable exit. The report says snag release, reconnection confirmation and connector wear still have to be tested during repetitive movement." }
    ],
    inferenceShort: "Two different things sit here: designing the access path, and styling the boundary so the split is readable. Only Panasonic and Logitech do both.",
    limitShort: "Defined service bays are category baseline for rugged and conferencing hardware, not a change — and EU repair law requires none of this to be visible.",
    inference: "Two genuinely different things are present and should not be merged: Panasonic, Logitech, Ring and now SwitchBot design the access PATH (where you reach, in what orientation, with what tool), while Citroën and adidas style the BOUNDARY so the separation is readable. Apptronik does both, which until W46 only Panasonic and Logitech did. SwitchBot is the sharpest version of the path case in the corpus, because the device is mounted above head height and the routine action — charging — is the one that had to be freed from the installation.",
    notSupporting: [
      { case: "Logitech Zone Vibe Pro", why: "Cited in V4's aesthetic section for publishing spare parts. That is an apply card, not an observed practice. The product's visible split lines remain valid for the aesthetic claim only." },
      { case: "OPPO Find X10 Series",   why: "A deliberate, prominent seam between two glass finishes with nothing serviceable behind it — the direct falsifier for equating a visible seam with repairability." },
      { case: "Galaxy Tab S12 Ultra",   why: "'Orderly accessory seams' are alignment aesthetics." }
    ],
    counts: { reports: 14, brands: 13, families: 14, events: 13,
      note: "Was the weakest theme in the set at six reports; W46 adds SwitchBot and Apptronik and W47 adds Amflow, each a new brand on its own occasion. Two of the nine are still the same Logitech Rally family from one launch, so this is eight independent brands across eight occasions. W48 adds ZSA, NOETIX and Bambu Lab, each new on its own occasion: eleven brands across eleven occasions. W50 adds Revopoint and VITURE, each new on its own occasion: thirteen brands across thirteen occasions." },
    limits: "A removable battery is old practice on e-bikes, so Amflow adds a brand to this theme without adding evidence that the direction is new — it is the weakest of the access-path cases on novelty. Rugged and conferencing hardware have had defined service bays for years — for TOUGHBOOK in particular this is category baseline, not a change, so it cannot evidence a new direction. EU regulation (ESPR 2024/1781, Right to Repair 2024/1799 applying 31 Jul 2026, Battery Regulation 2023/1542 Art.11 from Feb 2027) explains why parts must come apart but requires none of this to be VISIBLE — a hidden screw and a PDF is full compliance. The voluntary move past compliance is the only part that is news, and it rests on Citroën and adidas, who are the two weakest cases technically.",
    zebraQuestions: [
      "Panasonic's 'battery exchange is a workflow state' is directly testable against Zebra hot-swap: time a shift-change swap in the real posture — gloved, device on a strap, in a cold store — rather than at a desk. Does the current access path survive that?",
      "Ring put serviceability in the bracket rather than the body. Could Zebra's cradle carry service access that the device currently has to?",
      "This theme is five brands. Before acting on it, verify whether the same pattern appears in Honeywell's and Datalogic's current rugged lines — if it does, this is category convergence rather than a direction to lead."
    ]
  },
  {
    id: "form-follows-body-and-posture",
    name: "Mass and Fit Are Specified Before the Feature Set",
    problem: "Worn all shift. Where does the weight sit, what touches the body, and which posture is it really designed for?",
    productPractice: "Load path and contact area are treated as architecture — decided early and protected — rather than as an ergonomics review applied to a finished package. Several products move mass off the body entirely.",
    cases: [
      // Aina Ring case removed 2026-11-10 — it claimed an open band with the mass on one side of
      // the finger, which the replacement Aina report does not describe. No case is substituted.
      { report: "XREAL 1 Pro+",           at: "Treat optical fit as product architecture", layer: "product-fact",      note: "The most explicit statement in the corpus. 'Spread load without losing alignment' names the real conflict: comfort and optical accuracy pull against each other." },
      { report: "Meta VR Glasses",        at: "Mass moves away from the bridge of the nose", layer: "product-fact",    note: "'Thickness is carried along the side' and 'Compute becomes a separate handheld object' — two different load strategies in one product." },
      { report: "XREAL AURA",             at: "Remote compute mass",                       layer: "product-fact",      note: "Compute moved off the head onto a tether. 'Interchangeable contact' makes the contact part itself a variant." },
      { report: "Ray-Ban Meta Audio",     at: "Wearability is the real specification",     layer: "vendor-claim",      note: "Stated as the governing specification. 'A small part defines long wear' and 'Flexible fit meets rigid hardware' describe the hinge conflict concretely." },
      { report: "Ray-Ban Meta (Gen 3)",   at: "Geometry matters more than weight alone",   layer: "analyst-inference", note: "An explicit argument against gram-count as the comfort metric — useful because it is falsifiable and testable." },
      { report: "Apple iPad mini and MacBook Pro", at: "Thickness shifts grip load",       layer: "product-fact",      note: "'Keep a tablet in one hand' and 'Separate pointing from holding' — the hand doing two jobs is the stated constraint." },
      { report: "Logitech Zone Vibe Pro", at: "Structure carries a soft contact band",     layer: "visible-structure", note: "Load-bearing structure separated from the contact surface, so each can be tuned independently." },
      { report: "Turtle Beach Stealth Flip Wireless Controller", at: "Grip mass and clearance", layer: "product-fact",  note: "Mass distribution evaluated across both mechanical configurations, not just one." },
      { report: "Sharpa D01 · W02 · AE01", at: "Let the data interface follow the hand",   layer: "product-fact",      note: "'Reduce the envelope with a clear reference' — the envelope is specified against the hand before the sensing is placed." },
      { report: "iPhone Duo",             at: "The opened product reads as a held workspace", layer: "analyst-inference", note: "Posture claim about the open state; the hinge detents define which postures are actually supported." },
      { report: "Galaxy Tab S12 Ultra",   at: "Keyboard changes working posture",          layer: "product-fact",      note: "The accessory changes the posture, so posture becomes a configuration rather than a property." },
      { report: "adidas FREERIDER 2027",  at: "Design the contact patch intentionally",    layer: "product-fact",      note: "The only case in the corpus where the contact patch is also the performance surface." },
      { report: "Sigma fp2",              at: "A hinge changes the shooting silhouette",   layer: "product-fact",      note: "A screen hinge that changes which posture the camera supports — the lightest case here." },
      // ===== W48/W49 ADDED 2026-12-08 — four cases. PICO is the strongest: the report states the REMOVE-mass-from-the-body strategy in its own words.
      { report: "PICO Space Pro", at: "Headset in one hand", layer: "product-fact",
        note: "PICO states the head-worn part weighs about 264 g because computing and battery move elsewhere, and the report draws the right conclusion: where pressure lands matters more than total kit weight. This is the tether strategy this theme names — and, like the others, nothing here is measured over a shift." },
      { report: "ZSA Wireless Voyager", at: "Let the halves find the hands", layer: "product-fact",
        note: "Each half sits directly under its hand instead of pulling both wrists toward a shared centreline, and the halves tilt on their inner edges and can go vertical. Posture is a configuration, as with Galaxy Tab S12 Ultra, but here the body is the typist." },
      { report: "Shark Jet", at: "Four sides to hold, not one", layer: "product-fact",
        note: "Seen side-on the dryer is a closed loop rather than a barrel with a stick: a rear run to carry and dry, a front run under the nozzle to aim. Holding becomes part of steering. Drying-time and wrist-strain statements are SharkNinja own and not tested here." },
      { report: "HUAWEI Mate X8", at: "A wide screen in seated use", layer: "visible-structure",
        note: "A seated user holds the unfolded device as a broad, near-square surface looking down, while the closed body keeps a familiar phone stance. Two postures from one device, the same claim iPhone Duo makes about its opened state." },
      // ===== W47 ADDED 2026-11-26 — a worn-open-ear case, and the first with hands-on fit evidence.
      { report: "Xiaomi Clip", at: "Fit in practice", layer: "product-fact",
        note: "A C-shaped bridge seats on the outer ear without sealing the canal, so the attachment itself is the visible architecture. Reviewers report it stable during runs and cycling but say fit varies with ear shape and activity — the retention question is answered per person, not once in the specification. Xiaomi's China debut was in May 2026; this is its global launch." },
      // ===== W46 ADDED 2026-11-16 =====
      { report: "Samsung Intelligent Eyewear", at: "The temple carries the load", layer: "product-fact",
        note: "The electronics sit where an ordinary glasses arm would be thin, and Samsung cites roughly 41 grams. The report refuses to go further than that — it says a photograph cannot establish balance or pressure, and that the real question is how the weight distributes behind the ear across a full shift. That is the same unanswered question this theme's limits already record." },
      // ===== W50 ADDED 2026-12-19 =====
      { report: "Xiaomi AI Glasses Pro", at: "A hinge absorbs head width", layer: "vendor-claim",
        note: "The hinge allows 12 degrees of outward travel through a titanium-alloy joint, which the report says may reduce clamp pressure; it also says repeated expansion and retention need field cycling. A maker figure, not a measured result." },
      { report: "VITURE Luma Cyber Ultra", at: "A broad temple carries function", layer: "product-fact",
        note: "Built-in 6DoF removes the external tracking puck by moving the cameras and processing into the temple and frame. That is the redistribute strategy rather than the tether one, and the report names a thicker arm as the packaging tradeoff." }
    ],
    inferenceShort: "Two strategies get confused: redistribute the mass on the body, or move it off the body onto a tether. The second trades comfort for cable management.",
    limitShort: "Nineteen of twenty-one are consumer products used by choice, not under instruction for a full shift. Nothing here is measured over eight hours, including the claim that geometry beats weight.",
    inference: "Two distinct strategies are visible and are often confused: REDISTRIBUTE the mass on the body (Meta's temples, Logitech's contact band, Turtle Beach's grip) or REMOVE it from the body entirely onto a tether (XREAL's puck, Meta's handheld compute). The second trades a comfort problem for a cable-management problem, and no report in this corpus evaluates that trade over a full shift.",
    notSupporting: [
      { case: "Sony ELF-MN1",  why: "A fixed desk display. 'Track the observer position' adapts the image to the viewer, which is not a load or posture decision about a worn product." },
      { case: "Amazfit T-Rex Dual Solar", why: "'Charge while worn' is a power-path decision; the report makes no load or fit argument." }
    ],
    counts: { reports: 21, brands: 16, families: 20, events: 18,
      note: "Meta supplies three of the twenty-one reports, all from the same W39 cycle, and XREAL two. W46 adds Samsung and W47 adds Xiaomi, each a new brand on its own occasion. W48/W49 add PICO, ZSA, SharkNinja and Huawei, each on its own occasion. W50 adds Xiaomi's glasses (a second Xiaomi report, a different product line and occasion from the Clip) and VITURE, a new brand. Sixteen independent brands — and the wearables evidence is still more concentrated than the report count suggests." },
    limits: "Nineteen of twenty-one are consumer products used by choice, mostly for an hour or two (the keyboard and the dryer are hand-held, not worn). Xiaomi's reviewers wore the Clip on runs and rides, which is longer than a fitting but still not a shift. Zebra's wearables are worn under instruction for eight to twelve hours, and no report here measures anything over a full shift — the Ray-Ban Gen 3 report says geometry beats weight but does not test it over time either, and Samsung's own W46 report names the full-shift question without answering it. The tether strategy in particular is unvalidated for a working environment: moving mass to a belt pack is only a win if the cable survives the shift.",
    zebraQuestions: [
      "The 'geometry beats weight' claim is the single most testable thing in this corpus and it contradicts how wearable comfort is usually specified. Run it: same mass, different load paths, measured at hour eight rather than at fitting.",
      "For the tether strategy, the open question is not comfort but failure — what does a belt-pack cable do across a full shift of reaching, twisting and docking? Compare against a self-contained unit on the same route.",
      "Logitech separates load-bearing structure from the contact band so each can be tuned separately. Does Zebra's current wrist-mount do both jobs with one part, and what would separating them cost?"
    ]
  },
  {
    id: "feedback-addressed-to-a-reader",
    name: "Feedback Is Specified by Who Has to Read It",
    problem: "Not whether a product shows its state, but who the cue is for: the operator, a bystander, or a remote supervisor.",
    productPractice: "The cue is placed, sized and chosen according to the reader. Operator cues sit in the working sightline; bystander cues are readable across a room and increasingly structural rather than electronic; fleet cues are aggregated onto a dashboard and verified before the work starts.",
    cases: [
      // ===== W48/W49 ADDED 2026-12-08 — three cases: one bystander (an ordinary LED, so it supports the electronic half of the split), two operator.
      { report: "Nikon Z70", at: "External tally", layer: "product-fact", reader: "bystander",
        note: "A bright red light near the front of the body gives a visible recording signal to someone standing in front of the camera. It is an ordinary LED, so firmware owns it, and recording lights are not new to cameras (our reading). It sits on the electronic side of this theme inference, beside Samsung capture LED, not the structural side." },
      { report: "ZSA Wireless Voyager", at: "Show what a key means now", layer: "product-fact", reader: "operator",
        note: "The Keymapp app shows the active layout and a battery indicator for each half on the connected screen. The cue lives on the host screen, not on the keyboard — so it is a cue about the device, shown somewhere other than the device." },
      { report: "Insta360 Ace Pro 3", at: "A flip-up screen plus a front window", layer: "product-fact", reader: "operator",
        note: "A 1.46-inch front screen shows a live preview to the person being filmed. In vlogging that person is usually the operator, so it is an operator cue placed where the operator is, not a bystander cue — the report does not say who else is meant to read it." },
      // ===== KEYENCE BT-A800 ADDED 2026-11-26 (single report) — operator-reader case on a rugged handheld.
      { report: "KEYENCE BT-A800", at: "Status at a glance", layer: "product-fact", reader: "operator",
        note: "Three three-colour status LEDs plus speaker and vibration, confirmed by the specification. The report stops where it should: the images do not map every LED location, and it warns against confusing the feedback LEDs with the reader light — so which cue is which is a stated open question, not a finding." },
      // ===== W47 ADDED 2026-11-26 — two operator-reader cases, one of them a cue that did NOT read.
      { report: "Teenage Engineering EP/BC–1", at: "Status display", layer: "product-fact", reader: "operator",
        note: "A red segmented readout carries track and time on the player itself, legible without a companion screen. Teenage Engineering's EP-35 is listed below as NOT supporting this theme; this report is a different product and a different kind of cue — state, not task light." },
      { report: "Xiaomi Clip", at: "Left-right identification", layer: "product-fact", reader: "operator",
        note: "A small R mark inside the sound pod is the only cue for which ear is which, and the reviewer reports left and right are easy to confuse and do not swap channels when worn the wrong way round. The first case in the set where a hands-on tester says a cue was NOT read correctly — which is the question this theme's limits say no report answers." },
      // ===== W46 ADDED 2026-11-16 =====
      { report: "Ring Robotics", at: "The screen announces its role", layer: "product-fact", reader: "bystander",
        note: "The Rover's front display is pointed at the people in the room rather than at the remote owner, and Ring says the screen and LEDs indicate recording. The report's own caution is the useful part: it has to stay readable at ordinary standing distance and tell patrol, live view, sleep and alarm apart." },
      { report: "Apptronik Apollo 2", at: "The chest gives status a home", layer: "product-fact", reader: "bystander",
        note: "A fixed panel on the robot's chest, which Apptronik says can carry task progress, charging and battery state for people nearby — so a worker in the aisle sees ready, paused or needs-help without opening a fleet console. A location, not an indicator." },
      { report: "Samsung Intelligent Eyewear", at: "Controls sit along the arm", layer: "product-fact", reader: "bystander",
        note: "An outward-facing LED signals image capture — the cue is aimed at the person opposite, not the wearer. Weaker than Ring's moulded boundary or Meta's deleted camera: this one is electronic, so firmware still owns it." },
      // ===== W45 ADDED 2026-11-10 =====
      { report: "Honda RN0", at: "Put the readout where a glance is possible", layer: "product-fact", reader: "operator",
        note: "The display is mounted in the frame at the top tube rather than clamped to the handlebar, so the state can be read at the moment movement permits a glance." },
      { report: "Sony ECM-W5",            at: "Keep feedback in the working position",     layer: "product-fact",      reader: "operator", note: "Pairing, gain and backup-recording state put where the operator already holds the kit. 'Label the direction of the signal' resolves which unit is which." },
      { report: "XREAL 1 Pro+",           at: "Keep feedback close to the wearer",         layer: "product-fact",      reader: "operator", note: "Same rule on a head-worn product, where the sightline is the display itself." },
      { report: "Amazfit T-Rex Dual Solar", at: "Modes are visible",                       layer: "product-fact",      reader: "operator", note: "'Readable in direct sun' makes the environment part of the feedback specification, which most of the corpus leaves out." },
      { report: "instax mini Evo 2",      at: "Preview on device",                         layer: "product-fact",      reader: "operator", note: "Live preview placed before a deliberate print, so the irreversible step is the one that gets confirmation." },
      { report: "Turtle Beach Stealth Flip Wireless Controller", at: "Read two modes",     layer: "visible-structure", reader: "operator", note: "The mechanism's own geometry carries the cue — no indicator involved. 'Mark active surfaces' handles the ambiguous case." },
      { report: "Signode AMR Portfolio",  at: "Color becomes a configurable safety signal", layer: "product-fact",     reader: "bystander", note: "The clearest bystander case in the corpus: colour, 360° rings and hazard striping as one language for a shared human/robot aisle. 'Shuttle alignment becomes visible, not assumed' states the principle." },
      { report: "Ring 2026 Camera Family", at: "A lens with a physical boundary",          layer: "product-fact",      reader: "bystander", note: "A structural answer to a bystander question — the boundary is moulded, not rendered, so it cannot be switched off." },
      { report: "Ray-Ban Meta Audio",     at: "No lens-corner camera eye",                 layer: "product-fact",      reader: "bystander", note: "The strongest version: the capability is removed so the cue is the absence of hardware. An entire SKU answering a legibility question." },
      { report: "Ferrari F80",            at: "Opening is an operating state",             layer: "product-fact",      reader: "bystander", note: "Body geometry reports state to anyone nearby. 'Use a boundary to make function readable' is the same rule in surface terms." },
      { report: "Skydio F10 Lightrunner", at: "Readiness is a fleet property",             layer: "product-fact",      reader: "fleet",     note: "Readiness is established by the dock and verified before a mission is allowed to start — it is a precondition, not a status display." },
      { report: "Logitech Rally System 2 Pro", at: "The room appears as a managed object", layer: "analyst-inference", reader: "fleet",     note: "'Small displays make state public' is the local half of the same system." },
      { report: "Panasonic TOUGHBOOK 34", at: "Make attachment states obvious",            layer: "product-fact",      reader: "operator",  note: "Whether a module is seated is a state worth showing — the kind of cue that only matters once accessories are architecture." },
      { report: "Apple HomeView",         at: "Show whose experience is active",           layer: "product-fact",      reader: "bystander", note: "A shared device declaring whose session is live, which is the household version of a multi-operator shift." },
      // CASE WITHDRAWN 2026-11-08 with the report — "Red Bull RB22" at "Design for the people
      // around the product". This was a sound citation: the pit-crew case is the corpus's purest
      // bystander-reader example, and V5 moved it here specifically because it did not fit the
      // second-row claim it had been filed under. It goes because the report goes, not because
      // the evidence failed. The theme loses one bystander case and keeps five; the structural-cue
      // inference rests on Ring, Ray-Ban Meta and Ferrari, none of which is affected.
      { report: "Tesla Roadster",         at: "Put critical information near the sightline", layer: "product-fact",    reader: "operator",  note: "This heading is a genuine analytical-section fact and is the ONLY feedback claim in the Roadster report that survives. The light-cue claim it was cited for in V3/V4 is an apply card — see the audit on the OBSERVATIONS entry." },
      // ===== W50 ADDED 2026-12-19 =====
      { report: "Revopoint MetroZ",  at: "The screen can face the operator", layer: "product-fact", reader: "operator",  note: "A detachable wireless screen puts coverage feedback in a readable position above the grip, independent of where the optical head points. The report says display latency and drop risk need field verification." },
      { report: "Rivian D2",         at: "Initials meet the arriving rider", layer: "product-fact", reader: "bystander", note: "Rider initials appear on translucent side glass at pickup, addressed to the person arriving at the curb rather than to an operator or an app. The report itself adds the conditions: privacy, and legibility in mixed lighting." },
      { report: "Nothing Ear (note)", at: "The form invites deliberate use", layer: "product-fact", reader: "bystander", note: "Holding the case near the mouth is a recognisable recording gesture, which the report says helps users and bystanders infer capture. It adds that visible state still needs explicit confirmation, so the cue is a posture, not a status light." }
    ],
    inferenceShort: "The shift is that the bystander cue is becoming structural rather than electronic — and a moulded or absent feature cannot be disabled by firmware.",
    limitShort: "The three-reader split is our reading, not one any report draws. And none of them tests whether a cue is actually read correctly under workload.",
    inference: "The interesting shift is not that products report state — they always have — but that the bystander cue is increasingly STRUCTURAL rather than electronic. Ring moulds the boundary, Meta deletes the camera, Ferrari uses body geometry. A moulded or absent feature cannot be disabled by firmware, which is a stronger guarantee than an indicator and is the actual news here. W46 sharpens the split rather than simply confirming it: Ring's Drone Cam dock covers the lens and Apollo 2 gives status a physical location, but Samsung's capture cue is an ordinary outward LED. The structural version is where the brands with the most to prove are going; it is not yet the default.",
    notSupporting: [
      { case: "Alpine A310 VISION",  why: "'Use activation to reveal identity' is brand recognition — the older job, not state reporting." },
      { case: "Teenage Engineering EP-35", why: "'A hatch that lights itself' is task illumination." },
      { case: "Sharpa D01 · W02 · AE01", why: "Only a hardware spec (five LRA motors, 256 levels) is in the analytical text; 'Make feedback mean a task state' is an apply card, and the report explicitly warns that more levels do not prove interpretability." }
      // Tesla Roadster is NOT listed here even though its light-cue claim failed: a different
      // heading in the same report ("Put critical information near the sightline") does support
      // the theme, so it appears in `cases` instead. A report is judged claim by claim, not
      // admitted or rejected whole — the light audit lives on the OBSERVATIONS entry.
    ],
    counts: { reports: 27, brands: 26, families: 27, events: 27,
      note: "W46 adds three cases and costs this theme its perfect-independence property: Ring Robotics is a second Ring report, so eighteen reports are seventeen brands. W47 adds Teenage Engineering and Xiaomi, both new brands here, each on its own occasion — Teenage Engineering is a cited brand elsewhere (EP-35 is a NOT-supporting case on this theme, not a case), so it is new to the count. KEYENCE adds a further new brand as a single report, and W49 adds Nikon, ZSA and Insta360, all new here. W50 adds Revopoint, Rivian and Nothing, all new brands here, each on its own occasion. Still the widest-sourced theme in the set, with the one shared-parent discount." },
    limits: "The three-reader split is OUR reading, not a distinction any report draws itself; no product in the corpus is described as designing different cues for different audiences deliberately. The bystander group is also the one most shaped by regulation and platform policy rather than design choice, which this corpus cannot separate. And none of these reports measures whether a cue is actually read correctly under workload — Sharpa's report raises the question as a caution, and Xiaomi's (W47) reports one reviewer finding the left-right cue easy to misread — one reviewer and one cue, still not a measurement.",
    zebraQuestions: [
      "Zebra's scan feedback is addressed almost entirely to the operator. Who else in a store or DC needs to read a device's state — the supervisor, the customer being scanned near, the person sharing the aisle with a robot — and is any cue currently aimed at them?",
      "The structural-cue finding is the actionable one: is there a Zebra state currently shown by an LED that could instead be carried by a moulded, mechanical or absent feature, so it cannot be turned off in software?",
      "Skydio treats readiness as a precondition the dock verifies, not a status the operator checks. Could a Zebra cradle refuse to release a device that is not shift-ready, rather than displaying that it is not?",
      "Before any of this: test whether the cues already shipping are read correctly by a worker under load. Sharpa's caution applies directly to Zebra's own multi-colour LEDs."
    ]
  }
];

// Reports that belong to NO cross-case theme. The review document explicitly permits this (§10.1
// step 3: "允許案例不進入任何跨案例主題；不要為配合五個候選主題而硬塞") and listing them is
// what stops the five themes from quietly absorbing everything. Each is still a valid report and
// still appears everywhere else on the site — it simply does not evidence a cross-case pattern.
const UNCLUSTERED = [
  { report: "BRABUS BODO",            why: "Exterior identity, proportion and a rear light signature. No interaction, service or posture argument." },
  { report: "DS F3VER",               why: "Volume, light architecture and finish. Its 'optical depth depends on a physical architecture' is a surface-craft observation." },
  { report: "Opel STX Concept",       why: "Proportion and aero at the body boundary." },
  { report: "Alpine A310 VISION",     why: "Entirely about identity and illumination as recognition — actively argues against the state-channel reading it was cited for in V3/V4." },
  { report: "Jetta M6",               why: "Exterior crease, aero target and packaging. Its two interior headings are screen layout, not control selection. Cited in V3/V4 for a dial that only exists in an apply card." },
  { report: "Renault E-Space Concept", why: "Interior volume and spatial organisation. 'Position information separately from touch' is close to the controls theme but is about screen architecture, not about which action keeps a control." },
  { report: "Sony ELF-MN1",           why: "A fixed single-viewer desk display. Was wrongly cited under compute-offload in V3/V4; its report argues the opposite ('without a headset'). Genuinely interesting and genuinely unlike anything else in the corpus." },
  // `why` IS RENDERED COPY. It prints on the domain pages under "Reports here that feed no theme",
  // where every other row is one clean line. This entry had grown into a 2,509-character internal
  // audit — "three versions of this file", a reopen threshold, brand counts — set at 12px and 261px
  // tall on the Robotics page, the longest prose block there, attached to the least important
  // section. A designer is not the audience for our editorial process. The audit now lives in this
  // comment and in V5_CHANGES.md; the line below is what the reader gets.
  //
  // CANDIDATE SIXTH THEME — audited and closed 2026-11-17, not promoted. Two faults in the old note:
  // (1) the claim it was NAMED after, ANYmal's "Design around installed infrastructure", is an APPLY
  // card and was never admissible; the analytical card that carries the idea is "Existing plants are
  // the design constraint". (2) Logitech does not belong — "Mount geometry reduces labor" is about
  // one-person installation effort, not about conforming to infrastructure the maker does not
  // control. That leaves FOUR independent brands, not five: SwitchBot, Arlo, Ring 2026 Cameras,
  // ANYmal. Four is below the weakest theme in the set (service-access, seven brands), and the broad
  // reading fails the newness test anyway — retrofit hardware sized to existing rails was sayable
  // twenty years ago. The genuinely new, narrower claims are already carried by two DOMAIN_TRENDS
  // entries from the same sync: consumer "Fit Is Published Before the Purchase" and ai "The Power
  // Path Decides What Gets Recorded". REOPEN only if a later week adds two further independent
  // brands doing one of those two things; at six brands it clears the bar and those two domain
  // trends should be merged up into it.
  { report: "ANYmal Door Access",     why: "Its subject is a robot shaped around the plant it has to work in — existing doors, clearances and service lanes — rather than a plant adapted to the robot. Two other reports rhyme with it; no theme here holds it." },
  // ===== W46 2026-11-16 =====
  // Same treatment as ANYmal above — the process half moved out of the rendered field.
  // It was the second-strongest case for that candidate sixth theme. Its narrower claim is published
  // as the ai DOMAIN_TRENDS entry "The Power Path Decides What Gets Recorded"; staying unclustered
  // is the right outcome for the report itself.
  { report: "Arlo Video Doorbell (3rd Gen)", why: "The power path chosen at installation decides what the device is allowed to record. Feedback is the closest theme and still does not fit — a pre-event clip is a capability difference, not a cue aimed at anyone." },
  // ===== W47 2026-11-26 =====
  { report: "Volkswagen ID. Polo GTI Clubsport Concept", why: "A show car with no working infotainment, so its cockpit cannot show which actions were kept physical. What the report does evidence is red used to mark the tow point, harness and grip edges — colour naming where a hand or a recovery action goes." },
  // ===== W48/W49 2026-12-08 =====
  { report: "Honda Alpha", why: "Its analytical cards cover a closed illuminated face, flat-floor packaging, a charging tray and an icon-tile home screen. The press-versus-read split it is framed around sits in the Key Takeaway and the apply cards, which cannot be cited, and the report itself calls keeping buttons settled practice." },
  { report: "Bambu Lab S1", why: "A workflow argument — grip, scene presets and the scan-to-edit software path — that no theme here holds. The one control fact (a large start key under the screen) comes with no stated selection rule." },
  // ===== W50 2026-12-19 =====
  { report: "Maserati Tridente Concept Car", why: "A concept: its report calls the recessed screen an interaction hypothesis and says production feasibility is unproven. What it does evidence is body architecture — one door over two seat rows and separate luggage access — which no theme here holds." }
];

// ===== DESIGN BRIEFS — THE "I AM WORKING ON X" MODE ==========================================
// NEW IN V5. Everything else on this site is organised by where the evidence CAME FROM — by
// report domain, by week, by theme. That is the wrong index for the person who actually has to
// use it. A designer starting a handheld does not think "let me read the automotive page", and
// so never finds Ferrari's rule about which control survives, or the Kindle case where Amazon
// agreed a control was worth keeping and then refused to pay for it on the base device. The
// cross-domain transfer is the whole value of this corpus and it was the hardest thing to reach.
//
// A brief re-indexes the same data by Zebra product type. It invents nothing: every case it
// points at is already a verified case on a THEME, and `pick` is validated against that theme's
// own case list, so a brief cannot cite evidence the theme does not hold.
//
// HONESTY RULES, carried over from everything V5 fixed:
//   · `baseline` is only filled in where it was actually checked on zebra.com and carries its
//     source. Where it was not checked it says so — `{ unchecked: true }` — rather than being
//     guessed. Recommending something Zebra already ships is the failure the baseline gate
//     exists to prevent, and inventing the baseline to avoid that is worse.
//   · `skip` says which themes do NOT apply to this product and why. A brief that found every
//     theme relevant would be doing no filtering and would be worth nothing.
//   · `firstTests` are questions, not features. Same rule as ZEBRA_PRIORITIES after §8.1: the
//     corpus can say what other industries did, never that Zebra should copy it.
const DESIGN_BRIEFS = [
  {
    id: "handheld",
    name: "Handheld computer",
    examples: "TC53 / TC58 · MC9400 · EDA-class",
    lead: "You are not short of physical controls. The open question is what each one is spent on, and who — besides the operator — can tell what the device is doing.",
    themes: [
      { id: "physical-controls-for-critical-actions",
        why: "Six remappable keys already. Every one is momentary, so none of them declares anything.",
        pick: ["Sigma fp2", "Ferrari Luce", "Kindle 2026 Family"] },
      { id: "feedback-addressed-to-a-reader",
        why: "Every cue a Zebra handheld gives faces the hand holding it. Nothing is aimed at anyone else.",
        pick: ["Ray-Ban Meta Audio", "Signode AMR Portfolio", "Panasonic TOUGHBOOK 34"] },
      { id: "accessories-make-a-work-platform",
        why: "Trigger Handle, Boot, hand strap and cradle all mount to one body that was never published as an interface.",
        pick: ["Sigma fp2", "adidas FREERIDER 2027", "OPPO Find X10 Series"] }
    ],
    skip: [
      { id: "form-follows-body-and-posture", why: "Relevant but thin here — the corpus is about worn products, and a handheld is set down. Use it for the wearable brief instead." },
      { id: "service-access-as-architecture", why: "Zebra already ships hot-swap, and the corpus's strongest case is a direct competitor doing the same thing. Nothing here is a lead. The rugged-tablet brief takes it further." }
    ],
    baseline: {
      ships: "Dual dedicated scan buttons, a dedicated PTT key and a remappable key map on TC53/TC58; six programmable keys doubled by the Blue modifier on VC8300-10; four programmable buttons on WS50; a gun-style Trigger Handle accessory.",
      source: "https://www.zebra.com/us/en/products/spec-sheets/mobile-computers/handheld/tc53-tc58.html"
    },
    firstTests: [
      "Which of your existing keys is spent on a MODE rather than a momentary action? On the evidence here, that is the one worth having.",
      "The Kindle question, and it is commercial not technical: is a control still worth keeping if it ships in an accessory rather than in the box?",
      "Can anyone other than the operator tell what the device is doing? If not, is that a problem in your deployment — or not one at all?"
    ]
  },
  {
    id: "wearable",
    name: "Wearable scanner",
    examples: "WS50 · RS5100 · HD4000 · wrist and ring form factors",
    lead: "The corpus is strongest here, and least applicable here. Eleven of thirteen wearable cases are consumer products worn by choice for an hour. Yours is worn under instruction for twelve.",
    themes: [
      { id: "form-follows-body-and-posture",
        why: "The one theme where load path is treated as architecture rather than as an ergonomics review at the end.",
        pick: ["XREAL 1 Pro+", "Logitech Zone Vibe Pro", "Meta VR Glasses"] },
      { id: "feedback-addressed-to-a-reader",
        why: "A wrist device is read at a glance, in whatever light the floor happens to have.",
        pick: ["Amazfit T-Rex Dual Solar", "XREAL 1 Pro+"] },
      { id: "physical-controls-for-critical-actions",
        why: "Gloves are the only working constraint anywhere in this corpus, and two cases are built around it.",
        pick: ["Antigravity A1 Follow Me Bundle", "Panasonic TOUGHBOOK 34"] }
    ],
    skip: [
      { id: "accessories-make-a-work-platform", why: "A wearable is itself the accessory. Nothing in the corpus speaks to mounting things onto one." },
      { id: "service-access-as-architecture", why: "No wearable case in the corpus designs its own service access; adidas is the closest and it is a shoe." }
    ],
    baseline: { unchecked: true },
    firstTests: [
      "Does your wrist mount ask one part to carry the load AND be the thing that touches skin? Logitech splits them so each can be tuned separately.",
      "Run the geometry-beats-weight claim properly: same mass, different load paths, measured at hour eight rather than at fitting.",
      "Are your state cues readable in the lighting your workers actually stand in? Amazfit is the only case here that treats the environment as part of the spec."
    ]
  },
  {
    id: "fixed-scanning",
    name: "Fixed scanning & machine vision",
    examples: "FS40 / FS70 / FS80 · CV60 / CV70 · VS40 / VS70",
    lead: "These sit in shared workspaces with no operator standing at them. That makes the bystander the primary reader — the one group Zebra's feedback has never been aimed at.",
    themes: [
      { id: "feedback-addressed-to-a-reader",
        why: "The strongest theme in the corpus, and its bystander half is exactly this situation.",
        pick: ["Ring 2026 Camera Family", "Ray-Ban Meta Audio", "Signode AMR Portfolio"] },
      { id: "service-access-as-architecture",
        why: "A fixed install is serviced in place, on a ladder, in the orientation it was mounted in.",
        pick: ["Ring 2026 Camera Family", "Logitech Rally Bar 2"] }
    ],
    skip: [
      { id: "form-follows-body-and-posture", why: "Nothing here is worn or held." },
      { id: "physical-controls-for-critical-actions", why: "There is no operator at the device to press anything." },
      { id: "accessories-make-a-work-platform", why: "Mounting matters, but as service access — covered by the second theme above." }
    ],
    baseline: {
      ships: "DS3600 LEDs wrap the housing so they read from any position, plus beeper and vibration; CS60 adds a good-decode LED, adjustable tone, haptics and a Direct Decode Indicator projected onto the barcode itself; FS40 carries 360° decode-status lights.",
      source: "https://www.zebra.com/us/en/products/spec-sheets/scanners/ultra-rugged-scanners/ds36x8-hp.html"
    },
    firstTests: [
      "All of that shipped feedback answers “did my scan work”. None of it answers “is this thing capturing me”. Who is actually in frame, and for how much of the shift?",
      "Is this already handled by site signage or regional notice rules? If so the product cue is redundant and the real work is elsewhere.",
      "Ring moulds the boundary rather than lighting it. Could a sensing envelope be indicated structurally, so it cannot be switched off in firmware?"
    ]
  },
  {
    id: "vehicle-mount",
    name: "Vehicle-mount computer",
    examples: "VC8300 · forklift and yard-truck installations",
    lead: "This is the one Zebra product with a direct industry analogue — the corpus contains fifteen vehicle cabins arguing about exactly which control survives a screen.",
    themes: [
      { id: "physical-controls-for-critical-actions",
        why: "Six automotive cases, including the clearest statement in the corpus: analogue cues kept after the mechanical linkage was removed.",
        pick: ["Alfa Romeo Cuorerosso", "Ferrari Luce", "Tesla Model Y"] },
      { id: "accessories-make-a-work-platform",
        why: "One mount language across truck, forklift and van is the same problem Toyota solved across five body sizes.",
        pick: ["Toyota Snowhunter Concept Family", "Panasonic TOUGHBOOK 34"] },
      { id: "feedback-addressed-to-a-reader",
        why: "A driver reads state without looking away from where the vehicle is going.",
        pick: ["Tesla Roadster", "Ferrari F80"] }
    ],
    skip: [
      { id: "form-follows-body-and-posture", why: "Nothing is worn; the mount carries the mass." },
      { id: "service-access-as-architecture", why: "Relevant to the cradle, not to the terminal — and the corpus adds nothing beyond what rugged already does." }
    ],
    baseline: { unchecked: true, note: "VC8300's six programmable keys and its blue application-programmable LED are documented under the handheld brief; the mounting and cradle range was not checked for V5." },
    firstTests: [
      "Alfa kept the analogue cues after removing the steering linkage. Which VC8300 control is the one a driver must find without looking — and is it shaped differently from its neighbours?",
      "Could one mounting and cradle language hold across truck, forklift and van, the way Toyota held one cargo and access interface across five vehicle sizes?",
      "Is critical state in the driver's existing sightline, or does reading it require looking away?"
    ]
  },
  {
    id: "rugged-tablet",
    name: "Rugged tablet",
    examples: "ET40 / ET45 · ET60 / ET65 · L10",
    lead: "The closest direct competitor in the corpus is here — TOUGHBOOK 34 — and it is the only case that treats a battery swap as a state the workflow passes through rather than as maintenance.",
    themes: [
      { id: "service-access-as-architecture",
        why: "Mid-shift swaps, cleaning and port protection are the whole argument, and a direct competitor is one of the cases.",
        pick: ["Panasonic TOUGHBOOK 34", "Logitech Rally Bar 2", "Ring 2026 Camera Family"] },
      { id: "physical-controls-for-critical-actions",
        why: "Glove operation treated as the primary input case, not as an accommodation added afterwards.",
        pick: ["Panasonic TOUGHBOOK 34", "Apple iPad mini and MacBook Pro"] },
      { id: "accessories-make-a-work-platform",
        why: "Keyboards, straps, docks and readers all attach to the same chassis.",
        pick: ["Amazon Alexa Tablets", "Panasonic TOUGHBOOK 34"] }
    ],
    skip: [
      { id: "feedback-addressed-to-a-reader", why: "A tablet's screen is already the feedback channel; the corpus adds little a display cannot do." },
      { id: "form-follows-body-and-posture", why: "Held rather than worn, so the load-path cases do not transfer. The one that does — a keyboard turning a tablet into a different working posture — is on the mobile domain page." }
    ],
    baseline: { unchecked: true },
    firstTests: [
      "Time a shift-change battery swap in the real posture — gloved, on a strap, in a cold store — not at a desk. Does the current access path survive it?",
      "Ring put serviceability in the BRACKET rather than the body. Could your cradle carry service access the tablet currently has to?",
      "Before acting on any of this: check whether Honeywell and Datalogic already do the same. If they do, this is category convergence, not a lead."
    ]
  },
  {
    id: "kiosk",
    name: "Self-service kiosk",
    examples: "CC6000 · customer-facing terminals",
    lead: "The only Zebra product whose primary user is untrained, unsupervised and did not choose to be there. Two cases in the corpus are about exactly that reader.",
    themes: [
      { id: "feedback-addressed-to-a-reader",
        why: "A shared device has to declare whose session is live, and be readable from outside before anyone commits to walking up.",
        pick: ["Apple HomeView", "Logitech Rally System 2 Pro", "Ring 2026 Camera Family"] },
      { id: "physical-controls-for-critical-actions",
        why: "For an untrained user the argument is legibility of the action, not speed of access.",
        pick: ["Citroën 2 CV Concept", "instax mini Evo 2"] }
    ],
    skip: [
      { id: "form-follows-body-and-posture", why: "Fixed installation, nothing worn or carried." },
      { id: "accessories-make-a-work-platform", why: "Configured once at install; the corpus is about accessories swapped during use." },
      { id: "service-access-as-architecture", why: "Genuinely relevant, but no kiosk-scale case exists in this corpus. Borrow from the rugged-tablet brief instead." }
    ],
    baseline: { unchecked: true },
    firstTests: [
      "Can someone tell what the kiosk is doing — and whether it is theirs to use — before they walk up to it? Logitech makes that readable from outside the room.",
      "instax puts a deliberate preview in front of an irreversible act. What can a customer do at your kiosk that cannot be undone, and what sits in front of it?",
      "If the kiosk has a camera, the Ring question applies with no operator present at all to explain it."
    ]
  }
];

// V4 TEST — visual/material/form-language trends, as distinct from TOP_SIGNALS above (which are
// interaction-mechanism trends: what a product DOES). Deliberately kept to only the entries with
// genuine 2+-report evidence of the same visual pattern — a smaller, honest pool rather than
// stretching mechanism trends to also count as "aesthetic."
// NEWNESS TEST — every claim here (and in TOP_SIGNALS) has to be something that would have been
// wrong or unsayable three years ago. A pattern that was already industry practice is background
// knowledge, not a trend. "Light as Identity" was cut under this test: engineered light signatures
// have carried brand recognition since Audi's DRL era, so this period's cars do not make it news.
// What IS new is light being specified as a state channel — that moved to TOP_SIGNALS instead.
// `images` is one mechanism shot per evidence product, in the same order as `evidence`, harvested
// from the body of each cited report rather than its cover hero — so the gallery actually shows
// the aesthetic move being claimed (a light signature, an exposed service point) instead of three
// product beauty shots. `mediaRatio` is the tile aspect for that trend's gallery, set to whatever
// its source photos natively are, so the grid crops as little as possible.
//
// TITLE AND STATEMENT FORM — the newness test above must not leak into the wording. It is run as
// "what was true before, what is true now", and for a while all three entries simply transcribed
// both halves, so every title read "A, Not B" and every statement was a passive progressive with
// a contrast clause bolted on the end. Three of three identical made the section look generated
// and flattened the differences between the claims. Rewritten 2026-11-02 so each entry has its
// own sentence shape; only "Seams Are Drawn Now, Not Erased" keeps the contrast title, because
// there the reversal of the seamless era IS the claim rather than a framing device. For future
// entries: write the test in the comment, write the trend in the copy.
const AESTHETIC_TRENDS = [
  // ===== W45 ENTRY REMOVED 2026-11-10 — "The Finish Is Written Down". It rested on Yangwang
  // Altior's published piece and iteration counts and on motorola's PANTONE-named weave. The
  // Altior report is not in the replacement W45 edition at all, and the replacement motorola
  // report contains no colour standard, weave or certification figures. With neither case left
  // the claim is deleted rather than reworded, and its four images go with it.
  {
    // Newness test: three years ago product colour was overwhelmingly mood and SKU
    // differentiation. In this period's corpus colour is repeatedly given a *referent* —
    // it names a zone, an operator, a safety state or a cable's job.
    keyword: "Every Colour Points at Something",
    statement: "Pick a colour on any of these products and it names something: a zone, an operator, a safety state, a cable's job.",
    // EVIDENCE FIX 2026-11-04 (V5) — "Teenage Engineering codes cables by function" removed, and
    // EP-35 dropped from `evidence`. "Color-code cables by function" is one of that report's four
    // What-Zebra-Can-Apply cards, so it was a suggestion to Zebra being quoted as something TE
    // ships. The remaining five cases are all observed in analytical sections.
    // MERGED 2026-11-16 (W46) — Polestar Formula 2030 added. Both of its colour statements are
    // analytical: "A quiet weave carries the accent" (a measured yellow on a pale woven surface,
    // marking a functional zone without a bright colour field) and, on the steering wheel, "the
    // visible yellow detail is an orientation cue". Same referent logic this entry already names.
    // NOT added to "Seams Are Drawn Now, Not Erased": Apollo 2 does draw a dark joint mechanism
    // against white protective panels, but the report's reason is reading moving parts apart from
    // fixed ones, not that the part behind the boundary comes off. Different claim, left out.
    detail: "Renault colour-codes cabin zones; Ferrari F80 marks the primary operator's seat. Signode makes AMR colour a configurable safety signal, Antigravity leaves the watch one colour cue, and Polestar spends a single measured yellow on the zone a hand reaches for. Rivian sets a Navi Blue accent on the D2's mirror region, which its report reads as marking the autonomy-specific zone.",
    evidence: ["Renault E-Space Concept", "Ferrari F80", "Signode AMR Portfolio", "Antigravity A1 Follow Me Bundle", "Kindle 2026 Family", "Polestar Formula 2030", "Rivian D2"],
    mediaRatio: "16/9",
    // NO POLESTAR IMAGE, deliberately — added 2026-11-16, removed the same day. The frame that
    // carries this claim ("A quiet weave carries the accent", 28-d) is 960×1704 and the other
    // one that could ("Hands keep a direct control surface", 08-d) is 640×1136. Both portrait.
    // `.aes-media` is `align-self:stretch` inside a flex row and the tiles take their height
    // from the row, so one portrait source drove this feature's row to 804px against the ~440px
    // of its neighbours: four 224×399 tiles, a stretched text column and a void under the copy.
    // The landscape Polestar frames do not show the accent — 12-d is the harness, not "the zone
    // a hand reaches for" — so substituting one would illustrate a different claim. Polestar
    // stays in `evidence` and in `detail`; the gallery keeps the four shots that do show their
    // own claim. aesMedia() caps at 4 anyway, so adding a fifth only displaced Kindle.
    // Rule for next time: check the natural aspect of a gallery image before adding it. The
    // masthead note at the end of this file says the same thing about a different slot.
    images: [
      // Ferrari F80 · "Color can identify the primary operator"
      "https://www.topgear.com/sites/default/files/2025/07/12-Ferrari-F80-review-2025.jpg",
      // Signode AMR Portfolio · "Yellow stripes mark the no-go zone" — the forklift shot from
      // "Color becomes a configurable safety signal" reads as a generic warehouse; this one
      // actually shows the colour doing the signalling.
      "https://www.signode.com/Signode/media/Signode/Automation/Robotic-Palletizing.png",
      // Renault E-Space Concept · "Make color a spatial organizer". Antigravity's "One Glance,
      // One Color Cue" shot is a white-background cutout and the cue isn't visible in it.
      "https://media.renault.com/wp-content/uploads/2026/10/59531bf1bcdb47e91296d29530efd5a5-l.jpg.webp",
      // Rivian D2 · "A shared cabin distributes c…" blue mirror cap with black camera windows
      // (W50, 2026-12-19). Replaces the Kindle 2026 Family frame ("Color is used where content
      // benefits"): the Rivian frame shows the claimed referent directly — the accent colour
      // sitting on the autonomy-specific mirror region — which the Kindle frame did not. Kindle
      // stays in `evidence`. 1920×1278 landscape, so the 16/9 tile does not stretch the row.
      "https://media.rivian.com/image/upload/w_1920,f_auto,q_auto,c_lfill/papyrus/stories/D2/261207_JEFF-OGDEN_AI-DAY-UBER-D2_L1040187-FINAL_yvruqf"
    ]
  },
  {
    // REPLACED "The Edge Carries What the Face Lost" (2026-10-30). That entry failed on every
    // count: side buttons, side ports and sidewall branding are where those things have always
    // lived, a full-width luminous tail band is the trope Hyundai's design chief has called
    // played out, and the five cited products shared only a geometric location — not a driver.
    // It also readmitted the light-as-identity claim this file says it cut (see note above).
    //
    // NEWNESS TEST — for two decades the premium cue was the absence of a seam: unibody, flush
    // glass, body-coloured bumpers, glued assemblies. Drawing the component boundary ON is the
    // reversal, and it would have read as a cost compromise three years ago.
    //
    // BASELINE — what already forces parts to separate, so we don't claim credit for compliance:
    //   · ESPR (EU) 2024/1781 — Art.5 names ease of disassembly, Art.7 requires disassembly
    //     information, Recital 30 a repairability score.
    //   · Right to Repair Directive (EU) 2024/1799 — adopted 13 Jun 2024, APPLIES 31 Jul 2026.
    //   · Battery Regulation (EU) 2023/1542 Art.11 — end-user-removable portable batteries
    //     from 18 Feb 2027.
    // None of the three requires the boundary to be VISIBLE. A hidden screw and a PDF manual is
    // full compliance. So regulation explains why parts must come apart; it does not explain why
    // Citroën styles the separation onto the exterior of a concept car or why Logitech publishes
    // the teardown as a selling point. That voluntary move past compliance is the actual trend —
    // the same shape of argument as Euro NCAP mandating five physical controls but not drive mode.
    //
    // COUNTER-EVIDENCE — the falsifier, from this same period's corpus: OPPO's Find X10 Pro Max
    // puts a deliberate, prominent seam between velvet-etched and smooth glass with nothing
    // serviceable behind it, and the Galaxy Tab's "orderly accessory seams" are alignment
    // aesthetics. A visible seam is not automatically a repair seam; the claim only holds where
    // the brand also publishes what comes off.
    //
    // EVIDENCE INDEPENDENCE — weaker than the count suggests: Citroën and FIAT are both
    // Stellantis and both from the same Mondial reveal, and two entries are Logitech. Four
    // independent corporate sources, not six. TOUGHBOOK 34 is the softest datapoint, since a
    // defined service bay is category baseline for rugged, not a change.
    // EVIDENCE FIX 2026-11-04 (V5), two separate problems in one sentence:
    //   · "Logitech publishes Zone Vibe Pro's spare parts" — "Serviceability appears in the parts
    //     story" is an apply card in that report, not something Logitech was observed doing. The
    //     product stays in `evidence` for its visible split lines, but the spare-parts claim goes.
    //   · "Brands spent two decades hiding the joins" — nothing in the corpus measures two decades
    //     of anything. The reversal is real and is argued properly in the newness note above; the
    //     invented interval was doing the persuading, so it is replaced with the baseline the file
    //     can actually defend.
    keyword: "Seams Are Drawn Now, Not Erased",
    statement: "The premium cue used to be the absence of a seam. Now the component boundary is styled back onto the outside, because the part behind it is meant to come off.",
    detail: "Citroën gives the 2 CV's bumper its own visible border and FIAT's spoiler declares where it reconfigures; Logitech draws Rally Bar 2's split lines on the outside; adidas marks the wear zones with finish changes.",
    evidence: ["Citroën 2 CV Concept", "Logitech Rally Bar 2", "Logitech Zone Vibe Pro", "adidas FREERIDER 2027", "Panasonic TOUGHBOOK 34", "FIAT Multiplay"],
    mediaRatio: "16/9",
    images: [
      // Citroën 2 CV Concept · "The bumper announces its separate job" — the boundary is the
      // subject of the photo, which is what the replaced entry's tiles never managed.
      "https://i0.wp.com/lenouvelautomobiliste.fr/wp-content/uploads/2026/10/Citroen-2CV-concept-Le-Nouvel-automobiliste-thibaut-dumoulin-30.jpg?resize=1024%2C683&ssl=1",
      // Logitech Rally Bar 2 · the intact bar above its own separated parts. Logitech's alt text
      // states the intent outright: parts "easily separated and sorted by e-waste recyclers".
      "https://resource.logitech.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/rally-bar-2/rally-bar2-video-bar-designed-grind-desktop.jpg?v=1",
      // Logitech Zone Vibe Pro · "Serviceability appears in the parts story" — pads, strap and
      // battery shown as separate parts, not a sealed product shot.
      "https://resource.logitech.com/w_389,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro-b2b/b2b-zone-vibe-pro-recycle-materials.jpg?v=1",
      // adidas FREERIDER 2027 · "Let finish changes explain the structure". Chosen over the
      // outsole and heel shots, which are white-on-white at tile size (hero background rule).
      "https://bikepacking.com/wp-content/uploads/2026/09/2026-adidas-freerider_5.jpg"
    ]
  },
  {
    // Newness test: a product's outline has been treated as fixed brand property for as long as
    // industrial design has had brands — you recognise the shape, that is the point. What is new
    // here is the outline being spent as a *readable variable*: the silhouette changes with the
    // working mode, so the shape reports state instead of identity. Distinct from "Seams Are
    // Drawn Now" above, which is about boundaries between parts that stay put.
    //
    // EVIDENCE INDEPENDENCE — three independent makers (Turtle Beach, Apple, Apple). Weaker than
    // it looks: two of the three are Apple products, and the iPhone Duo is a W39 carry-over
    // rather than this period's evidence. Held at three rather than padded.
    // EVIDENCE FIX 2026-11-04 (V5) — Apple iPad mini and MacBook Pro removed. The claim here is
    // that ONE product's outline changes to report its live mode. Apple's case was an iPad and a
    // MacBook: two different products that happen to accept the same input. A difference between
    // two SKUs is not one object reconfiguring, and treating it as such is exactly the substitution
    // the review doc §10.3 forbids. Its image went with it.
    //
    // This leaves two cases, which is the floor for a trend rather than a comfortable margin — and
    // one of them (iPhone Duo) is a W39 carry-over, so this period contributes a single new case.
    // Held at two rather than padded back to three; if nothing joins it next period it should drop
    // to OBSERVATIONS.
    keyword: "The Signature Shape Stopped Being Fixed",
    statement: "The outline a brand once held fixed as its signature is now spent on telling you which working mode is live.",
    detail: "Turtle Beach's stick modules flip over bodily, so the controller's outline — not a light or a label — tells you which thumb-input mode is live. The iPhone Duo's hinge turns a fold into its own standing posture.",
    evidence: ["Turtle Beach Stealth Flip Wireless Controller", "iPhone Duo"],
    mediaRatio: "16/9",
    images: [
      // Turtle Beach · "Read two modes" — both module orientations in one frame, which is the
      // claim itself. Chosen over "Two thumb surfaces", which shows only one state.
      "https://cdn.shopify.com/s/files/1/0556/5795/5430/files/9_Stealth_Flip_Wireless_Controller_2400x1350_cfc14314-2ab5-4864-bdf5-b64cce9b651b.png?v=1788979376",
      // iPhone Duo · the hinge holding its own standing angle, already cited by the mobile
      // domain trend "Hinge Becomes a Self-Standing Mode".
      "https://cdn.mos.cms.futurecdn.net/BWjEcLrmjEaRDGw4enTc6P.jpg"
    ]
  },
  {
    // ADDED 2026-11-04 (V5), answering review doc §6.4. The three entries above all resolved into
    // a state declaration — colour names a state, the seam declares removability, the silhouette
    // reports the mode — and §6.4 asks for aesthetic analysis that does not collapse every item
    // into "this tells you something": volume and proportion, soft-to-hard transitions, technical
    // versus contact zones, part lines, gloss and texture contrast. This entry is about material
    // and where it is spent. Nothing here declares a state.
    //
    // NEWNESS TEST — premium material used to be distributed by VISIBILITY: the surfaces a buyer
    // looks at in a showroom got the good finish, which is why cars had soft-touch dashboards
    // nobody leans on. What these products do instead is allocate it by CONTACT, and the two no
    // longer coincide — adidas spends it on a sole, and Logitech puts its one soft band on a
    // structure built to be the opposite of soft. A showroom-driven CMF strategy would not
    // produce either.
    //
    // EVIDENCE CHANGE 2026-11-08 — the Red Bull RB22 case is gone with its report. It was the
    // sharpest illustration here (a finished contact edge inside a car almost nobody sees the
    // inside of, so there is no showroom justification for it at all), and losing it costs this
    // entry its cleanest proof that visibility and contact have come apart. The claim still
    // stands on five reports; it is stated less vividly than it was.
    //
    // EVIDENCE INDEPENDENCE — five reports but four independent sources: Alfa Romeo and Peugeot
    // are two Stellantis marques from one Mondial press day. Read it as four.
    keyword: "Material Is Spent Where the Body Lands",
    statement: "The soft, the warm and the finely textured are being concentrated on the few square inches a person actually touches, and withheld everywhere else — so the surface map now follows the body rather than the sightline.",
    detail: "Alfa Romeo concentrates its tactile richness at the points of contact and leaves the rest machined. Peugeot keeps soft and machined materials visibly distinct rather than blending them. Tesla reserves its premium expression for where the body meets the cabin. Logitech carries a soft band on a structure that is deliberately not soft, and adidas separates how a surface feels from what it has to do mechanically.",
    evidence: ["Alfa Romeo Cuorerosso", "Peugeot RCZ Vision", "Tesla Model Y", "Logitech Zone Vibe Pro", "adidas FREERIDER 2027"],
    mediaRatio: "16/9",
    images: [
      // Alfa Romeo Cuorerosso · "Tactile richness is concentrated where bodies touch"
      "https://images.autoexpress.co.uk/autoexpress/2026/10/Alfa%20Romeo%20Cuorerosso-21.jpg?w=1260&h=710&fit=crop&q=75&auto=format%2Ccompress&dpr=1",
      // Tesla Model Y · "MY_Interior_Front_02", from the Tesla report's own image set. Promoted
      // into the grid on 2026-11-08 to fill the slot the withdrawn Red Bull shot left. It is the
      // weaker picture and the note below says why — a wide interior view in which the contact
      // zone is present but is not the subject. Kept because four filled cells read better than
      // three, not because it illustrates the claim as well as the shot it replaces.
      "https://www.topgear.com/sites/default/files/2025/01/MY_Interior_Front_02.jpg",
      // Logitech Zone Vibe Pro · "Structure carries a soft contact band" — the soft/hard split is
      // visible as two separate parts in one frame.
      "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-lifestyle-gallery-4.jpg",
      // adidas FREERIDER 2027 · "Separate texture from material performance" — the sole, where
      // feel and mechanical function are explicitly not the same specification.
      "https://www.bikeradar.com/resources/content/32337f2f-7841-4ef6-a233-d1f001580530/fbf3ce62-f438-47b2-a2d5-fbfff07117af/c8c01305-1589-4ac9-b9ab-f5d81c7307cf/adidas-Freerider-Pro-sole-scaled.jpg?preview=false&platform=WEB&deviceId=62acf397-4952-4f26-966e-a704cf065c37"
      // FIAT's "Multiplay-10" is the one cited shot still not used: a wide interior view where
      // the contact zone is present but not the subject, and four images is the grid cap.
    ]
  }
];

// Per-domain trend breakdowns — these feed the "Trending Keywords" cloud and each
// domain card's trend count. Distinct from TOP_SIGNALS, which are cross-domain synthesis.
const DOMAIN_TRENDS = {
  automotive: [
    // ===== W45 2026-11-10. "Deleting a Part Reopens the Layout" was removed when the W45 edition
    // was replaced: it rested on the Honda V3R 900, which is not in the new edition, and on the
    // clutch lever and gear pedal being deleted, which the replacement Yamaha report does not say.
    { keyword: "Settings Follow the Person, Not the Seat", statement: "A position is stored as a named situation that travels with the passenger to the next journey, instead of an adjustment lost when they leave the seat.", application: "Carry a worker's handedness, grip and trigger sensitivity between shared Zebra devices the way language, display and sound already travel, so a shift change does not restart the setup.", evidence: ["Singapore Airlines Next-Generation Cabins"] },
    // MERGED 2026-11-10 — Yamaha RW700 EXPLORE added rather than opening a separate W45 entry: its own
    // takeaway is "make mode changes physical and unmistakable", which is this claim, not a new one.
    // HEADLINE SHORTENED 2026-11-16 — 32 combined words against a recomputed homepage ceiling of
    // 27 (§7.7). Claim unchanged; the dropped qualifier is still carried by `application`.
    { keyword: "The Dial That Declares Drive Mode", statement: "The control that survives a screen-first cabin is the one that declares which mode is active, not the convenient one.", application: "Give vehicle-mounted computers and cradles one distinctly shaped physical control that states the device's operating mode, rather than a touch target that has to be woken and read before the mode is known.", // EVIDENCE FIX 2026-11-04 (V5) — Jetta M6 removed here for the same reason as in the top signal
    // of the same name: the report's only dial is an apply card, and it is about the most-used
    // function rather than the drive mode.
    // MERGED 2026-11-16 (W46) — Polestar Formula 2030 added, not given its own entry. Its
    // analytical card "The tunnel concentrates mode choice" states exactly this claim: the mode
    // shifter is distinguished from the functions beside it, and Polestar connects that one
    // selection to screen, seat, steering position and steering feel. Polestar's eight
    // exchangeable console controls are the same argument about where mode lives.
    evidence: ["Ferrari Luce", "Tesla Model Y", "Ferrari F80", "Yamaha RW700 EXPLORE", "Polestar Formula 2030"], heroOverride: "https://images.autoexpress.co.uk/autoexpress/2026/10/Alfa%20Romeo%20Cuorerosso-25.jpg" },
    // ===== W46 2026-11-16. Single report. Not merged into "Viewing Zone Split From Reaching
    // Zone" above: that entry separates where information is shown from where it is touched.
    // This one is about the screen's own contents being swapped as a set, which is a different
    // decision and happens on one surface.
    { keyword: "The Display Swaps Cards, Not Sizes", statement: "Instead of a larger screen, the driver display switches between named information sets, making priority itself a mode choice.", application: "Let a Zebra screen swap to a named, task-specific layout rather than growing to fit every field, and require each layout to keep the critical status visible and say where the information it dropped has gone.", evidence: ["Polestar Formula 2030"], heroOverride: "https://www.polestar.com/dato-assets/94392/1794219140-polestar-formula2030-22-d.png?fm=webp&only-imgix=true&fit=min&q=80&w=1000" },
    // REMOVED 2026-11-04 (V5) — "Light Reports State". It rested on exactly two cases and neither
    // survived the audit recorded on the OBSERVATIONS entry: Tesla's "tie light cues to state" is
    // an apply card, and Alpine's illuminated wordmark is the recognition signature this trend
    // claimed to be moving away from. With both gone there is no evidence left, so the trend is
    // deleted rather than reworded. The automotive page now shows one fewer trend; that is the
    // correct count, not a gap to fill.
    // EVIDENCE CHANGE 2026-11-08 — Red Bull RB22 removed with its report. Both remaining cases
    // are Ferrari, so this is now a one-brand trend. It is kept rather than deleted because the
    // automotive list already carries single-report trends on the same footing (Snowhunter,
    // Jetta M6, Roadster) and the two evidence chips make the single brand plain on the card.
    // If no second marque shows up next period, this should be demoted, not restated.
    { keyword: "Moving Hardware Needs a State Model", statement: "Moving aerodynamic and body geometry is engineered as a stateful control system with declared locked, transitional and failed states — not a styling flourish.", application: "Define locked, transitional and failed states as explicitly as an active wing for auto-release dock latches and adjustable mounts.", evidence: ["Ferrari F80", "Ferrari Luce"], heroOverride: "https://www.topgear.com/sites/default/files/2025/07/6-Ferrari-F80-review-2025.jpg" },
    { keyword: "Control Authority Reaches the Second Row", statement: "Non-primary occupants are being given real control surfaces rather than more space — role is now expressed as authority over the system.", application: "In multi-operator vehicle computing, assign actual control authority per role (driver versus dock worker) instead of giving the second role a read-only screen.", // EVIDENCE FIX 2026-11-04 (V5) — Red Bull RB22 removed. The RB22 is a single-seat F1 car: it has
    // no second row and no passenger, so it cannot evidence a claim about non-primary occupants
    // getting control surfaces. The report's analytical text is about the occupied zone and the
    // surrounding team, which was close enough in wording to pass unnoticed and is not the same
    // claim. Ferrari Luce, F80 and Model Y all genuinely describe passenger-side controls.
    evidence: ["Ferrari Luce", "Ferrari F80", "Tesla Model Y"] },
    { keyword: "One Equipment Language Across a Vehicle Range", statement: "A single equipment grammar — cargo, protection, access — is carried unchanged across five vehicle sizes, rather than restyled for each platform.", application: "Specify one mounting, cargo and protection language for Zebra's vehicle-mount range and hold it across truck, forklift and van installations, so a technician trained on one cab can service another without relearning where anything is.", evidence: ["Toyota Snowhunter Concept Family"], heroOverride: "https://i0.wp.com/gearheaddaily.com/wp-content/uploads/2026/10/toyota-snowhunter-concept-sema-2026-tundra-tacoma-4runner-gallery-43.jpg" },
    { keyword: "Declared Service Boundaries", statement: "Concepts make repair and reconfiguration boundaries visible on the body, instead of hiding every seam inside one shell.", application: "Give rugged handhelds and vehicle-mounted computers a visibly distinct, independently replaceable impact boundary, separate from a legible accessory-reconfiguration boundary, so a technician can read repair scope versus reconfiguration scope directly from the housing without full teardown. Toyota's Snowhunter extends the same logic to a dirty/clean zone split a gloved hand can read in bad weather.", evidence: ["Citroën 2 CV Concept", "FIAT Multiplay", "Toyota Snowhunter Concept Family"], heroOverride: "https://i0.wp.com/lenouvelautomobiliste.fr/wp-content/uploads/2026/10/Citroen-2CV-concept-Le-Nouvel-automobiliste-thibaut-dumoulin-30.jpg?resize=1024%2C683&ssl=1" },
    { keyword: "Viewing Zone Split From Reaching Zone", statement: "Where information is displayed is being separated from where it is touched, instead of assuming one screen serves both jobs.", application: "On vehicle mounts, put the readable display where the eyes already go and the controls where the hand already rests — as screens grow, these stop being the same surface.", evidence: ["Renault E-Space Concept", "Tesla Model Y"], heroOverride: "https://media.renault.com/wp-content/uploads/2026/10/29e955b0a637d2219c0fb074df072df8-l.jpg.webp" },
    { keyword: "Concealed Active Systems Need Unmistakable State", statement: "Hiding complex, active or high-energy hardware behind a calm shell raises the bar for making that hardware's real state obvious before and during activation.", application: "Any concealed sensor, emitter or high-energy accessory on Zebra hardware needs an explicit arm, active and fault signal, with decorative lighting kept visually distinct from a genuine warning.", evidence: ["Tesla Roadster"], heroOverride: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Roadster-04-World-Desktop.jpg" },
    { keyword: "Price Tiers Gated by Software, Not Shell", statement: "An entire trim range now shares one shell, with the tier boundary drawn in software and compute instead of in sheet metal.", application: "Keep one chassis visually and mechanically consistent across Zebra product tiers, gating capability by software and compute rather than redesigning the housing per tier.", evidence: ["Jetta M6"], heroOverride: "https://cnevpost.com/wp-content/uploads/2026/10/2026102210152997.jpg" }
  ],
  ai: [
    // ===== W45 2026-11-10. "Limits Published as Conditions" was removed when the W45 edition was
    // replaced; its successor moved to `robotics` on 2026-11-10 with the DJI Matrice 5T report,
    // after the domain rule was settled as "which product is the subject" rather than "what the
    // report argues". The ai domain therefore carries no W45 case.
    // MERGED 2026-11-16 (W46) — Samsung Intelligent Eyewear added. Cited from "Controls sit along
    // the arm" (an outward LED signals image capture, stated as Samsung's spec) and "Bold frames
    // expose hardware" (the form shows the equipment instead of disguising it as a wire frame).
    // Not a new entry: this is the same mechanism the trend already names.
    { keyword: "Visible Sensing State, Physical Not Just Software", statement: "Sensing and recording state must be unmistakable, confirmed by a physical cue, not software.", application: "Give mute, listening and capture states the same physical, bystander-legible treatment — a lens cover, mechanical indicator or hardware cue — on any Zebra wearable or camera-equipped device with a mic or camera, so capture state reads without opening an app.", evidence: ["Ray-Ban Meta Audio", "Ray-Ban Meta (Gen 3)", "Ring 2026 Camera Family", "Samsung Intelligent Eyewear"],
      // HERO REPLACED 2026-11-17 — reported as showing no product at all, correctly. The filename is
      // why it was never caught: the old URL was Ray-Ban's own
      // `rbm-pdp-ho26-aperol-features-capture-cover-data.jpg`, which reads like a feature shot of the
      // capture cover and is in fact a fashion campaign frame — airport stairs, 1934×1000, the glasses
      // small and inside the top ~8% of the frame. Trend-card heroes are `object-fit:cover` into a wide
      // band, so the centre crop cut the head off and left a coat and a handbag illustrating a claim
      // about capture indicators. Replacement comes from this trend's OWN evidence (Ray-Ban Meta Gen 3
      // report, alt "Hand-held Aviator front corner camera and indicator"): the product fills the frame,
      // the camera and its indicator ARE the subject, and it survives a centre crop.
      // RULE: check a hero by rendering it at the card's real aspect and crop. Never trust the filename,
      // and never judge it from the full frame — the full frame is not what ships.
      // SECOND PASS, same day: the Ray-Ban Gen 3 close-up that first replaced the campaign frame was
      // itself wrong — the card two rows below ("One Head Shape Can't Be the Default") uses that same
      // product's report hero, so the ai page carried two large Ray-Ban banners, and ray-ban.com images
      // already appear 8× on that page. Fixing "no product visible" by reaching for the nearest product
      // shot created a duplicate instead. Now Ring 2026 Camera Family, Outdoor Cam 4K Plus on its wall
      // mount: the lens is the subject at banner size, the grey wall is in-context rather than a cutout,
      // and it is the only non-eyewear evidence this trend has — which is also the strongest case for the
      // claim, since Ring's boundary is moulded into the housing and cannot be switched off in software.
      // CHECK BOTH: the product must survive the 3.10 crop AND must not repeat a product already shown
      // on the same page.
      heroOverride: "https://images.ctfassets.net/a3peezndovsu/21WlG9DNAbYfaaTLorPWx1/c701abeeba83fefa062dc81d45916903/ring_outdoor_cam_4k_plus_battery_white_atf_1500x1500.jpg?w=1100&q=80" },
    { keyword: "Fit, Hinge & Service Parts", statement: "Fit and contact surfaces are being redesigned as a serviceable, swappable system rather than one fixed shape.", application: "Design swappable straps, pads and hinge adjustments as first-class service parts.", evidence: ["Meta VR Glasses", "Ray-Ban Meta (Gen 3)", "Ray-Ban Meta Audio"], heroOverride: "https://cdn.mos.cms.futurecdn.net/Si53kYKWYKYQfks8AVsZNA-1200-80.jpg" },
    { keyword: "Compute Moves Off the Primary Surface", statement: "Power and compute budgets are becoming an explicit, designed workflow state instead of a background spec.", application: "Offload battery and processing to a belt pack or cradle rather than the head- or hand-worn unit, and measure neck and wrist load across a full shift against a self-contained unit rather than at first fitting.", // EVIDENCE FIX 2026-11-04 (V5) — Sony ELF-MN1 removed. This trend is about moving compute off a
    // head- or hand-worn unit onto a tether. The ELF-MN1 is a fixed desk display whose own report
    // argues the opposite case: it delivers a spatial image "without a headset", "rather than
    // relying on a wearable headset". There is no primary surface for compute to move off. It
    // remains correctly cited under "The Tether Is Part of the Product", which is about the cable
    // being designed rather than hidden — a claim its single routed USB-C cord does support.
    evidence: ["Meta VR Glasses", "XREAL AURA", "PICO Space Pro"], heroOverride: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/ManinOffice_V2.width-1300.png" },
    // HEADLINE SHORTENED 2026-11-16 — was 32 combined words against a 27-word ceiling (§7.7).
    { keyword: "The Tether Is Specified, Not Hidden", statement: "The cable left when compute moves off the device is designed as a named, replaceable part rather than hidden.", application: "Make the most-flexed cable on any worn or tethered Zebra system a standard, user-replaceable stock line rather than a captive assembly, and publish the routing — then track replacements instead of warranty returns.", evidence: ["XREAL AURA", "Sony ELF-MN1", "Meta VR Glasses", "VITURE Luma Cyber Ultra"], heroOverride: "https://sony.scene7.com/is/image/sonyglobalsolutions/original_ELF-MN1_005?$jpMediumStaticMainImage$" },
    // HEADLINE SHORTENED 2026-11-16 — was 30 combined words against a 27-word ceiling (§7.7).
    { keyword: "One Head Shape Can't Be the Default", statement: "Fit variation is a product-line requirement, not an accessory size chart: one platform ships in several head-matched silhouettes.", application: "Ship head- and hand-worn Zebra devices as genuine fit variants off one platform, instead of one average size corrected with padding.", evidence: ["Ray-Ban Meta (Gen 3)", "Ray-Ban Meta Audio", "XREAL 1 Pro+", "Xiaomi AI Glasses Pro"],
      // heroOverride added 2026-12-19 (W50 sync). Without one the card auto-took the newest evidence
      // hero, Xiaomi's, which is a tight face crop with the vertical "Glasses Pro" wordmark burnt in at
      // the card's left edge and shows no fit variation. Ray-Ban Meta Gen 3 family frame: three
      // different silhouettes side by side, no text — shows the claim itself.
      heroOverride: "https://cdn.mos.cms.futurecdn.net/bgWhZvzPwysHgrFgsVrBKV.jpg" },
    { keyword: "Fit Is Part of Display Performance", statement: "For a worn display, fit adjustments are a calibration step, not a cosmetic afterthought.", application: "Document nose pad, temple and IPD-style fit adjustments as part of a wearable display's setup and validation process, and test text recognition after a full-shift wear trial, not just at first fitting.", evidence: ["XREAL 1 Pro+", "VITURE Luma Cyber Ultra"], heroOverride: "https://resource.xreal.com/www-xreal-com/images/hebe/hebe-scene-work-bg-desktop.webp" },
    // ===== W46 2026-11-16. Arlo alone, kept as a single-report entry rather than paired with
    // SwitchBot's removable battery: SwitchBot's power story is about upkeep after installation,
    // Arlo's is about capability decided at installation. Different claims, so not merged.
    { keyword: "The Power Path Decides What Gets Recorded", statement: "Which power architecture is chosen at installation, not which model is bought, decides what the device is able to capture afterwards.", application: "Where a Zebra device can be powered more than one way — vehicle-wired, cradled or on battery — state plainly which capabilities each path actually enables, and branch the setup flow at the first screen rather than after the mount is on the wall.", evidence: ["Arlo Video Doorbell (3rd Gen)"], heroOverride: "https://us.arlo.com/cdn/shop/files/Wired_Video_Doorbell_3rd_Gen_DTC_Desktop_easy_setup_2_2760x2684_ea691f76-6771-4734-85c8-a54ce03b9632_700x700.png?v=1790956857" },
    { keyword: "Redundant Capture Needs a Visible Confirmation", statement: "A backup recording path only earns trust when its state — present, charged, recording — is visible at the point where the operator is already holding the kit.", application: "Pair any Zebra field-audio or evidence-capture accessory with a local backup path and a small, glanceable display showing pairing, recording and remaining capacity at the component the worker is handling.", evidence: ["Sony ECM-W5"], heroOverride: "https://d1ncau8tqf99kp.cloudfront.net/PDP/DI/Accessories/ECM-W5/desktop/hero.jpg" }
  ],
  wearables: [
    // ===== W45 2026-11-10, rewritten to the replacement Aina report. The earlier wording ("the
    // worn unit proposes and waits") used approve/dismiss language that report does not use; what
    // it does describe is surfacing one relevant action at a time and keeping confirmation explicit.
    // HEADLINE SHORTENED 2026-11-16 — was 28 combined words against a 27-word ceiling (§7.7).
    { keyword: "One Action at a Time, Confirmed Explicitly", statement: "A worn unit narrows to the single action that matters now and keeps confirmation visible rather than implied.", application: "If an agent acts through Zebra worn hardware, surface one action at a time, keep an explicit confirmation state a gloved thumb can reach, and leave a clear route back to the primary handheld.", evidence: ["Aina Ring"] },
    { keyword: "Two Solar Surfaces, Two Charging Moments", statement: "Two solar collection surfaces split \"worn\" from \"set aside\" charging into two deliberately different moments.", application: "A dual-surface or dock-plus-body charging path can replace a single charging contact point.", evidence: ["Amazfit T-Rex Dual Solar"], heroOverride: "https://us.amazfit.com/cdn/shop/files/T-Rex_Dual_Solar__Lifestyle_2.jpg?v=1789715428&width=1500" },
    { keyword: "Power Scarcity as a Named Workflow State", statement: "Running low on power becomes a named workflow state, not a failure the product tries to hide.", application: "A defined \"recoverable minimum\" mode can preserve scan confirmation and location before a device goes fully dark.", evidence: ["Amazfit T-Rex Dual Solar"], heroOverride: "https://us.amazfit.com/cdn/shop/files/T-Rex_Dual_Solar__Lifestyle_3.jpg?v=1789715427&width=3840" },
    // HEADLINE SHORTENED 2026-11-16 — was 30 combined words against a 27-word ceiling (§7.7).
    { keyword: "The Pairing Dongle Is a Designed Part", statement: "The receiver that establishes a connection is a first-class part with its own state readout, not a bundled afterthought.", application: "Treat scanner and headset pairing hardware as a designed, losable, replaceable part that reports its own state, with a recovery path when pairing fails.", evidence: ["Logitech Zone Vibe Pro", "Sony ECM-W5"] },
    { keyword: "Gesture Control Keeps a Hardware Fallback", statement: "Wrist- and finger-worn gesture control ships alongside a manual hardware button as backup.", application: "Keep a hardware trigger as a gesture-independent fallback on wrist and ring scanners, verified under gloves and low light rather than assumed from a clean demo.", evidence: ["Antigravity A1 Follow Me Bundle"], heroOverride: "https://cdn.dronexl.co/wp-content/uploads/2026/10/antigravity-a1-follow-me-bundle-cyclist-watch-ring-remote.webp" }
  ],
  robotics: [
    // ===== Moved here from `ai` on 2026-11-10. The subject of the DJI report is an aircraft that
    // flies and decides for itself, which is the same kind of subject as Skydio's F10 — filing it
    // under sensing was classifying it by its argument rather than by what it is.
    { keyword: "Evidence Has to Survive the Handoff", statement: "An autonomous machine is judged on whether another person can act on what it brought back, not on how much it captured.", application: "For Zebra, make it visible which scan or capture is current, show where confidence is low, and let a worker pass a precise observation on without the next person rebuilding the scene.", evidence: ["DJI Matrice 5T"] },
    // RETITLED AND RE-SCOPED 2026-11-18, apply-card audit. The old title and the tail of the old
    // statement — "Made Legible at the Threshold" / "with authorization state visible at the point of
    // action" — came from ANYmal apply card 02, "Make authorization state legible". That is a
    // recommendation to Zebra, not an observed practice, and it had already been cut from
    // TOP_SIGNALS in V5 for exactly this reason (see the note near line 829); the fix was applied
    // there and never carried across to DOMAIN_TRENDS. None of the twelve analytical cards in that
    // report says anything about authorization state being visible to anyone.
    // What the analytical layer DOES support is the identity half: "Stairs extend inspection reach"
    // says in its body that "secured doors still require a separate identity and actuation layer",
    // and "A retrofit can enable passage" covers the dormakaba actuation that completes the chain.
    // So the claim keeps the credential and the retrofit, and drops the legibility it never earned.
    // The `application` is unchanged — asking for legible request/grant/deny states is a perfectly
    // good recommendation TO Zebra; it just cannot be reported as something the industry already does.
    { keyword: "Credentialed Access to Doors That Already Exist", statement: "Robots are being given a managed identity and an actuation layer so they can pass through secured doors that were already there.", application: "Give autonomous mobile robots the same managed, revocable digital identity to move through badge-controlled doors, gates and elevators, using consistent request/grant/deny/fallback states with a human-escalation path at every robot-operated threshold.", evidence: ["ANYmal Door Access"] },
    { keyword: "Zone-Matched Sensing", statement: "Contact and perceptual sensing resolution is matched to the zone, with fingertip precision only where it matters.", application: "Design scan-confirmation feedback like fingertip haptics — distinguishing a clean read, a low-confidence read and a required retry.", evidence: ["Sharpa D01 · W02 · AE01", "ANYmal Door Access"], heroOverride: "https://assets.newatlas.com/dims4/default/759d630/2147483647/strip/true/crop/6580x4387+0+0/resize/440x293!/format/webp/quality/90/?url=https%3A%2F%2Fnewatlas-brightspot.s3.ap-southeast-2.amazonaws.com%2Fed%2F34%2F5455155648f497dd65859aa60726%2Fanymal-robot-stairs-climbing.jpg" },
    { keyword: "Haptics Explain the Task", statement: "Haptic feedback is being designed to communicate a task state — success, uncertainty, retry — not just confirm contact happened.", application: "Design vibration patterns around task state, not a single undifferentiated buzz.", evidence: ["Sharpa D01 · W02 · AE01"], heroOverride: "https://assets.newatlas.com/dims4/default/268985a/2147483647/strip/true/crop/6720x4480+0+0/resize/440x293!/format/webp/quality/90/?url=https%3A%2F%2Fnewatlas-brightspot.s3.ap-southeast-2.amazonaws.com%2F10%2F18%2Ff9579f784980af62973fbece417b%2Fanymal-robot-going-to-inspection-mission.jpg" },
    // ===== W46 2026-11-16. NOT merged into "Fleet Status Stays Visible Without a Dashboard"
    // below. That entry is infrastructure-side — the dock or a shared light tells a worker which
    // unit is ready to take. This one is machine-side: an individual robot already in motion
    // beside someone says what it is doing right now. Different question, different hardware.
    { keyword: "Status Has a Fixed Place on the Body", statement: "Task and readiness get a permanent location on the machine itself, aimed at whoever stands beside it.", application: "Put a Zebra AMR's or mobile cart's current task, readiness and pause state on the vehicle in one fixed, consistent position, readable at standing distance, instead of only in the fleet console — and keep that position the same across robot classes so a worker does not have to learn where to look per machine.", evidence: ["Apptronik Apollo 2", "Ring Robotics"], heroOverride: "https://www.automate.org/userAssets/a3/contents/industry-insights/image/Apollo%202%20Wave.jpg" },
    // ===== W46 2026-11-16. Single report, kept as its own entry rather than folded into the
    // industrial "Battery Swap Is a Workflow State": that one is about the swap being a legible
    // moment in a shift, this is about which parts are declared replaceable at all.
    { keyword: "Wear Parts Declared as Separate Objects", statement: "Batteries and joints are presented as individually serviceable parts with their own access zones, rather than sealed inside one continuous body.", application: "Name the wear parts on Zebra robotics and vehicle hardware — battery, actuator, roller, contact — give each its own access route and inspection cue, and publish the replacement interval, so maintenance is planned rather than discovered when something stops.", evidence: ["Apptronik Apollo 2"], heroOverride: "https://cdn.prod.website-files.com/6a0dd86942776facbc2f6ba4/6a2b3ec6b5e641fabed19160_image._apollo2-battery.jpg" },
    { keyword: "Fleet Status Stays Visible Without a Dashboard", statement: "A fleet's status stays visible through the dock itself or a shared status light.", application: "Treat multi-unit charging and task handoff as one inspectable system, and standardize a status-light and label-zone language across every handoff point, so a worker can identify the ready unit and the correct scan point without a separate dashboard, regardless of which robot class is involved.", evidence: ["Skydio F10 Lightrunner", "Signode AMR Portfolio"], heroOverride: "https://cdn.sanity.io/images/mgxz50fq/production-v3-red/23a3e22ff89164157e2656ad3caf2c7a32603779-3954x4394.png?w=1200&fit=max&fm=jpg" }
  ],
  industrial: [
    { keyword: "Battery Swap Is a Workflow State", statement: "Maintenance actions like battery exchange are being designed as named, legible workflow states rather than interruptions to hide.", application: "Design hot-swap and charging transitions as explicit device states that both the worker and the fleet dashboard can read, instead of treating them as downtime.", evidence: ["Panasonic TOUGHBOOK 34", "Amazfit T-Rex Dual Solar"], heroOverride: "https://cdn.mos.cms.futurecdn.net/hf9RKAAe5rHK8Fy5sPFEkB-1200-80.jpg" },
    { keyword: "Modular + Unmistakable States", statement: "Durable core structure is separated from modular interface zones, with every attachment state made unmistakable.", application: "Define service bays with explicit access tools, and pair every dock/cradle state with a confirming visual or tactile cue.", evidence: ["Panasonic TOUGHBOOK 34"], heroOverride: "https://cdn.mos.cms.futurecdn.net/kdctSx98RhDrahrheLkZiB-1200-80.jpg" }
  ],
  consumer: [
    // ===== W45 ENTRY REMOVED 2026-11-10 — "Everything That Changed Sits on the Cable". Its only
    // evidence was the Sony MDR-3R, which is not in the replacement W45 edition. Consumer gains
    // nothing from this week rather than gaining a claim with no report behind it.
    // ===== W46 2026-11-16. "Fit Is Published Before the Purchase" added as its own entry; the
    // SwitchBot service claim is MERGED into the existing mount entry directly below rather than
    // fragmenting, because "charge without removing the motor" is the same mechanism Logitech's
    // serviceable mount already states — the frequent maintenance action is separated from
    // undoing the installation.
    { keyword: "Fit Is Published Before the Purchase", statement: "A retrofit publishes the clearances it needs as numbers, so the buyer can rule it out before anything is mounted.", application: "Publish the real mounting envelope for Zebra cradles, vehicle mounts and fixed scanners — clearance, rail or surface type, and what is explicitly out of scope — as checkable figures in the buying flow, so a site rules a part out at the desk instead of on a ladder.", evidence: ["SwitchBot Curtain Track 4"] },
    { keyword: "Service Access Designed Into the Mount", statement: "Fixed enterprise hardware is designed so its mount itself provides serviceable access.", application: "Give vehicle-mounted terminals and fixed scanners a controlled service swing or access panel, and measure maintenance time and reach from the actual mounting height. SwitchBot's battery module detaches while the motor stays on the rail, which is the same principle at domestic scale: the routine service action must not require undoing the installation.", evidence: ["Logitech Rally Bar 2", "SwitchBot Curtain Track 4"], heroOverride: "https://resource.logitech.com/w_1206,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/rally-bar-2/rally-bar2-video-bar-fast-setup.jpg?v=1" },
    // HEADLINE SHORTENED 2026-11-16 — was 31 combined words against a 27-word ceiling (§7.7).
    { keyword: "The Room Becomes a Managed Object", statement: "A physical space is represented as one managed asset with its own readiness state, not a list of devices.", application: "Model a work cell or vehicle bay as a single managed object with its own readiness state, instead of as separate device records a supervisor has to reassemble.", evidence: ["Logitech Rally System 2 Pro", "Logitech Rally Bar 2", "Skydio F10 Lightrunner"], heroOverride: "https://resource.logitech.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/business/products/video-conferencing/rally-system-2-pro/rally-system-2-pro-modular-solution.jpg?v=1" },
    { keyword: "Threshold Status Made Public", statement: "Availability state is pushed outside the room itself, readable before someone commits to walking in and interrupting.", application: "Give shared Zebra kiosks and mounted terminals the same red/green, distance-readable availability signal instead of hiding status behind a login screen.", evidence: ["Logitech Rally System 2 Pro"], heroOverride: "https://resource.logitech.com/w_1206,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/business/products/video-conferencing/rally-system-2-pro/rally-system-2-pro-device-space-management-3.jpg?v=1" },
    { keyword: "Shared Screens Adapt to Distance and Identity", statement: "A fixed shared screen changes its information density and access based on who is approaching and from how far, not one generic state for everyone.", application: "Give shared Zebra kiosks and wall terminals a large glanceable state at a distance and a detailed, identity-confirmed control set up close, with every identity switch explicit and reversible.", evidence: ["Apple HomeView"], heroOverride: "https://www.apple.com/newsroom/images/2026/10/meet-apple-homeview-a-new-way-to-enjoy-entertainment-and-manage-the-home/article/Apple-HomeView-FaceTime-Center-Stage-261013_big.jpg.large.jpg" },
    // MERGED 2026-11-26 (W47) — Teenage Engineering EP/BC–1 added to the evidence rather than given its own entry:
    // its cue keys, numbered keypad, varispeed dial and jog control carry playback without a phone, which is this
    // claim again on a second product from a brand already cited. The statement was widened from "switch or grip"
    // to include a dedicated key field because EP/BC–1's controls are neither. Two independent brands, not three.
    { keyword: "A Physical Control Becomes the Primary Interface", statement: "An existing switch, grip or dedicated key field carries the full interface, replacing menu depth.", application: "Give a Zebra handheld's major mode changes a dedicated physical switch position, and ring its carry handle or grip with the controls a worker reaches for first — so lifting the device out of a holster is already most of the setup, without a menu to navigate.", evidence: ["Sigma fp2", "Teenage Engineering EP-35", "Teenage Engineering EP/BC–1", "Fujifilm X-T6", "Nikon Z70"], heroOverride: "https://assets.teenage.engineering/_img/6ada1e46982c0e6e3c49faf7_4096.webp" },
    { keyword: "Commitment Gets Its Own Step", statement: "An irreversible action is being separated from the capture that precedes it, with a preview placed deliberately in between so the costly step is chosen rather than triggered.", application: "Put an explicit review step in front of any Zebra action a worker cannot undo — a label printed, a pick confirmed, a shipment closed — and show what is about to be committed rather than only confirming afterwards that it happened.", evidence: ["instax mini Evo 2"], heroOverride: "https://asset.fujifilm.com/www/py/files/2026-10/b233641728c6fac08fb1a9232b216fd9/news_14132_06_en.jpg" },
    // FABRICATION REMOVED 2026-11-08 — "The Viewing Envelope Is a Published Dimension". This is
    // the SAME fabricated Sony specification that §4.12 recorded as removed on 2026-11-04. That
    // fix only cleaned the consumer `application` paragraph; this trend, which states the
    // invented claim in its purest form, was missed and has been rendering on the consumer
    // domain page ever since. Its statement read: "A display's usable viewing distance, angle
    // and ambient-light range are published as hard numbers up front, and the housing is then
    // derived from them rather than styled first." Re-verified against the source on 2026-11-08
    // by stripping the tags from weeks/W44/sony-elf-mn1.html and counting: "envelope" 0,
    // "viewing distance" 0, "ambient" 0, "angle" 0, "distance" 0, "lux" 0, "cm" 0, "mm" 0,
    // "dimension" 0. The report publishes no optical envelope and no numbers of any kind. Its
    // analytical headings are "Direct light to each eye" and "Track the observer position" — it
    // steers light per eye and follows the viewer; it does not specify a viewing range.
    // Deleted rather than reworded: the trend rested on one report, and that report says none
    // of this. The consumer page now shows six trends; that is the correct count.
  ],
  sports: [
    { keyword: "Reachable Micro-Adjustment Mid-Task", statement: "Micro-adjustment is placed where a rider can actually reach it mid-task, with the resulting range made measurable.", application: "Quick-adjust dials or buckles should be tested with gloves, mid-task, with the usable range documented.", evidence: ["adidas FREERIDER 2027"], heroOverride: "https://www.bikeradar.com/resources/content/32337f2f-7841-4ef6-a233-d1f001580530/fbf3ce62-f438-47b2-a2d5-fbfff07117af/feed6d6e-06ee-400e-9700-35fed3a08274/adidas-Freerider-Pro-BOA-scaled.jpg?preview=false&platform=WEB&deviceId=62acf397-4952-4f26-966e-a704cf065c37" },
    { keyword: "Friction & Impact Zones, Engineered Separately", statement: "Friction and impact zones are engineered as separate systems rather than one uniform surface.", application: "Map grip, impact and attachment zones independently on any wearable mount, with inspectable, cleanable wear surfaces.", evidence: ["adidas FREERIDER 2027"], heroOverride: "https://www.bikeradar.com/resources/content/32337f2f-7841-4ef6-a233-d1f001580530/fbf3ce62-f438-47b2-a2d5-fbfff07117af/f056788c-0538-4310-a82c-77da5bb459ee/adidas-Freerider-Pro-scaled.jpg?preview=false&platform=WEB&deviceId=62acf397-4952-4f26-966e-a704cf065c37" }
  ],
  mobile: [
    // ===== W45 2026-11-10. Replaces "Certification Held Inboard", which named IP68, IP69 and
    // MIL-STD-810H under a PANTONE-named weave — none of which appears in the replacement motorola
    // report. This entry is written from what that report does argue.
    { keyword: "Material Tells the Hand Where to Go", statement: "Finish, camera architecture and grip are designed as one system, so the surface itself says where the hand belongs.", application: "Treat grip zones, scanner window access and task feedback on a Zebra handheld as one design problem rather than three, and check that a refined finish still tells a gloved hand where to hold and what is underway.", evidence: ["motorola signature 27"] },
    { keyword: "AI Output Stays Inspectable Beside the Source", statement: "Automated suggestions are kept reviewable by staying visually next to the material they summarize, rather than replacing it.", application: "Show source text beside generated summaries before a Zebra worker accepts a field decision, and flag uncertain content rather than presenting it as fact.", evidence: ["Galaxy Tab S12 Ultra"] },
    { keyword: "Attachment Becomes a New Wear Point", statement: "An attachment props up a held device, and its hinge becomes a new wear point.", application: "Treat dock, cover and keyboard attachments as their own tested state — covering stability, gloved handling and the contact line's resistance to debris.", evidence: ["Galaxy Tab S12 Ultra", "Kindle 2026 Family"], heroOverride: "https://www.sammobile.com/wp-content/uploads/2026/09/Samsung-Galaxy-Tab-S12-Ultra-Screen-S-Pen-Keyboard-Cover-1920x1079.jpg" },
    { keyword: "Vulnerable Controls Move Away From the Hand", statement: "A frequently mis-pressed control is relocated away from where the support hand naturally rests, and edge controls are gathered into one reachable zone.", application: "Test power, trigger and recovery key placement against common one-handed and gloved grips before freezing a Zebra handheld's control layout.", evidence: ["Kindle 2026 Family", "Galaxy Tab S12 Ultra"], heroOverride: "https://platform.theverge.com/wp-content/uploads/sites/2/2026/09/P1011561.jpg?w=800" },
    // HEADLINE SHORTENED 2026-11-16 — was 32 combined words against a 27-word ceiling (§7.7).
    { keyword: "Tier Colour Must Not Collide With Status Colour", statement: "The two colour systems are kept deliberately separate, so a finish never reads as an alert.", application: "Keep device-tier colour and status-indicator colour on separate palettes, so a premium finish never reads as an alert and a safety signal never reads as trim.", evidence: ["Kindle 2026 Family", "Signode AMR Portfolio"] },
    // HEADLINE SHORTENED 2026-11-16 — was 33 combined words, the worst offender against a 27-word
    // ceiling (§7.7). The "pen, keyboard, touch" list moved out of the headline; it survives in
    // `application` directly below, which is where the detail belongs.
    { keyword: "Mode Changes Need Obvious Hardware Cues", statement: "Products make an input-mode transition physically obvious, and now the mechanism itself declares it rather than a cue beside it.", application: "Give pen, keyboard and dock connection states one consistent on-screen location so gloved operators can predict the active input mode before acting — and where a Zebra device genuinely has two input modes, prefer a physical configuration a supervisor can read across an aisle over a setting buried in a profile.", evidence: ["Amazon Alexa Tablets", "Turtle Beach Stealth Flip Wireless Controller", "Apple iPad mini and MacBook Pro"], heroOverride: "https://cdn.shopify.com/s/files/1/0556/5795/5430/files/1_Stealth_Flip_Wireless_Controller_2400x1350-DTC_LOGO_1.png?v=1790958290" },
    { keyword: "One Input Model, Two Working Postures", statement: "The same direct-touch input is being designed for two different body postures — device in hand, and device on a surface — with the control set that survives differing between them.", application: "Define the hand-held and docked postures of a Zebra handheld as two separate design targets, and verify which controls stay reachable in each, instead of validating one posture and assuming the other inherits it.", evidence: ["Apple iPad mini and MacBook Pro"], heroOverride: "https://platform.theverge.com/wp-content/uploads/sites/2/2026/10/268836_iPad_Mini_OLED_handson_ADiBenedetto_0012.jpg?quality=90&strip=all" },
    { keyword: "Hinge Becomes a Self-Standing Mode", statement: "A precision hinge holds the device open, turning a fold into a hands-free stand.", application: "Apply the same logic to Zebra rugged tablets and handhelds: a built-in, self-locking hinge or kickstand, validated for drop and vibration, lets a device stand at a fixed, glanceable angle without a separate mount, freeing the worker's hands for scanning or picking while keeping the screen visible.", evidence: ["iPhone Duo"], heroOverride: "https://cdn.mos.cms.futurecdn.net/BWjEcLrmjEaRDGw4enTc6P.jpg" },
    { keyword: "Factory-Official Modular Rig, Not a Third-Party Workaround", statement: "A device maker ships its own official modular rigging accessory for a specialized task, instead of leaving that modularity to third-party cases and mounts.", application: "Offer an official, factory-designed rigging accessory for specialized field tasks rather than leaving modular attachment to third parties, so fit and durability are validated by the device maker itself.", evidence: ["OPPO Find X10 Series"], heroOverride: "https://www.oppo.com/content/dam/oppo_com/oppo/product-asset-library/find-x/find-x10-series-en/find-x10-pro-max/en/white-gray/v1/assets/eye-care-en-characters-bg.jpg.avif" }
  ]
};
