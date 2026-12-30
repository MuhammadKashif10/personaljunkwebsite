# Goal-keyword plan, round 2 — 10 targets, 60 supporting articles

**Written:** 2026-11-26. **This file does not publish anything** and it does not edit `keywords.md`, `article-registry.md`, or any other existing file until the owner approves it and later says to write a batch.

**Follows** `docs/content-system/content-plan-60-articles-goal-keywords.md` (the first 30-day calendar, now finished for every eligible slot). That plan kept the 10 generic targets on their money pages and added supporting articles with **different** intents. This plan does the same for a new 30-day window.

**Calendar:** two articles a day, Friday 2026-11-27 through Saturday 2026-12-26 (30 days, 60 slots). Nothing is commissioned until the owner says yes for that batch. Nothing goes live until the owner says “Merge and live” for that batch. One pull request per batch.

**Search volumes, difficulty and rank positions:** not measured, and not invented. Strength labels below mean a distinct intent and a supporting role, not a traffic forecast.

**Audit basis:** the live repository at https://github.com/MuhammadKashif10/personaljunkwebsite, branch `main`, commit `87b9666` (“Day 28: freestanding noticeboard guide (#33)”). `article-registry.md` records **155 published articles** as at 2026-11-26. This plan was checked programmatically against those 155 records, the §5.2 claims index, `content/file-posts.js`, mapped rows in `keywords.md`, and the blocked, held and DO NOT WRITE lists.

---

## How ranking is still split

Three kinds of URL, and they must not swap jobs. This is unchanged from the first plan.

| Intent | Who owns it | What must not happen |
|---|---|---|
| Generic target, no neighbourhood | The one page named in the map below | A second service page or a blog post aimed at the same phrase |
| Target plus a community | That community’s `/areas/{slug}` page | A new “junk removal in Marina” article, or the same paragraph pasted across area pages |
| A specific problem, item or deadline | One new or existing article | An article whose keyword is a target, or a word-order variant of a target |

Articles may link to an area page only when the sentence is about that community for a reason already in the area copy. No list of areas. No invented gate rules, lift sizes, “most residents” claims, prices, ratings, reviews, licence details, addresses, hours, Google Business Profile links, search volumes, or Dubai regulations.

---

## (a) Keyword-to-owner map — unchanged

The 10 generic targets stay on the same money pages as in the first plan. No article in this calendar may claim one of these as its primary keyword.

### Cluster A head terms — targets 1, 2, 7 and 8

| # | Target | Owner |
|---|---|---|
| 1 | junk removal Dubai | `/` |
| 2 | Dubai junk removal | `/` |
| 7 | junk removal service in Dubai | `/` |
| 8 | Dubai junk collection | `/` |

### Cluster B and commercial cardboard — targets 9, 10 and 3

| # | Target | Owner |
|---|---|---|
| 9 | rubbish removal service | `/services/junk-removal` |
| 10 | trash pickup Dubai | `/services/junk-removal` |
| 3 | cardboard removal service | `/services/junk-removal` |

### Single-owner targets

| # | Target | Owner |
|---|---|---|
| 4 | bulky waste collection | `/blog/dubai-municipality-bulky-waste` |
| 5 | furniture removal Dubai | `/services/furniture-removal` |
| 6 | waste collection service Dubai | `/services/waste-removal` |

Every article below targets its own narrow long-tail and signposts to one of these five money pages.

---

## ID series

New IDs continue the cluster series already used in `keywords.md` and `article-registry.md`. None of these IDs exist in the published set, the blocked or held set, or the current keyword map.

| Series | Already used through | This plan | Money-page cluster |
|---|---|---|---|
| A | A1–A44 (A45 was free) | A45–A56 (12) | Homepage `/` — core junk collection |
| F | F1–F27 (F28 was free) | F28–F43 (16) | `/services/junk-removal` — rubbish, trash, cardboard |
| C | C1–C44 (C45 was free) | C45–C56 (12) | `/services/furniture-removal` |
| M | M1–M31 (M32 was free; M28–M30 stay held or blocked and are not reused) | M32–M41 (10) | `/blog/dubai-municipality-bulky-waste` |
| K | K1–K21 (K22 was free; K20 and K21 stay blocked and are not reused) | K22–K31 (10) | `/services/waste-removal` |

G24, G25, G26, K20, K21, M28, M29 and M30 remain unused in this plan.

---

## How the 60 articles support the 10 targets

The 60 slots are spread across all five money pages so each of the 10 targets gets topical and internal-link support. Counts are slot counts, not traffic forecasts.

| Money page | Slots | New IDs | Main targets supported |
|---|---|---|---|
| `/` | 12 | A45–A56 | 1, 2, 7, 8 |
| `/services/junk-removal` | 16 | F28–F43 | 3, 9, 10 |
| `/services/furniture-removal` | 12 | C45–C56 | 5 |
| `/blog/dubai-municipality-bulky-waste` | 10 | M32–M41 | 4 |
| `/services/waste-removal` | 10 | K22–K31 | 6 |

Inside the 16 junk-removal slots, five are cardboard situations (F28–F32), six are rubbish situations (F33–F38), and five are trash-pickup situations (F39–F43). That split is deliberate, so targets 3, 9 and 10 are not left to a single article type.

Days are interleaved: most days pair two different money pages, so a week of publishing does not stack twelve furniture URLs in a row.

---

## Cannibalization and exclusion guardrails

A proposed article is dropped if any of the following is true.

1. Its primary keyword, slug or ID already appears in the 155 published records, the §5.2 claims index, `file-posts.js`, or a mapped `keywords.md` row.
2. Its primary keyword is one of the 10 targets, or a word-order variant of a target.
3. Its subject is a blocked or held slot: G24 (pergola, shed, deck, gazebo, fence), K21 (restaurant furniture), G25 (artificial grass), K20 (exhibition stands), M29 (waste transporters), M30 (water-damaged furniture), G26 (municipal green-waste collection), M28 (rubbish dump / public tip).
4. Its subject is a blocked specialty item: water-damaged furniture, piano, pool table, safe, aquarium, hot tub, above-ground pool frame, water tank, ceiling fan, commercial gym.
5. Its subject is on the DO NOT WRITE list: coffee table, bunk bed, curtain, bookshelf, chest of drawers, mirror, filing cabinet, baby cot, microwave / general cardboard, exercise bike / rowing machine, office partition / mannequin, pallet / tiles, previous-tenant furniture / scrap metal, clothes / tyres, plus the earlier dressing-table and office-chair pair.
6. The draft would need an invented price, rating, review count, licence, address, hours, Google Business Profile link, search volume, or unverified Dubai regulation.

**Programmatic check, 2026-11-26:** 60 unique IDs, 60 unique slugs, 60 unique primary keywords, and **zero** collisions with the 155 published posts, the blocked and held IDs, or the DO NOT WRITE slugs and keywords.

---

## (b) Calendar

Anchors are suggestions. Vary them. Do not use a raw target as the anchor on every article, and never use a raw target as the article’s primary keyword.

Each slot is marked `PROPOSED — pending owner approval`. Strength is a writing priority, not a demand figure: **Strong** means a clear decision the published set does not already make; **Adequate** means a narrow job that must stop if the draft starts repeating a named guide.

### Master schedule

| Day | Date | Slot | ID | Title | Primary keyword | URL | Money page | Targets |
|---|---|---|---|---|---|---|---|---|
| 1 | Friday 27 November 2026 | A | A45 | A bean bag that will not compact | bean bag removal dubai | `/blog/bean-bag-removal-dubai` | `/` | 1, 2, 7, 8 |
| 1 | Friday 27 November 2026 | B | F28 | A carton stack in a shop back room | shop back room carton stack dubai | `/blog/shop-back-room-cartons-dubai` | `/services/junk-removal` | 3, 9 |
| 2 | Saturday 28 November 2026 | A | C45 | A hallway console table | console table removal dubai | `/blog/console-table-removal-dubai` | `/services/furniture-removal` | 5 |
| 2 | Saturday 28 November 2026 | B | M32 | A plastic playhouse in a villa garden | plastic playhouse removal dubai | `/blog/plastic-playhouse-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 3 | Sunday 29 November 2026 | A | K22 | Salon waste bags at closing time | salon end of day waste collection dubai | `/blog/salon-end-of-day-waste-dubai` | `/services/waste-removal` | 6 |
| 3 | Sunday 29 November 2026 | B | A46 | A cat tree at the end of a hallway | cat tree removal dubai | `/blog/cat-tree-removal-dubai` | `/` | 1, 2, 8 |
| 4 | Monday 30 November 2026 | A | F29 | Marketplace-seller cartons in a spare room | marketplace seller cartons dubai | `/blog/marketplace-seller-cartons-dubai` | `/services/junk-removal` | 3 |
| 4 | Monday 30 November 2026 | B | C46 | A bathroom vanity unit | bathroom vanity unit removal dubai | `/blog/bathroom-vanity-unit-removal-dubai` | `/services/furniture-removal` | 5 |
| 5 | Tuesday 1 December 2026 | A | M33 | A dog kennel that is coming out | dog kennel removal dubai | `/blog/dog-kennel-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 5 | Tuesday 1 December 2026 | B | K23 | Cafe packaging waste after close | cafe closing waste collection dubai | `/blog/cafe-closing-waste-dubai` | `/services/waste-removal` | 6 |
| 6 | Wednesday 2 December 2026 | A | A47 | A car seat the child has outgrown | car seat removal dubai | `/blog/car-seat-removal-dubai` | `/` | 1, 8 |
| 6 | Wednesday 2 December 2026 | B | F30 | Catering cartons after a villa gathering | catering cartons villa gathering dubai | `/blog/catering-cartons-villa-dubai` | `/services/junk-removal` | 3, 9 |
| 7 | Thursday 3 December 2026 | A | C47 | A kitchen dresser with the plates already packed | kitchen dresser removal dubai | `/blog/kitchen-dresser-removal-dubai` | `/services/furniture-removal` | 5 |
| 7 | Thursday 3 December 2026 | B | M34 | An inflatable paddling pool, not a frame pool | inflatable paddling pool removal dubai | `/blog/inflatable-paddling-pool-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 8 | Friday 4 December 2026 | A | K24 | Florist stem and bucket waste | florist waste collection dubai | `/blog/florist-waste-collection-dubai` | `/services/waste-removal` | 6 |
| 8 | Friday 4 December 2026 | B | A48 | A standing punching bag in a spare room | punching bag removal dubai | `/blog/punching-bag-removal-dubai` | `/` | 1, 7, 8 |
| 9 | Saturday 5 December 2026 | A | F31 | Archive cartons from a home office | archive cartons home office dubai | `/blog/archive-cartons-home-office-dubai` | `/services/junk-removal` | 3 |
| 9 | Saturday 5 December 2026 | B | C48 | A drinks cabinet from a living room | drinks cabinet removal dubai | `/blog/drinks-cabinet-removal-dubai` | `/services/furniture-removal` | 5 |
| 10 | Sunday 6 December 2026 | A | M35 | A hanging egg chair | hanging egg chair removal dubai | `/blog/hanging-egg-chair-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 10 | Sunday 6 December 2026 | B | K25 | Bakery trays and packaging at the end of the day | bakery waste collection dubai | `/blog/bakery-waste-collection-dubai` | `/services/waste-removal` | 6 |
| 11 | Monday 7 December 2026 | A | A49 | A stepladder that is being replaced | stepladder removal dubai | `/blog/stepladder-removal-dubai` | `/` | 1, 2, 8 |
| 11 | Monday 7 December 2026 | B | F32 | Cartons the movers did not take back | movers leftover cartons dubai | `/blog/movers-leftover-cartons-dubai` | `/services/junk-removal` | 3, 9 |
| 12 | Tuesday 8 December 2026 | A | C49 | A hallway bench that blocks the door | hallway bench removal dubai | `/blog/hallway-bench-removal-dubai` | `/services/furniture-removal` | 5 |
| 12 | Tuesday 8 December 2026 | B | M36 | A hammock stand with the fabric already packed | hammock stand removal dubai | `/blog/hammock-stand-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 13 | Wednesday 9 December 2026 | A | K26 | Classroom waste after the term ends | classroom waste after term dubai | `/blog/classroom-waste-after-term-dubai` | `/services/waste-removal` | 6 |
| 13 | Wednesday 9 December 2026 | B | A50 | A portable clothes rail after a move | portable clothes rail removal dubai | `/blog/portable-clothes-rail-removal-dubai` | `/` | 1, 7 |
| 14 | Thursday 10 December 2026 | A | F33 | Party rubbish the chute will not take | party rubbish chute will not take dubai | `/blog/party-rubbish-chute-dubai` | `/services/junk-removal` | 9, 10 |
| 14 | Thursday 10 December 2026 | B | C50 | A chaise longue that will not turn the corner | chaise longue removal dubai | `/blog/chaise-longue-removal-dubai` | `/services/furniture-removal` | 5 |
| 15 | Friday 11 December 2026 | A | M37 | A patio heater, not a barbecue | patio heater removal dubai | `/blog/patio-heater-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 15 | Friday 11 December 2026 | B | K27 | Leftover waste after a community-hall booking | community hall event waste dubai | `/blog/community-hall-event-waste-dubai` | `/services/waste-removal` | 6 |
| 16 | Saturday 12 December 2026 | A | A51 | A wheelbarrow and a rusted tool pile | wheelbarrow removal dubai | `/blog/wheelbarrow-removal-dubai` | `/` | 1, 2, 8 |
| 16 | Saturday 12 December 2026 | B | F34 | A takeaway-container stack in the kitchen | takeaway container stack dubai | `/blog/takeaway-container-stack-dubai` | `/services/junk-removal` | 9, 10 |
| 17 | Sunday 13 December 2026 | A | C51 | A storage ottoman at the end of a bed | storage ottoman removal dubai | `/blog/storage-ottoman-removal-dubai` | `/services/furniture-removal` | 5 |
| 17 | Sunday 13 December 2026 | B | M38 | A portable basketball hoop | portable basketball hoop removal dubai | `/blog/portable-basketball-hoop-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 18 | Monday 14 December 2026 | A | K28 | Dry-cleaner hangers and film | dry cleaner hangers and film waste dubai | `/blog/dry-cleaner-hangers-film-dubai` | `/services/waste-removal` | 6 |
| 18 | Monday 14 December 2026 | B | A52 | A kayak against a villa wall | kayak removal dubai | `/blog/kayak-removal-dubai` | `/` | 1, 8 |
| 19 | Tuesday 15 December 2026 | A | F35 | Wrapping paper and gift packaging after a celebration | gift wrapping waste dubai | `/blog/gift-wrapping-waste-dubai` | `/services/junk-removal` | 9, 3 |
| 19 | Tuesday 15 December 2026 | B | C52 | A toy chest after the children have grown | toy chest removal dubai | `/blog/toy-chest-removal-dubai` | `/services/furniture-removal` | 5 |
| 20 | Wednesday 16 December 2026 | A | M39 | A children’s plastic slide | kids plastic slide removal dubai | `/blog/kids-plastic-slide-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 20 | Wednesday 16 December 2026 | B | K29 | Waste left when a self-storage unit is emptied | self storage unit waste collection dubai | `/blog/self-storage-unit-waste-dubai` | `/services/waste-removal` | 6 |
| 21 | Thursday 17 December 2026 | A | A53 | A golf bag from a hall cupboard | golf bag removal dubai | `/blog/golf-bag-removal-dubai` | `/` | 1, 2, 8 |
| 21 | Thursday 17 December 2026 | B | F36 | Bagged rubbish after a villa guest weekend | villa guest weekend rubbish dubai | `/blog/villa-guest-weekend-rubbish-dubai` | `/services/junk-removal` | 9, 10 |
| 22 | Friday 18 December 2026 | A | C53 | A children’s table and chair set | kids table and chairs removal dubai | `/blog/kids-table-and-chairs-removal-dubai` | `/services/furniture-removal` | 5 |
| 22 | Friday 18 December 2026 | B | M40 | A fire pit or chimenea | fire pit removal dubai | `/blog/fire-pit-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 23 | Saturday 19 December 2026 | A | K30 | Damaged-parcel waste from a courier bay | damaged parcel waste collection dubai | `/blog/damaged-parcel-waste-dubai` | `/services/waste-removal` | 6, 3 |
| 23 | Saturday 19 December 2026 | B | A54 | A table-tennis table that will not fold | table tennis table removal dubai | `/blog/table-tennis-table-removal-dubai` | `/` | 1, 7, 8 |
| 24 | Sunday 20 December 2026 | A | F37 | Bagged rubbish when the chute is out of use | bagged rubbish when chute is out of use dubai | `/blog/bagged-rubbish-chute-out-of-use-dubai` | `/services/junk-removal` | 9, 10 |
| 24 | Sunday 20 December 2026 | B | C54 | A folding screen in a home, not an office | folding screen removal dubai | `/blog/folding-screen-removal-dubai` | `/services/furniture-removal` | 5 |
| 25 | Monday 21 December 2026 | A | M41 | A garden statue that has to come off a plinth | garden statue removal dubai | `/blog/garden-statue-removal-dubai` | `/blog/dubai-municipality-bulky-waste` | 4 |
| 25 | Monday 21 December 2026 | B | K31 | Leftover décor after a wedding-hall event | wedding hall decor waste dubai | `/blog/wedding-hall-decor-waste-dubai` | `/services/waste-removal` | 6 |
| 26 | Tuesday 22 December 2026 | A | A55 | A turntable and a crate of vinyl | turntable removal dubai | `/blog/turntable-removal-dubai` | `/` | 1, 8 |
| 26 | Tuesday 22 December 2026 | B | F38 | Iftar packaging after a home gathering | iftar packaging waste dubai | `/blog/iftar-packaging-waste-dubai` | `/services/junk-removal` | 9, 3 |
| 27 | Wednesday 23 December 2026 | A | C55 | A headboard when the bed frame is staying | headboard removal dubai | `/blog/headboard-removal-dubai` | `/services/furniture-removal` | 5 |
| 27 | Wednesday 23 December 2026 | B | F39 | A burst bin bag on a tower landing | burst bin bag on a landing dubai | `/blog/burst-bin-bag-landing-dubai` | `/services/junk-removal` | 10, 9 |
| 28 | Thursday 24 December 2026 | A | A56 | An evaporative cooler at the end of summer | evaporative cooler removal dubai | `/blog/evaporative-cooler-removal-dubai` | `/` | 1, 2, 7 |
| 28 | Thursday 24 December 2026 | B | F40 | Trash bags left after a barbecue | bbq leftover trash bags dubai | `/blog/bbq-leftover-trash-bags-dubai` | `/services/junk-removal` | 10, 9 |
| 29 | Friday 25 December 2026 | A | C56 | A bar cart that is no longer used | bar cart removal dubai | `/blog/bar-cart-removal-dubai` | `/services/furniture-removal` | 5 |
| 29 | Friday 25 December 2026 | B | F41 | Leftover trash after a garage sale | garage sale leftover trash dubai | `/blog/garage-sale-leftover-trash-dubai` | `/services/junk-removal` | 10, 9 |
| 30 | Saturday 26 December 2026 | A | F42 | Trash bags after a children’s party | kids party trash bags dubai | `/blog/kids-party-trash-bags-dubai` | `/services/junk-removal` | 10, 9 |
| 30 | Saturday 26 December 2026 | B | F43 | Empty water bottles the supplier will not take back | empty water bottle stack dubai | `/blog/empty-water-bottle-stack-dubai` | `/services/junk-removal` | 10, 9 |

### Day 1 — Friday 27 November 2026

#### Slot A — `PUBLISHED 2026-11-27` — Strong — A45

Set to `PUBLISHED` on 2026-11-27 after the owner said “Merge and live”. §5.2 claim applied. The published count is 157. The pull request is not merged in this change.

- **ID:** A45
- **Primary keyword:** bean bag removal dubai
- **Title:** A bean bag that will not compact
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/bean-bag-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 7, 8 — 1 (junk removal Dubai); 2 (Dubai junk removal); 7 (junk removal service in Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “book a junk collection”; `/blog/decluttering-small-dubai-apartment`
- **Why this slot:** A soft, bulky piece that does not compress for the chute or a car boot. It is not a sofa, armchair or mattress, and it is not a full-room clear-out.

#### Slot B — `PUBLISHED 2026-11-27` — Strong — F28

Set to `PUBLISHED` on 2026-11-27 after the owner said “Merge and live”. §5.2 claim applied. The published count is 157. The pull request is not merged in this change.

- **ID:** F28
- **Primary keyword:** shop back room carton stack dubai
- **Title:** A carton stack in a shop back room
- **Search intent:** Commercial cardboard / shop operations
- **Suggested URL:** `/blog/shop-back-room-cartons-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC6)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 3, 9 — 3 (cardboard removal service); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a cardboard collection with the rest of the load”; `/blog/shop-clearance-dubai`; `/blog/packing-material-disposal-dubai`
- **Why this slot:** Daily or weekly carton volume at the back of a trading shop, not a shop-fit clearance and not household shipping cartons, product boxes or wet cardboard. Supports the junk-removal page’s commercial cardboard phrase without claiming it.

### Day 2 — Saturday 28 November 2026

#### Slot A — `PUBLISHED 2026-11-28` — Strong — C45

Set to `PUBLISHED` on 2026-11-28 after the owner said “Merge and live”. §5.2 claim applied. The published count is 159. The pull request is not merged in this change.

- **ID:** C45
- **Primary keyword:** console table removal dubai
- **Title:** A hallway console table
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/console-table-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for a single piece”; `/blog/coat-stand-removal-dubai`; `/blog/shoe-cabinet-removal-dubai`
- **Why this slot:** A narrow hall table, not a coffee table (which stays DO NOT WRITE), not a sideboard and not a media wall unit. The coat-stand and shoe-cabinet guides keep those pieces.

#### Slot B — `PUBLISHED 2026-11-28` — Strong — M32

Set to `PUBLISHED` on 2026-11-28 after the owner said “Merge and live”. §5.2 claim applied. The published count is 159. The pull request is not merged in this change.

- **ID:** M32
- **Primary keyword:** plastic playhouse removal dubai
- **Title:** A plastic playhouse in a villa garden
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/plastic-playhouse-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the municipal bulky-waste guide”; `/blog/trampoline-removal-dubai`; `/services/junk-removal`
- **Why this slot:** A large hollow playhouse that often sits too far from the gate for a municipal pickup to take unaided. The trampoline and kids’ slide guides stay on their own objects.

### Day 3 — Sunday 29 November 2026

#### Slot A — `PUBLISHED 2026-11-28` — Strong — K22

Set to `PUBLISHED` on 2026-11-28 after the owner asked for it to be merged and live. §5.2 claim applied. The published count is 161.

- **ID:** K22
- **Primary keyword:** salon end of day waste collection dubai
- **Title:** Salon waste bags at closing time
- **Search intent:** Commercial waste / end of day
- **Suggested URL:** `/blog/salon-end-of-day-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “a waste collection for a one-off load”; `/blog/office-waste-collection-dubai`
- **Why this slot:** Bagged general waste from a salon or barbershop at close, not clinical or hazardous waste, and not salon furniture. The office-waste guide stays on office loads.

#### Slot B — `PUBLISHED 2026-11-28` — Strong — A46

Set to `PUBLISHED` on 2026-11-28 after the owner asked for it to be merged and live. §5.2 claim applied. The published count is 161.

- **ID:** A46
- **Primary keyword:** cat tree removal dubai
- **Title:** A cat tree at the end of a hallway
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/cat-tree-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 8 — 1 (junk removal Dubai); 2 (Dubai junk removal); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “junk removal for a single awkward piece”; `/blog/pet-carrier-removal-dubai`
- **Why this slot:** A tall, awkward pet tree, not a pet carrier and not a full room clearance. Signposts a collection, not a head-term page fight.

### Day 4 — Monday 30 November 2026

#### Slot A — `PUBLISHED 2026-11-30` — Strong — F29

Set to `PUBLISHED` on 2026-11-30 after the owner asked for it to be merged and live. §5.2 claim applied. The published count is 163.

- **ID:** F29
- **Primary keyword:** marketplace seller cartons dubai
- **Title:** Marketplace-seller cartons in a spare room
- **Search intent:** Situation / cardboard volume at home
- **Suggested URL:** `/blog/marketplace-seller-cartons-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC6)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 3 — 3 (cardboard removal service)
- **Internal links:** `/services/junk-removal` — anchor: “cardboard collection from the home”; `/blog/shipping-cartons-filling-a-flat-dubai`; `/blog/product-boxes-not-moving-boxes-dubai`
- **Why this slot:** Stock cartons from online selling, not one-off delivery boxes, not a house-move packing load, and not wet cardboard.

#### Slot B — `PUBLISHED 2026-11-30` — Strong — C46

Set to `PUBLISHED` on 2026-11-30 after the owner asked for it to be merged and live. §5.2 claim applied. The published count is 163.

- **ID:** C46
- **Primary keyword:** bathroom vanity unit removal dubai
- **Title:** A bathroom vanity unit
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/bathroom-vanity-unit-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for a fitted piece”; `/blog/bedroom-furniture-removal-dubai`
- **Why this slot:** A bathroom vanity, not a chest of drawers (DO NOT WRITE), not a bedside table, and not a dressing table (DO NOT WRITE). Scope stops at disconnection the owner has already arranged.

### Day 5 — Tuesday 1 December 2026

#### Slot A — `PUBLISHED 2026-12-02` — Strong — M33

Set to `PUBLISHED` on 2026-12-02 as part of the Round 2 Day 5 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 165.

- **ID:** M33
- **Primary keyword:** dog kennel removal dubai
- **Title:** A dog kennel that is coming out
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/dog-kennel-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “whether it can go on a bulky-waste collection”; `/blog/pet-carrier-removal-dubai`
- **Why this slot:** An outdoor kennel, not a plastic pet carrier and not a crate kept indoors. Useful where the municipal guide’s ground-level rule is the reader’s real question.

Note added 2026-12-02: the municipal bulky-waste guide, as published in this repository, states no ground-level rule, and it names furniture, appliances and electronics as its examples. The article therefore cites no such rule. It sends the reader to the guide and the official request for the eligibility question.

#### Slot B — `PUBLISHED 2026-12-02` — Strong — K23

Set to `PUBLISHED` on 2026-12-02 as part of the Round 2 Day 5 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 165.

- **ID:** K23
- **Primary keyword:** cafe closing waste collection dubai
- **Title:** Cafe packaging waste after close
- **Search intent:** Commercial waste / closing time
- **Suggested URL:** `/blog/cafe-closing-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection after close”; `/blog/restaurant-equipment-removal-dubai`
- **Why this slot:** Packaging and bagged general waste at closing time, not cafe or restaurant furniture (K21 stays blocked) and not kitchen equipment (already published).

### Day 6 — Wednesday 2 December 2026

#### Slot A — `PUBLISHED 2026-12-03` — Strong — A47

Set to `PUBLISHED` on 2026-12-03 as part of the Round 2 Day 6 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 167.

Note added 2026-12-03: the plan’s “no invented donation or expiry rules” was followed. The article gives no donation, expiry, crash or safety rule and says so. The only external fact is that the municipal Waste Segregation Guide does not name a car seat.

- **ID:** A47
- **Primary keyword:** car seat removal dubai
- **Title:** A car seat the child has outgrown
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/car-seat-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 8 — 1 (junk removal Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “add it to a junk collection”; `/blog/stroller-removal-dubai`; `/blog/high-chair-removal-dubai`
- **Why this slot:** An outgrown car seat, not a stroller, high chair, playpen or baby cot (the cot stays DO NOT WRITE). No invented donation or expiry rules.

#### Slot B — `PUBLISHED 2026-12-03` — Adequate — F30

Set to `PUBLISHED` on 2026-12-03 as part of the Round 2 Day 6 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 167.

Note added 2026-12-03: facts about cardboard, soiled paper, cartons, cans, foil trays, glass and gas cylinders were checked against Dubai Municipality’s Waste Segregation Guide on 2026-12-03. The article states no caterer, hire-company or community rule.

- **ID:** F30
- **Primary keyword:** catering cartons villa gathering dubai
- **Title:** Catering cartons after a villa gathering
- **Search intent:** Situation / cardboard after an event
- **Suggested URL:** `/blog/catering-cartons-villa-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC6)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 3, 9 — 3 (cardboard removal service); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a cardboard and rubbish pickup”; `/blog/majlis-clearance-dubai`
- **Why this slot:** Catering cartons left after a gathering, not a majlis furniture clearance and not a general cardboard URL.

### Day 7 — Thursday 3 December 2026

#### Slot A — `PUBLISHED 2026-12-04` — Strong — C47

Set to `PUBLISHED` on 2026-12-04 as part of the Round 2 Day 7 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 169.

Note added 2026-12-04: the article rests on the municipal bulky-waste guide, the furniture-removal page and Dubai Municipality’s Waste Segregation Guide (checked 2026-12-04), which lists crockery and drinking glasses among the non-recyclable glass materials. It states no tenancy rule, no wall-fixing rule, no weight and no rule on where broken crockery goes.

- **ID:** C47
- **Primary keyword:** kitchen dresser removal dubai
- **Title:** A kitchen dresser with the plates already packed
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/kitchen-dresser-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for a heavy cupboard”; `/blog/glass-display-cabinet-removal-dubai`; `/blog/freestanding-kitchen-trolley-dubai`
- **Why this slot:** A kitchen dresser or plate cupboard, not a bookshelf (DO NOT WRITE), not a glass display cabinet, and not the kitchen trolley already published.

#### Slot B — `PUBLISHED 2026-12-04` — Strong — M34

Set to `PUBLISHED` on 2026-12-04 as part of the Round 2 Day 7 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 169.

Note added 2026-12-04: the plan expects the pool to be framed by the bulky-waste guide, but that guide contains no rule on a paddling pool, on where pool water may go or on ground-level staging. The article states none and says so. The Waste Segregation Guide (checked 2026-12-04) lists plastic toys as currently non-recyclable and does not name a pool, and the article does not say a pool is a toy.

- **ID:** M34
- **Primary keyword:** inflatable paddling pool removal dubai
- **Title:** An inflatable paddling pool, not a frame pool
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/inflatable-paddling-pool-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide for garden items”; `/blog/cooler-box-removal-dubai`
- **Why this slot:** A drained inflatable paddling pool, not an above-ground pool frame, not a hot tub, and not a water tank (all still blocked). The cooler-box article keeps the store-room ice box.

### Day 8 — Friday 4 December 2026

#### Slot A — `PUBLISHED 2026-12-05` — Strong — K24

Set to `PUBLISHED` on 2026-12-05 as part of the Round 2 Day 8 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 171.

Note added 2026-12-05: the article rests on Dubai Municipality’s Waste Segregation Guide (checked 2026-12-05) and on the waste-removal, garbage-removal, commercial junk-removal and garden-waste pages. The guide names no flowers, stems, foliage, floral foam or cellophane, so the article states no container, recyclability or disposal rule for them and says so. It states no rule on where flower water may go and names building or community management as the place to ask.

- **ID:** K24
- **Primary keyword:** florist waste collection dubai
- **Title:** Florist stem and bucket waste
- **Search intent:** Commercial waste / florist
- **Suggested URL:** `/blog/florist-waste-collection-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “a waste collection for the cut load”; `/blog/landscaping-waste-removal-dubai`; `/blog/grass-clippings-disposal-dubai`
- **Why this slot:** Cut stems, sleeves and buckets from a florist, not villa garden waste, grass clippings or a landscaping load.

#### Slot B — `PUBLISHED 2026-12-05` — Strong — A48

Set to `PUBLISHED` on 2026-12-05 as part of the Round 2 Day 8 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 171.

Note added 2026-12-05: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-05) names a punching bag or any sports equipment. The article states no ground-level, staging, weight or draining rule, does not say a bag counts as furniture, and covers only a standing bag; a bag hung from a ceiling bracket is named as a different job.

- **ID:** A48
- **Primary keyword:** punching bag removal dubai
- **Title:** A standing punching bag in a spare room
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/punching-bag-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 7, 8 — 1 (junk removal Dubai); 7 (junk removal service in Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “junk removal for a heavy home item”; `/blog/treadmill-removal-dubai`
- **Why this slot:** One home punching bag, not a treadmill, and not an exercise bike, rowing machine or commercial gym load (those stay blocked or unpublished).

### Day 9 — Saturday 5 December 2026

#### Slot A — `PUBLISHED 2026-12-07` — Adequate — F31

Set to `PUBLISHED` on 2026-12-07 as part of the Round 2 Day 9 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 173.

Note added 2026-12-07: reuses the already-verified Dubai Municipality Waste Segregation Guide summary published in `packing-material-disposal-dubai` and `what-dubai-bins-wont-take`. States no UAE record-retention rule and offers no confidential destruction or shredding certificate.

- **ID:** F31
- **Primary keyword:** archive cartons home office dubai
- **Title:** Archive cartons from a home office
- **Search intent:** Situation / cardboard from a home office
- **Suggested URL:** `/blog/archive-cartons-home-office-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC6)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 3 — 3 (cardboard removal service)
- **Internal links:** `/services/junk-removal` — anchor: “collect the cartons with the junk”; `/blog/magazine-file-holder-dubai`; `/blog/shredded-paper-out-of-furniture-load-dubai`
- **Why this slot:** Closed archive cartons, not a magazine-file holder, not shredded paper inside a furniture load, and not a filing cabinet (DO NOT WRITE).

#### Slot B — `PUBLISHED 2026-12-07` — Strong — C48

Set to `PUBLISHED` on 2026-12-07 as part of the Round 2 Day 9 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 173.

Note added 2026-12-07: the article empties all bottles, liquids and glassware before collection, identifies drop-front flaps, loose glass shelves, bonded mirrored backs, light leads and built-in wine chillers, and states no alcohol-handling claim, weight or building rule.

- **ID:** C48
- **Primary keyword:** drinks cabinet removal dubai
- **Title:** A drinks cabinet from a living room
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/drinks-cabinet-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the cabinet”; `/blog/glass-display-cabinet-removal-dubai`; `/blog/sideboard-after-tv-removed-dubai`
- **Why this slot:** A closed drinks or bar cabinet, not a glass display cabinet and not a sideboard after the TV has gone.

### Day 10 — Sunday 6 December 2026

#### Slot A — `PUBLISHED 2026-12-08` — Adequate — M35

Set to `PUBLISHED` on 2026-12-08 as part of the Round 2 Day 10 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 175.

Note added 2026-12-08: the municipal bulky-waste guide names no hanging chair or stand, so the article states no eligibility or staging rule for one. A ceiling hook is left in place and its fate is left to the landlord or building management.

- **ID:** M35
- **Primary keyword:** hanging egg chair removal dubai
- **Title:** A hanging egg chair
- **Search intent:** Item / bulky outdoor or balcony
- **Suggested URL:** `/blog/hanging-egg-chair-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/armchair-removal-dubai`; `/blog/balcony-clearance-dubai`
- **Why this slot:** A hanging egg or swing chair, including its stand, not an indoor armchair and not a whole balcony clearance.

#### Slot B — `PUBLISHED 2026-12-08` — Adequate — K25

Set to `PUBLISHED` on 2026-12-08 as part of the Round 2 Day 10 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 175.

Note added 2026-12-08: reuses only the Waste Segregation Guide lines already verified and published in `cafe-closing-waste-dubai` and `florist-waste-collection-dubai`. States no donation, cooking-oil, grease or flour-sack rule, and keeps supplier crates out of the load.

- **ID:** K25
- **Primary keyword:** bakery waste collection dubai
- **Title:** Bakery trays and packaging at the end of the day
- **Search intent:** Commercial waste / bakery
- **Suggested URL:** `/blog/bakery-waste-collection-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection at close”; `/blog/office-waste-collection-dubai`
- **Why this slot:** End-of-day bakery trays and packaging, not a shop-fit clearance and not a restaurant equipment job.

### Day 11 — Monday 7 December 2026

#### Slot A — `PUBLISHED 2026-12-10` — Adequate — A49

Set to `PUBLISHED` on 2026-12-10 as part of the Round 2 Day 11 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 177.

Note added 2026-12-10: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-10) names a ladder or stepladder. The article states no ladder-specific disposal, container, recyclability, scrap or weight rule, does not say a ladder counts as furniture or as a tool, and covers only a folding household stepladder; a ladder fixed to a building is named as a different job. Bolt-together shelving, a folding ironing board and a whole garage stay with their own guides.

- **ID:** A49
- **Primary keyword:** stepladder removal dubai
- **Title:** A stepladder that is being replaced
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/stepladder-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 8 — 1 (junk removal Dubai); 2 (Dubai junk removal); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “include it in a junk collection”; `/blog/bolt-together-shelving-removal-dubai`
- **Why this slot:** A household stepladder, not bolt-together shelving and not a ceiling fan (still blocked).

#### Slot B — `PUBLISHED 2026-12-10` — Strong — F32

Set to `PUBLISHED` on 2026-12-10 as part of the Round 2 Day 11 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 177.

Note added 2026-12-10: the Waste Segregation Guide (checked 2026-12-10) names no movers, moving cartons or rented cartons, so the article states no rule on who must remove leftover cartons, no deadline, no fee and no building rule. It sets out the ownership check, one dated written message to the mover, three heaps and a booking for the empty cartons that are yours only. The packing-material guide keeps the sort by material.

- **ID:** F32
- **Primary keyword:** movers leftover cartons dubai
- **Title:** Cartons the movers did not take back
- **Search intent:** Situation / leftover moving cartons
- **Suggested URL:** `/blog/movers-leftover-cartons-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC6)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 3, 9 — 3 (cardboard removal service); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a cardboard pickup after the move”; `/blog/packing-material-disposal-dubai`; `/blog/shipping-cartons-filling-a-flat-dubai`
- **Why this slot:** Cartons a moving crew left behind, not the packing-material sort-out already published and not delivery cartons filling a flat.

### Day 12 — Tuesday 8 December 2026

#### Slot A — `PUBLISHED 2026-12-11` — Adequate — C49

Set to `PUBLISHED` on 2026-12-11 as part of the Round 2 Day 12 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 179.

Note added 2026-12-11: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-11) names a bench or a hall bench. The article states no bench-specific disposal, container, recyclability, wood or eligibility rule, does not say a bench counts as furniture for the municipal programme, and states no door or fixing standard; it asks the reader to measure the clear width beside the bench with the door open and to ask the landlord or building management about any fixing. The console table, the shoe cabinet, the coat stand and the waiting-room chair stack stay with their own notes.

- **ID:** C49
- **Primary keyword:** hallway bench removal dubai
- **Title:** A hallway bench that blocks the door
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/hallway-bench-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal from a narrow hall”; `/blog/shoe-cabinet-removal-dubai`; `/blog/coat-stand-removal-dubai`
- **Why this slot:** A hall bench, not a shoe cabinet, not a coat stand, and not a waiting-room chair stack.

#### Slot B — `PUBLISHED 2026-12-11` — Adequate — M36

Set to `PUBLISHED` on 2026-12-11 as part of the Round 2 Day 12 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 179.

Note added 2026-12-11: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-11) names a hammock, a hammock stand or a hammock fabric. The article states no hammock-specific disposal, container, recyclability, scrap, fabric, weight-capacity or safety rule, does not say a hammock stand counts as furniture, outdoor furniture or equipment, and keeps the packed fabric as its own line. A hammock tied between trees or hung from wall hooks is named as a fixings job and not covered. The hanging egg chair, the garden-furniture set, the balcony clear-out and the trampoline stay with their own notes.

- **ID:** M36
- **Primary keyword:** hammock stand removal dubai
- **Title:** A hammock stand with the fabric already packed
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/hammock-stand-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide for garden pieces”; `/blog/garden-furniture-disposal-dubai`
- **Why this slot:** A freestanding hammock frame, not a garden furniture set and not a hanging egg chair.

### Day 13 — Wednesday 9 December 2026

#### Slot A — `PUBLISHED 2026-12-12` — Adequate — K26

Set to `PUBLISHED` on 2026-12-12 as part of the Round 2 Day 13 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 181.

Note added 2026-12-12: Dubai Municipality’s Waste Segregation Guide (checked 2026-12-12) lists schools under the institutional sector but names no classroom, exercise book, pupils’ work, display board, marker, glue, chalk or laboratory. The article states no school-specific, education-authority, records-retention, safeguarding, container, battery-collection or penalty rule, keeps pupils’ work apart for the school to decide, and quotes only guide lines that are printed in the guide. Furniture and school records stay with the school-office clearance guide, and a commercial gym or playground-equipment job is not covered.

- **ID:** K26
- **Primary keyword:** classroom waste after term dubai
- **Title:** Classroom waste after the term ends
- **Search intent:** Commercial waste / school term-end
- **Suggested URL:** `/blog/classroom-waste-after-term-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “a waste collection after term”; `/blog/school-office-clearance-dubai`
- **Why this slot:** Bagged classroom waste after term, not a school-office furniture clearance and not a commercial gym or playground-equipment job.

#### Slot B — `PUBLISHED 2026-12-12` — Adequate — A50

Set to `PUBLISHED` on 2026-12-12 as part of the Round 2 Day 13 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 181.

Note added 2026-12-12: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-12) names a clothes rail or a garment rail. The article states no rail-specific disposal, container, recyclability, scrap or eligibility rule and does not say a rail counts as furniture. Clothes stay `DO NOT WRITE`: the article quotes the guide’s single clothing line once, adds nothing to it and does not cover clothes. The coat stand, the drying rack and the wardrobe stay with their own notes.

- **ID:** A50
- **Primary keyword:** portable clothes rail removal dubai
- **Title:** A portable clothes rail after a move
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/portable-clothes-rail-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 7 — 1 (junk removal Dubai); 7 (junk removal service in Dubai)
- **Internal links:** `/` — anchor: “junk removal for leftover moving items”; `/blog/coat-stand-removal-dubai`; `/blog/drying-rack-removal-dubai`
- **Why this slot:** The rail itself, not a coat stand, not a drying rack, and not a clothes or textiles article (clothes stay DO NOT WRITE).

### Day 14 — Thursday 10 December 2026

#### Slot A — `PUBLISHED 2026-12-13` — Strong — F33

Set to `PUBLISHED` on 2026-12-13 as part of the Round 2 Day 14 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 183.

Note added 2026-12-13: Dubai Municipality’s Waste Segregation Guide (checked 2026-12-13) names no party, balloon, party popper or chute. The article states no chute rule of its own and no building rule, and says what the published bins guide already says about chutes. It states only lines printed in the guide (drink cans, soda and water bottles and glass bottles recyclable; drinking glasses, paper cups, polystyrene cups and plates and glittered gift wrap not; aerosols and helium cylinders listed as non-recyclable metal; batteries to an Oasis or approved e-waste company). Duvets and pillows stay with the bedding note, caterer cartons stay with F30, and the general bins rules stay with the bins guide.

- **ID:** F33
- **Primary keyword:** party rubbish chute will not take dubai
- **Title:** Party rubbish the chute will not take
- **Search intent:** Situation / rubbish after a party
- **Suggested URL:** `/blog/party-rubbish-chute-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 10 — 9 (rubbish removal service); 10 (trash pickup Dubai)
- **Internal links:** `/services/junk-removal` — anchor: “a rubbish removal when the chute is the limit”; `/blog/duvets-that-will-not-fit-a-chute-dubai`; `/blog/what-dubai-bins-wont-take`
- **Why this slot:** Bagged party rubbish that will not go down a chute, not a duvet/pillow chute piece and not the general “what bins will not take” guide.

#### Slot B — `PUBLISHED 2026-12-13` — Strong — C50

Set to `PUBLISHED` on 2026-12-13 as part of the Round 2 Day 14 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 183.

Note added 2026-12-13: neither the municipal bulky-waste guide nor the Waste Segregation Guide (checked 2026-12-13) names a chaise longue; the Waste Segregation Guide directs furniture and white goods to the bulky-waste programme. The article does not say a chaise qualifies for that service and states no rule on dismantling a particular chaise. Capability statements are limited to what the furniture-removal page says. An armchair, an L-shaped sofa, a sofa bed and a straight sofa that will not pass a door stay with their own notes.

- **ID:** C50
- **Primary keyword:** chaise longue removal dubai
- **Title:** A chaise longue that will not turn the corner
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/chaise-longue-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal when the route is tight”; `/blog/armchair-removal-dubai`; `/blog/sofa-wont-fit-through-door-dubai`
- **Why this slot:** A chaise longue, not a wingback or recliner armchair, not an L-shaped sofa, and not a sofa bed.

### Day 15 — Friday 11 December 2026

#### Slot A — `PUBLISHED 2026-12-14` — Strong — M37

Set to `PUBLISHED` on 2026-12-14 as part of the Round 2 Day 15 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 185.

Note added 2026-12-14: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide (checked 2026-12-14) names a patio heater. The guide lists LPG cylinders in its non-recyclable metal column and gives no instruction for returning or discarding one, so the article states no cylinder return rule, no supplier rule and no way of taking a cylinder off; it says only what the junk-removal, waste-removal and garden-waste pages already say (gas cylinders are not accepted, and a patio heater can join an approved outdoor load once every cylinder is detached and kept by the customer). It does not say a heater qualifies for the municipal service, and it invents no safety rule. The keywords.md mapping lists `patio heater disposal dubai` as a secondary of G23 (the BBQ guide); M37 owns the heater alone as a tall piece and its route and does not retarget the grill, the smoker or the fuel. A fire pit and a hot tub are not covered here.

- **ID:** M37
- **Primary keyword:** patio heater removal dubai
- **Title:** A patio heater, not a barbecue
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/patio-heater-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/bbq-grill-disposal-dubai`
- **Why this slot:** A freestanding patio heater. The published BBQ guide keeps the grill and the fuel. Not a hot tub and not a fire pit, which has its own slot.

#### Slot B — `PUBLISHED 2026-12-14` — Adequate — K27

Set to `PUBLISHED` on 2026-12-14 as part of the Round 2 Day 15 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 185.

Note added 2026-12-14: the Waste Segregation Guide (checked 2026-12-14) names no community hall, function room, event or booking, and the article states no hall, community, event-organiser, deposit, fee, vehicle-access or penalty rule and no rule on who clears a hall. Hall terms are put to the reader as questions for whoever lets the room. It states only lines printed in the guide and what the waste-removal, garbage-removal and commercial junk-removal pages already say. K20 (exhibition-stand waste) stays blocked and is not covered, and a wedding-hall décor load stays with K31, which is not written.

- **ID:** K27
- **Primary keyword:** community hall event waste dubai
- **Title:** Leftover waste after a community-hall booking
- **Search intent:** Commercial waste / venue after an event
- **Suggested URL:** `/blog/community-hall-event-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection after the booking”; `/blog/office-waste-collection-dubai`
- **Why this slot:** Bagged leftover waste after a hall booking, not exhibition-stand waste (K20 stays blocked) and not a wedding-hall décor load, which has its own slot.

### Day 16 — Saturday 12 December 2026

#### Slot A — `PUBLISHED 2026-12-16` — Adequate — A51

Set to `PUBLISHED` on 2026-12-16 as part of the Round 2 Day 16 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 187.

Note added 2026-12-16: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide (checked 2026-12-16) names a wheelbarrow or a garden tool. The guide lists “Tools and Equipment” in its recyclable metal column, and the article repeats that one line and adds nothing to it. It states no wheelbarrow- or tool-specific disposal, recyclability, scrap or eligibility rule, does not cover selling or valuing metal (scrap trade stays excluded), and does not say the barrow qualifies for the municipal service. A hose reel stays with its note, a whole garage with the garage-clearance guide, and landscaping waste with the villa-garden and landscaping-waste guides. The Day 16 run planned for 2026-12-15 produced nothing, so the pair was written on 2026-12-16.

- **ID:** A51
- **Primary keyword:** wheelbarrow removal dubai
- **Title:** A wheelbarrow and a rusted tool pile
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/wheelbarrow-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 8 — 1 (junk removal Dubai); 2 (Dubai junk removal); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “a junk collection from the yard”; `/blog/garden-hose-reel-removal-dubai`; `/blog/garage-clearance-dubai`
- **Why this slot:** A wheelbarrow and loose hand tools, not a hose reel, not a full garage clearance, and not landscaping waste.

#### Slot B — `PUBLISHED 2026-12-16` — Adequate — F34

Set to `PUBLISHED` on 2026-12-16 as part of the Round 2 Day 16 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 187.

Note added 2026-12-16: the Waste Segregation Guide (checked 2026-12-16) lists contaminated and plastic-coated cardboard boxes such as take-away containers, plastic container lids and polystyrene cups and plates as non-recyclable, and lists trays and punnets including take-away trays as recyclable plastics. The article repeats only those lines and states no building, chute, penalty or recycling-outcome rule. Packing material stays with the packing-material guide, a chute party with F33 and a cafe’s closing pile with K23.

- **ID:** F34
- **Primary keyword:** takeaway container stack dubai
- **Title:** A takeaway-container stack in the kitchen
- **Search intent:** Situation / household rubbish volume
- **Suggested URL:** `/blog/takeaway-container-stack-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 10 — 9 (rubbish removal service); 10 (trash pickup Dubai)
- **Internal links:** `/services/junk-removal` — anchor: “a rubbish pickup for the stack”; `/blog/what-dubai-bins-wont-take`
- **Why this slot:** A kitchen stack of takeaway containers the regular bin run will not clear in one go. Not packing material and not a chute article.

### Day 17 — Sunday 13 December 2026

#### Slot A — `PUBLISHED 2026-12-17` — Adequate — C51

Set to `PUBLISHED` on 2026-12-17 as part of the Round 2 Day 17 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 189.

Note added 2026-12-17: the Waste Segregation Guide (checked 2026-12-17) says furniture and white goods can be managed through the bulky-waste programme and names no ottoman, so the article states no ottoman-specific eligibility rule. An ottoman bed stays with the bed-frame guide, a whole bedroom with the bedroom-furniture guide, and a hallway storage bench with C49. A coffee table and a chest of drawers stay `DO NOT WRITE` and are not covered. The plan dated Day 17 as Sunday 13 December 2026; the articles are dated 2026-12-17, the day they were written.

- **ID:** C51
- **Primary keyword:** storage ottoman removal dubai
- **Title:** A storage ottoman at the end of a bed
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/storage-ottoman-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the ottoman”; `/blog/bed-frame-disposal-dubai`; `/blog/bedroom-furniture-removal-dubai`
- **Why this slot:** A storage ottoman at the end of a bed, not a coffee table (DO NOT WRITE), not a chest of drawers, and not a whole bedroom set.

#### Slot B — `PUBLISHED 2026-12-17` — Strong — M38

Set to `PUBLISHED` on 2026-12-17 as part of the Round 2 Day 17 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 189.

Note added 2026-12-17: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide (checked 2026-12-17) names a basketball hoop, and the article states no hoop-specific disposal, recyclability or eligibility rule. The plan says the base water or sand is emptied by the owner before collection, and the article says so. Neither municipal source gives a rule on where base water or sand may go, so the article gives none beyond draining water away from the building and the route, and points to whoever looks after the property. The trampoline guide keeps the trampoline and its hoop accessory, and a children’s slide stays with M39, which is not written.

- **ID:** M38
- **Primary keyword:** portable basketball hoop removal dubai
- **Title:** A portable basketball hoop
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/portable-basketball-hoop-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/trampoline-removal-dubai`
- **Why this slot:** A wheeled or base-weighted hoop, not a trampoline and not a children’s slide. Base water or sand is emptied by the owner before collection.

### Day 18 — Monday 14 December 2026

#### Slot A — `PUBLISHED 2026-12-18` — Adequate — K28

Set to `PUBLISHED` on 2026-12-18 as part of the Round 2 Day 18 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 191.

Note added 2026-12-18: the Waste Segregation Guide (checked 2026-12-18) lists all plastic bags and shrink wrap among recyclable plastic films and names no hanger, garment bag or dry-cleaner, so the article repeats the plastic-bag line and states no hanger-specific container or recyclability rule. Scope is narrowed to hangers and film: clothes and textiles stay `DO NOT WRITE`, and the article only says garments are taken off and quotes the guide’s clothing line once. A whole shop clearance stays with the shop-clearance guide, a fit-out with the retail fit-out guide, and back-room cartons with the shop-carton note. The plan dated Day 18 as Monday 14 December 2026; the articles are dated 2026-12-18, the day they were written.

- **ID:** K28
- **Primary keyword:** dry cleaner hangers and film waste dubai
- **Title:** Dry-cleaner hangers and film
- **Search intent:** Commercial waste / dry cleaner
- **Suggested URL:** `/blog/dry-cleaner-hangers-film-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “a waste collection for the leftover hangers”; `/blog/shop-clearance-dubai`
- **Why this slot:** Hangers and film from a dry-cleaner, not a shop-fit clearance and not a clothes or textiles article (clothes stay DO NOT WRITE).

#### Slot B — `PUBLISHED 2026-12-18` — Strong — A52

Set to `PUBLISHED` on 2026-12-18 as part of the Round 2 Day 18 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 191.

Note added 2026-12-18: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide (checked 2026-12-18) names a kayak or a paddleboard, and the article states no kayak-specific disposal or eligibility rule. Scope is narrowed to one kayak or paddleboard stored against a wall or in a villa store: a full villa-storage clearance stays with the villa-storage guide, a garage clearance with the garage guide, and a boat, a jet ski or a marina-berth job is not covered.

- **ID:** A52
- **Primary keyword:** kayak removal dubai
- **Title:** A kayak against a villa wall
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/kayak-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 8 — 1 (junk removal Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “junk collection for an awkward outdoor piece”; `/blog/villa-storage-clearance-dubai`
- **Why this slot:** A kayak or paddleboard stored against a wall or in a villa store, not a full villa-storage clearance and not a boat or marina-berth job.

### Day 19 — Tuesday 15 December 2026

#### Slot A — `PUBLISHED 2026-12-19` — Adequate — F35

Set to `PUBLISHED` on 2026-12-19 as part of the Round 2 Day 19 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 193.

Note added 2026-12-19: the Waste Segregation Guide (checked 2026-12-19) lists gift wrap laminated with plastic film or embellished with metallics, glitter or velvet, and tissue paper, among non-recyclable paper, and does not name plain wrapping paper as a separate line, so the article repeats the guide’s lines and does not say plain wrapping paper is recyclable. Scope is narrowed to gift wrap and gift packaging after a celebration: move and delivery packing material stays with the packing-material guide, a seasonal whole-home clear-out stays with the seasonal clear-out guide, and party rubbish that will not go down the chute stays with F33, which has a short passage on gift wrap. The plan dated Day 19 as Tuesday 15 December 2026; the articles are dated 2026-12-19, the day they were written.

- **ID:** F35
- **Primary keyword:** gift wrapping waste dubai
- **Title:** Wrapping paper and gift packaging after a celebration
- **Search intent:** Situation / rubbish and packaging after a celebration
- **Suggested URL:** `/blog/gift-wrapping-waste-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 3 — 9 (rubbish removal service); 3 (cardboard removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a rubbish and cardboard pickup”; `/blog/packing-material-disposal-dubai`; `/blog/seasonal-clear-out-dubai`
- **Why this slot:** Gift wrap and packaging after a celebration, not move or delivery packing material and not a seasonal whole-home clear-out.

#### Slot B — `PUBLISHED 2026-12-19` — Adequate — C52

Set to `PUBLISHED` on 2026-12-19 as part of the Round 2 Day 19 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 193.

Note added 2026-12-19: the Waste Segregation Guide (checked 2026-12-19) says furniture and white goods can be managed through the bulky-waste programme and names no toy chest, so the article states no toy-chest-specific eligibility rule. Scope is narrowed to one toy chest: a chest of drawers stays `DO NOT WRITE`, a whole children’s room stays with the children’s-room clearance guide, and toys are treated only as the contents of the chest.

- **ID:** C52
- **Primary keyword:** toy chest removal dubai
- **Title:** A toy chest after the children have grown
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/toy-chest-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the chest”; `/blog/childrens-room-clearance-dubai`
- **Why this slot:** A single toy chest, not a chest of drawers (DO NOT WRITE) and not a whole children’s-room clearance.

### Day 20 — Wednesday 16 December 2026

#### Slot A — `PUBLISHED 2026-12-20` — Adequate — M39

Set to `PUBLISHED` on 2026-12-20 as part of the Round 2 Day 20 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 195.

Note added 2026-12-20: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide (checked 2026-12-20) names a slide, and the article states no slide-specific disposal or eligibility rule. Scope is narrowed to one plastic slide: the trampoline guide keeps the trampoline, the playhouse note keeps the plastic playhouse, and above-ground pool frames stay blocked. The playhouse note had said a slide is not given a URL; that sentence now links the slide note. The plan dated Day 20 as Wednesday 16 December 2026; the articles are dated 2026-12-20, the day they were written.

- **ID:** M39
- **Primary keyword:** kids plastic slide removal dubai
- **Title:** A children’s plastic slide
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/kids-plastic-slide-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/trampoline-removal-dubai`; `/blog/plastic-playhouse-removal-dubai` (once live)
- **Why this slot:** A plastic slide, not a trampoline and not the playhouse in M32. Above-ground pool frames stay blocked.

#### Slot B — `PUBLISHED 2026-12-20` — Strong — K29

Set to `PUBLISHED` on 2026-12-20 as part of the Round 2 Day 20 batch, under the owner’s standing daily instruction to merge and publish. §5.2 claim applied. The published count is 195.

Note added 2026-12-20: the Waste Segregation Guide (checked 2026-12-20) names no self-storage unit, and the article states no facility, storage or municipal rule. Scope is narrowed to the waste left in a rented self-storage unit: a household store-room clearance stays with the storage-room clearance guide, a villa’s stores stay with the villa-storage guide, and a business warehouse stays with the estate and warehouse clearance page.

- **ID:** K29
- **Primary keyword:** self storage unit waste collection dubai
- **Title:** Waste left when a self-storage unit is emptied
- **Search intent:** Situation / storage-unit waste
- **Suggested URL:** `/blog/self-storage-unit-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection from the unit”; `/blog/storage-room-clearance-dubai`; `/blog/villa-storage-clearance-dubai`
- **Why this slot:** Discarded waste when a rented self-storage unit is emptied, not a household store-room clearance and not a villa store.

### Day 21 — Thursday 17 December 2026

#### Slot A — `PUBLISHED 2026-12-21` — Adequate — A53

Set to `PUBLISHED` on 2026-12-21 as part of the Round 2 Day 21 batch, under the owner’s instruction to pull and push to main. §5.2 claim applied. The published count is 197.

Note added 2026-12-21: Dubai Municipality’s Waste Segregation Guide (checked 2026-12-21) names no golf bag, golf clubs or golf trolley. It lists tools and equipment among recyclable metals, and the article does not say clubs count as tools and equipment. The article states no golf-specific disposal or eligibility rule, and it names no buying, selling, valuation or donation route. Scope is narrowed to one golf bag with or without its clubs. The suitcases note keeps suitcases, the punching-bag note keeps a punching bag, the bicycle note keeps a bicycle, and a general sports-equipment clear-out, a commercial gym and a powered golf buggy are not covered. The plan dated Day 21 as Thursday 17 December 2026; the articles are dated 2026-12-21, the day they were written.

- **ID:** A53
- **Primary keyword:** golf bag removal dubai
- **Title:** A golf bag from a hall cupboard
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/golf-bag-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 8 — 1 (junk removal Dubai); 2 (Dubai junk removal); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “add it to a junk collection”; `/blog/suitcases-after-a-trip-dubai`
- **Why this slot:** A golf bag and clubs, not a suitcase set after a trip and not a general sports-equipment or commercial-gym article.

#### Slot B — `PUBLISHED 2026-12-21` — Adequate — F36

Set to `PUBLISHED` on 2026-12-21 as part of the Round 2 Day 21 batch, under the owner’s instruction to pull and push to main. §5.2 claim applied. The published count is 197.

Note added 2026-12-21: the Waste Segregation Guide (checked 2026-12-21) names villas among the residential premises it applies to, and sets the three-bin and two-bag minimums. It names no guest weekend. The article repeats the guide’s lines for each group and states no community bin schedule, collection time or community rule. Scope is narrowed to a villa guest weekend’s bagged rubbish. The weekend junk-removal guide keeps weekend booking and access, F33 keeps party rubbish at a chute, F30 keeps caterer cartons and F35 keeps gift wrap. Barbecue trash bags are left to F40.

- **ID:** F36
- **Primary keyword:** villa guest weekend rubbish dubai
- **Title:** Bagged rubbish after a villa guest weekend
- **Search intent:** Situation / household rubbish
- **Suggested URL:** `/blog/villa-guest-weekend-rubbish-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 10 — 9 (rubbish removal service); 10 (trash pickup Dubai)
- **Internal links:** `/services/junk-removal` — anchor: “a rubbish removal after the guests leave”; `/blog/weekend-junk-removal-dubai`
- **Why this slot:** Bagged rubbish left after guests, not a weekend booking-and-access guide and not a garage or villa-storage clearance.

### Day 22 — Friday 18 December 2026

#### Slot A — `PUBLISHED 2026-12-22` — Adequate — C53

Set to `PUBLISHED` on 2026-12-22 as part of the Round 2 Day 22 batch, under the owner’s instruction to push to main. §5.2 claim applied. The published count is 199.

Note added 2026-12-22: names no organisation that accepts a children’s set and keeps toys, battery items and other children’s furniture as their own lines.

- **ID:** C53
- **Primary keyword:** kids table and chairs removal dubai
- **Title:** A children’s table and chair set
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/kids-table-and-chairs-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the set”; `/blog/dining-table-removal-dubai`; `/blog/dining-chairs-without-the-table-dubai`; `/blog/high-chair-removal-dubai`
- **Why this slot:** A small children’s set, not a dining table, not dining chairs without the table, and not a high chair.

#### Slot B — `PUBLISHED 2026-12-22` — Adequate — M40

Set to `PUBLISHED` on 2026-12-22 as part of the Round 2 Day 22 batch, under the owner’s instruction to push to main. §5.2 claim applied. The published count is 199.

Note added 2026-12-22: fuel, ash and gas cylinders are dealt with by the owner before collection, and the article states no ash, fuel, eligibility or staging rule. A built-in masonry fire pit is not covered.

- **ID:** M40
- **Primary keyword:** fire pit removal dubai
- **Title:** A fire pit or chimenea
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/fire-pit-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/bbq-grill-disposal-dubai`; `/blog/patio-heater-removal-dubai` (once live)
- **Why this slot:** A fire pit or chimenea, not a BBQ grill and not a patio heater. Fuel and ash are dealt with by the owner before collection; the article will not invent disposal rules.

### Day 23 — Saturday 19 December 2026

#### Slot A — `PUBLISHED 2026-12-23` — Strong — K30

Set to `PUBLISHED` on 2026-12-23 as part of the three-article batch (K30, A54, F37), under the owner’s instruction to write the next three articles with generated images and push to main. §5.2 claim applied. The published count is 202.

Note added 2026-12-23: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the waste-removal, junk-removal and commercial junk-removal pages. The guide names no courier bay, damaged parcel or shipping waybill, so the article states no carrier claim period, customs rule, data-retention rule or parcel-specific container rule. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-23.

- **ID:** K30
- **Primary keyword:** damaged parcel waste collection dubai
- **Title:** Damaged-parcel waste from a courier bay
- **Search intent:** Commercial waste / courier
- **Suggested URL:** `/blog/damaged-parcel-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6, 3 — 6 (waste collection service Dubai); 3 (cardboard removal service)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection from the bay”; `/services/junk-removal` — only if a sentence is about the cartons; `/blog/warehouse-clearance-dubai`
- **Why this slot:** Damaged parcels and their packaging from a courier or last-mile bay, not a warehouse clearance and not household shipping cartons.

#### Slot B — `PUBLISHED 2026-12-23` — Strong — A54

Set to `PUBLISHED` on 2026-12-23 as part of the three-article batch (K30, A54, F37), under the owner’s instruction to write the next three articles with generated images and push to main. §5.2 claim applied. The published count is 202.

Note added 2026-12-23: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide names a table-tennis table, so no eligibility or staging rule is stated. A slate pool table or snooker table remains out of scope and blocked. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-23.

- **ID:** A54
- **Primary keyword:** table tennis table removal dubai
- **Title:** A table-tennis table that will not fold
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/table-tennis-table-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 7, 8 — 1 (junk removal Dubai); 7 (junk removal service in Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “junk removal for a large home table”; `/blog/dining-table-removal-dubai`
- **Why this slot:** A table-tennis table, not a dining table and not a pool table (still blocked).

### Day 24 — Sunday 20 December 2026

#### Slot A — `PUBLISHED 2026-12-23` — Strong — F37

Set to `PUBLISHED` on 2026-12-23 as part of the three-article batch (K30, A54, F37), under the owner’s instruction to write the next three articles with generated images and push to main. §5.2 claim applied. The published count is 202.

Note added 2026-12-23: Dubai Municipality’s Waste Segregation Guide names residential buildings and sets the three-bin and two-bag minimums, and does not name a closed or out-of-use chute, so the article states no municipal chute rule, maintenance timetable or building penalty. Party overflow stays with F33, burst bags on a landing stay with F39, and walk-up furniture carries stay with the walk-up stairs note. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-23.

- **ID:** F37
- **Primary keyword:** bagged rubbish when chute is out of use dubai
- **Title:** Bagged rubbish when the chute is out of use
- **Search intent:** Situation / rubbish when the chute is closed
- **Suggested URL:** `/blog/bagged-rubbish-chute-out-of-use-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC3)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 10 — 9 (rubbish removal service); 10 (trash pickup Dubai)
- **Internal links:** `/services/junk-removal` — anchor: “trash pickup when the chute is out of use”; `/blog/party-rubbish-chute-dubai` (once live); `/blog/walk-up-stairs-no-lift-dubai`
- **Why this slot:** Household bags left at the door because the chute is closed or blocked, not party overflow and not a walk-up furniture-access guide.

#### Slot B — `PUBLISHED 2026-12-24` — Strong — C54

Set to `PUBLISHED` on 2026-12-24 as part of the two-article batch (C54, M41), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 204.

Note added 2026-12-24: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide names a home folding screen, so no eligibility, staging or donation rule is stated. Commercial office partitions, desk screens and mannequins remain `DO NOT WRITE`, and freestanding noticeboards stay with C44. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-24.

- **ID:** C54
- **Primary keyword:** folding screen removal dubai
- **Title:** A folding screen in a home, not an office
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/folding-screen-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the screen”; `/blog/freestanding-noticeboard-removal-dubai`
- **Why this slot:** A home folding screen or room screen, not an office partition or mannequin (both stay DO NOT WRITE), and not a freestanding noticeboard.

### Day 25 — Monday 21 December 2026

#### Slot A — `PUBLISHED 2026-12-24` — Adequate — M41

Set to `PUBLISHED` on 2026-12-24 as part of the two-article batch (C54, M41), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 204.

Note added 2026-12-24: neither Dubai Municipality’s bulky-waste announcement nor its Waste Segregation Guide names a garden statue, urn or stone plinth, so no eligibility, staging or disposal rule is stated. Masonry or wired plinths stay with a builder or electrician, pots of soil stay with the soil-and-pots guide, outdoor furniture sets stay with the garden-furniture guide, and pergolas, sheds, decks, gazebos and fences stay blocked under G24. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-24.

- **ID:** M41
- **Primary keyword:** garden statue removal dubai
- **Title:** A garden statue that has to come off a plinth
- **Search intent:** Item / bulky outdoor
- **Suggested URL:** `/blog/garden-statue-removal-dubai`
- **Cluster:** M · Bulky-waste guide support (SC1)
- **Money page:** `/blog/dubai-municipality-bulky-waste`
- **Supports targets:** 4 — 4 (bulky waste collection)
- **Internal links:** `/blog/dubai-municipality-bulky-waste` — anchor: “the bulky-waste guide”; `/blog/soil-sand-pots-disposal-dubai`; `/blog/garden-furniture-disposal-dubai`
- **Why this slot:** A statue or heavy garden ornament, not pots of soil and not a garden furniture set. A pergola, fence or deck stays blocked under G24.

#### Slot B — `PUBLISHED 2026-12-25` — Adequate — K31

Set to `PUBLISHED` on 2026-12-25 as part of the two-article batch (K31, A55), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 206.

Note added 2026-12-25: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the waste-removal, garbage-removal and commercial junk-removal pages. The guide names no wedding hall, floral foam, cut flowers, balloons, tulle or foam-board signage, so no recyclability, venue, deposit, contract or penalty rule is stated. Exhibition-stand carpentry (K20) and restaurant/banquet furniture (K21) remain blocked, and small community-hall bookings stay with K27. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-25.

- **ID:** K31
- **Primary keyword:** wedding hall decor waste dubai
- **Title:** Leftover décor after a wedding-hall event
- **Search intent:** Commercial waste / venue décor
- **Suggested URL:** `/blog/wedding-hall-decor-waste-dubai`
- **Cluster:** K · Waste collection (SC6)
- **Money page:** `/services/waste-removal`
- **Supports targets:** 6 — 6 (waste collection service Dubai)
- **Internal links:** `/services/waste-removal` — anchor: “waste collection after the event”; `/blog/community-hall-event-waste-dubai`
- **Why this slot:** Loose leftover décor and bagged waste after a wedding-hall event, not exhibition-stand waste (K20 stays blocked) and not restaurant furniture (K21 stays blocked).

### Day 26 — Tuesday 22 December 2026

#### Slot A — `PUBLISHED 2026-12-25` — Adequate — A55

Set to `PUBLISHED` on 2026-12-25 as part of the two-article batch (K31, A55), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 206.

Note added 2026-12-25: facts rest on Dubai Municipality’s Waste Segregation Guide and bulky-waste announcement as published across the site. The guide directs e-waste, batteries and lamps to a Smart Sustainability Oasis or an approved e-waste processor and does not name turntables, vinyl records or record sleeves, so no vinyl recyclability, valuation, resale or donation-shop rule is stated. Keyboards and amplifiers stay with E33, guitars with A43, drum kits with A37, e-waste routes with the e-waste guide, and pianos remain blocked. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-25.

- **ID:** A55
- **Primary keyword:** turntable removal dubai
- **Title:** A turntable and a crate of vinyl
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/turntable-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 8 — 1 (junk removal Dubai); 8 (Dubai junk collection)
- **Internal links:** `/` — anchor: “junk collection for the crate and the player”; `/blog/keyboard-and-amplifier-removal-dubai`; `/blog/e-waste-disposal-dubai`
- **Why this slot:** A turntable and vinyl crate, not a keyboard and amplifier, not a guitar, and not a general e-waste guide. A piano stays blocked.

#### Slot B — `PUBLISHED 2026-12-26` — Adequate — F38

Set to `PUBLISHED` on 2026-12-26 as part of the two-article batch (F38, C55), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 208.

Note added 2026-12-26: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, junk-removal and garbage-removal pages. No Ramadan building-hour schedule, municipal timetable, food-donation charity or penalty is stated. Pre-Ramadan whole-home clear-outs stay with the pre-Ramadan guide, commercial caterer cartons stay with F30, everyday takeaway container stacks stay with F34, and general cardboard remains `DO NOT WRITE`. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-26.

- **ID:** F38
- **Primary keyword:** iftar packaging waste dubai
- **Title:** Iftar packaging after a home gathering
- **Search intent:** Situation / rubbish after a gathering
- **Suggested URL:** `/blog/iftar-packaging-waste-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC3)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 9, 3 — 9 (rubbish removal service); 3 (cardboard removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a rubbish pickup after the gathering”; `/blog/pre-ramadan-clear-out-dubai`
- **Why this slot:** Packaging left after a home iftar, not the pre-Ramadan whole-home clear-out already published.

### Day 27 — Wednesday 23 December 2026

#### Slot A — `PUBLISHED 2026-12-26` — Strong — C55

Set to `PUBLISHED` on 2026-12-26 as part of the two-article batch (F38, C55), under the owner’s instruction to write the next two articles with generated images and push to main. §5.2 claim applied. The published count is 208.

Note added 2026-12-26: facts rest on Dubai Municipality’s Waste Segregation Guide and bulky-waste announcement as published across the site and on the furniture-removal and bed-frame pages. Neither municipal source names a standalone headboard separately, so no headboard-specific eligibility, tenancy, wall-patching or donation-charity rule is stated. Full bed frames stay with the bed-frame guide, mattresses stay with the mattress guide, and bunk beds and baby cots remain `DO NOT WRITE`. Original unbranded editorial cover, OG and body images were generated and visually inspected on 2026-12-26.

- **ID:** C55
- **Primary keyword:** headboard removal dubai
- **Title:** A headboard when the bed frame is staying
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/headboard-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the headboard only”; `/blog/bed-frame-disposal-dubai`; `/blog/mattress-disposal-dubai`
- **Why this slot:** A headboard on its own, not a bed frame, not a mattress, and not a bunk bed or baby cot (both stay DO NOT WRITE).

#### Slot B — `PUBLISHED 2026-12-27` — Adequate — F39

Set to `PUBLISHED` on 2026-12-27 as part of the two-article batch (F39, A56), under the owner’s instruction to write the next two articles and push to main (with owner-approved image fallback after image-generation quota exhaustion: reused inspected cover `bagged-rubbish-chute-out-of-use-dubai-cover` plus newly generated programmatic architectural WebP body diagram visually inspected on 2026-12-27). §5.2 claim applied. The published count is 210.

Note added 2026-12-27: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, illegal-dumping, junk-removal and garbage-removal pages. No building fine, corridor penalty or housekeeping timetable is stated; floor sanitising, biohazard clean-up and chemical/clinical spill remediation are explicitly excluded. Closed-chute backlogs stay with F37, party chute overflow stays with F33, and illegal-dumping rules stay with the dumping fines guide.

- **ID:** F39
- **Primary keyword:** burst bin bag on a landing dubai
- **Title:** A burst bin bag on a tower landing
- **Search intent:** Situation / trash in a common area
- **Suggested URL:** `/blog/burst-bin-bag-landing-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC3)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 10, 9 — 10 (trash pickup Dubai); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a trash pickup from the landing”; `/blog/bagged-rubbish-chute-out-of-use-dubai`
- **Why this slot:** A burst bag on a landing or bin-store floor, not a chute-closed situation and not illegal-dumping guidance already published.

### Day 28 — Thursday 24 December 2026

#### Slot A — `PUBLISHED 2026-12-27` — Strong — A56

Set to `PUBLISHED` on 2026-12-27 as part of the two-article batch (F39, A56), under the owner’s instruction to write the next two articles and push to main (with owner-approved image fallback after image-generation quota exhaustion: reused inspected cover `what-we-take-cover` plus newly generated programmatic architectural WebP body diagram visually inspected on 2026-12-27). §5.2 claim applied. The published count is 210.

Note added 2026-12-27: facts rest on Dubai Municipality’s Waste Segregation Guide and bulky-waste announcement as published across the site and on the bins, e-waste, junk-removal and appliance-disposal pages. Neither municipal source names an evaporative or desert cooler specifically, so no eligibility, drainage or staging rule is stated. Refrigerant AC units stay with the old AC unit guide, passive ice chests stay with A44, pedestal fans stay with E39, dehumidifiers stay with E35, and whole terraces stay with the balcony clearance guide.

- **ID:** A56
- **Primary keyword:** evaporative cooler removal dubai
- **Title:** An evaporative cooler at the end of summer
- **Search intent:** Item / household junk
- **Suggested URL:** `/blog/evaporative-cooler-removal-dubai`
- **Cluster:** A · Core junk collection (SC1)
- **Money page:** `/`
- **Supports targets:** 1, 2, 7 — 1 (junk removal Dubai); 2 (Dubai junk removal); 7 (junk removal service in Dubai)
- **Internal links:** `/` — anchor: “junk removal for the cooler”; `/blog/old-ac-unit-disposal-dubai`; `/blog/cooler-box-removal-dubai`; `/blog/pedestal-fan-removal-dubai`; `/blog/dehumidifier-removal-dubai`
- **Why this slot:** A desert or evaporative cooler, not an AC unit, not a store-room cooler box, not a pedestal fan, and not a dehumidifier.

#### Slot B — `PUBLISHED 2026-12-28` — Adequate — F40

Set to `PUBLISHED` on 2026-12-28 as part of the two-article batch (F40, C56), under the owner’s instruction to write the next two articles using existing available images and push to main. Reused existing inspected images: `iftar-packaging-waste-dubai-cover` (cover + OG) and `gated-community-access-plan` (body); neither shows a barbecue, and the body text states so honestly. §5.2 claim applied. The published count is 212.

Note added 2026-12-28: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, illegal-dumping, BBQ grill, junk-removal and garbage-removal pages. The guide names no barbecue ash, wooden skewers or disposable barbecue trays separately, so no ash-recyclability, community-bin timetable, park-barbecue rule or penalty is stated. Gas cylinders, disposable fuel cartridges, lighter fluid and hot ash stay excluded; the grill itself stays with the BBQ grill disposal guide, fire pits stay with M40, patio heaters stay with M37, and multi-room weekend house-guest rubbish stays with F36.

- **ID:** F40
- **Primary keyword:** bbq leftover trash bags dubai
- **Title:** Trash bags left after a barbecue
- **Search intent:** Situation / trash after a barbecue
- **Suggested URL:** `/blog/bbq-leftover-trash-bags-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 10, 9 — 10 (trash pickup Dubai); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a trash pickup for the leftover bags”; `/blog/bbq-grill-disposal-dubai`
- **Why this slot:** Bagged leftovers after a barbecue, not the grill or fuel, which stay on the published BBQ guide.

### Day 29 — Friday 25 December 2026

#### Slot A — `PUBLISHED 2026-12-28` — Adequate — C56

Set to `PUBLISHED` on 2026-12-28 as part of the two-article batch (F40, C56), under the owner’s instruction to write the next two articles using existing available images and push to main. Reused existing inspected images: `old-furniture-disposal-cover` (cover + OG) and `tower-route-measurement` (body); neither shows a bar cart, and the body text states so honestly. §5.2 claim applied. The published count is 212.

Note added 2026-12-28: facts rest on Dubai Municipality’s Waste Segregation Guide and bulky-waste announcement as published across the site and on the furniture-removal, bins, donate-furniture and bulky-waste pages. Neither municipal source names a bar cart or tea trolley separately, so no cart-specific eligibility, staging, tenancy or charity rule is stated. Kitchen prep trolleys stay with the kitchen-trolley note, closed drinks cabinets stay with C48, bar stools stay with C37, and hallway console tables stay with C45.

- **ID:** C56
- **Primary keyword:** bar cart removal dubai
- **Title:** A bar cart that is no longer used
- **Search intent:** Item / furniture
- **Suggested URL:** `/blog/bar-cart-removal-dubai`
- **Cluster:** C · Furniture (SC1)
- **Money page:** `/services/furniture-removal`
- **Supports targets:** 5 — 5 (furniture removal Dubai)
- **Internal links:** `/services/furniture-removal` — anchor: “furniture removal for the cart”; `/blog/freestanding-kitchen-trolley-dubai`; `/blog/drinks-cabinet-removal-dubai`
- **Why this slot:** A drinks bar cart or tea trolley, not a freestanding kitchen trolley and not a drinks cabinet.

#### Slot B — `PUBLISHED 2026-12-29` — Adequate — F41

Set to `PUBLISHED` on 2026-12-29 as part of the two-article batch (F41, F42), under the owner’s instruction to write the next two articles and push to main. Reused existing inspected images: `garage-clearance-dubai-cover` (cover + OG) and `article-garage-clearance-dubai-body` (body); neither shows a garage sale specifically, and the body text states so honestly. §5.2 claim applied. The published count is 214.

Note added 2026-12-29: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, illegal-dumping, e-waste, donate-furniture, garage-clearance and junk-removal pages. No community sale-permit rule, bin schedule, fine amount, resale valuation or named charity is stated. Full packed villa garage clearances stay with the garage clearance guide, pure moving cartons stay with the packing-material guide, and paint tins, solvents, aerosols, gas cylinders and chemicals stay excluded.

- **ID:** F41
- **Primary keyword:** garage sale leftover trash dubai
- **Title:** Leftover trash after a garage sale
- **Search intent:** Situation / trash after a sale
- **Suggested URL:** `/blog/garage-sale-leftover-trash-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 10, 9 — 10 (trash pickup Dubai); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a trash pickup after the sale”; `/blog/garage-clearance-dubai`
- **Why this slot:** Unsold bags and broken leftovers after a sale, not a full garage clearance of mixed stored goods.

### Day 30 — Saturday 26 December 2026

#### Slot A — `PUBLISHED 2026-12-29` — Adequate — F42

Set to `PUBLISHED` on 2026-12-29 as part of the two-article batch (F41, F42), under the owner’s instruction to write the next two articles and push to main. Reused existing inspected images: `weekend-junk-removal-cover` (cover + OG) and `crew-arrival-route-plan` (body); neither shows a children’s party specifically, and the body text states so honestly. §5.2 claim applied. The published count is 214.

Note added 2026-12-29: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, gift-wrapping, party-rubbish, service-lift, walk-up stairs and junk-removal pages. The guide names no latex balloons, foil balloons, piñatas or cake boards separately, so no recycling claim is invented for them, and no building corridor penalty, deposit rule or housekeeping timetable is stated. Adult chute-limit party bags stay with F33, standalone gift wrap with F35, outgrown toy chests with C52, and whole children’s bedrooms with the children’s-room clearance guide; helium canisters, aerosols and button batteries stay out of general rubbish sacks.

- **ID:** F42
- **Primary keyword:** kids party trash bags dubai
- **Title:** Trash bags after a children’s party
- **Search intent:** Situation / trash after a children’s party
- **Suggested URL:** `/blog/kids-party-trash-bags-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 10, 9 — 10 (trash pickup Dubai); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a trash pickup after the party”; `/blog/party-rubbish-chute-dubai`
- **Why this slot:** A children’s-party trash load, not the adult party-and-chute article and not a toy-chest or children’s-room furniture piece.

#### Slot B — `PUBLISHED 2026-12-30` — Strong — F43

Set to `PUBLISHED` on 2026-12-30 as the 60th and final slot of the Round 2 calendar, paired with newly admitted Cluster A article `A57` (`massage chair removal dubai`, `/blog/massage-chair-removal-dubai`) under the owner’s instruction to write the remaining Round 2 article plus one new top keyword and push to main (with reused inspected cover `bagged-rubbish-chute-out-of-use-dubai-cover` during image-generation quota cooldown plus newly generated programmatic architectural WebP body diagram visually inspected on 2026-12-30). §5.2 claim applied. The published count is 216. All 60 slots of Round 2 are now `PUBLISHED`.

Note added 2026-12-30: facts rest on Dubai Municipality’s Waste Segregation Guide as published across the site and on the bins, illegal-dumping, plumbed water-dispenser, service-lift, walk-up stairs and junk-removal pages. The guide lists plastic water and soft-drink bottles among recyclable plastics and does not name returnable five-gallon polycarbonate dispenser jugs separately; no water-brand deposit fee, refund rule, recycling-centre guarantee or corridor fine is stated. Water dispenser machines stay with the plumbed water-dispenser note, cooler boxes with A44, reusable delivery crates with F25, and M28 stays held.

- **ID:** F43
- **Primary keyword:** empty water bottle stack dubai
- **Title:** Empty water bottles the supplier will not take back
- **Search intent:** Situation / household trash volume
- **Suggested URL:** `/blog/empty-water-bottle-stack-dubai`
- **Cluster:** F · Rubbish, trash and cardboard (SC1)
- **Money page:** `/services/junk-removal`
- **Supports targets:** 10, 9 — 10 (trash pickup Dubai); 9 (rubbish removal service)
- **Internal links:** `/services/junk-removal` — anchor: “a trash pickup for the bottles”; `/blog/plumbed-water-dispenser-removal-dubai`
- **Why this slot:** Empty bottles a water supplier will not collect, not a plumbed dispenser and not a general recycling-centre article (M28 stays held).

---

## What this plan does not do

- It does not unblock G24, G25, G26, K20, K21, M28, M29 or M30. Those still need an owner decision or a verified source.
- It does not add area-doorway articles, and it does not move any of the 10 targets to a new URL.
- It does not schedule a Search Console review. That still depends on an export the owner shares.
- It does not change `next.config.mjs`, `package.json`, or the HTTP to HTTPS redirect.
- It is not a publishing instruction. Writing starts only after a yes on a named batch. Merging starts only after “Merge and live” for that batch.

---

## After approval

Once the owner is happy with this calendar:

1. Drop a copy of this file into `docs/content-system/` on a review branch, in a later PR, if the owner wants it in the repo.
2. Keep the first-plan workflow: ask before each day’s pair (or batch), write on a Cloud Agent from `main`, one PR, wait for “Merge and live”.
3. On publish, flip the written slots from REVIEW to PUBLISHED on the same PR, then merge.
4. The live article count at the start of this calendar is 155. After all 60 slots are live it would be 215, counted only as slots are actually published.

