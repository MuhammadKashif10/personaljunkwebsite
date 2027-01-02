# Image Backlog — Junk Services Dubai

**Status:** Live tracking file. One row per article awaiting a cover image.
**Purpose:** A missing cover image must never stall article writing. Articles are written, QA'd and held; the image requirement is tracked here and resolved in parallel.

| File | Role |
|---|---|
| [`image.md`](./image.md) | **The rules** — sourcing, licensing, provenance, honesty, alt text, QA |
| **`image-backlog.md`** (this file) | **The queue** — which articles need what, and where each stands |
| [`article-registry.md`](./article-registry.md) | Article state; D-2 in §7.4 points here |

**Authority:** Subordinate to `image.md`. This file schedules work; it never relaxes a rule.

> ### Active sourcing route: **C — properly licensed stock**
>
> Confirmed 2026-09-20. Until own photography (Route A) exists, article covers are sourced as **properly licensed stock**, under the conditions `image.md` §6 already sets:
>
> - the licence must cover **commercial web use**, and proof is retained
> - the image must **not imply it depicts this business** — not our crew, our customer, our vehicle, our property, or a job we completed
> - **the AI-generated library in `public/images/` is not a source for article covers** (Route D, closed)
> - **final alt text is written only after the selected image has been inspected**, and describes what is visibly there
>
> **A missing cover never stops the next article being written.** Articles are written, QA’d and held at `DRAFTING`; covers are resolved in parallel through this backlog.

---

## Standing rules

Restated only as operating constraints — the reasoning lives in `image.md`.

1. **A missing image blocks publication, not writing.** An article with no cover is complete and held, not unfinished.
2. **Never invent provenance.** If where an image came from cannot be established, it is not used.
3. **Never use competitor images**, search-result images of unknown licence, or anything with an unclear licence.
4. **Final alt text is written only after the actual image is selected and visually inspected.** It describes what is visibly there, and must not imply company crew, a real customer, a completed job or a named location unless provenance supports that claim.
5. **Subject dictates sourcing.** An image that reads as *"this is our crew / our truck / our job"* may only be the business's own photography (`image.md` §7). Where the subject does not imply the business, licensed or Creative Commons sourcing is open.
6. **Every third-party image gets a credits-register entry** and its attribution in the Media `caption` field — EXIF credits are destroyed on upload.
7. **Set the focal point** on every cover. The same file is cropped twice: the page band and the 1200×630 social card.

## Technical spec — all covers

| Property | Requirement |
|---|---|
| Orientation | **Landscape.** Portrait and square are unusable in this slot. |
| Source size | **≥1600px wide; ~2400px on the long edge is ideal** (the pipeline caps at 2400px). |
| Aspect ratio | 16:9 or wider. The page band renders at `clamp(220px, 34vw, 520px)` tall, cover-cropped. |
| Safe area | Subject **horizontally central**; nothing critical near the top or bottom edge. Must survive a 1200×630 crop to the focal point. |
| Text in image | None. |
| File | JPEG or PNG, not pre-crushed. Descriptive filename. |

## Sourcing routes

| Route | When it may be used | Extra requirement |
|---|---|---|
| **A · Own photography** | Always. **Required** where the subject implies this business. | Consent for identifiable people or customer property (`image.md` §12) |
| **B · Creative Commons / public domain** | Where the subject does not imply this business | Licence verified on the source page · attribution in `caption` · credits-register entry. **CC-NC and CC-ND are unusable** — the pipeline re-encodes and crops. |
| **C · Licensed stock** | Where the subject does not imply this business | Licence covering commercial web use · proof retained |
| **D · Approved existing inventory** | ⛔ **CLOSED** — see below | — |

> **Route D is closed. I-1 was resolved on 2026-09-20: the existing library is AI-generated**, confirmed by signed C2PA Content Credentials (OpenAI Media Service API · `gpt-image` v2.0 · `trainedAlgorithmicMedia`). Under `image.md` §7 those images may not depict this business, its crew, its vehicles or its work — which is exactly what an article cover does. **Route D does not reopen unless §7 is deliberately amended, which is a business decision and has not been taken.**
>
> **The Wikimedia Commons area photography is unaffected** and remains genuine licensed material — but it depicts communities, not clearance work, so it does not fit these four briefs.

---

## Completed assets — sourced, verified, uploaded

**Route C (free licensed stock, Unsplash License — commercial use permitted, modification permitted, attribution not required).** Every image below was **visually inspected before use** and its alt text written from what is actually visible. Provenance recorded here because WebP conversion strips embedded metadata.

| Media ID | File | Source | Photo ID | Licence | Used as | Alt text |
|---|---|---|---|---|---|---|
| 69 | `empty-room-before-handover.webp` | Unsplash | `photo-1757742690834-aa581b9f53b2` | Unsplash License | #6 cover + OG | An empty room with a wooden floor and tall windows, cleared except for a small bracket left on the wall. |
| 70 | `cut-palm-fronds-on-the-ground.webp` | Unsplash | `photo-1728011279859-c4b3bc096035` | Unsplash License | #13 cover + OG | A dense pile of cut palm fronds, green fading to yellow at the cut ends. |
| 71 | `palm-tree-being-pruned.webp` | Unsplash | `photo-1781297770538-605dccdc52a7` | Unsplash License | #13 body | A tree worker roped to a palm trunk cutting fronds, with a chainsaw hanging on a rope below him. |
| 72 | `pickup-truck-loaded-with-waste-final.webp` | Unsplash | `photo-1781425009053-2baffa997d8c` | Unsplash License | #11 cover + OG | A white pickup truck at a kerb, its open bed piled high with tied black rubbish bags. |
| 73 | `laundry-room-cover-final.webp` | Unsplash | `photo-1646592474094-342fbc28736c` | Unsplash License | #20 cover + OG | A washer and dryer side by side in a plain utility room, with a sink beside them and hose connections on the wall behind. |

**Processing applied:** covers cropped to 2400×1350 (entropy crop where the original was portrait), body image kept at intrinsic ratio, all converted to **WebP q82**, 150–537KB each. **Media 72 had a legible third-party number plate blurred out** before upload, per `image.md` §12.

**Cover doubles as OG** on all four — the 2400×1350 source crops cleanly to 1200×630, so no duplicate asset was created.

### Generated editorial imagery — 2026-09-21

Created with OpenAI's built-in image-generation tool under `image.md` §7. These are generic, unbranded editorial illustrations; they do not depict Junk Services Dubai, its crew, vehicles, customers or completed work. Every file was visually inspected before upload. Covers were cropped to 1920×1080 WebP; body images retain their generated 1536×1024 ratio.

| File | Used as | Alt text |
|---|---|---|
| `sofa-doorway-cover.webp` | #7 cover + OG | A large beige corner sofa positioned across a narrow apartment doorway. |
| `sofa-route-measurement.webp` | #7 body | A top-down illustration of a sofa and doorway route with measuring tapes and turning arrows. |
| `service-lift-cover.webp` | #8 cover + OG | An open padded goods lift in a modern building with an empty flatbed trolley outside. |
| `service-lift-protection.webp` | #8 body | A goods lift interior protected with blue wall pads and an empty trolley. |
| `villa-handover-cover.webp` | #27 cover + OG | A mostly empty villa living room with a small group of household items ready to be removed. |
| `villa-clearance-groups.webp` | #27 body | Household items grouped beside a clear route through a villa to an open patio. |
| `mattress-disposal-cover.webp` | #9 cover + OG | A used mattress standing upright beside an open bedroom doorway in a bright apartment. |
| `mattress-route-preparation.webp` | #9 body | A covered mattress beside a measured doorway and a clear apartment corridor. |
| `bulky-item-tower-cover.webp` | #14 cover + OG | A large wrapped cabinet on a trolley beside an open padded service lift in an apartment tower corridor. |
| `tower-route-measurement.webp` | #14 body | A top-down apartment route with a cabinet, doorways, corridor turns and lift opening marked by measuring tapes. |
| `old-sofa-delivery-cover.webp` | #17 cover + OG | An old beige sofa prepared for removal beside an open apartment doorway and a cleared living-room space. |
| `sofa-delivery-route.webp` | #17 body | A top-down apartment plan showing a sofa route through a measured doorway and corridor to a lift. |
| `wardrobe-removal-cover.webp` | #21 cover + OG | A large wooden wardrobe protected with padded corners and wrap beside a clear bedroom doorway. |
| `wardrobe-dismantling-plan.webp` | #21 body | Wardrobe doors, shelves, rails, panels and hardware arranged in organised groups on a clean floor. |
| `before-crew-arrives-cover.webp` | #28 cover + OG | Boxes, an old chair, a small appliance and a rolled rug grouped beside a clear path to an open apartment door. |
| `crew-arrival-route-plan.webp` | #28 body | A top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. |
| `skip-hire-comparison-cover.webp` | #29 cover + OG | An empty skip beside a driveway, separated from a grouped sofa, shelving, mattress, rug and bags ready for collection. |
| `skip-direct-load-comparison.webp` | #29 body | A split top-down property plan comparing repeated loading into a skip with direct loading into a collection vehicle. |
| `office-stripout-cover.webp` | #31 cover + OG | A bright office floor with furniture and loose fixtures organised beside a clear central route. |
| `office-stripout-phasing-plan.webp` | #31 body | A top-down office plan with three organised work zones and clear routes to a protected service lift and loading point. |
| `warehouse-clearance-cover.webp` | #33 cover + OG | An organised warehouse with retained stock, a separate clearance zone and an unobstructed route to the loading shutter. |
| `warehouse-clearance-zone-plan.webp` | #33 body | A top-down warehouse plan showing protected stock, an organised clearance staging zone and a broad route to the loading door. |
| `gated-community-clearance-cover.webp` | #37 cover + OG | A modern villa with an open gate, clear driveway and grouped household items inside the property boundary. |
| `gated-community-access-plan.webp` | #37 body | A top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. |
| `estate-clearance-cover.webp` | #41 cover + OG | A calm villa living room with household possessions organised in separate boxes beside a blank inventory notebook. |
| `estate-clearance-sorting-plan.webp` | #41 body | A top-down home plan with possessions organised into separate decision groups, a secure document box and a clear exit route. |
| `flatpack-furniture-cover.webp` | #42 cover + OG | Flat-pack wardrobe panels and hardware arranged safely on a bedroom floor beside an intact cabinet and clear doorway. |
| `flatpack-condition-comparison.webp` | #42 body | An intact cabinet, reusable flat-pack panels and damaged swollen panels arranged in separate condition groups with organised hardware. |
| `choosing-provider-cover.webp` | #45 cover + OG | Three blank provider folders and a checklist beside a photographed household load and generic removal vehicles. |
| `provider-quote-comparison.webp` | #45 body | Three equally weighted quote sheets beside a photo inventory and route sketch with matching service icons. |
| `old-furniture-disposal-cover.webp` | #1 cover + OG | A sofa, chair, cabinet and dismantled shelving grouped safely beside a clear apartment doorway. |
| `old-furniture-route-options.webp` | #1 body | An old armchair at the centre of four equal visual routes representing reuse, recipient collection, official bulky-waste service and paid collection. |
| `fridge-disposal-cover.webp` | #2 cover + OG | An empty refrigerator prepared for collection beside a clear kitchen doorway in a Dubai apartment. |
| `fridge-removal-route-plan.webp` | #2 body | A top-down apartment plan showing an empty refrigerator following a protected route through measured doorways to a service lift. |
| `municipality-bulky-waste-cover.webp` | #4 cover + OG | Household furniture, an appliance and electronics grouped safely inside a villa driveway with a clear vehicle approach. |
| `municipality-bulky-waste-process.webp` | #4 body | A four-stage top-down preparation sequence showing household bulky items inside a property and a scheduled collection route. |

### Reused existing media — 2026-10-01

No new images were generated or sourced for #5, #30 and #10. Each slot reuses an existing Media document from the table above (`image.md`: reuse before uploading; an accurate repeated image breaks nothing). Every image was re-inspected against its new article, and the existing alt text still describes what is visibly there.

| File | Media seedKey reused | Used as |
|---|---|---|
| `municipality-bulky-waste-cover.webp` | `article-dubai-municipality-bulky-waste-cover` | #5 cover + OG |
| `provider-quote-comparison.webp` | `article-choosing-junk-removal-dubai-body` | #5 body |
| `before-crew-arrives-cover.webp` | `article-before-the-crew-arrives-dubai-cover` | #30 cover + OG |
| `old-furniture-route-options.webp` | `article-dispose-old-furniture-dubai-body` | #30 body |
| `gated-community-clearance-cover.webp` | `article-gated-community-clearance-dubai-cover` | #10 cover + OG |
| `municipality-bulky-waste-process.webp` | `article-dubai-municipality-bulky-waste-body` | #10 body |

### Reused existing media — 2026-10-02

No new images were generated or sourced for #38, #44 and #19. Each slot reuses an existing Media document, re-inspected against its new article; the existing alt text still describes what is visibly there. No air-conditioner image exists in the library, so #19 uses the refrigerator cover — another refrigerant-containing appliance — rather than a misleading substitute or the AI service-page library.

| File | Media reused | Used as |
|---|---|---|
| `municipality-bulky-waste-cover.webp` | 108 · `article-dubai-municipality-bulky-waste-cover` | #38 cover + OG |
| `estate-clearance-sorting-plan.webp` | 99 · `article-estate-clearance-dubai-body` | #38 body |
| `pickup-truck-loaded-with-waste-final.webp` (Unsplash) | 72 · no seedKey | #44 cover + OG |
| `municipality-bulky-waste-process.webp` | 109 · `article-dubai-municipality-bulky-waste-body` | #44 body |
| `fridge-disposal-cover.webp` | 106 · `article-dispose-fridge-dubai-cover` | #19 cover + OG |
| `service-lift-protection.webp` | 77 · `article-service-lift-booking-dubai-body` | #19 body |

### Generated editorial imagery — 2026-10-03

Created with the AI image generator under `image.md` §7. These are generic, unbranded editorial illustrations and photographs for Batch D tenancy and building clearance articles; they do not depict Junk Services Dubai, its crew, vehicles, customers or completed work. Every file was visually inspected before upload. Covers are 1920×1080 WebP; body diagrams are 1536×1024 WebP.

| File | Used as | Alt text |
|---|---|---|
| `noc-moving-furniture-cover.webp` | #15 cover + OG | A modern Dubai apartment building reception desk with a move-out clearance checklist on a clipboard in the foreground and a clear corridor leading to service lifts. |
| `noc-clearance-process.webp` | #15 body | A clean top-down architectural process diagram showing four sequential steps for moving out of an apartment building: Landlord Clearance, Building Move-Out Permit (NOC), Service Lift Reservation, and Loading Bay Access. |
| `deposit-deductions-cover.webp` | #24 cover + OG | A bright, vacant modern Dubai apartment living room during a move-out handover inspection with an inspection clipboard on a counter in the foreground. |
| `handover-inspection-comparison.webp` | #24 body | A side-by-side comparison diagram showing a fully cleared apartment achieving a full deposit refund versus an apartment with abandoned furniture incurring landlord contractor deductions and dispute delays. |
| `leaving-dubai-checklist-cover.webp` | #43 cover + OG | An organized moving scene inside a bright Dubai apartment with a checklist notebook on a counter in the foreground and neatly stacked moving boxes in the background. |
| `leaving-dubai-timeline-plan.webp` | #43 body | A horizontal process timeline diagram illustrating the four-week clearance countdown for leaving Dubai, showing sorting, utility disconnection and NOC, junk removal, and handover inspection. |

### Generated editorial imagery — 2026-10-04

Created with the AI image generator under `image.md` §7. These are generic, unbranded editorial illustrations and photographs for Month 1 cost, volume, and acceptance guides (#18, #25, #3); they do not depict Junk Services Dubai, its crew, vehicles, customers or completed work. Every file was visually inspected before upload. Covers are 1920×1080 WebP; body diagrams are 1536×1024 / 1526×1024 WebP.

| File | Used as | Alt text |
|---|---|---|
| `what-we-take-cover.webp` | #18 cover + OG | A bright, modern Dubai apartment living room with an organized collection of a fabric sofa, stacked moving boxes, and an appliance staged safely beside an open interior doorway. |
| `accepted-versus-excluded-guide.webp` | #18 body | A clean architectural comparison diagram showing generic line-art items of accepted household furniture and appliances on the left against excluded hazardous chemicals and gas cylinders on the right. |
| `truck-load-cover.webp` | #25 cover + OG | A contemporary editorial photograph of a pristine, unbranded white commercial 3-ton covered box truck parked in a clean paved driveway of a modern Dubai residential villa. |
| `truck-load-capacity-guide.webp` | #25 body | An architectural isometric cutaway diagram of a standard 3-ton clearance truck showing modular volume sections packed with household furniture, appliances, and stacked cartons. |
| `junk-removal-cost-cover.webp` | #3 cover + OG | A bright, elegant Dubai apartment living room counter with an inventory clipboard and smartphone resting in the foreground with neatly grouped furniture in the background. |
| `cost-factors-breakdown.webp` | #3 body | A clean architectural infographic diagram illustrating the key variables of a clearance quote including vehicle volume, access distance, elevator availability, furniture dismantling, crew labor, and municipal disposal. |

### Reused existing media — 2026-10-05

No new images were generated or sourced for #34, #36 and #40. Each slot reuses an existing Media document, re-inspected against its new article; the existing alt text still describes what is visibly there. No soil or sand image exists in the library, so #40 uses the villa image showing plant pots and a green garden bag of branches rather than the palm-frond photograph, which shows only fronds.

| File | Media reused | Used as |
|---|---|---|
| `office-stripout-cover.webp` | 92 · `article-office-strip-out-dubai-cover` | #34 cover + OG |
| `warehouse-clearance-zone-plan.webp` | 95 · `article-warehouse-clearance-dubai-body` | #34 body |
| `truck-load-cover.webp` | 118 · `article-how-much-fits-in-one-load-dubai-cover` | #36 cover + OG |
| `gated-community-access-plan.webp` | 97 · `article-gated-community-clearance-dubai-body` | #36 body |
| `villa-clearance-groups.webp` | 79 · `article-villa-handover-clearance-dubai-body` | #40 cover + OG |
| `skip-direct-load-comparison.webp` | 91 · `article-skip-hire-vs-junk-removal-dubai-body` | #40 body |

### Reused existing media — 2026-10-06

No new images were generated or sourced for #12, #16 and #26. Each slot reuses an existing Media document, re-inspected against its new article; the existing alt text still describes what is visibly there. #12 reuses the furniture disposal cover and route options diagram; #16 reuses the acceptance cover and sorting diagram; #26 reuses the cut palm fronds photograph and villa clearance grouping diagram.

| File | Media reused | Used as |
|---|---|---|
| `dispose-old-furniture-cover.webp` | 104 · `article-dispose-old-furniture-dubai-cover` | #12 cover + OG |
| `old-furniture-route-options.webp` | 105 · `article-dispose-old-furniture-dubai-body` | #12 body |
| `what-we-take-cover.webp` | 116 · `article-what-we-take-dubai-cover` | #16 cover + OG |
| `accepted-versus-excluded-guide.webp` | 117 · `article-what-we-take-dubai-body` | #16 body |
| `cut-palm-fronds-on-the-ground.webp` (Unsplash) | 70 · no seedKey | #26 cover + OG |
| `villa-clearance-groups.webp` | 79 · `article-villa-handover-clearance-dubai-body` | #26 body |

### Reused existing media — 2026-10-09

No new images were generated or sourced for N-3, N-4 and N-5. Each slot reuses an existing Media document, re-inspected against its new article; the existing alt text still describes what is visibly there.

| File | Media reused | Used as |
|---|---|---|
| `what-we-take-cover.webp` | 116 · `article-what-we-take-dubai-cover` | N-3 cover + OG |
| `crew-arrival-route-plan.webp` | 89 · `article-before-the-crew-arrives-dubai-body` | N-3 body |
| `estate-clearance-cover.webp` | 98 · `article-estate-clearance-dubai-cover` | N-4 cover + OG |
| `estate-clearance-sorting-plan.webp` | 99 · `article-estate-clearance-dubai-body` | N-4 body |
| `villa-handover-cover.webp` | 78 · `article-villa-handover-clearance-dubai-cover` | N-5 cover + OG |
| `old-furniture-route-options.webp` | 105 · `article-dispose-old-furniture-dubai-body` | N-5 body |

### Reused existing media for repository posts — 2026-10-16

N-18 to N-20 are repository posts. Their images are existing Vercel Blob assets referenced by URL in `content/file-posts.js`, with no upload, generation or download. The alt text is the stored alt text of the original Media documents.

| Asset | Original Media | Used as |
|---|---|---|
| `laundry-room-cover-final.webp` | 73 | N-18 dryer cover + OG (shows a washer and dryer) |
| `accepted-versus-excluded-guide.webp` | 117 | N-18 body |
| `old-furniture-disposal-cover.webp` | 104 | N-19 dining table cover + OG |
| `tower-route-measurement.webp` | 83 | N-19 body (measuring the route) |
| `before-crew-arrives-cover.webp` | 88 | N-20 armchair cover + OG (worn leather armchair) |
| `old-furniture-route-options.webp` | 105 | N-20 body (armchair route options) |

### Reused existing media — 2026-10-16

No images were generated, downloaded or uploaded for N-15 to N-17. Each slot reuses an existing editorial Media document. Media 84 and 88 were viewed again and still match their stored alt text, and both show the article's subject: a sofa prepared for removal, and a rolled rug beside a clear path. The Media 73 cover shows a utility room with plumbing connections, not a water heater itself. A dedicated water-heater image would be a better future cover.

| File | Media reused | Used as |
|---|---|---|
| `before-crew-arrives-cover.webp` | 88 · `article-before-the-crew-arrives-dubai-cover` | N-15 carpet cover + OG |
| `storage-room-clearance-dubai-cover.png` | 134 · `article-storage-room-clearance-dubai-cover` | N-15 body (rolled rug in storage) |
| `old-sofa-delivery-cover.webp` | 84 · `article-old-sofa-before-new-delivery-dubai-cover` | N-16 sofa bed cover + OG |
| `sofa-route-measurement.webp` | 75 · `article-sofa-wont-fit-through-door-dubai-body` | N-16 body (measuring the route) |
| `laundry-room-cover-final.webp` | 73 · no seed key | N-17 water heater cover + OG |
| `service-lift-protection.webp` | 77 · `article-service-lift-booking-dubai-body` | N-17 body (protected goods lift) |

### Reused existing media — 2026-10-15

No images were generated, downloaded or uploaded for N-9 to N-14. The owner asked for available resources only. Each slot reuses an existing editorial Media document, and each was re-checked against its new article. Where an image was viewed again (Media 100, 104, 114 and 117), it still matched its stored alt text. The photo library at Media 13–28 stays closed (Route D), because it depicts crew and vehicles.

| File | Media reused | Used as |
|---|---|---|
| `garden-furniture-disposal-dubai-cover.png` | 138 · `article-garden-furniture-disposal-dubai-cover` | N-9 balcony cover + OG |
| `accepted-versus-excluded-guide.webp` | 117 · `article-what-we-take-dubai-body` | N-9 body (hazardous items kept apart) |
| `estate-clearance-cover.webp` | 98 · `article-estate-clearance-dubai-cover` | N-10 children's room cover + OG |
| `estate-clearance-sorting-plan.webp` | 99 · `article-estate-clearance-dubai-body` | N-10 body (keepsake sorting) |
| `leaving-dubai-checklist-cover.webp` | 114 · `article-leaving-dubai-clearance-checklist-cover` | N-11 packing cover + OG |
| `truck-load-capacity-guide.webp` | 119 · `article-how-much-fits-in-one-load-dubai-body` | N-11 body (volume of cartons) |
| `flatpack-furniture-cover.webp` | 100 · `article-flatpack-furniture-disposal-dubai-cover` | N-12 bed frame cover + OG |
| `mattress-route-preparation.webp` | 81 · `article-mattress-disposal-dubai-body` | N-12 body (doorway measuring) |
| `gated-community-clearance-cover.webp` | 96 · `article-gated-community-clearance-dubai-cover` | N-13 townhouse cover + OG |
| `villa-clearance-groups.webp` | 79 · `article-villa-handover-clearance-dubai-body` | N-13 body (staging route) |
| `old-furniture-disposal-cover.webp` | 104 · `article-dispose-old-furniture-dubai-cover` | N-14 broken furniture cover + OG |
| `flatpack-condition-comparison.webp` | 101 · `article-flatpack-furniture-disposal-dubai-body` | N-14 body (damaged vs reusable panels) |

A dedicated balcony, nursery, townhouse-staircase or broken-furniture image would make a stronger future cover; these are reuse choices, not ideal fits.

---

## Rejected on inspection — not used

Four candidates were downloaded and inspected, then rejected rather than used weakly:

| Candidate | Intended | Why rejected |
|---|---|---|
| Man carrying a striped mattress along a path | #7 cover | Wrong item (mattress, not sofa) and **German street signage** — visibly not Dubai, and the article is about doorways, not outdoor carrying |
| Styled laundry corner with a washing machine | #20 body | **Visible third-party “PlanetCare” branding**, and a styled product shot rather than the tight recess the article describes |
| Lift car interior, stainless doors | #8 cover | **Legible Washington DC regulatory notice and phone number** — a location contradiction and a legible document under §12 |
| Discarded sofa outside a brick building | #7 body | Held — usable, but without a matching cover it would leave the article with a body image and no cover |

---

### Generated and uploaded editorial imagery — 2026-10-10

The six original, unbranded editorial images below were generated for N-6, N-7 and N-8, visually inspected, saved under `public/images/articles/`, and uploaded to the CMS. Six Media records (134–139) were verified after publication.

| File | Intended slot | Alt text | Media ID |
|---|---|---|---|
| `storage-room-clearance-dubai-cover.png` | N-6 cover + OG | Shelves, boxes, a rolled rug and a worn table in a sunlit storage room. | 134 |
| `storage-room-clearance-dubai-body.png` | N-6 body | Four sorting zones for belongings from a storage room | 135 |
| `garage-clearance-dubai-cover.png` | N-7 cover + OG | Bicycles, shelves, cartons and worn chairs gathered in a sunlit garage. | 136 |
| `garage-clearance-dubai-body.png` | N-7 body | Separate groups of garage belongings and materials needing special handling | 137 |
| `garden-furniture-disposal-dubai-cover.png` | N-8 cover + OG | Weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. | 138 |
| `garden-furniture-disposal-dubai-body.png` | N-8 body | Outdoor furniture, branches, pots and cushions kept in separate groups | 139 |

### Generated and uploaded editorial imagery — 2026-10-08

The six original, unbranded editorial images below were generated for #35, #N-1 and #N-2, visually inspected, saved under `public/images/articles/`, and uploaded to the CMS. Six Media records were verified after publication.

| File | Intended slot | Alt text |
|---|---|---|
| `it-equipment-disposal-cover.webp` | #35 cover + OG | Neatly grouped decommissioned office computers, monitors and server equipment staged along a clear hallway in a modern Dubai commercial office. |
| `it-equipment-sorting-workflow.webp` | #35 body | An isometric diagram separating office IT equipment into data-cleared hardware, recyclable components, and isolated battery and power units beside a loading bay route. |
| `weekend-junk-removal-cover.webp` | #N-1 cover + OG | A residential Dubai apartment corridor and open doorway with household items staged neatly for a scheduled weekend clearance. |
| `weekend-access-schedule-plan.webp` | #N-1 body | A weekend clearance planning diagram showing Saturday and Sunday security office hours, service lift booking windows, and loading bay access checkpoints. |
| `landlord-inspection-clearance-cover.webp` | #N-2 cover + OG | A spotless, completely cleared Dubai rental apartment living room prepared for the final landlord handover walkthrough and key return. |
| `inspection-handover-checklist-plan.webp` | #N-2 body | A side-by-side comparison diagram showing a fully cleared property passing inspection without deductions versus common overlooked spots like balcony storage and curtain fixtures. |

### Generated and uploaded editorial imagery — 2026-10-07

The six original, unbranded editorial images below were generated for #22, #32 and #39, visually inspected, saved under `public/images/articles/`, and uploaded to the CMS. Six Media records were verified after publication.

| File | Intended slot | Alt text |
|---|---|---|
| `tv-disposal-cover.webp` | #22 cover + OG | An older flat-screen television on a console in a bright, generic apartment living room. |
| `tv-disposal-routes.webp` | #22 body | An illustration comparing a working TV for reuse, a broken TV for e-waste collection, and a damaged screen protected for handling. |
| `office-furniture-cover.webp` | #32 cover + OG | Groups of unbranded desks, task chairs and cabinets in a bright generic office floor with a clear corridor. |
| `office-furniture-sorting.webp` | #32 body | An isometric office plan separating reusable furniture, metal and wood components, and damaged items beside a clear lift route. |
| `renovation-waste-cover.webp` | #39 cover + OG | Contained bags of tile debris and stacked offcuts beside a protected route in a generic apartment renovation. |
| `renovation-waste-sorting.webp` | #39 body | An isometric apartment plan separating bagged rubble, wood and metal offcuts, and isolated paint and gas containers. |


| Article | Slot | Status |
|---|---|---|
| #7 sofa-wont-fit-through-door | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-21 |
| #8 service-lift-booking | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-21 |
| #27 villa-handover-clearance | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-21 |
| #9 mattress-disposal | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-22 |
| #14 bulky-items-tower | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-22 |
| #17 old-sofa-before-new-delivery | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-22 |
| #21 wardrobe-removal | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-23 |
| #28 before-the-crew-arrives | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-23 |
| #29 skip-hire-vs-junk-removal | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-23 |
| #31 office-strip-out | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-28 |
| #33 warehouse-clearance | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-28 |
| #37 gated-community-clearance | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-28 |
| #41 estate-clearance | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-29 |
| #42 flatpack-furniture-disposal | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-29 |
| #45 choosing-junk-removal | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-29 |
| #1 dispose-old-furniture | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-30 |
| #2 dispose-fridge | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-30 |
| #4 dubai-municipality-bulky-waste | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-09-30 |
| #5 municipality-vs-paid-junk-removal | cover, OG, body | `COMPLETE` — existing media reused 2026-10-01 |
| #30 free-junk-removal-dubai-truth | cover, OG, body | `COMPLETE` — existing media reused 2026-10-01 |
| #10 illegal-dumping-fines | cover, OG, body | `COMPLETE` — existing media reused 2026-10-01 |
| #38 e-waste-disposal | cover, OG, body | `COMPLETE` — existing media reused 2026-10-02 |
| #44 what-dubai-bins-wont-take | cover, OG, body | `COMPLETE` — existing media reused 2026-10-02 |
| #19 old-ac-unit-disposal | cover, OG, body | `COMPLETE` — existing media reused 2026-10-02 · a dedicated AC image would make a better future cover |
| #15 noc-moving-furniture | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-03 |
| #24 deposit-deductions-left-furniture | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-03 |
| #43 leaving-dubai-clearance-checklist | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-03 |
| #18 what-we-take | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-04 |
| #25 how-much-fits-in-one-load | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-04 |
| #3 junk-removal-cost | cover, OG, body | `COMPLETE` — generated editorial imagery uploaded 2026-10-04 |
| #34 out-of-hours-clearance | cover, OG, body | `COMPLETE` — existing media reused 2026-10-05 |
| #36 how-long-villa-clearance | cover, OG, body | `COMPLETE` — existing media reused 2026-10-05 |
| #40 soil-sand-pots-disposal | cover, OG, body | `COMPLETE` — existing media reused 2026-10-05 · a dedicated soil/pots image would make a better future cover |
| #12 donate-furniture-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-06 |
| #16 what-happens-to-your-junk-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-06 |
| #26 garden-waste-bins-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-06 |
| #22 tv-disposal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-07 |
| #32 office-furniture-removal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-07 |
| #39 renovation-waste-removal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-07 |
| #35 it-equipment-disposal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-08 |
| #N-1 weekend-junk-removal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-08 |
| #N-2 landlord-inspection-clearance-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-08 |
| #N-3 decluttering-small-dubai-apartment | cover, OG, body | `COMPLETE` — existing media reused 2026-10-09 |
| #N-4 seasonal-clear-out-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-09 |
| #N-5 pre-ramadan-clear-out-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-09 · a majlis/hosting image would make a better future cover |
| #N-6 storage-room-clearance-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-10 (Media 134, 135) |
| #N-7 garage-clearance-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-10 (Media 136, 137) |
| #N-8 garden-furniture-disposal-dubai | cover, OG, body | `COMPLETE` — original editorial images uploaded 2026-10-10 (Media 138, 139) |
| #N-9 balcony-clearance-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 138, 117) |
| #N-10 childrens-room-clearance-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 98, 99) |
| #N-11 packing-material-disposal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 114, 119) |
| #N-12 bed-frame-disposal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 100, 81) |
| #N-13 townhouse-clearance-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 96, 79) |
| #N-14 broken-furniture-disposal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-15 (Media 104, 101) |
| #N-15 carpet-disposal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-16 (Media 88, 134) |
| #N-16 sofa-bed-removal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-16 (Media 84, 75) |
| #N-18 dryer-disposal-dubai | cover, OG, body | `COMPLETE` — existing assets reused 2026-10-16 (repository post) |
| #N-19 dining-table-removal-dubai | cover, OG, body | `COMPLETE` — existing assets reused 2026-10-16 (repository post) |
| #N-20 armchair-removal-dubai | cover, OG, body | `COMPLETE` — existing assets reused 2026-10-16 (repository post) |
| #N-21 freezer-disposal-dubai | cover, OG, body | `COMPLETE` — existing fridge cover and route asset reused 2026-10-17 (repository post) |
| #N-22 oven-removal-dubai | cover, OG, body | `COMPLETE` — existing household-load cover and route asset reused 2026-10-17 (repository post) |
| #N-23 dishwasher-removal-dubai | cover, OG, body | `COMPLETE` — existing laundry-room cover and route asset reused 2026-10-17 (repository post) |
| #N-24 furniture-dismantling-dubai | cover, OG, body | `COMPLETE` — existing flat-pack cover and wardrobe dismantling plan reused 2026-10-18 (repository post) |
| #N-25 maids-room-clearance-dubai | cover, OG, body | `COMPLETE` — existing villa-handover cover and villa grouping plan reused 2026-10-18 (repository post) |
| #N-26 shop-clearance-dubai | cover, OG, body | `COMPLETE` — existing office strip-out cover and phasing plan reused 2026-10-18 (repository post) |
| #N-27 landscaping-waste-removal-dubai | cover, OG, body | `COMPLETE` — existing garden-furniture cover and grouping image reused 2026-10-19 (repository post) |
| #N-28 majlis-clearance-dubai | cover, OG, body | `COMPLETE` — existing villa-handover cover and villa grouping plan reused 2026-10-19 (repository post) |
| #N-29 restaurant-equipment-removal-dubai | cover, OG, body | `COMPLETE` — existing office strip-out cover and phasing plan reused 2026-10-19 (repository post) |
| #N-30 tree-branch-removal-dubai | cover, OG, body | `COMPLETE` — existing palm-frond cover and garden grouping image reused 2026-10-20 (repository post) |
| #N-31 villa-storage-clearance-dubai | cover, OG, body | `COMPLETE` — existing storage-room cover and sorting image reused 2026-10-20 (repository post) |
| #N-32 office-relocation-junk-removal-dubai | cover, OG, body | `COMPLETE` — existing office-furniture cover and sorting plan reused 2026-10-20 (repository post) |
| #N-33 grass-clippings-disposal-dubai | cover, OG, body | `COMPLETE` — existing palm-frond cover and garden grouping image reused 2026-10-21 (repository post) |
| #N-34 studio-apartment-clearance-dubai | cover, OG, body | `COMPLETE` — existing crew-arrival cover and storage-room sorting image reused 2026-10-21 (repository post) |
| #N-35 school-office-clearance-dubai | cover, OG, body | `COMPLETE` — existing office-furniture cover and sorting plan reused 2026-10-21 (repository post) |
| #N-36 hedge-trimming-waste-removal-dubai | cover, OG, body | `COMPLETE` — existing palm-frond cover and garden grouping image reused 2026-10-22 (repository post) |
| #N-37 office-desk-removal-dubai | cover, OG, body | `COMPLETE` — existing office strip-out cover, office sorting plan, IT sorting workflow and route plan reused 2026-10-22 (repository post) |
| #N-38 property-clearance-dubai | cover, OG, body | `COMPLETE` — existing empty-room cover, estate sorting plan and handover checklist plan reused 2026-10-22 (repository post) |
| #N-39 villa-garden-waste-removal-dubai | cover, OG, body | `COMPLETE` — existing garden-furniture cover and garden grouping image reused 2026-10-23 (repository post) |
| #N-40 bedroom-furniture-removal-dubai | cover, OG, body | `COMPLETE` — existing wardrobe cover and dismantling-plan image reused 2026-10-23 (repository post) |
| #N-41 retail-fit-out-waste-removal-dubai | cover, OG, body | `COMPLETE` — existing office strip-out cover and renovation sorting image reused 2026-10-23 (repository post) |
| #N-42 l-shaped-sofa-removal-dubai | cover, OG, body | `COMPLETE` — existing sofa-doorway cover and route-measurement image reused 2026-10-24 (repository post) |
| #N-43 apartment-furniture-removal-dubai | cover, OG, body | `COMPLETE` — existing tower bulky-item cover and route-measurement image reused 2026-10-24 (repository post) |
| #N-44 office-waste-collection-dubai | cover, OG, body | `COMPLETE` — existing office-furniture cover and sorting image reused 2026-10-24 (repository post) |
| #C25 media-wall-unit-removal-dubai | cover, OG, body | `COMPLETE` — existing TV-on-console cover and flat-pack condition image reused 2026-10-29 (repository post). A dedicated media-wall photograph would make a clearer future cover. |
| #H24 clear-apartment-before-selling-dubai | cover, OG, body | `COMPLETE` — existing empty-room cover and estate sorting plan reused 2026-10-29 (repository post) |
| #E30 cooker-hood-removal-dubai | cover, body | `COMPLETE` — existing refrigerator-at-kitchen-door cover reused 2026-10-28 (repository post). No cooker-hood photograph exists; the cover shows a different kitchen appliance. A hood-specific image would be a clearer future cover. |
| #A34 bicycle-removal-dubai | cover, OG | `COMPLETE` — existing garage cover reused 2026-10-28 (repository post). The stored alt already includes bicycles in the garage. |
| #G22 trampoline-removal-dubai | cover, OG, body | `COMPLETE` — existing garden-furniture cover and garden grouping image reused 2026-10-30 (repository post). No trampoline-specific image exists; a dedicated image would make a clearer future cover. |
| #G23 bbq-grill-disposal-dubai | cover, OG, body | `COMPLETE` — existing garden-furniture cover and accepted-versus-excluded diagram reused 2026-10-30 (repository post). The body image visibly includes the gas-cylinder exclusion; a grill-specific cover would be clearer in future. |
| #F21 wet-cardboard-after-a-leak-dubai | cover, body | `COMPLETE` — existing moving-boxes cover and sorting-plan image reused 2026-11-01 (repository post). Neither image shows wet board; a soaked-cardboard photograph would make a clearer future cover. |
| #M31 bulky-pickup-after-handover-dubai | cover, body | `COMPLETE` — existing handover-inspection cover and empty-room image reused 2026-11-01 (repository post). |
| #H25 flatmate-left-furniture-dubai | cover, body | `COMPLETE` — existing grouped-furniture cover and sorting-plan image reused 2026-11-02 (repository post). The cover is a sofa, chair, cabinet and shelving by a doorway, not a named shared flat. |
| #H26 short-let-furnished-flat-clearance-dubai | cover, body | `COMPLETE` — existing sofa-by-doorway cover and sofa-route plan reused 2026-11-02 (repository post). Neither image shows a short-let manager or a named tower. |
| #E31 plumbed-water-dispenser-removal-dubai | cover, body | `COMPLETE` — existing refrigerator cover and refrigerator route plan reused 2026-11-04 (repository post). Neither image shows a drinking-water cabinet or a capped pipe. |
| #F22 product-boxes-not-moving-boxes-dubai | cover, body | `COMPLETE` — existing warehouse cover and warehouse zone plan reused 2026-11-04 (repository post). The images show a clearance zone and a route to a shutter, not a counted stack of product cartons. |
| #J14 parking-bay-locker-clearance-dubai | cover, body | `COMPLETE` — existing storage-room cover and apartment route plan reused 2026-11-05 (repository post). The cover is a sunlit storage room. The plan is an apartment path to a lift. Neither image shows a parking-bay locker or a basement cage. |
| #H27 show-flat-furniture-not-yours-dubai | cover, body | `COMPLETE` — existing estate-clearance cover and sorting plan reused 2026-11-05 (repository post). The images show household groups and a document box, not a show flat or a supplier’s release. |
| #E32 home-printer-and-cables-dubai | cover, body | `COMPLETE` — existing office-IT cover and sorting diagram reused 2026-11-06 (repository post). The cover is grouped office computers in a commercial hallway. The diagram separates office hardware beside a loading route. Neither image shows a home printer or a household cable box. |
| #C27 old-furniture-still-there-on-delivery-day-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover and apartment route plan reused 2026-11-06 (repository post). The cover is a sofa, chair and cabinet beside a doorway. The plan is items kept off a path to a lift. Neither image shows a retailer, a second vehicle or two teams at one door. |
| #F23 polystyrene-after-appliance-delivery-dubai | cover, body | `COMPLETE` — existing arrival cover reused for both 2026-11-07 (repository post). The image is boxes, a chair, a small appliance and a rolled rug by a door. It does not show polystyrene shapes or loose beads. |
| #A36 duvets-that-will-not-fit-a-chute-dubai | cover, body | `COMPLETE` — existing mattress cover reused for both 2026-11-07 (repository post). The image is a mattress by a bedroom door. It does not show duvets, pillows or a chute. |
| #C28 oversized-framed-picture-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-07 (repository post). The image is a sofa, chair, cabinet and shelving by a doorway. It does not show a framed picture, glazing or a wall hook. |
| #C29 freestanding-kitchen-trolley-dubai | cover, body | `COMPLETE` — existing refrigerator-at-kitchen-door cover reused for both 2026-11-07 (repository post). The image is a refrigerator, not a trolley, and it does not show wheels or drawers. |
| #C30 home-standing-desk-removal-dubai | cover, body | `COMPLETE` — existing office-furniture cover reused for both 2026-11-08 (repository post). The image is a workplace floor of desks, chairs and cabinets. It does not show one standing desk in a home, a lifting column or a hand crank. |
| #E33 keyboard-and-amplifier-removal-dubai | cover, body | `COMPLETE` — existing acceptance-guide cover reused for both 2026-11-08 (repository post). The image is a sofa, boxes and an appliance by a home doorway. It does not show a musical keyboard, an amplifier, a stand or a pedal. |
| #E34 projector-and-screen-removal-dubai | cover, body | `COMPLETE` — existing television cover reused for both 2026-11-09 (repository post). The image is an older flat-screen television on a console in a living room. It does not show a projector, a pull-down screen, a tripod or a ceiling bracket. |
| #A37 drum-kit-removal-dubai | cover, body | `COMPLETE` — existing tower bulky-item cover reused for both 2026-11-09 (repository post). The image is a wrapped cabinet on a trolley beside a padded service lift. It does not show a drum, a stand or a cymbal. |
| #F24 shredded-paper-out-of-furniture-load-dubai | cover, body | `COMPLETE` — existing office-furniture cover reused for both 2026-11-10 (repository post). The image is a workplace floor of desks, chairs and cabinets. It does not show a sack of shredded paper, an open drawer or a labelled bag. |
| #H28 lost-property-box-managed-building-dubai | cover, body | `COMPLETE` — existing estate-clearance cover reused for both 2026-11-10 (repository post). The image is a living room with household boxes and a notebook. It does not show a managed building’s store, a lost-property label or a management message. |
| #E35 dehumidifier-removal-dubai | cover, body | `COMPLETE` — existing refrigerator cover reused for both 2026-11-11 (repository post). The image is an empty refrigerator beside a kitchen doorway. It does not show a dehumidifier, a tank, a hose or a closed room. |
| #C31 floor-lamp-taller-than-doorway-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-11 (repository post). The image is a sofa, a chair, a cabinet and shelving beside a doorway. It does not show a floor lamp, a shade, a stem or a base. |
| #F25 plastic-crates-after-unpacking-dubai | cover, body | `COMPLETE` — existing arrival cover reused for both 2026-11-12 (repository post). The image is boxes, a chair, a small appliance and a rolled rug beside an open door. It does not show a plastic crate, a lid or a nested stack. |
| #C32 camp-bed-removal-dubai | cover, body | `COMPLETE` — existing wardrobe cover reused for both 2026-11-12 (repository post). The image is a wooden wardrobe with padded corners beside a bedroom doorway. It does not show a camp bed, a folding frame or a gap behind the wardrobe. |
| #C33 high-chair-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-13 (repository post). The image is a sofa, a chair, a cabinet and shelving beside a doorway. It does not show a high chair, a tray, a strap or a fold. |
| #A38 stroller-removal-dubai | cover, body | `COMPLETE` — existing corridor cover reused for both 2026-11-13 (repository post). The image is a residential corridor and an open doorway with household items staged. It does not show a stroller, a fold, a wheel or a basket. |
| #C34 dining-chairs-without-the-table-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-14 (repository post). The image is a sofa, a chair, a cabinet and shelving beside a doorway. It does not show a counted set of dining chairs, or a table that is staying. |
| #C35 bedside-tables-only-dubai | cover, body | `COMPLETE` — existing mattress cover reused for both 2026-11-14 (repository post). The image is a mattress beside a bedroom doorway. It does not show a bedside table, a drawer or a pair. |
| #C36 sideboard-after-tv-removed-dubai | cover, body | `COMPLETE` — existing television cover reused for both 2026-11-15 (repository post). The image is an older flat-screen television still sitting on a console in a living room. It does not show a sideboard after the screen has left, an empty drawer, or a measured length. |
| #C37 bar-stools-that-will-not-stack-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-15 (repository post). The image is a sofa, a chair, a cabinet and shelving beside a doorway. It does not show a bar stool, a footrest, a gas lift, or a set that will not stack. |
| #E36 office-pantry-microwave-dubai | cover, body | `COMPLETE` — existing refrigerator cover reused for both 2026-11-16 (published repository post). The image is an empty refrigerator beside a kitchen doorway. It does not show a microwave, a glass plate, a pantry shelf or a waste sack. |
| #C38 waiting-room-chair-stack-dubai | cover, body | `COMPLETE` — existing office-floor cover reused for both 2026-11-16 (published repository post). The image is desks, task chairs and cabinets in an office, with a clear corridor. It does not show a waiting room, a nested stack, or a counted set of waiting-room chairs. |
| #C39 coat-stand-removal-dubai | cover, body | `COMPLETE` — existing entry-staging cover reused for both 2026-11-17 (published repository post). The image is boxes, an old chair, a small appliance and a rolled rug beside a clear path to an open apartment door. It does not show a coat stand, a ring of hooks, a door closer or a measured opening. |
| #A39 playpen-removal-dubai | cover, body | `COMPLETE` — existing corridor cover reused for both 2026-11-17 (published repository post). The image is an apartment corridor and open doorway with household items staged. It does not show a playpen, a stuck rail, a centre hub or a stack of panels. |
| #E37 single-home-monitor-removal-dubai | cover, body | `COMPLETE` — existing television cover reused for both 2026-11-18 (published repository post). The image is a flat-screen television on a console in an apartment living room. It does not show a computer monitor, a stand release, a desk arm, leads or a cracked panel. |
| #F26 foam-wrap-from-furniture-delivery-dubai | cover, body | `COMPLETE` — existing entry-staging cover reused for both 2026-11-18 (published repository post). The image is boxes, an old chair, a small appliance and a rolled rug beside a clear path to an open apartment door. It does not show foam sheet, bubble wrap, stretch film or bagged packaging. |
| #C40 shoe-cabinet-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-19 (published repository post). The image is a sofa, a chair, a cabinet and shelving beside a doorway. It does not show a shoe cabinet in a narrow hall, an open door of shoes, a wall fixing or a measured gap. |
| #E38 vacuum-cleaner-removal-dubai | cover, body | `COMPLETE` — existing acceptance-guide cover reused for both 2026-11-19 (published repository post). The image is a sofa, stacked boxes and an appliance beside an open doorway. It does not show a vacuum cleaner, a hose, a dust compartment, a battery or a cupboard. |
| #E39 pedestal-fan-removal-dubai | cover, body | `COMPLETE` — existing corridor cover reused for both 2026-11-20 (published repository post). The image is a residential corridor and an open doorway with household items staged. It does not show a pedestal fan, a guard, a pole, a base or a stuck joint. |
| #C41 ironing-board-removal-dubai | cover, body | `COMPLETE` — existing wardrobe cover reused for both 2026-11-20 (published repository post). The image is a wooden wardrobe with padded corners beside a bedroom doorway. It does not show an ironing board, a cover, a leg, a latch or a door stopped by a board. |
| #C42 drying-rack-removal-dubai | cover, body | `COMPLETE` — existing laundry-room cover reused for both 2026-11-21 (published repository post). The image is a washer and a dryer in a utility room, with a sink and hose connections. It does not show a drying rack, a wing, a peg, a railing or a balcony door. |
| #A40 pet-carrier-removal-dubai | cover, body | `COMPLETE` — existing storage-room cover reused for both 2026-11-21 (published repository post). The image is shelves, boxes, a rolled rug and a worn table in a storage room. It does not show a pet carrier, a grille, a latch, bedding or a bowl. |
| #F27 laundry-basket-stack-dubai | cover, body | `COMPLETE` — existing laundry-room cover reused for both 2026-11-22 (published repository post). The image is a washer and a dryer in a utility room, with a sink and hose connections. It does not show a laundry basket, a handle, a lid, a nest or a stack. |
| #A41 suitcases-after-a-trip-dubai | cover, body | `COMPLETE` — existing leaving-checklist cover reused for both 2026-11-22 (published repository post). The image is a checklist notebook and stacked moving boxes. It does not show a suitcase, a zip, a wheel, a lock or a handle. |
| #C43 magazine-file-holder-dubai | cover, body | `COMPLETE` — existing office-floor cover reused for both 2026-11-23 (published repository post). The image is desks, task chairs and cabinets in an office, with a clear corridor. It does not show a magazine file, a lip, a pocket, a magazine or a home desk. |
| #A42 bathroom-scale-and-bin-dubai | cover, body | `COMPLETE` — existing acceptance-guide cover reused for both 2026-11-23 (published repository post). The image is a sofa, stacked boxes and an appliance beside an open doorway. It does not show a bathroom scale, a bin, a pedal, a lid or a fixture. |
| #E40 sewing-machine-removal-dubai | cover, body | `COMPLETE` — existing fridge cover reused for both 2026-11-24 (published repository post). The image is an empty refrigerator beside a kitchen doorway. It does not show a sewing machine, a bobbin, a needle, a case, a foot pedal or a cabinet. |
| #A43 guitar-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-24 (published repository post). The image is a sofa, a chair, a cabinet and dismantled shelving beside a doorway. It does not show a guitar, a neck, a case, a string or a stand. |
| #A44 cooler-box-removal-dubai | cover, body | `COMPLETE` — existing storage-room cover reused for both 2026-11-25 (published repository post). The image is shelves, boxes, a rolled rug and a worn table in a storage room. It does not show a cooler box, a lid, a drain plug, an ice pack or a handle. |
| #G27 garden-hose-reel-removal-dubai | cover, body | `COMPLETE` — existing patio-furniture cover reused for both 2026-11-25 (published repository post). The image is weathered outdoor chairs and a table beside stacked cushions and empty pots. It does not show a hose reel, a hose, a tap, a bracket or a crank. |
| #C44 freestanding-noticeboard-removal-dubai | cover, body | `COMPLETE` — existing office-floor cover reused for both 2026-11-26 (published repository post). The image is desks, task chairs and cabinets in an office, with a clear corridor. It does not show a noticeboard, a pin, a cork face, a wheeled stand or a hook. |
| #A45 bean-bag-removal-dubai | cover, body | `COMPLETE` — existing sofa-doorway cover reused for both 2026-11-27 (published repository post). The image is a large beige corner sofa across a narrow apartment doorway. It does not show a bean bag, a zip, beads, a liner or a split seam. |
| #F28 shop-back-room-cartons-dubai | cover, body | `COMPLETE` — existing warehouse cover reused for both 2026-11-27 (published repository post). The image is an organised warehouse with retained stock, a clearance zone and a route to a loading shutter. It does not show a shop back room, a trading counter, a carton stack or a service corridor. |
| #C45 console-table-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-28 (published repository post). The image is a sofa, a chair, a cabinet and dismantled shelving beside a doorway. It does not show a hallway console table, a drawer, a hall wall or a mirror. |
| #M32 plastic-playhouse-removal-dubai | cover, body | `COMPLETE` — existing patio-furniture cover reused for both 2026-11-28 (published repository post). The image is weathered outdoor chairs and a table beside stacked cushions and empty pots. It does not show a plastic playhouse, a door flap, a peg or a gate. |
| #K22 salon-end-of-day-waste-dubai | cover, body | `COMPLETE` — existing tied-bags pickup cover reused for both 2026-11-28 (published repository post). The image is a pickup truck at a kerb with an open bed piled with tied black rubbish bags. It does not show a salon, hair, products or a back-of-house route. |
| #A46 cat-tree-removal-dubai | cover, body | `COMPLETE` — existing grouped-items-by-an-open-door cover reused for both 2026-11-28 (published repository post). The image is boxes, an old chair, a small appliance and a rolled rug beside a clear path to an open apartment door. It does not show a cat tree, a hallway tree or any pet item. |
| #F29 marketplace-seller-cartons-dubai | cover, body | `COMPLETE` — existing storage-room cover reused for both 2026-11-30 (published repository post). The image is shelves, boxes, a rolled rug and a worn table in a sunlit storage room. It does not show a marketplace-seller spare room or a counted carton stack. |
| #C46 bathroom-vanity-unit-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused for both 2026-11-30 (published repository post). The image is a sofa, a chair, a cabinet and dismantled shelving beside a doorway. It does not show a bathroom vanity, a basin or a bathroom. |
| #M33 dog-kennel-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture cover reused for both 2026-12-02 (published repository post). The image is weathered outdoor chairs, a table, cushions and pots on a patio. It does not show a dog kennel, a doorway, a roof or a base. |
| #K23 cafe-closing-waste-dubai | cover, body | `COMPLETE` — existing tied-bags pickup image reused for both 2026-12-02 (published repository post). The image is a white pickup at a kerb with tied black rubbish bags piled in its open bed. It does not show a cafe, sorted groups or a route out. |
| #A47 car-seat-removal-dubai | cover, body | `COMPLETE` — existing what-we-take cover reused for both 2026-12-03 (published repository post). The image is a living room with a fabric sofa, stacked moving boxes and an appliance beside an open doorway. It does not show a car seat, a harness, a shell or a base.
| #F30 catering-cartons-villa-dubai | cover, body | `COMPLETE` — existing villa-clearance-groups plan reused for both 2026-12-03 (published repository post). The image shows household items grouped beside a clear route through a villa to an open patio. It does not show cartons, a party or a caterer’s trays. |
| #C47 kitchen-dresser-removal-dubai | cover, body | `COMPLETE` — existing furniture-by-doorway cover reused as the cover and the existing tower-route-measurement plan reused as the body image, both 2026-12-04 (published repository post). The cover is a sofa, a chair, a cabinet and dismantled shelving grouped beside a clear apartment doorway. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a kitchen dresser, plates or a plate rail, and the body caption says so.
| #M34 inflatable-paddling-pool-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture cover reused as the cover and the existing garden-furniture grouping image reused as the body image, both 2026-12-04 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is outdoor furniture, branches, pots and cushions kept in separate groups. Neither shows a paddling pool, a valve or a folded parcel, and the body caption says so. |
| #K24 florist-waste-collection-dubai | cover, body | `COMPLETE` — existing warehouse-clearance cover reused for both 2026-12-05 (published repository post). The image is an organised warehouse with retained stock, a separate clearance zone and an unobstructed route to the loading shutter. It shows no flowers, stems, buckets or wrapping, and the body caption says so.
| #A48 punching-bag-removal-dubai | cover, body | `COMPLETE` — existing bulky-item tower cover reused as the cover and the existing tower-route-measurement plan reused as the body image, both 2026-12-05 (published repository post). The cover is a large wrapped cabinet on a trolley beside an open padded service lift in an apartment tower corridor. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a punching bag, a base or a spare room, and the body caption says so. |
| #F31 archive-cartons-home-office-dubai | cover, body | `COMPLETE` — existing leaving-dubai-checklist-cover reused for both 2026-12-07 (published repository post). The image is a bright apartment scene with a checklist notebook on a counter and neatly stacked moving boxes in the background. It does not show lidded archive cartons, lever-arch binders or a home study, and the body text says so. |
| #C48 drinks-cabinet-removal-dubai | cover, body | `COMPLETE` — existing old-furniture-disposal-cover reused as the cover and the existing tower-route-measurement plan reused as the body image, both 2026-12-07 (published repository post). The cover is a sofa, chair, cabinet and dismantled shelving grouped beside a clear apartment doorway. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a drinks cabinet, a drop-front flap or bottle racks, and the body text says so. |
| #M35 hanging-egg-chair-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing old-furniture-route-options image reused as the body image, both 2026-12-08 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is an old armchair at the centre of four routes. Neither shows a hanging egg chair, a basket, a chain or a stand, and the body text says so. |
| #K25 bakery-waste-collection-dubai | cover, body | `COMPLETE` — existing pickup-truck-loaded-with-waste-final reused as the cover and the existing warehouse-clearance-zone-plan reused as the body image, both 2026-12-08 (published repository post). The cover is a white pickup truck with tied black rubbish bags. The body image is a top-down warehouse plan with protected stock, a staging zone and a route to the loading door. Neither shows a bakery, trays, crates, sacks or bread, and the body text says so. |
| #A49 stepladder-removal-dubai | cover, body | `COMPLETE` — existing garage-clearance-dubai-cover reused as the cover and the existing tower-route-measurement plan reused as the body image, both 2026-12-10 (published repository post). The cover shows bicycles, shelves, cartons and worn chairs gathered in a sunlit garage. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a stepladder, and the body caption says so. |
| #F32 movers-leftover-cartons-dubai | cover, body | `COMPLETE` — existing what-we-take-cover reused as the cover and the existing crew-arrival-route-plan reused as the body image, both 2026-12-10 (published repository post). The cover is a bright Dubai apartment living room with a sofa, stacked moving boxes and an appliance beside an open interior doorway. The body image is a top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. Neither shows a mover’s heap or a crew, and the body caption says so. |
| #C49 hallway-bench-removal-dubai | cover, body | `COMPLETE` — existing sofa-doorway-cover reused as the cover and the existing sofa-route-measurement plan reused as the body image, both 2026-12-11 (published repository post). The cover is a large beige corner sofa positioned across a narrow apartment doorway. The body image is a top-down illustration of a sofa and doorway route with measuring tapes and turning arrows. Neither shows a bench or a hall, and the body caption says so. |
| #M36 hammock-stand-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing crew-arrival-route-plan reused as the body image, both 2026-12-11 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is a top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. Neither shows a hammock stand, a balcony or a frame, and the body caption says so. |
| #K26 classroom-waste-after-term-dubai | cover, body | `COMPLETE` — existing pickup-truck-loaded-with-waste-final reused as the cover and the existing weekend-access-schedule-plan reused as the body image, both 2026-12-12 (published repository post). The cover is a white pickup truck at a kerb with tied black bags piled in the open bed. The body image is a clearance planning diagram of weekend security hours, service-lift booking windows and loading-bay checkpoints. Neither shows a classroom or a school, and the body caption says so. |
| #A50 portable-clothes-rail-removal-dubai | cover, body | `COMPLETE` — existing wardrobe-removal-cover reused as the cover and the existing crew-arrival-route-plan reused as the body image, both 2026-12-12 (published repository post). The cover is a large wooden wardrobe protected with padded corners beside a clear bedroom doorway. The body image is a top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. Neither shows a clothes rail, and the body caption says so. |
| #F33 party-rubbish-chute-dubai | cover, body | `COMPLETE` — existing weekend-junk-removal-cover reused as the cover and the existing villa-clearance-groups reused as the body image, both 2026-12-13 (published repository post). The cover is a residential Dubai apartment corridor and open doorway with household items staged for a scheduled weekend clearance. The body image shows household items grouped beside a clear route through a villa to an open patio. Neither shows a party, a chute or bags of bottles, and the body caption says so. |
| #C50 chaise-longue-removal-dubai | cover, body | `COMPLETE` — existing sofa-doorway-cover reused as the cover and the existing sofa-route-measurement reused as the body image, both 2026-12-13 (published repository post). The cover is a large beige corner sofa across a narrow apartment doorway. The body image is a top-down illustration of a sofa and doorway route with measuring tapes and turning arrows. Neither shows a chaise longue, and the body caption says so. |
| #M37 patio-heater-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing gated-community-access-plan reused as the body image, both 2026-12-14 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is a top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. Neither shows a patio heater or a gas cylinder, and the body caption says so. |
| #K27 community-hall-event-waste-dubai | cover, body | `COMPLETE` — existing office-stripout-cover reused as the cover and the existing warehouse-clearance-zone-plan reused as the body image, both 2026-12-14 (published repository post). The cover is a bright office floor with furniture and loose fixtures organised beside a clear central route. The body image is a top-down warehouse plan with protected stock, a clearance staging zone and a broad route to the loading door. Neither shows a hall, chairs, bags or tableware, and the body caption says so. |
| #A51 wheelbarrow-removal-dubai | cover, body | `COMPLETE` — existing garage-clearance-dubai-cover reused as the cover and the existing gated-community-access-plan reused as the body image, both 2026-12-16 (published repository post). The cover is bicycles, shelves, cartons and worn chairs gathered in a sunlit garage. The body image is a top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. Neither shows a wheelbarrow or tools, and the body caption says so. |
| #F34 takeaway-container-stack-dubai | cover, body | `COMPLETE` — existing weekend-junk-removal-cover reused as the cover and the existing crew-arrival-route-plan reused as the body image, both 2026-12-16 (published repository post). The cover is a residential Dubai apartment corridor and open doorway with household items staged for a scheduled weekend clearance. The body image is a top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. Neither shows a kitchen, containers or bags, and the body caption says so. |
| #C51 storage-ottoman-removal-dubai | cover, body | `COMPLETE` — existing wardrobe-removal-cover reused as the cover and the existing tower-route-measurement reused as the body image, both 2026-12-17 (published repository post). The cover is a large wooden wardrobe protected with padded corners and wrap beside a clear bedroom doorway. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and lift opening marked by measuring tapes. Neither shows a storage ottoman, and the body caption says so. |
| #M38 portable-basketball-hoop-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing gated-community-access-plan reused as the body image, both 2026-12-17 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is a top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. Neither shows a basketball hoop, and the body caption says so. |
| #K28 dry-cleaner-hangers-film-dubai | cover, body | `COMPLETE` — existing warehouse-clearance-cover reused as the cover and the existing warehouse-clearance-zone-plan reused as the body image, both 2026-12-18 (published repository post). The cover is an organised warehouse with retained stock, a separate clearance zone and an unobstructed route to the loading shutter. The body image is a top-down warehouse plan with protected stock, a clearance staging zone and a broad route to the loading door. Neither shows a dry-cleaner, hangers or film, and the body caption says so. |
| #A52 kayak-removal-dubai | cover, body | `COMPLETE` — existing garage-clearance-dubai-cover reused as the cover and the existing gated-community-access-plan reused as the body image, both 2026-12-18 (published repository post). The cover is bicycles, shelves, cartons and worn chairs gathered in a sunlit garage. The body image is a top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. Neither shows a kayak or a paddleboard, and the body caption says so. |
| #F35 gift-wrapping-waste-dubai | cover, body | `COMPLETE` — existing weekend-junk-removal-cover reused as the cover and the existing crew-arrival-route-plan reused as the body image, both 2026-12-19 (published repository post). The cover is a residential Dubai apartment corridor and open doorway with household items staged neatly for a scheduled weekend clearance. The body image is a top-down apartment plan with removal items grouped away from a clear route through open doors to the lift. Neither shows wrapping paper, gift bags or gift boxes, and the body caption says so. |
| #C52 toy-chest-removal-dubai | cover, body | `COMPLETE` — existing wardrobe-removal-cover reused as the cover and the existing tower-route-measurement reused as the body image, both 2026-12-19 (published repository post). The cover is a large wooden wardrobe protected with padded corners and wrap. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a toy chest, and the body caption says so. |
| #M39 kids-plastic-slide-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing gated-community-access-plan reused as the body image, both 2026-12-20 (published repository post). The cover is weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio. The body image is a top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle. Neither shows a slide, and the body caption says so. |
| #K29 self-storage-unit-waste-dubai | cover, body | `COMPLETE` — existing warehouse-clearance-cover reused as the cover and the existing warehouse-clearance-zone-plan reused as the body image, both 2026-12-20 (published repository post). The cover is an organised warehouse with retained stock, a separate clearance zone and an unobstructed route to the loading shutter. The body image is a top-down warehouse plan with protected stock, a clearance staging zone and a broad route to the loading door. Neither shows a self-storage unit, and the body caption says so. |
| #A53 golf-bag-removal-dubai | cover, body | `COMPLETE` — existing article-storage-room-clearance-dubai-cover reused as the cover and the existing tower-route-measurement reused as the body image, both 2026-12-21 (published repository post). The cover is shelves, boxes, a rolled rug and a worn table in a sunlit storage room. The body image is a top-down apartment route with a cabinet, doorways, corridor turns and a lift opening marked by measuring tapes. Neither shows a golf bag or clubs, and the body caption says so. |
| #F36 villa-guest-weekend-rubbish-dubai | cover, body | `COMPLETE` — existing gated-community-clearance-cover reused as the cover and the existing villa-clearance-groups reused as the body image, both 2026-12-21 (published repository post). The cover is a modern villa with an open gate, a clear driveway and grouped household items inside the property boundary. The body image is household items grouped beside a clear route through a villa to an open patio. Neither shows rubbish bags or guests’ belongings, and the body caption says so. |
| #C53 kids-table-and-chairs-removal-dubai | cover, body | `COMPLETE` — existing before-crew-arrives-cover reused as the cover and the existing flatpack-condition-comparison image reused as the body image, both 2026-12-22 (published repository post). The cover is boxes, an old chair, a small appliance and a rolled rug beside a clear path to an apartment door. The body image is an intact cabinet, reusable flat-pack panels and damaged panels in separate groups with hardware. Neither shows a children’s table or small chairs, and the body text says so. |
| #M40 fire-pit-removal-dubai | cover, body | `COMPLETE` — existing garden-furniture-disposal-dubai-cover reused as the cover and the existing accepted-versus-excluded-guide diagram reused as the body image, both 2026-12-22 (published repository post). The cover is weathered outdoor chairs and a table with cushions and pots on a patio. The body image compares accepted furniture and appliances with excluded chemicals and gas cylinders. Neither shows a fire pit, a chimenea, ash or a burner, and the body text says so. |
| #K30 damaged-parcel-waste-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-23 (`public/images/articles/damaged-parcel-waste-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic loading bay staging and top-down courier-bay zone diagram; no company branding, people, labels or text. |
| #A54 table-tennis-table-removal-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-23 (`public/images/articles/table-tennis-table-removal-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic unfolded table-tennis table in a tiled room and top-down room/corridor route diagram; no branding, people or text. |
| #F37 bagged-rubbish-chute-out-of-use-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-23 (`public/images/articles/bagged-rubbish-chute-out-of-use-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic apartment entryway with tied bags indoors and top-down entryway/corridor diagram; no branding, door numbers, people or text. |
| #C54 folding-screen-removal-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-24 (`public/images/articles/folding-screen-removal-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic wooden and woven-cane three-panel home room divider beside an open hallway doorway and top-down residential floor plan with measuring lines; no branding, people, labels or text. |
| #M41 garden-statue-removal-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-24 (`public/images/articles/garden-statue-removal-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic weathered stone garden urn on a square plinth beside a villa courtyard path and top-down courtyard/side-passage route plan; no branding, people, labels or text. |
| #K31 wedding-hall-decor-waste-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-25 (`public/images/articles/wedding-hall-decor-waste-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic banquet hall post-event décor staging group separated from stacked chairs and top-down hall floor plan to service doors and lift; no branding, people, signage or text. |
| #A55 turntable-removal-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-25 (`public/images/articles/turntable-removal-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic wooden-plinth home turntable with closed acrylic cover beside a plain wooden vinyl crate and top-down living-room/hallway sorting and route plan; no branding, people, lettering or text. |
| #F38 iftar-packaging-waste-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-26 (`public/images/articles/iftar-packaging-waste-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic bright kitchen floor with separated flattened cartons, stacked foil trays, clear bottle bag and tub-held dark bags, plus top-down kitchen/hallway route diagram; no branding, people, labels or text. |
| #C55 headboard-removal-dubai | cover, OG, body | `COMPLETE` — original unbranded editorial WebP images generated and visually inspected 2026-12-26 (`public/images/articles/headboard-removal-dubai-cover.webp` 1920×1080, `-cover-1200x630.webp` OG, `-body.webp` 1536×1024; published repository post). Generic sunlit bedroom with detached tufted headboard and bagged bolts by the open door while the bed stays in place, plus top-down bedroom/corridor/lift measurement plan; no branding, people or text. |
| #F39 burst-bin-bag-landing-dubai | cover, OG, body | `COMPLETE` — owner-approved fallback 2026-12-27 during image-generation quota exhaustion (published repository post): reused existing inspected cover `bagged-rubbish-chute-out-of-use-dubai-cover` (shows contained tied bags in a tub indoors by an apartment door, not a burst bag on a landing; candidate for a dedicated generated cover once quota resets) + new programmatic architectural WebP body diagram visually inspected 2026-12-27 (`public/images/articles/burst-bin-bag-landing-dubai-body.webp` 1536×1024; top-down flat staging zone, clear tower landing past closed chute recess, and lift route; no branding, people or text). |
| #A56 evaporative-cooler-removal-dubai | cover, OG, body | `COMPLETE` — owner-approved fallback 2026-12-27 during image-generation quota exhaustion (published repository post): reused existing inspected cover `what-we-take-cover` (shows a modern living room with a sofa, moving boxes and a generic appliance beside a doorway, not an evaporative cooler; candidate for a dedicated generated cover once quota resets) + new programmatic architectural WebP body diagram visually inspected 2026-12-27 (`public/images/articles/evaporative-cooler-removal-dubai-body.webp` 1536×1024; top-down balcony evaporative cooler with coiled cord, drain bucket, width markers and route through sliding terrace door, living room and corridor; no branding, people or text). |
| #F40 bbq-leftover-trash-bags-dubai | cover, OG, body | `COMPLETE` — existing inspected images reused 2026-12-28 at owner’s instruction (published repository post): `iftar-packaging-waste-dubai-cover` (cover + OG; shows indoor kitchen staging of flattened cartons, foil trays, clear bottle bag and two tied black bags in a grey tub, not an outdoor barbecue) and `gated-community-access-plan` (body; top-down villa and community access plan with grouped household items through the gate to a vehicle, not barbecue trash bags specifically; body text states so honestly). |
| #C56 bar-cart-removal-dubai | cover, OG, body | `COMPLETE` — existing inspected images reused 2026-12-28 at owner’s instruction (published repository post): `old-furniture-disposal-cover` (cover + OG; shows a sofa, chair, cabinet and dismantled shelving beside a clear doorway, not a bar cart) and `tower-route-measurement` (body; top-down apartment route with a cabinet, doorways, corridor turns and lift opening marked by measuring tapes, not a wheeled bar cart specifically; body text states so honestly). |
| #F41 garage-sale-leftover-trash-dubai | cover, OG, body | `COMPLETE` — existing inspected images reused 2026-12-29 (published repository post): `garage-clearance-dubai-cover` (cover + OG; shows bicycles, shelves, cartons and worn chairs in a sunlit garage, not a post-garage-sale driveway) and `article-garage-clearance-dubai-body` (body; separate groups of garage belongings and materials needing special handling, not a garage sale specifically; body text states so honestly). |
| #F42 kids-party-trash-bags-dubai | cover, OG, body | `COMPLETE` — existing inspected images reused 2026-12-29 (published repository post): `weekend-junk-removal-cover` (cover + OG; shows an apartment corridor and open doorway with household items staged for weekend clearance, not a children’s birthday party) and `crew-arrival-route-plan` (body; top-down apartment plan with removal items grouped away from a clear route to the lift, not kids’ party trash bags specifically; body text states so honestly). |
| #F43 empty-water-bottle-stack-dubai | cover, OG, body | `COMPLETE` — fallback during `generate_image` quota cooldown 2026-12-30 (published repository post): reused existing inspected cover `bagged-rubbish-chute-out-of-use-dubai-cover` (shows tied bags and cartons indoors beside an apartment door, not a stack of five-gallon water jugs; candidate for a dedicated generated cover once quota resets) + new programmatic architectural WebP body diagram visually inspected 2026-12-30 (`public/images/articles/empty-water-bottle-stack-dubai-body.webp` 1536×1024; top-down flat staging zone with six empty pale-blue dispenser jugs, clear bottle bag, flat carton bundle, two separate held-back jugs, width markers and lift route; no branding, people or text). |
| #A57 massage-chair-removal-dubai | cover, OG, body | `COMPLETE` — fallback during `generate_image` quota cooldown 2026-12-30 (published repository post): reused existing inspected cover `bulky-item-tower-cover` (shows a wrapped cabinet on a trolley beside an open padded service lift, not a massage chair; candidate for a dedicated generated cover once quota resets) + new programmatic architectural WebP body diagram visually inspected 2026-12-30 (`public/images/articles/massage-chair-removal-dubai-body.webp` 1536×1024; top-down living-room plan showing an upright electric massage chair with coiled cord and handset, chair/doorway/corridor/lift measurement markers and dashed exit route; no branding, people or text). |
| #M42 patio-umbrella-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2026-12-31 (published repository post): `public/images/articles/patio-umbrella-removal-dubai-cover.webp` (1536×1024; sun-faded beige cantilever patio umbrella folded shut and tied in a four-piece concrete cross-base on travertine pavers beside a cream villa boundary wall and potted palms) + `patio-umbrella-removal-dubai-cover-1200x630.webp` (OG crop) + `patio-umbrella-removal-dubai-body.webp` (1536×1024; folded centre-pole umbrella lifted out of a round concrete stand on a shaded tiled villa terrace with wooden garden side gate down a clear paved walkway). No company branding, crew, vehicles, people, logos or legible text. |
| #E41 garment-steamer-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2026-12-31 (published repository post): `public/images/articles/garment-steamer-removal-dubai-cover.webp` (1536×1024; unplugged white and brushed-silver floor-standing garment steamer with telescopic pole, coat hanger, steam hose, empty clear water tank beside wheeled base and coiled power cord on light apartment tiles) + `garment-steamer-removal-dubai-cover-1200x630.webp` (OG crop) + `garment-steamer-removal-dubai-body.webp` (1536×1024; upright standing steamer parked inside a clear apartment hallway on a folded towel with detached empty tank, looped steam hose and coiled cord). No company branding, crew, vehicles, people, logos or legible text. |
| #C57 changing-table-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-01 (published repository post): `public/images/articles/changing-table-removal-dubai-cover.webp` (1536×1024; empty light-wood open-shelf nursery changing table with raised safety rails standing free beside an open white bedroom doorway with wiped foam changing pad on bottom shelf) + `changing-table-removal-dubai-cover-1200x630.webp` (OG crop) + `changing-table-removal-dubai-body.webp` (1536×1024; empty white wooden open-shelf changing table on castors rolled slightly away from bedroom wall beside open doorway into a clear tiled hallway with changing pad on bottom shelf). No company branding, crew, vehicles, people, logos or legible text. |
| #E42 espresso-machine-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-01 (published repository post): `public/images/articles/espresso-machine-removal-dubai-cover.webp` (1536×1024; unplugged brushed stainless-steel domestic countertop espresso machine on pale quartz kitchen counter with empty clear water tank, empty stainless drip tray, detached portafilter and neatly coiled black power cord) + `espresso-machine-removal-dubai-cover-1200x630.webp` (OG crop) + `espresso-machine-removal-dubai-body.webp` (1536×1024; unplugged matte-black and brushed-steel automatic bean-to-cup domestic coffee machine on folded dry cloth on pale quartz counter with detached empty water tank, drip tray, grounds bin and coiled cord). No company branding, crew, vehicles, people, logos or legible text. |
| #G28 christmas-tree-disposal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-01 (published repository post): `public/images/articles/christmas-tree-disposal-dubai-cover.webp` (1536×1024; bare undecorated natural cut pine Christmas tree standing in empty metal stand on folded beige drop sheet on light apartment tiles near open doorway with dry needles contained) + `christmas-tree-disposal-dubai-cover-1200x630.webp` (OG crop) + `christmas-tree-disposal-dubai-body.webp` (1536×1024; unlit artificial Christmas tree disassembled into three folded green branch sections beside empty cardboard box and coiled unplugged power adapter in clear hallway). No company branding, crew, vehicles, people, logos or legible text. |
| #G29 sun-lounger-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-01 (published repository post): `public/images/articles/sun-lounger-removal-dubai-cover.webp` (1536×1024; weathered sun-faded aluminium and beige mesh outdoor sun lounger folded flat beside stacked faded cushions on travertine pavers of a quiet villa pool terrace near cream boundary wall and potted palms) + `sun-lounger-removal-dubai-cover-1200x630.webp` (OG crop) + `sun-lounger-removal-dubai-body.webp` (1536×1024; two weathered white plastic outdoor pool sun loungers stacked neatly flat on shaded tiled villa terrace beside clear paved walkway to wooden side gate). No company branding, crew, vehicles, people, logos or legible text. |
| #E43 soundbar-and-subwoofer-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-01 (published repository post): `public/images/articles/soundbar-and-subwoofer-removal-dubai-cover.webp` (1536×1024; unplugged matte-black home theater soundbar, compact black cube subwoofer and two small surround speakers set neatly on folded beige cotton cloth beside bare media console and open hallway doorway with coiled cables) + `soundbar-and-subwoofer-removal-dubai-cover-1200x630.webp` (OG crop) + `soundbar-and-subwoofer-removal-dubai-body.webp` (1536×1024; pair of unplugged dark-wood floorstanding stereo speakers and compact black subwoofer parked inside clear apartment hallway beside small open cardboard box of coiled speaker leads). No company branding, crew, vehicles, people, logos or legible text. |
| #K32 conference-table-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-02 (published repository post): `public/images/articles/conference-table-removal-dubai-cover.webp` (1536×1024; long multi-section walnut-veneer boardroom conference table inside a glass-walled Dubai office meeting room with chairs cleared away, recessed central cable grommets open, and unplugged power/HDMI cords neatly coiled beside closed floor box on grey carpet tiles) + `conference-table-removal-dubai-cover-1200x630.webp` (OG crop) + `conference-table-removal-dubai-body.webp` (1536×1024; two separated walnut-veneer conference table leaf panels resting vertically on a padded grey moving blanket against a plain office wall beside two detached matte-black steel leg frames, a zipper bag of bolts, and coiled unplugged cables). No company branding, crew, vehicles, people, logos or legible text. |
| #A58 kids-ride-on-car-removal-dubai | cover, OG, body | `COMPLETE` — original generated editorial WebP images visually inspected 2027-01-02 (published repository post): `public/images/articles/kids-ride-on-car-removal-dubai-cover.webp` (1536×1024; scuffed sun-faded red plastic unbranded children’s electric ride-on toy car parked on cream stone pavers outside a bright Dubai villa garage door with coiled black wall charger and plain handheld remote on the seat) + `kids-ride-on-car-removal-dubai-cover-1200x630.webp` (OG crop) + `kids-ride-on-car-removal-dubai-body.webp` (1536×1024; weathered light-blue unbranded plastic children’s ride-on toy jeep inside a sunlit Dubai villa garage threshold with removable seat set aside on dry flattened cardboard beside an unplugged black sealed battery pack and coiled wall charger). No company branding, automaker emblems, crew, vehicles, people, logos or legible text. |
| #N-17 water-heater-removal-dubai | cover, OG, body | `COMPLETE` — existing media reused 2026-10-16 (Media 73, 77) · a water-heater image would make a better future cover |
| #6 end-of-tenancy | body | `NEEDED` |
| #11 junk-gone-today | body | `NEEDED` |
| #20 washing-machine-removal | body | `NEEDED` |

**These are the slots where generated editorial imagery is now the better route** (`image.md`, *Editorial imagery for articles*) — a sofa wedged in a doorway and a protected goods lift are both specific enough that generic stock keeps failing the relevance test.

---

## Deferred work

### IB-AUDIT-1 · Audit and correct existing website images and alt text

**Status:** `DEFERRED` — logged 2026-09-20, **not to be actioned now.**

**Scope.** The AI-generated library is already published on the homepage, About page and service pages, where it reads as documentary photography of this business, and some alt text asserts company ownership of the people shown.

**What the audit needs to cover:**

| # | Item |
|---|---|
| 1 | **Misleading alt text.** `scripts/seed-images.ts` line 67 states *“Two uniformed **Junk Services Dubai crew** carrying a wrapped sofa…”* — a claim now known to be false. **Highest priority in this item**; it is a false statement in live page content and is correctable independently of any decision about the images themselves. |
| 2 | **Generic “crew” alt text.** Seven further alts describe *“crew”*, *“three crew”*, *“two crew in green uniforms” etc. On the company’s own site these still read as its crew. Decide whether to reword or replace. |
| 3 | **Published AI imagery.** Homepage, About and the twelve service pages. Options: replace with licensed or own photography, retain with honest framing, or accept knowingly — a business decision, not a documentation one. |
| 4 | **`Logo.png`.** Also carries the OpenAI C2PA credentials. A generated brand mark is a different case from generated documentary photography and is likely acceptable, but should be noted deliberately rather than by omission. |
| 5 | **Seed-script descriptions.** `scripts/seed-images.ts` and `public/images/areas/CREDITS.md` both describe the library as *“the site’s own crew photography”*. Correct once the decision on item 3 is taken. |

**Not in scope of this item:** the 25 Wikimedia Commons area photographs, which are genuine licensed material with verified attribution and are unaffected.

**Dependencies:** requires a business decision on item 3 before items 3 and 5 can complete. Items 1 and 2 can proceed independently. Any change here is a **code change** to `scripts/seed-images.ts` plus a re-run, or direct edits in `/admin`.

**Why deferred:** it does not block article production. Article covers take Route C and are unaffected by the published library.

---

## Change log

| Date | Change |
|---|---|
| 2027-01-02 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for K32 (`conference-table-removal-dubai`) and A58 (`kids-ride-on-car-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, automaker emblems, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2027-01-01 | Generated, visually inspected and converted to WebP q82 six original unbranded editorial images (plus three 1200×630 OG crops) under `public/images/articles/` for G28 (`christmas-tree-disposal-dubai`), G29 (`sun-lounger-removal-dubai`) and E43 (`soundbar-and-subwoofer-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. All three articles are published repository posts. |
| 2027-01-01 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for C57 (`changing-table-removal-dubai`) and E42 (`espresso-machine-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2026-12-31 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for M42 (`patio-umbrella-removal-dubai`) and E41 (`garment-steamer-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2026-12-30 | Image fallback during `generate_image` quota exhaustion (`retry after 1h53m59s`, user skipped image prompt, established recommended fallback applied) for F43 (`empty-water-bottle-stack-dubai`) and A57 (`massage-chair-removal-dubai`): reused existing inspected covers `bagged-rubbish-chute-out-of-use-dubai-cover` (F43) and `bulky-item-tower-cover` (A57) — neither cover depicts the exact article subject, each body text states so honestly, and both covers are flagged as future upgrade candidates once generation quota resets — paired with two newly generated programmatic architectural WebP body diagrams (`public/images/articles/empty-water-bottle-stack-dubai-body.webp` and `public/images/articles/massage-chair-removal-dubai-body.webp`, 1536×1024), visually inspected on 2026-12-30 and registered in `content/file-posts.js`. No company branding, crew, vehicles, people, logos or text. Both articles are published repository posts. |
| 2026-12-29 | Reused existing inspected images for F41 (`garage-sale-leftover-trash-dubai`: `garage-clearance-dubai-cover` as cover + OG and `article-garage-clearance-dubai-body` as body) and F42 (`kids-party-trash-bags-dubai`: `weekend-junk-removal-cover` as cover + OG and `crew-arrival-route-plan` as body). No generation, download or upload. No image shows its article’s exact subject, and each body text states so honestly. Both articles are published repository posts. |
| 2026-12-28 | Reused existing inspected images at the owner’s instruction for F40 (`bbq-leftover-trash-bags-dubai`: `iftar-packaging-waste-dubai-cover` as cover + OG and `gated-community-access-plan` as body) and C56 (`bar-cart-removal-dubai`: `old-furniture-disposal-cover` as cover + OG and `tower-route-measurement` as body). No generation, download or upload. No image shows its article’s exact subject, and each body text states so honestly. Both articles are published repository posts. |
| 2026-12-27 | Owner-approved fallback during `generate_image` quota exhaustion for F39 (`burst-bin-bag-landing-dubai`) and A56 (`evaporative-cooler-removal-dubai`): reused existing inspected covers `bagged-rubbish-chute-out-of-use-dubai-cover` (F39) and `what-we-take-cover` (A56) — neither cover depicts the exact article subject, and both are flagged as future upgrade candidates once generation quota resets — paired with two newly generated programmatic architectural WebP body diagrams (`public/images/articles/burst-bin-bag-landing-dubai-body.webp` and `public/images/articles/evaporative-cooler-removal-dubai-body.webp`, 1536×1024), visually inspected on 2026-12-27 and registered in `content/file-posts.js`. No company branding, crew, vehicles, people, logos or text. Both articles are published repository posts. |
| 2026-12-26 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for F38 (`iftar-packaging-waste-dubai`) and C55 (`headboard-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2026-12-25 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for K31 (`wedding-hall-decor-waste-dubai`) and A55 (`turntable-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2026-12-24 | Generated, visually inspected and converted to WebP q82 four original unbranded editorial images (plus two 1200×630 OG crops) under `public/images/articles/` for C54 (`folding-screen-removal-dubai`) and M41 (`garden-statue-removal-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. Both articles are published repository posts. |
| 2026-12-23 | Generated, visually inspected and converted to WebP q82 six original unbranded editorial images (plus three 1200×630 OG crops) under `public/images/articles/` for K30 (`damaged-parcel-waste-dubai`), A54 (`table-tennis-table-removal-dubai`) and F37 (`bagged-rubbish-chute-out-of-use-dubai`), under `image.md` §7 and the owner’s instruction to generate images for the batch. None depict Junk Services Dubai, crew, vehicles, people, logos or legible text. Registered in `content/file-posts.js` with alt text written after visual inspection. All three articles are published repository posts. |
| 2026-12-22 | Reused `before-crew-arrives-cover` and `flatpack-condition-comparison` for C53, and `garden-furniture-disposal-dubai-cover` and `accepted-versus-excluded-guide` for M40. No generation, download or upload. No image shows its article’s subject, and each body text says so. Both articles are published repository posts. |
| 2026-12-21 | Reused `article-storage-room-clearance-dubai-cover` and `tower-route-measurement` for A53, and `gated-community-clearance-cover` and `villa-clearance-groups` for F36. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-20 | Reused `garden-furniture-disposal-dubai-cover` and `gated-community-access-plan` for M39, and `warehouse-clearance-cover` and `warehouse-clearance-zone-plan` for K29. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-19 | Reused `weekend-junk-removal-cover` and `crew-arrival-route-plan` for F35, and `wardrobe-removal-cover` and `tower-route-measurement` for C52. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-18 | Reused `warehouse-clearance-cover` and `warehouse-clearance-zone-plan` for K28, and `garage-clearance-dubai-cover` and `gated-community-access-plan` for A52. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-17 | Reused `wardrobe-removal-cover` and `tower-route-measurement` for C51, and `garden-furniture-disposal-dubai-cover` and `gated-community-access-plan` for M38. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-16 | Reused `garage-clearance-dubai-cover` and `gated-community-access-plan` for A51, and `weekend-junk-removal-cover` and `crew-arrival-route-plan` for F34. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-14 | Reused `garden-furniture-disposal-dubai-cover` and `gated-community-access-plan` for M37, and `office-stripout-cover` and `warehouse-clearance-zone-plan` for K27. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-13 | Reused `weekend-junk-removal-cover` and `villa-clearance-groups` for F33, and `sofa-doorway-cover` and `sofa-route-measurement` for C50. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-12 | Reused `pickup-truck-loaded-with-waste-final` and `weekend-access-schedule-plan` for K26, and `wardrobe-removal-cover` and `crew-arrival-route-plan` for A50. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-11 | Reused `sofa-doorway-cover` and `sofa-route-measurement` for C49, and `garden-furniture-disposal-dubai-cover` and `crew-arrival-route-plan` for M36. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-10 | Reused `garage-clearance-dubai-cover` and `tower-route-measurement` for A49, and `what-we-take-cover` and `crew-arrival-route-plan` for F32. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-08 | Reused `garden-furniture-disposal-dubai-cover` and `old-furniture-route-options` for M35, and `pickup-truck-loaded-with-waste-final` and `warehouse-clearance-zone-plan` for K25. No generation, download or upload. No image shows its article’s subject, and each body text says so. Both articles are published repository posts. |
| 2026-12-07 | Reused `leaving-dubai-checklist-cover` for F31 (cover and body), and `old-furniture-disposal-cover` and `tower-route-measurement` for C48. No generation, download or upload. No image shows its article’s subject, and each body text says so. Both articles are published repository posts. |
| 2026-12-05 | Reused `warehouse-clearance-cover` for K24 (cover and body), and `bulky-item-tower-cover` and `tower-route-measurement` for A48. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-04 | Reused `old-furniture-disposal-cover` and `tower-route-measurement` for C47, and `garden-furniture-disposal-dubai-cover` and `article-garden-furniture-disposal-dubai-body` for M34. No generation, download or upload. No image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-03 | Reused `what-we-take-cover` for A47 and `villa-clearance-groups` for F30, each as cover and body. No generation, download or upload. Neither image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-12-02 | Reused `garden-furniture-disposal-dubai-cover` for M33 and `pickup-truck-loaded-with-waste-final` for K23, each as cover and body. No generation, download or upload. Neither image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-11-30 | Reused `article-storage-room-clearance-dubai-cover` for F29 and `old-furniture-disposal-cover` for C46, each as cover and body. No generation, download or upload. Neither image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-11-28 | Reused `pickup-truck-loaded-with-waste-final` for K22 and `before-crew-arrives-cover` for A46, each as cover and body. No generation, download or upload. Neither image shows its article’s subject, and each body caption says so. Both articles are published repository posts. |
| 2026-11-28 | Set the C45 and M32 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-28 | Reused `old-furniture-disposal-cover` for C45 and `garden-furniture-disposal-dubai-cover` for M32, each as cover and body. No generation, download or upload. The table image is a sofa, a chair, a cabinet and shelving by a doorway, not a hallway console table. The house image is weathered patio furniture, not a plastic playhouse. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-27 | Set the A45 and F28 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-27 | Reused `sofa-doorway-cover` for A45 and `warehouse-clearance-cover` for F28, each as cover and body. No generation, download or upload. The bag image is a corner sofa across a doorway, not a bean bag. The stack image is a warehouse, not a shop back room. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-26 | Set the C44 image row to a `PUBLISHED` repository post after “Merge and live”. No generation, download or upload. The same inspected image remains. |
| 2026-11-26 | Reused `office-furniture-cover` for C44 as cover and body. No generation, download or upload. The image is a workplace floor of desks, task chairs and cabinets, not a noticeboard. The article is `REVIEW`, not `PUBLISHED`. |
| 2026-11-25 | Set the A44 and G27 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-25 | Reused `article-storage-room-clearance-dubai-cover` for A44 and `garden-furniture-disposal-dubai-cover` for G27, each as cover and body. No generation, download or upload. The box image is shelves, boxes, a rolled rug and a worn table, not a cooler box. The reel image is outdoor chairs, a table, cushions and empty pots, not a hose reel. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-24 | Set the E40 and A43 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-24 | Reused `fridge-disposal-cover` for E40 and `old-furniture-disposal-cover` for A43, each as cover and body. No generation, download or upload. The machine image is an empty refrigerator beside a kitchen doorway, not a sewing machine. The guitar image is a sofa, a chair, a cabinet and shelving beside a doorway, not a guitar. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-23 | Set the C43 and A42 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-23 | Reused `office-furniture-cover` for C43 and `what-we-take-cover` for A42, each as cover and body. No generation, download or upload. The holder image is a workplace floor of desks, task chairs and cabinets, not a magazine file. The scale image is a sofa, boxes and an appliance by a door, not a bathroom scale or a bin. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-22 | Set the F27 and A41 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-22 | Reused `laundry-room-cover` for F27 and `leaving-dubai-checklist-cover` for A41, each as cover and body. No generation, download or upload. The basket image is a washer and a dryer in a utility room, not a laundry basket. The suitcase image is a checklist notebook and stacked moving boxes, not a suitcase. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-21 | Set the C42 and A40 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-21 | Reused `laundry-room-cover` for C42 and `article-storage-room-clearance-dubai-cover` for A40, each as cover and body. No generation, download or upload. The rack image is a washer and a dryer in a utility room, not a drying rack. The carrier image is a storage room of shelves, boxes, a rug and a table, not a pet carrier. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-20 | Set the E39 and C41 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-20 | Reused `weekend-junk-removal-cover` for E39 and `wardrobe-removal-cover` for C41, each as cover and body. No generation, download or upload. The fan image is a corridor with household items staged, not a pedestal fan. The board image is a wardrobe beside a bedroom doorway, not an ironing board. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-19 | Set the C40 and E38 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-19 | Reused `old-furniture-disposal-cover` for C40 and `what-we-take-cover` for E38, each as cover and body. No generation, download or upload. The cabinet image is grouped furniture beside a doorway, not a shoe cabinet in a hall. The vacuum image is a sofa, boxes and an appliance by a door, not a vacuum cleaner. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-16 | Reused `fridge-disposal-cover` for E36 and `office-furniture-cover` for C38, each as cover and body. No generation, download or upload. The microwave image is an empty refrigerator beside a kitchen doorway, not a pantry microwave. The chair image is an office floor of desks and task chairs, not a counted waiting-room stack. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-17 | Reused `before-crew-arrives-cover` for C39 and `weekend-junk-removal-cover` for A39, each as cover and body. No generation, download or upload. The coat-stand image is household items staged beside an open apartment door, not a coat stand. The playpen image is an apartment corridor with items staged, not a playpen. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-17 | Set the E36, C38, C39 and A39 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-18 | Reused `tv-disposal-cover` for E37 and `before-crew-arrives-cover` for F26, each as cover and body. No generation, download or upload. The monitor image is a television, not a computer monitor. The wrap image is household items staged by a door, not delivery wrap. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-18 | Set the E37 and F26 image rows to `PUBLISHED` repository posts after “Merge and live”. No generation, download or upload. The same inspected images remain. |
| 2026-11-15 | Set the C36 and C37 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-15 | Reused `tv-disposal-cover` for C36 and `old-furniture-disposal-cover` for C37, each as cover and body. No generation, download or upload. The sideboard image is a television still sitting on a console, not a cabinet after the screen has left. The bar-stool image is grouped furniture beside a doorway, including one ordinary chair, not a set of stools that will not stack. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-14 | Set the C34 and C35 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-14 | Reused `old-furniture-disposal-cover` for C34 and `mattress-disposal-cover` for C35, each as cover and body. No generation, download or upload. The dining-chair image is grouped furniture beside a doorway, including one ordinary chair, not a set leaving without a table. The bedside image is a mattress beside a bedroom doorway, not a pair of tables. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-13 | Set the C33 and A38 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-13 | Reused `old-furniture-disposal-cover` for C33 and `weekend-junk-removal-cover` for A38, each as cover and body. No generation, download or upload. The high-chair image is grouped furniture beside a doorway, not a high chair. The stroller image is a corridor and an open doorway, not a stroller. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-12 | Set the F25 and C32 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-12 | Reused `before-crew-arrives-cover` for F25 and `wardrobe-removal-cover` for C32, each as cover and body. No generation, download or upload. The crate image is boxes, a chair, a small appliance and a rolled rug, not a plastic crate. The camp-bed image is a wardrobe beside a doorway, not a camp bed. Both articles are `REVIEW`, not `PUBLISHED`. |
| 2026-11-11 | Set the E35 and C31 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-11 | Reused `fridge-disposal-cover` for E35 and `old-furniture-disposal-cover` for C31, each as cover and body. No generation, download or upload. The dehumidifier image is a refrigerator, not a tank in a closed room. The lamp image is grouped furniture beside a doorway, not a floor lamp. |
| 2026-11-10 | Set the F24 and H28 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-10 | Reused `office-furniture-cover` for F24 and `estate-clearance-cover` for H28, each as cover and body. No generation, download or upload. The paper image is a workplace floor of desks, not a sack of shredded paper. The lost-property image is household boxes in a living room, not a managed building’s store. |
| 2026-11-10 | Set the E34 and A37 image rows to `PUBLISHED` repository posts. No generation, download or upload. The same inspected images remain. Production was not verified in this change. |
| 2026-11-09 | Reused `tv-disposal-cover` for E34 and `bulky-item-tower-cover` for A37, each as cover and body. No generation, download or upload. The projector image is a television on a console, not a projector or a pull-down screen. The drum-kit image is a wrapped cabinet beside a service lift, not a drum kit. |
| 2026-11-08 | Reused `office-furniture-cover` for C30 and `what-we-take-cover` for E33, each as cover and body. No generation, download or upload. The desk image is a workplace floor, not one standing desk in a home. The keyboard image is a sofa, boxes and an appliance, not a musical keyboard or an amplifier. Both articles are `PUBLISHED` repository posts. Production was not verified in this change. |
| 2026-11-07 | Reused `before-crew-arrives-cover` for F23, `mattress-disposal-cover` for A36, `old-furniture-disposal-cover` for C28, and `fridge-disposal-cover` for C29, each as cover and body. No generation, download or upload. The foam image shows boxes and a small appliance, not polystyrene. The bedding image is a mattress. The picture image is grouped furniture. The trolley image is a refrigerator. |
| 2026-11-06 | Reused `it-equipment-disposal-cover` and `it-equipment-sorting-workflow` for E32, and `old-furniture-disposal-cover` and `crew-arrival-route-plan` for C27. No generation, download or upload. The printer images show an office hallway and an office sort, not a home printer. The furniture images show pieces beside a doorway and a clear route, not a delivery clash. |
| 2026-11-05 | Reused `article-storage-room-clearance-dubai-cover` and `crew-arrival-route-plan` for J14, and `estate-clearance-cover` and `estate-clearance-sorting-plan` for H27. No generation, download or upload. The locker images show a storage room and an apartment route, not a parking-bay cage. The show-flat images show household decision groups, not a dressed show flat. |
| 2026-11-04 | Reused `fridge-disposal-cover` and `fridge-removal-route-plan` for E31, and `warehouse-clearance-cover` and `warehouse-clearance-zone-plan` for F22. No generation, download or upload. The cooler images show a refrigerator. The carton images show a warehouse zone, not a counted stack of product cartons. |
| 2026-11-02 | Reused `old-furniture-disposal-cover` and `estate-clearance-sorting-plan` for H25, and `old-sofa-delivery-cover` and `sofa-delivery-route` for H26. No generation, download or upload. The covers show grouped furniture and a sofa by a doorway, not a named flat or a short-let manager. |
| 2026-11-01 | Reused `leaving-dubai-checklist-cover` and `estate-clearance-sorting-plan` for F21, and `landlord-inspection-clearance-cover` and `empty-room-before-handover` for M31. No generation, download or upload. The cardboard cover shows dry stacked boxes, not a leak. |
| 2026-10-31 | Reused `weekend-junk-removal-cover` and `mattress-route-preparation` for J13, and `before-crew-arrives-cover` and `what-we-take-cover` for F20. No generation, download or upload. Neither image shows a service lift or claims a completed job. |
| 2026-10-30 | Reused `garden-furniture-disposal-dubai-cover` and `article-garden-furniture-disposal-dubai-body` for G22. No generation, download or upload. A trampoline-specific cover would be clearer in future. |
| 2026-10-30 | Reused `garden-furniture-disposal-dubai-cover` and `accepted-versus-excluded-guide` for G23. No generation, download or upload. The exclusion diagram supports the gas-cylinder boundary. |
| 2026-10-29 | Reused `fridge-disposal-cover` for E30 and `garage-clearance-dubai-cover` for A34. No generation, download or upload. The hood cover is a refrigerator, recorded as the nearest kitchen-appliance image. |
| 2026-10-29 | Reused existing inspected assets for C25 (`tv-disposal-cover`, `flatpack-condition-comparison`) and H24 (`empty-room-before-handover`, `estate-clearance-sorting-plan`). No generation, download or upload. |
| 2026-10-16 | Assigned existing Media documents to N-15 to N-17. That covers six slots with no new generation, download or upload, at the owner's instruction to use the images already available. |
| 2026-10-15 | Assigned existing Media documents to N-9 to N-14. That covers twelve slots with no new generation, download or upload, at the owner's instruction to use available resources. Recorded above under *Reused existing media — 2026-10-15*. |
| 2026-10-10 | Uploaded six original editorial images to CMS Media (Media 134–139) for published articles N-6, N-7 and N-8 with inspected alt text and confirmed database records. |
| 2026-10-09 | Generated and visually inspected six original, unbranded editorial images for draft articles N-6, N-7 and N-8: `public/images/articles/{storage-room-clearance-dubai,garage-clearance-dubai,garden-furniture-disposal-dubai}-{cover,body}.png`. These are generic illustrative scenes, not business photography. Cover alt text is in `next-three-article-briefs.md`; body alt text is in the article Markdown. CMS Media upload remains pending; no post is published. |
| 2026-10-09 | Assigned existing Media documents to N-3, N-4 and N-5 (six slots, no new uploads). Recorded above under *Reused existing media — 2026-10-09*. |
| 2026-10-08 | Generated, inspected and uploaded six original editorial WebP images for #35, #N-1 and #N-2; confirmed all six CMS Media records. |
| 2026-10-07 | Generated, inspected and uploaded six original editorial WebP images for #22, #32 and #39; confirmed all six CMS Media records. |
| 2026-10-06 | Assigned existing Media documents to #12, #16 and #26 (six slots, no new uploads). Recorded above under *Reused existing media — 2026-10-06*. |
| 2026-10-05 | Assigned existing Media documents to #34, #36 and #40 (six slots, no new uploads). Recorded above under *Reused existing media — 2026-10-05*. |
| 2026-10-04 | Generated, inspected and uploaded cover + body editorial imagery for #18, #25 and #3 (six WebP files, generic and unbranded under the approved editorial generation policy). Recorded above under *Generated editorial imagery — 2026-10-04*. |
| 2026-10-03 | Generated, inspected and uploaded cover + body editorial imagery for #15, #24 and #43 (six WebP files, generic and unbranded under the approved editorial generation policy). Recorded above under *Generated editorial imagery — 2026-10-03*. |
| 2026-10-02 | Assigned existing Media documents to #38, #44 and #19 (six slots, no new uploads). Recorded above under *Reused existing media — 2026-10-02*. |
| 2026-10-01 | Assigned existing Media documents to #5, #30 and #10 (six slots, no new uploads). Recorded above under *Reused existing media*. |
| 2026-09-30 | Generated, inspected and uploaded cover + body editorial imagery for #1, #2 and #4. Six WebP files recorded above; all generic and unbranded. |
| 2026-09-29 | Generated, inspected and uploaded cover + body editorial imagery for #41, #42 and #45. Six WebP files recorded above; all generic and unbranded under the approved article-only generation policy. |
| 2026-09-28 | Generated, inspected and uploaded cover + body editorial imagery for #31, #33 and #37. Six WebP files recorded above; all generic and unbranded under the approved article-only generation policy. |
| 2026-09-23 | Generated, inspected and uploaded cover + body editorial imagery for #21, #28 and #29. Six WebP files recorded above; all generic and unbranded under the approved article-only generation policy. |
| 2026-09-22 | Generated, inspected and uploaded cover + body editorial imagery for #9, #14 and #17. Six WebP files recorded above; all generic and unbranded under the approved article-only generation policy. |
| 2026-09-21 | Generated, inspected and uploaded cover + body editorial imagery for #7, #8 and #27. Six WebP files recorded above; all generic and unbranded under the approved article-only generation policy. |
| 2026-09-20 | Backlog created. IB-1 to IB-4 registered at `NEEDED`. Route D recorded as blocked pending I-1. |
| 2026-09-20 | **I-1 resolved — existing library is AI-generated (C2PA-confirmed). Route D closed permanently unless §7 is amended.** Route C recommended for all four briefs. |
| 2026-09-20 | **Route C confirmed as the active sourcing route** for article covers. IB-AUDIT-1 logged as deferred work: audit of published images and misleading crew alt text. |
| 2026-09-20 | IB-5, IB-6, IB-7 added for articles #27, #8, #20. Backlog now 7 covers outstanding. |
| 2026-09-20 | **Sourcing attempted across five routes; all closed** (Commons DNS-blocked, Openverse 401, stock needs API keys, no generation tool). No unverified asset used. Blocker detail recorded above. |
| 2026-09-20 | Restructured to **cover + OG + body per article** (21 slots). Generated editorial imagery permitted by `image.md`. **Blocker recorded: no image-generation tool and no licensed-stock access in this environment** — all 21 slots remain `NEEDED`. |
