/**
 * Blog posts published from the repository (see lib/content/file-posts.js).
 *
 * To publish an article: put its body in docs/content-system/articles/{slug}.md,
 * add an entry to `filePosts` below, commit and deploy. No admin or database
 * step. `publishedAt` is an ISO time; use 00:00–23:59 Dubai time (UTC+4) of
 * the intended article date.
 *
 * `fileImages` holds the reusable images, keyed by the name written in the
 * Markdown (`![alt](media:key)`) and in a post's `cover`. Every image is an
 * existing, inspected asset; alt text describes what is visibly there.
 */

const BLOB = 'https://suagnha802rru2gc.public.blob.vercel-storage.com/';

export const fileImages = {
  "accepted-versus-excluded-guide": {
    src: BLOB + 'accepted-versus-excluded-guide.webp',
    width: 1526,
    height: 1024,
    alt: "A clean architectural comparison diagram showing generic line-art items of accepted household furniture and appliances on the left against excluded hazardous chemicals and gas cylinders on the right."
  },
  "article-garage-clearance-dubai-body": {
    src: BLOB + 'garage-clearance-dubai-body.png',
    width: 1672,
    height: 940,
    alt: "Separate groups of garage belongings and materials needing special handling"
  },
  "article-garden-furniture-disposal-dubai-body": {
    src: BLOB + 'garden-furniture-disposal-dubai-body.png',
    width: 1672,
    height: 941,
    alt: "Outdoor furniture, branches, pots and cushions kept in separate groups"
  },
  "article-storage-room-clearance-dubai-body": {
    src: BLOB + 'storage-room-clearance-dubai-body.png',
    width: 1672,
    height: 941,
    alt: "Four sorting zones for belongings from a storage room"
  },
  "article-storage-room-clearance-dubai-cover": {
    src: BLOB + 'storage-room-clearance-dubai-cover.png',
    og: BLOB + 'storage-room-clearance-dubai-cover-1200x630.png',
    width: 1672,
    height: 941,
    alt: "Shelves, boxes, a rolled rug and a worn table in a sunlit storage room."
  },
  "before-crew-arrives-cover": {
    src: BLOB + 'before-crew-arrives-cover.webp',
    og: BLOB + 'before-crew-arrives-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "Boxes, an old chair, a small appliance and a rolled rug grouped beside a clear path to an open apartment door."
  },
  "bulky-item-tower-cover": {
    src: BLOB + 'bulky-item-tower-cover.webp',
    og: BLOB + 'bulky-item-tower-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A large wrapped cabinet on a trolley beside an open padded service lift in an apartment tower corridor."
  },
  "choosing-provider-cover": {
    src: BLOB + 'choosing-provider-cover.webp',
    og: BLOB + 'choosing-provider-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "Three blank provider folders and a checklist beside a photographed household load and generic removal vehicles."
  },
  "cost-factors-breakdown": {
    src: BLOB + 'cost-factors-breakdown.webp',
    width: 1526,
    height: 1024,
    alt: "A clean architectural infographic diagram illustrating the key variables of a clearance quote including vehicle volume, access distance, elevator availability, furniture dismantling, crew labor, and municipal disposal."
  },
  "crew-arrival-route-plan": {
    src: BLOB + 'crew-arrival-route-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down apartment plan with removal items grouped away from a clear route through open doors to the lift."
  },
  "cut-palm-fronds-on-the-ground": {
    src: BLOB + 'cut-palm-fronds-on-the-ground.webp',
    og: BLOB + 'cut-palm-fronds-on-the-ground-1200x630.webp',
    width: 2400,
    height: 1350,
    alt: "A dense pile of cut palm fronds, green fading to yellow at the cut ends."
  },
  "deposit-deductions-cover": {
    src: BLOB + 'deposit-deductions-cover.webp',
    og: BLOB + 'deposit-deductions-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A bright, vacant modern Dubai apartment living room during a move-out handover inspection with an inspection clipboard on a counter in the foreground."
  },
  "empty-room-before-handover": {
    src: BLOB + 'empty-room-before-handover.webp',
    og: BLOB + 'empty-room-before-handover-1200x630.webp',
    width: 2400,
    height: 1350,
    alt: "An empty room with a wooden floor and tall windows, cleared except for a small bracket left on the wall."
  },
  "estate-clearance-cover": {
    src: BLOB + 'estate-clearance-cover.webp',
    og: BLOB + 'estate-clearance-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A calm villa living room with household possessions organised in separate boxes beside a blank inventory notebook."
  },
  "estate-clearance-sorting-plan": {
    src: BLOB + 'estate-clearance-sorting-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down home plan with possessions organised into separate decision groups, a secure document box and a clear exit route."
  },
  "flatpack-condition-comparison": {
    src: BLOB + 'flatpack-condition-comparison.webp',
    width: 1536,
    height: 1024,
    alt: "An intact cabinet, reusable flat-pack panels and damaged swollen panels arranged in separate condition groups with organised hardware."
  },
  "flatpack-furniture-cover": {
    src: BLOB + 'flatpack-furniture-cover.webp',
    og: BLOB + 'flatpack-furniture-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "Flat-pack wardrobe panels and hardware arranged safely on a bedroom floor beside an intact cabinet and clear doorway."
  },
  "fridge-disposal-cover": {
    src: BLOB + 'fridge-disposal-cover.webp',
    og: BLOB + 'fridge-disposal-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An empty refrigerator prepared for collection beside a clear kitchen doorway in a Dubai apartment."
  },
  "fridge-removal-route-plan": {
    src: BLOB + 'fridge-removal-route-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down apartment plan showing an empty refrigerator following a protected route through measured doorways to a service lift."
  },
  "garage-clearance-dubai-cover": {
    src: BLOB + 'garage-clearance-dubai-cover.png',
    og: BLOB + 'garage-clearance-dubai-cover-1200x630.png',
    width: 1672,
    height: 941,
    alt: "Bicycles, shelves, cartons and worn chairs gathered in a sunlit garage."
  },
  "garden-furniture-disposal-dubai-cover": {
    src: BLOB + 'garden-furniture-disposal-dubai-cover.png',
    og: BLOB + 'garden-furniture-disposal-dubai-cover-1200x630.png',
    width: 1672,
    height: 941,
    alt: "Weathered outdoor chairs and a table beside stacked cushions and empty pots on a patio."
  },
  "gated-community-access-plan": {
    src: BLOB + 'gated-community-access-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down villa and community access plan showing a clear route from grouped household items through the gate to a collection vehicle."
  },
  "gated-community-clearance-cover": {
    src: BLOB + 'gated-community-clearance-cover.webp',
    og: BLOB + 'gated-community-clearance-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A modern villa with an open gate, clear driveway and grouped household items inside the property boundary."
  },
  "handover-inspection-comparison": {
    src: BLOB + 'handover-inspection-comparison.webp',
    width: 1536,
    height: 1024,
    alt: "A side-by-side comparison diagram showing a fully cleared apartment achieving a full deposit refund versus an apartment with abandoned furniture incurring landlord contractor deductions and dispute delays."
  },
  "inspection-handover-checklist-plan": {
    src: BLOB + 'inspection-handover-checklist-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A side-by-side comparison diagram showing a fully cleared property passing inspection without deductions versus common overlooked spots like balcony storage and curtain fixtures."
  },
  "it-equipment-disposal-cover": {
    src: BLOB + 'it-equipment-disposal-cover.webp',
    og: BLOB + 'it-equipment-disposal-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "Neatly grouped decommissioned office computers, monitors and server equipment staged along a clear hallway in a modern Dubai commercial office."
  },
  "it-equipment-sorting-workflow": {
    src: BLOB + 'it-equipment-sorting-workflow.webp',
    width: 1536,
    height: 1024,
    alt: "An isometric diagram separating office IT equipment into data-cleared hardware, recyclable components, and isolated battery and power units beside a loading bay route."
  },
  "junk-removal-cost-cover": {
    src: BLOB + 'junk-removal-cost-cover.webp',
    og: BLOB + 'junk-removal-cost-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A bright, elegant Dubai apartment living room counter with an inventory clipboard and smartphone resting in the foreground with neatly grouped furniture in the background."
  },
  "landlord-inspection-clearance-cover": {
    src: BLOB + 'landlord-inspection-clearance-cover.webp',
    og: BLOB + 'landlord-inspection-clearance-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "A spotless, completely cleared Dubai rental apartment living room prepared for the final landlord handover walkthrough and key return."
  },
  "laundry-room-cover": {
    src: BLOB + 'laundry-room-cover-final.webp',
    og: BLOB + 'laundry-room-cover-final-1200x630.webp',
    width: 2400,
    height: 1350,
    alt: "A washer and dryer side by side in a plain utility room, with a sink beside them and hose connections on the wall behind."
  },
  "leaving-dubai-checklist-cover": {
    src: BLOB + 'leaving-dubai-checklist-cover.webp',
    og: BLOB + 'leaving-dubai-checklist-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An organized moving scene inside a bright Dubai apartment with a checklist notebook on a counter in the foreground and neatly stacked moving boxes in the background."
  },
  "leaving-dubai-timeline-plan": {
    src: BLOB + 'leaving-dubai-timeline-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A horizontal process timeline diagram illustrating the four-week clearance countdown for leaving Dubai, showing sorting, utility disconnection and NOC, junk removal, and handover inspection."
  },
  "mattress-disposal-cover": {
    src: BLOB + 'mattress-disposal-cover.webp',
    og: BLOB + 'mattress-disposal-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A used mattress standing upright beside an open bedroom doorway in a bright apartment."
  },
  "mattress-route-preparation": {
    src: BLOB + 'mattress-route-preparation.webp',
    width: 1536,
    height: 1024,
    alt: "A covered mattress beside a measured doorway and a clear apartment corridor."
  },
  "municipality-bulky-waste-cover": {
    src: BLOB + 'municipality-bulky-waste-cover.webp',
    og: BLOB + 'municipality-bulky-waste-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "Household furniture, an appliance and electronics grouped safely inside a villa driveway with a clear vehicle approach."
  },
  "municipality-bulky-waste-process": {
    src: BLOB + 'municipality-bulky-waste-process.webp',
    width: 1536,
    height: 1024,
    alt: "A four-stage top-down preparation sequence showing household bulky items inside a property and a scheduled collection route."
  },
  "noc-clearance-process": {
    src: BLOB + 'noc-clearance-process.webp',
    width: 1536,
    height: 1024,
    alt: "A clean top-down architectural process diagram showing four sequential steps for moving out of an apartment building: Landlord Clearance, Building Move-Out Permit (NOC), Service Lift Reservation, and Loading Bay Access."
  },
  "noc-moving-furniture-cover": {
    src: BLOB + 'noc-moving-furniture-cover.webp',
    og: BLOB + 'noc-moving-furniture-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A modern Dubai apartment building reception desk with a move-out clearance checklist on a clipboard in the foreground and a clear corridor leading to service lifts."
  },
  "office-furniture-cover": {
    src: BLOB + 'office-furniture-cover.webp',
    og: BLOB + 'office-furniture-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "Groups of unbranded desks, task chairs and cabinets in a bright generic office floor with a clear corridor."
  },
  "office-furniture-sorting": {
    src: BLOB + 'office-furniture-sorting.webp',
    width: 1536,
    height: 1024,
    alt: "An isometric office plan separating reusable furniture, metal and wood components, and damaged items beside a clear lift route."
  },
  "office-stripout-cover": {
    src: BLOB + 'office-stripout-cover.webp',
    og: BLOB + 'office-stripout-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A bright office floor with furniture and loose fixtures organised beside a clear central route."
  },
  "office-stripout-phasing-plan": {
    src: BLOB + 'office-stripout-phasing-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down office plan with three organised work zones and clear routes to a protected service lift and loading point."
  },
  "old-furniture-disposal-cover": {
    src: BLOB + 'old-furniture-disposal-cover.webp',
    og: BLOB + 'old-furniture-disposal-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A sofa, chair, cabinet and dismantled shelving grouped safely beside a clear apartment doorway."
  },
  "old-furniture-route-options": {
    src: BLOB + 'old-furniture-route-options.webp',
    width: 1536,
    height: 1024,
    alt: "An old armchair at the centre of four equal visual routes representing reuse, recipient collection, official bulky-waste service and paid collection."
  },
  "old-sofa-delivery-cover": {
    src: BLOB + 'old-sofa-delivery-cover.webp',
    og: BLOB + 'old-sofa-delivery-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An old beige sofa prepared for removal beside an open apartment doorway and a cleared living-room space."
  },
  "pickup-truck-loaded-with-waste-final": {
    src: BLOB + 'pickup-truck-loaded-with-waste-final.webp',
    og: BLOB + 'pickup-truck-loaded-with-waste-final-1200x630.webp',
    width: 2400,
    height: 1350,
    alt: "A white pickup truck at a kerb, its open bed piled high with tied black rubbish bags."
  },
  "provider-quote-comparison": {
    src: BLOB + 'provider-quote-comparison.webp',
    width: 1536,
    height: 1024,
    alt: "Three equally weighted quote sheets beside a photo inventory and route sketch with matching service icons."
  },
  "renovation-waste-cover": {
    src: BLOB + 'renovation-waste-cover.webp',
    og: BLOB + 'renovation-waste-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "Contained bags of tile debris and stacked offcuts beside a protected route in a generic apartment renovation."
  },
  "renovation-waste-sorting": {
    src: BLOB + 'renovation-waste-sorting.webp',
    width: 1536,
    height: 1024,
    alt: "An isometric apartment plan separating bagged rubble, wood and metal offcuts, and isolated paint and gas containers."
  },
  "service-lift-cover": {
    src: BLOB + 'service-lift-cover.webp',
    og: BLOB + 'service-lift-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An open padded goods lift in a modern building with an empty flatbed trolley outside."
  },
  "service-lift-protection": {
    src: BLOB + 'service-lift-protection.webp',
    width: 1536,
    height: 1024,
    alt: "A goods lift interior protected with blue wall pads and an empty trolley."
  },
  "skip-direct-load-comparison": {
    src: BLOB + 'skip-direct-load-comparison.webp',
    width: 1536,
    height: 1024,
    alt: "A split top-down property plan comparing repeated loading into a skip with direct loading into a collection vehicle."
  },
  "skip-hire-comparison-cover": {
    src: BLOB + 'skip-hire-comparison-cover.webp',
    og: BLOB + 'skip-hire-comparison-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An empty skip beside a driveway, separated from a grouped sofa, shelving, mattress, rug and bags ready for collection."
  },
  "sofa-delivery-route": {
    src: BLOB + 'sofa-delivery-route.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down apartment plan showing a sofa route through a measured doorway and corridor to a lift."
  },
  "sofa-doorway-cover": {
    src: BLOB + 'sofa-doorway-cover.webp',
    og: BLOB + 'sofa-doorway-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A large beige corner sofa positioned across a narrow apartment doorway."
  },
  "sofa-route-measurement": {
    src: BLOB + 'sofa-route-measurement.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down illustration of a sofa and doorway route with measuring tapes and turning arrows."
  },
  "tower-route-measurement": {
    src: BLOB + 'tower-route-measurement.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down apartment route with a cabinet, doorways, corridor turns and lift opening marked by measuring tapes."
  },
  "truck-load-capacity-guide": {
    src: BLOB + 'truck-load-capacity-guide.webp',
    width: 1536,
    height: 857,
    alt: "An architectural isometric cutaway diagram of a standard 3-ton clearance truck showing modular volume sections packed with household furniture, appliances, and stacked cartons."
  },
  "truck-load-cover": {
    src: BLOB + 'truck-load-cover.webp',
    og: BLOB + 'truck-load-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A contemporary editorial photograph of a pristine, unbranded white commercial 3-ton covered box truck parked in a clean paved driveway of a modern Dubai residential villa."
  },
  "tv-disposal-cover": {
    src: BLOB + 'tv-disposal-cover.webp',
    og: BLOB + 'tv-disposal-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "An older flat-screen television on a console in a bright, generic apartment living room."
  },
  "tv-disposal-routes": {
    src: BLOB + 'tv-disposal-routes.webp',
    width: 1536,
    height: 1024,
    alt: "An illustration comparing a working TV for reuse, a broken TV for e-waste collection, and a damaged screen protected for handling."
  },
  "villa-clearance-groups": {
    src: BLOB + 'villa-clearance-groups.webp',
    og: BLOB + 'villa-clearance-groups-1200x630.webp',
    width: 1536,
    height: 1024,
    alt: "Household items grouped beside a clear route through a villa to an open patio."
  },
  "villa-handover-cover": {
    src: BLOB + 'villa-handover-cover.webp',
    og: BLOB + 'villa-handover-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A mostly empty villa living room with a small group of household items ready to be removed."
  },
  "wardrobe-dismantling-plan": {
    src: BLOB + 'wardrobe-dismantling-plan.webp',
    width: 1536,
    height: 1024,
    alt: "Wardrobe doors, shelves, rails, panels and hardware arranged in organised groups on a clean floor."
  },
  "wardrobe-removal-cover": {
    src: BLOB + 'wardrobe-removal-cover.webp',
    og: BLOB + 'wardrobe-removal-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A large wooden wardrobe protected with padded corners and wrap beside a clear bedroom doorway."
  },
  "warehouse-clearance-cover": {
    src: BLOB + 'warehouse-clearance-cover.webp',
    og: BLOB + 'warehouse-clearance-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "An organised warehouse with retained stock, a separate clearance zone and an unobstructed route to the loading shutter."
  },
  "warehouse-clearance-zone-plan": {
    src: BLOB + 'warehouse-clearance-zone-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A top-down warehouse plan showing protected stock, an organised clearance staging zone and a broad route to the loading door."
  },
  "weekend-access-schedule-plan": {
    src: BLOB + 'weekend-access-schedule-plan.webp',
    width: 1536,
    height: 1024,
    alt: "A weekend clearance planning diagram showing Saturday and Sunday security office hours, service lift booking windows, and loading bay access checkpoints."
  },
  "weekend-junk-removal-cover": {
    src: BLOB + 'weekend-junk-removal-cover.webp',
    og: BLOB + 'weekend-junk-removal-cover-1200x630.webp',
    width: 1672,
    height: 941,
    alt: "A residential Dubai apartment corridor and open doorway with household items staged neatly for a scheduled weekend clearance."
  },
  "what-we-take-cover": {
    src: BLOB + 'what-we-take-cover.webp',
    og: BLOB + 'what-we-take-cover-1200x630.webp',
    width: 1920,
    height: 1080,
    alt: "A bright, modern Dubai apartment living room with an organized collection of a fabric sofa, stacked moving boxes, and an appliance staged safely beside an open interior doorway."
  },
  "damaged-parcel-waste-dubai-cover": {
    src: "/images/articles/damaged-parcel-waste-dubai-cover.webp",
    og: "/images/articles/damaged-parcel-waste-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "Flattened and open brown cardboard boxes, crumpled paper and tied clear bags of packaging staged inside yellow floor markings beside an open loading bay shutter."
  },
  "damaged-parcel-waste-dubai-body": {
    src: "/images/articles/damaged-parcel-waste-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down plan of a courier bay showing intact parcels on shelving, bundled flattened cardboard and bagged packaging in a staging bay, an isolated containment tray set apart, and a clear lane to the loading shutter."
  },
  "table-tennis-table-removal-dubai-cover": {
    src: "/images/articles/table-tennis-table-removal-dubai-cover.webp",
    og: "/images/articles/table-tennis-table-removal-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "An unfolded blue table-tennis table without its net standing on metal legs and caster wheels in a bright tiled room beside an open doorway."
  },
  "table-tennis-table-removal-dubai-body": {
    src: "/images/articles/table-tennis-table-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down room and corridor plan showing a blue table-tennis table, measured doorway widths, and turning arrows along a right-angle hallway to the exit door."
  },
  "bagged-rubbish-chute-out-of-use-dubai-cover": {
    src: "/images/articles/bagged-rubbish-chute-out-of-use-dubai-cover.webp",
    og: "/images/articles/bagged-rubbish-chute-out-of-use-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "Five tied black and clear rubbish bags, one standing in a grey plastic tub, grouped indoors beside a closed wooden apartment front door with flattened cardboard."
  },
  "bagged-rubbish-chute-out-of-use-dubai-body": {
    src: "/images/articles/bagged-rubbish-chute-out-of-use-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down apartment entryway plan showing two tied black bags in a tray, two clear bags beside bundled cardboard and a separate closed container kept indoors behind a closed door, with an empty corridor and lift lobby outside."
  },
  "folding-screen-removal-dubai-cover": {
    src: "/images/articles/folding-screen-removal-dubai-cover.webp",
    og: "/images/articles/folding-screen-removal-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A tall three-panel wooden and woven cane folding room screen standing upright on pale tiles in a bright home interior beside an open doorway into a clear hallway."
  },
  "folding-screen-removal-dubai-body": {
    src: "/images/articles/folding-screen-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down residential floor plan showing a folded multi-panel screen inside a room, with measuring lines across the screen, doorway, right-angle corridor and lift opening."
  },
  "garden-statue-removal-dubai-cover": {
    src: "/images/articles/garden-statue-removal-dubai-cover.webp",
    og: "/images/articles/garden-statue-removal-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A weathered pale stone decorative garden urn standing on a square stone plinth beside a trimmed hedge on villa courtyard paving, with a clear tiled path leading to a wooden side gate."
  },
  "garden-statue-removal-dubai-body": {
    src: "/images/articles/garden-statue-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down villa courtyard and side-passage plan showing a decorative garden ornament on a square plinth separated from potted plants, with measuring lines and route arrows through steps and garden gates."
  },
  "wedding-hall-decor-waste-dubai-cover": {
    src: "/images/articles/wedding-hall-decor-waste-dubai-cover.webp",
    og: "/images/articles/wedding-hall-decor-waste-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A bright marble-floored banquet hall after an event, with flattened cardboard boxes, a lined crate of cut white flowers, folded pale draping and tied dark and clear waste bags grouped in the foreground, separated from stacked chairs along the far walls and a clear path to double wooden doors."
  },
  "wedding-hall-decor-waste-dubai-body": {
    src: "/images/articles/wedding-hall-decor-waste-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down banquet hall floor plan showing stacked venue chairs and round tables kept in a separate zone from staged cartons, floral crates and tied bags, with arrows tracing a clear corridor route through double doors to a service lift and exit."
  },
  "turntable-removal-dubai-cover": {
    src: "/images/articles/turntable-removal-dubai-cover.webp",
    og: "/images/articles/turntable-removal-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A wooden-plinth home turntable with its clear acrylic dust cover closed over the platter and tonearm, resting on a pale oak sideboard beside a wooden crate of plain vinyl record sleeves in a sunlit living room with an open doorway to a hallway."
  },
  "turntable-removal-dubai-body": {
    src: "/images/articles/turntable-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down living room and hallway floor plan showing a turntable and coiled lead on a sideboard separated from two compact record crates and grouped audio cables, with measuring lines and route arrows leading through the doorway and hallway to the front door."
  },
  "iftar-packaging-waste-dubai-cover": {
    src: "/images/articles/iftar-packaging-waste-dubai-cover.webp",
    og: "/images/articles/iftar-packaging-waste-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A bright tiled kitchen floor beside an open doorway to a hallway, holding four separated groups: a flat stack of brown cardboard boxes, stacked clean aluminium foil trays, a tied clear bag of plain plastic water bottles, and two tied black waste bags standing inside a shallow grey plastic tub."
  },
  "iftar-packaging-waste-dubai-body": {
    src: "/images/articles/iftar-packaging-waste-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down home kitchen and hallway floor plan showing flattened cardboard boxes, stacked foil trays with clear bags of bottles, and tied dark waste bags inside a floor tub grouped in separate zones, with arrows tracing a clear route through the doorway and hallway to the front door."
  },
  "headboard-removal-dubai-cover": {
    src: "/images/articles/headboard-removal-dubai-cover.webp",
    og: "/images/articles/headboard-removal-dubai-cover-1200x630.webp",
    width: 1920,
    height: 1080,
    alt: "A sunlit modern bedroom with a detached pale beige tufted fabric headboard leaning upright beside the open doorway next to a small clear bag of bolts, while the bed frame and dressed mattress stay in place against the far wall and a clear hallway opens beyond the door."
  },
  "headboard-removal-dubai-body": {
    src: "/images/articles/headboard-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A top-down bedroom, L-shaped corridor and lift floor plan showing a bed frame remaining against the wall and a detached headboard beside the doorway, with dashed measuring lines across the headboard, doorway, corridor turn and lift opening and route arrows leading out."
  },
  "burst-bin-bag-landing-dubai-body": {
    src: "/images/articles/burst-bin-bag-landing-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Top-down architectural floor plan showing two tied rubbish bags held inside a grey tub with a closed box in a flat staging zone, and a dashed route out through the apartment doorway across a clear tower landing past a closed chute recess to the lift."
  },
  "evaporative-cooler-removal-dubai-body": {
    src: "/images/articles/evaporative-cooler-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Top-down architectural floor plan showing an evaporative air cooler beside a coiled power cord and round drain bucket on a tiled balcony, with width markers and a dashed exit path through the sliding terrace door, living room and corridor to the outer door."
  },
  "empty-water-bottle-stack-dubai-body": {
    src: "/images/articles/empty-water-bottle-stack-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Top-down architectural floor plan showing six empty pale-blue water dispenser bottles, a clear tied bag of small bottles and a flattened carton bundle inside a flat staging zone separated from two held-back jugs, with width markers and a dashed route across a clear corridor to the lift."
  },
  "massage-chair-removal-dubai-body": {
    src: "/images/articles/massage-chair-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Top-down architectural floor plan showing an upright electric massage chair with coiled power cord and handset inside a living room, with width and length measurement lines across the chair, doorway, corridor and lift opening and a dashed exit route to the lift."
  },
  "patio-umbrella-removal-dubai-cover": {
    src: "/images/articles/patio-umbrella-removal-dubai-cover.webp",
    og: "/images/articles/patio-umbrella-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "A sun-faded beige cantilever patio umbrella folded shut and tied with cord in a weathered four-piece grey concrete cross-base on travertine pavers beside a cream villa boundary wall and terracotta potted palms."
  },
  "patio-umbrella-removal-dubai-body": {
    src: "/images/articles/patio-umbrella-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A folded centre-pole patio umbrella with its aluminium pole lifted cleanly out of a heavy round grey concrete umbrella stand on a shaded tiled villa terrace, with a wooden garden side gate visible down a clear paved walkway."
  },
  "garment-steamer-removal-dubai-cover": {
    src: "/images/articles/garment-steamer-removal-dubai-cover.webp",
    og: "/images/articles/garment-steamer-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "An unplugged white and brushed-silver floor-standing garment steamer with telescopic pole, coat hanger, fabric steam hose, empty clear plastic water tank beside the wheeled base, and neatly coiled power cord on light apartment tiles."
  },
  "garment-steamer-removal-dubai-body": {
    src: "/images/articles/garment-steamer-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "An upright standing garment steamer parked neatly inside a clear apartment hallway near the front door, resting on a folded woven towel with its empty translucent water tank detached beside the base, steam hose looped over the lowered pole, and power cord coiled on top."
  },
  "changing-table-removal-dubai-cover": {
    src: "/images/articles/changing-table-removal-dubai-cover.webp",
    og: "/images/articles/changing-table-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "An empty light-wood open-shelf nursery changing table with raised safety rails and two open lower shelves standing free beside an open white bedroom doorway on light porcelain tiles, with a wiped white foam changing pad on the bottom shelf."
  },
  "changing-table-removal-dubai-body": {
    src: "/images/articles/changing-table-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "An empty white wooden open-shelf nursery changing table on castors rolled slightly away from the bedroom wall beside an open doorway leading into a clear tiled hallway, with its white changing pad lying flat on the empty lower shelf."
  },
  "espresso-machine-removal-dubai-cover": {
    src: "/images/articles/espresso-machine-removal-dubai-cover.webp",
    og: "/images/articles/espresso-machine-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "An unplugged brushed stainless-steel domestic countertop espresso machine on a pale quartz kitchen counter in a bright apartment kitchen, with its empty clear water tank, empty stainless drip tray, detached portafilter and neatly coiled black power cord resting beside it."
  },
  "espresso-machine-removal-dubai-body": {
    src: "/images/articles/espresso-machine-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "An unplugged matte-black and brushed-steel automatic bean-to-cup domestic coffee machine resting on a small folded dry cloth on a pale quartz kitchen counter near an open doorway, with its empty clear water tank, detached empty drip tray, empty grounds bin and coiled black power cord set neatly beside it."
  },
  "christmas-tree-disposal-dubai-cover": {
    src: "/images/articles/christmas-tree-disposal-dubai-cover.webp",
    og: "/images/articles/christmas-tree-disposal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "A bare, undecorated natural cut pine Christmas tree standing in a simple empty dark-metal stand on a folded beige cotton drop sheet on light porcelain tiles inside a bright apartment living room beside an open doorway, with fallen dry needles contained on the sheet."
  },
  "christmas-tree-disposal-dubai-body": {
    src: "/images/articles/christmas-tree-disposal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "An unlit artificial Christmas tree disassembled into three folded green branch sections arranged neatly beside its open empty brown cardboard storage box and a coiled unplugged power adapter on light porcelain floor tiles inside a clear apartment hallway near the front door."
  },
  "sun-lounger-removal-dubai-cover": {
    src: "/images/articles/sun-lounger-removal-dubai-cover.webp",
    og: "/images/articles/sun-lounger-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "A weathered sun-faded aluminium and beige mesh outdoor sun lounger folded flat beside stacked faded fabric cushions on light travertine pavers of a quiet villa pool terrace beside a cream stucco boundary wall and potted palms."
  },
  "sun-lounger-removal-dubai-body": {
    src: "/images/articles/sun-lounger-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Two weathered white plastic outdoor pool sun loungers stacked neatly together flat on a shaded tiled villa terrace with backrests lowered flat, positioned beside a clear paved garden walkway leading to a closed wooden side gate."
  },
  "soundbar-and-subwoofer-removal-dubai-cover": {
    src: "/images/articles/soundbar-and-subwoofer-removal-dubai-cover.webp",
    og: "/images/articles/soundbar-and-subwoofer-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "An unplugged matte-black home theater soundbar, a compact black cube subwoofer and two small black surround speakers set neatly on a folded beige cotton cloth on light porcelain tiles beside a bare media console and open hallway doorway, with coiled black cables beside them."
  },
  "soundbar-and-subwoofer-removal-dubai-body": {
    src: "/images/articles/soundbar-and-subwoofer-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A pair of unplugged dark-wood floorstanding stereo speakers and a compact black square home subwoofer parked neatly inside a clear apartment hallway near a white door, with coiled speaker wire and power leads resting inside a small open brown cardboard box beside them on light porcelain tiles."
  },
  "conference-table-removal-dubai-cover": {
    src: "/images/articles/conference-table-removal-dubai-cover.webp",
    og: "/images/articles/conference-table-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "A long multi-section walnut-veneer boardroom conference table standing inside a glass-walled Dubai office meeting room with chairs cleared away, recessed central cable grommets open, and unplugged black power and HDMI cords neatly coiled beside a closed floor box on grey carpet tiles."
  },
  "conference-table-removal-dubai-body": {
    src: "/images/articles/conference-table-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "Two separated walnut-veneer conference table leaf panels resting vertically on a padded grey moving blanket against a plain office wall beside two detached matte-black steel leg frames, a zipper bag of bolts, and coiled unplugged cables."
  },
  "kids-ride-on-car-removal-dubai-cover": {
    src: "/images/articles/kids-ride-on-car-removal-dubai-cover.webp",
    og: "/images/articles/kids-ride-on-car-removal-dubai-cover-1200x630.webp",
    width: 1536,
    height: 1024,
    alt: "A slightly scuffed, sun-faded red plastic children's electric ride-on toy car parked on cream stone pavers outside a bright Dubai villa garage door, with its coiled black wall charger and handheld remote resting on the seat."
  },
  "kids-ride-on-car-removal-dubai-body": {
    src: "/images/articles/kids-ride-on-car-removal-dubai-body.webp",
    width: 1536,
    height: 1024,
    alt: "A weathered light-blue plastic children's ride-on toy jeep inside a sunlit Dubai villa garage threshold, with its removable black plastic seat set aside on dry flattened cardboard beside an unplugged black sealed battery pack and coiled wall charger."
  }
};

/** Newest first. */
export const filePosts = [
  {
    slug: "conference-table-removal-dubai",
    title: "A conference table leaving a Dubai office without stopping the floor",
    excerpt: "Isolate raised-floor power and AV cables first, identify whether the tabletop splits along hidden joiners, measure the freight lift, book the tower permit and clear one boardroom table cleanly.",
    publishedAt: "2027-01-02T05:00:05.000Z",
    cover: "conference-table-removal-dubai-cover",
    services: ["commercial-junk-removal"],
    seoTitle: "Conference Table Removal in Dubai: Unplug, Split, Clear",
    seoDescription: "Plan conference table removal in Dubai: separate floor-box power and AV cables, measure multi-section tops, book the freight lift and clear one boardroom table.",
    ogTitle: "The unplugged floor box, split leaves and freight lift",
    ogDescription: "A conference table leaving a Dubai office without stopping the floor."
  },
  {
    slug: "kids-ride-on-car-removal-dubai",
    title: "A kids’ electric ride-on car leaving a garage, balcony or villa",
    excerpt: "Lift the seat to check whether the sealed battery pack is dry and intact, unplug the charger, bag the remote and loose mirrors, measure balcony doors and route a ride-on car out cleanly.",
    publishedAt: "2027-01-02T05:00:00.000Z",
    cover: "kids-ride-on-car-removal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Kids’ Ride-On Car Removal in Dubai: Battery, Body, Pickup",
    seoDescription: "How to clear a broken or outgrown kids’ electric ride-on car in Dubai: check the sealed battery pack, unplug the charger, measure doorways and book pickup.",
    ogTitle: "The checked battery, coiled charger and clear doorway",
    ogDescription: "A kids’ electric ride-on car leaving a garage, balcony or villa."
  },
  {
    slug: "christmas-tree-disposal-dubai",
    title: "Christmas tree disposal, removal and pickup after the holidays",
    excerpt: "Strip ornaments and hooks, drain real-tree stands dry, wrap falling needles in a drop sheet, unplug pre-lit artificial sections, and choose the cleanest post-holiday pickup route in Dubai.",
    publishedAt: "2027-01-01T13:00:10.000Z",
    cover: "christmas-tree-disposal-dubai-cover",
    services: ["garden-waste-removal"],
    seoTitle: "Christmas tree disposal, removal and pickup in Dubai",
    seoDescription: "Christmas tree disposal, removal and pickup in Dubai: strip ornaments, drain stands, contain pine needles, unplug pre-lit trees and book clean pickup.",
    ogTitle: "The bare tree, the dry stand and a clean hallway",
    ogDescription: "Christmas tree disposal, removal and pickup after the holidays."
  },
  {
    slug: "sun-lounger-removal-dubai",
    title: "A sun lounger from a villa pool deck or balcony",
    excerpt: "Separate wet or faded cushions first, lower backrest ratchets without forcing brittle resin or corroded pins, stack sound frames cleanly, and measure full length through side gates or lifts.",
    publishedAt: "2027-01-01T13:00:05.000Z",
    cover: "sun-lounger-removal-dubai-cover",
    services: ["garden-waste-removal"],
    seoTitle: "Prepare frames and cushions for sun lounger removal Dubai",
    seoDescription: "Sun lounger removal in Dubai: separate wet cushions, lower jammed backrests safely, handle brittle plastic or teak frames, and measure gates or lifts.",
    ogTitle: "The flat frame, the dry cushions and the side gate",
    ogDescription: "A sun lounger from a villa pool deck or balcony."
  },
  {
    slug: "soundbar-and-subwoofer-removal-dubai",
    title: "A soundbar, subwoofer and home speakers leaving a living room",
    excerpt: "Unplug mains power, leave wall-mounted brackets and in-wall cables to a handyman, pull remote batteries out, protect speaker cones and spikes, and route home audio gear cleanly.",
    publishedAt: "2027-01-01T13:00:00.000Z",
    cover: "soundbar-and-subwoofer-removal-dubai-cover",
    services: ["appliance-disposal"],
    seoTitle: "Soundbar, subwoofer and home speaker removal in Dubai",
    seoDescription: "Soundbar and subwoofer removal in Dubai: unplug power, leave fixed wall mounts to a handyman, pull remote batteries, and route home speakers cleanly.",
    ogTitle: "The unplugged bar, the subwoofer and boxed leads",
    ogDescription: "A soundbar, subwoofer and home speakers leaving a living room."
  },
  {
    slug: "espresso-machine-removal-dubai",
    title: "A broken espresso machine on a kitchen counter",
    excerpt: "Let the boiler cool completely, unplug the lead, empty the water tank, drip tray, grounds bin and bean hopper dry, bag loose portafilters, and route broken makers through e-waste or pickup.",
    publishedAt: "2027-01-01T05:00:05.000Z",
    cover: "espresso-machine-removal-dubai-cover",
    services: ["appliance-disposal"],
    seoTitle: "Cool and drain before espresso machine removal Dubai",
    seoDescription: "Espresso machine removal in Dubai: let the boiler cool, unplug safely, empty water tank, drip tray and grounds bin, and route broken makers cleanly.",
    ogTitle: "The cold boiler, the empty drip tray and the coiled cord",
    ogDescription: "A broken espresso machine on a kitchen counter."
  },
  {
    slug: "changing-table-removal-dubai",
    title: "A nursery changing table once it is outgrown",
    excerpt: "Detach any anti-tip wall strap cleanly, clear creams, medicines and batteries from open shelves, drain combo baby baths dry, inspect castors, and measure nursery doorways before booking.",
    publishedAt: "2027-01-01T05:00:00.000Z",
    cover: "changing-table-removal-dubai-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty and measure before changing table removal Dubai",
    seoDescription: "Changing table removal in Dubai: detach wall straps, clear creams and medicines, drain combo baths dry, check castors and measure nursery doorways.",
    ogTitle: "The empty shelves, the loose frame and the nursery door",
    ogDescription: "A nursery changing table once it is outgrown."
  },
  {
    slug: "garment-steamer-removal-dubai",
    title: "A standing garment steamer that will not heat",
    excerpt: "Let the boiler cool completely, unplug the lead, drain both the removable water tank and lower boiler plug, lower the telescopic pole without forcing seized locks, and keep it indoors until collected.",
    publishedAt: "2026-12-31T05:00:05.000Z",
    cover: "garment-steamer-removal-dubai-cover",
    services: ["appliance-disposal"],
    seoTitle: "Drain and unplug before garment steamer removal Dubai",
    seoDescription: "Garment steamer removal in Dubai: let the boiler cool, drain the tank and lower boiler plug, lower the pole safely, and route dead steamers cleanly.",
    ogTitle: "The cold boiler, the empty tank and the lowered pole",
    ogDescription: "A standing garment steamer that will not heat."
  },
  {
    slug: "patio-umbrella-removal-dubai",
    title: "A patio umbrella and its heavy base",
    excerpt: "Identify whether the base is solid concrete, four loose slabs or a filled plastic tank, tie wind-damaged ribs shut, leave bolted plates to a technician, and measure the pole and path to the gate.",
    publishedAt: "2026-12-31T05:00:00.000Z",
    cover: "patio-umbrella-removal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare the pole and base for patio umbrella removal Dubai",
    seoDescription: "Patio umbrella removal in Dubai: identify concrete, slab or water-filled bases, tie shut wind-damaged ribs, check municipal limits, and measure the exit path.",
    ogTitle: "The tied canopy, the weighted base and the side gate",
    ogDescription: "A patio umbrella and its heavy base."
  },
  {
    slug: "massage-chair-removal-dubai",
    title: "A heavy electric massage chair leaving a home",
    excerpt: "Return the backrest and footrest upright before unplugging, coil the cord and handset, leave airbag side pods shut, protect tiled floors, and measure the widest pods against doors and lifts.",
    publishedAt: "2026-12-30T05:00:05.000Z",
    cover: "bulky-item-tower-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare doorways and power for massage chair removal Dubai",
    seoDescription: "Massage chair removal in Dubai: return the chair upright before unplugging, keep side-panel wiring shut, protect floors, and measure widest pods against lifts.",
    ogTitle: "The upright chair, the coiled cord and the doorway",
    ogDescription: "A heavy electric massage chair leaving a home."
  },
  {
    slug: "empty-water-bottle-stack-dubai",
    title: "Empty water bottles the supplier will not take back",
    excerpt: "Check active supplier stamps first, hold back returnable jugs, drain every bottle dry without cutting thick jugs, crush and bag thin bottles separately, and count the stack indoors.",
    publishedAt: "2026-12-30T05:00:00.000Z",
    cover: "bagged-rubbish-chute-out-of-use-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Clear an empty water bottle stack your supplier refuses",
    seoDescription: "Empty water bottle stack in Dubai: check supplier stamps on 5-gallon jugs, drain dry without cutting jugs, crush small bottles, keep stacks indoors, and count.",
    ogTitle: "Empty jugs, crushed bottles and a clear corridor",
    ogDescription: "Empty water bottles the supplier will not take back."
  },
  {
    slug: "kids-party-trash-bags-dubai",
    title: "Trash bags after a children’s party",
    excerpt: "Set aside hired props and gifts, keep helium tanks and button batteries out, deflate balloon arches, separate wet cake waste from dry toy cartons, and count every bag indoors.",
    publishedAt: "2026-12-29T05:00:05.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Clear kids party trash bags and balloon waste safely Dubai",
    seoDescription: "Kids party trash bags in Dubai: rescue hired props and gifts, keep helium tanks and button batteries out, deflate balloons, sort wet cake waste, and count bags.",
    ogTitle: "Balloons, cake boxes, toy cartons and clear bags",
    ogDescription: "Trash bags after a children’s party."
  },
  {
    slug: "garage-sale-leftover-trash-dubai",
    title: "Leftover trash after a garage sale",
    excerpt: "Rescue kept tables and paid items, keep unsold boxes off the kerb, box broken ceramics, flatten display cartons, pull out batteries and paint, and count every leftover group.",
    publishedAt: "2026-12-29T05:00:00.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Sort and clear garage sale leftover trash cleanly in Dubai",
    seoDescription: "Garage sale leftover trash in Dubai: rescue kept tables and paid holds, box sharp shards, flatten display cartons, keep paint and batteries out, and count bags.",
    ogTitle: "Unsold boxes, display cartons and a clear garage",
    ogDescription: "Leftover trash after a garage sale."
  },
  {
    slug: "bar-cart-removal-dubai",
    title: "A bar cart that is no longer used",
    excerpt: "Check ownership, empty every bottle and glass, lift out loose mirrored shelves without forcing bonded panels, inspect the castors, and measure handles and wheels against doors and lifts.",
    publishedAt: "2026-12-28T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Prepare glass shelves and wheels for bar cart removal Dubai",
    seoDescription: "Bar cart removal in Dubai: empty bottles and stemware, secure loose or cracked mirrored shelves, check castors, and measure handles against doorways and lifts.",
    ogTitle: "The bar cart, the mirrored tiers and the doorway",
    ogDescription: "A bar cart that is no longer used."
  },
  {
    slug: "bbq-leftover-trash-bags-dubai",
    title: "Trash bags left after a barbecue",
    excerpt: "Keep charcoal stone cold and fuel canisters out, hold back reusable dishes, sort wet scraps and skewers from rinsed foil trays and bottles, keep bags in shade, and count each group.",
    publishedAt: "2026-12-28T05:00:00.000Z",
    cover: "iftar-packaging-waste-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Sort and clear BBQ leftover trash bags safely in Dubai",
    seoDescription: "BBQ leftover trash bags in Dubai: keep charcoal cold and gas canisters out, pack skewers and broken glass safely, stage bags in shade, and count each group.",
    ogTitle: "Cold ash, sorted bags and a shaded staging spot",
    ogDescription: "Trash bags left after a barbecue."
  },
  {
    slug: "evaporative-cooler-removal-dubai",
    title: "An evaporative cooler at the end of summer",
    excerpt: "Confirm it is a water cooler rather than a refrigerant AC, unplug and drain the tank completely, let damp pads drip dry, remove remote batteries, check wheels, and measure the exit route.",
    publishedAt: "2026-12-27T05:00:05.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Drain and measure before evaporative cooler removal in Dubai",
    seoDescription: "Evaporative cooler removal in Dubai: tell it apart from a refrigerant AC, drain the water tank safely, let pads drip dry, check wheels, and measure doorways.",
    ogTitle: "The cooler, the drained tank and the balcony door",
    ogDescription: "An evaporative cooler at the end of summer."
  },
  {
    slug: "burst-bin-bag-landing-dubai",
    title: "A burst bin bag on a tower landing",
    excerpt: "Confirm whose bag broke, report unknown spills to security, box sharp shards, double-bag leaks in a tub back inside your flat, alert housekeeping for mopping, and count any remaining bags.",
    publishedAt: "2026-12-27T05:00:00.000Z",
    cover: "bagged-rubbish-chute-out-of-use-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Handle a burst bin bag on a tower landing safely in Dubai",
    seoDescription: "Burst bin bag on a landing in Dubai: check whose bag tore, report unknown spills, box sharp shards, stage double-bagged leaks indoors, and alert housekeeping.",
    ogTitle: "The burst bag, the clear landing and the tub",
    ogDescription: "A burst bin bag on a tower landing."
  },
  {
    slug: "headboard-removal-dubai",
    title: "A headboard when the bed frame is staying",
    excerpt: "Check whether the bed frame stands without the headboard, confirm wall fixings and hidden wiring, bag the staying bed’s bolts separately, and measure the panel against doorways and lifts.",
    publishedAt: "2026-12-26T05:00:05.000Z",
    cover: "headboard-removal-dubai-cover",
    services: ["furniture-removal"],
    seoTitle: "Check bed support and lift size for headboard removal",
    seoDescription: "Headboard removal in Dubai when the bed frame stays: check divan struts, structural rails and wall cleats, bag bolts separately, and measure doors and lifts.",
    ogTitle: "The headboard, the staying frame and the lift",
    ogDescription: "A headboard when the bed frame is staying."
  },
  {
    slug: "iftar-packaging-waste-dubai",
    title: "Iftar packaging after a home gathering",
    excerpt: "Hold back borrowed dishes, separate dry cartons, rinsed foil trays and clear bottle bags from wet food scraps, keep fuel tins and warm charcoal out, and count each group before booking.",
    publishedAt: "2026-12-26T05:00:00.000Z",
    cover: "iftar-packaging-waste-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Sort iftar packaging waste cleanly after a home gathering",
    seoDescription: "Iftar packaging waste in Dubai: hold back borrowed dishes, sort dry cartons, foil trays and bottles from wet scraps, keep fuel tins out, and count each group.",
    ogTitle: "The cartons, the foil trays and the kitchen bags",
    ogDescription: "Iftar packaging after a home gathering."
  },
  {
    slug: "turntable-removal-dubai",
    title: "A turntable and a crate of vinyl",
    excerpt: "Check record sleeves for keepsakes, unplug the deck without opening the casing, lock the tonearm and lid, split overloaded crates if needed, keep sprays apart, and photograph the route out.",
    publishedAt: "2026-12-25T05:00:05.000Z",
    cover: "turntable-removal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare a turntable and vinyl crate before booking removal",
    seoDescription: "Turntable removal in Dubai: check sleeves for keepsakes, unplug and lock the tonearm, split heavy vinyl crates safely, and keep cleaning sprays apart.",
    ogTitle: "The turntable, the vinyl crate and the route",
    ogDescription: "A turntable and a crate of vinyl."
  },
  {
    slug: "wedding-hall-decor-waste-dubai",
    title: "Leftover décor after a wedding-hall event",
    excerpt: "Confirm venue strike windows, separate hired props and house furniture, split wet florals, draping, signage and glass, keep cylinders and batteries out, and photograph each staged group.",
    publishedAt: "2026-12-25T05:00:00.000Z",
    cover: "wedding-hall-decor-waste-dubai-cover",
    services: ["waste-removal"],
    seoTitle: "Sort leftover wedding-hall décor waste before load-out",
    seoDescription: "Wedding hall decor waste in Dubai: confirm venue strike rules, separate hired props, sort florals, draping, signage and glass, and keep gas cylinders out.",
    ogTitle: "The ballroom strike, the props and the dock",
    ogDescription: "Leftover décor after a wedding-hall event."
  },
  {
    slug: "garden-statue-removal-dubai",
    title: "A garden statue that has to come off a plinth",
    excerpt: "Check whether the statue lifts off its plinth or is mortared down, name its material, check for pipes or cables, measure the side gate and steps, and keep it inside your plot before booking.",
    publishedAt: "2026-12-24T05:00:05.000Z",
    cover: "garden-statue-removal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Check the plinth joint before booking garden statue removal",
    seoDescription: "Garden statue removal in Dubai: check whether it sits loose or is mortared to the plinth, identify stone or hollow resin, check pipes or wiring, and measure the garden route.",
    ogTitle: "The ornament, the plinth and the gate",
    ogDescription: "A garden statue that has to come off a plinth."
  },
  {
    slug: "folding-screen-removal-dubai",
    title: "A folding screen in a home, not an office",
    excerpt: "Count the panels, check the hinges and glass or fabric inserts, test whether it folds flat without forcing a seized pin, measure the folded height against doorways and lifts, and keep it indoors.",
    publishedAt: "2026-12-24T05:00:00.000Z",
    cover: "folding-screen-removal-dubai-cover",
    services: ["furniture-removal"],
    seoTitle: "Count the panels and check the hinges on a home folding screen",
    seoDescription: "Folding screen removal in Dubai: count the hinged panels, check glass or cane inserts, fold gently without forcing seized pins, and measure folded height against lifts and doors.",
    ogTitle: "The hinged panels and the lift height",
    ogDescription: "A folding screen in a home, not an office."
  },
  {
    slug: "bagged-rubbish-chute-out-of-use-dubai",
    title: "Bagged rubbish when the chute is out of use",
    excerpt: "Ask management where bags go while the chute is closed, keep every sack inside your flat, separate wet bags from dry recyclables, keep canisters out, and count what has built up.",
    publishedAt: "2026-12-23T10:00:10.000Z",
    cover: "bagged-rubbish-chute-out-of-use-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Keep bags inside and sorted while the chute is out of use",
    seoDescription: "Bagged rubbish when a Dubai chute is out of use: check the temporary bin-room rule, keep sacks indoors, double-bag wet waste, keep canisters out, and count each group.",
    ogTitle: "When the waste chute is closed",
    ogDescription: "Bagged rubbish when the chute is out of use."
  },
  {
    slug: "table-tennis-table-removal-dubai",
    title: "A table-tennis table that will not fold",
    excerpt: "Take off the net, check why the halves will not close without forcing the hinge, separate the legs only where designed to, measure the largest rigid panel against every turn, and keep it indoors.",
    publishedAt: "2026-12-23T10:00:05.000Z",
    cover: "table-tennis-table-removal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Measure one rigid half when a table-tennis table will not fold",
    seoDescription: "Table-tennis table removal in Dubai: remove the net, do not force a seized hinge, check underside bolts, measure one rigid panel against doors and lifts, then request a quote.",
    ogTitle: "The stuck hinge and the wide slab",
    ogDescription: "A table-tennis table that will not fold."
  },
  {
    slug: "damaged-parcel-waste-dubai",
    title: "Damaged-parcel waste from a courier bay",
    excerpt: "Release the parcels from open claims, strip labels and customer data, separate leaks and batteries, sort dry board from torn packaging, count each group, and photograph the bay route.",
    publishedAt: "2026-12-23T10:00:00.000Z",
    cover: "damaged-parcel-waste-dubai-cover",
    services: ["waste-removal"],
    seoTitle: "Release, strip labels and sort damaged parcels in a courier bay",
    seoDescription: "Damaged-parcel waste collection in Dubai: release shipments from claims, remove waybills, isolate leaks and batteries, sort packaging streams, and note bay shutter access.",
    ogTitle: "The staging bay, the streams and the shutter",
    ogDescription: "Damaged-parcel waste from a courier bay."
  },
  {
    slug: "fire-pit-removal-dubai",
    title: "A fire pit or chimenea",
    excerpt: "Let it go cold, take out the fuel, ash and stones yourself, keep any gas cylinder or fuel bottle out, check whether it is fixed, and measure it against the route out.",
    publishedAt: "2026-12-22T18:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Cold, empty and no cylinder: a fire pit before you book",
    seoDescription: "Fire pit removal in Dubai: let it cool fully, take out ash, fuel and stones yourself, keep gas cylinders and fuel bottles out, check fixings and measure the route.",
    ogTitle: "Cold, empty and on its own",
    ogDescription: "A fire pit or chimenea."
  },
  {
    slug: "kids-table-and-chairs-removal-dubai",
    title: "A children’s table and chair set",
    excerpt: "Count the chairs that are leaving, empty the storage, check whether the legs unscrew or the table folds, photograph the condition, and say it is a children’s set in the first line.",
    publishedAt: "2026-12-22T18:00:00.000Z",
    cover: "before-crew-arrives-cover",
    services: ["furniture-removal"],
    seoTitle: "Count the chairs and empty the storage before you book",
    seoDescription: "Kids table and chairs removal in Dubai: count the chairs leaving, empty the storage, check whether the legs unscrew or the table folds, and photograph the set together.",
    ogTitle: "The small table and its chairs",
    ogDescription: "A children’s table and chair set."
  },
  {
    slug: "villa-guest-weekend-rubbish-dubai",
    title: "Bagged rubbish after a villa guest weekend",
    excerpt: "Take out what the guests left behind, keep linen and borrowed things apart, sort the bags into groups, keep batteries, aerosols and canisters out, count each group, and keep the bags inside until they are collected.",
    publishedAt: "2026-12-21T18:00:05.000Z",
    cover: "gated-community-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "Sort and count the bags after the guests leave the villa",
    seoDescription: "Villa guest weekend rubbish in Dubai: hold what the guests left, keep linen apart, sort the bags into groups, keep canisters and batteries out, count them, then ask for a pickup.",
    ogTitle: "The bags, the groups and the villa bins",
    ogDescription: "Bagged rubbish after a villa guest weekend."
  },
  {
    slug: "golf-bag-removal-dubai",
    title: "A golf bag from a hall cupboard",
    excerpt: "Empty every pocket, take out anything with a battery, decide which clubs are leaving, note any trolley or travel cover as its own line, measure the bag standing up, and check the route out of the cupboard.",
    publishedAt: "2026-12-21T18:00:00.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the golf bag and decide on the clubs before booking",
    seoDescription: "Golf bag removal in Dubai: empty every pocket, take out batteries and electronics, decide which clubs are leaving, measure the bag, check the route out, then ask for a quote.",
    ogTitle: "The bag, the clubs and the way out",
    ogDescription: "A golf bag from a hall cupboard."
  },
  {
    slug: "self-storage-unit-waste-dubai",
    title: "Waste left when a self-storage unit is emptied",
    excerpt: "Confirm the unit and the rental, take out what is kept and what belongs to others, sort what is left into groups, keep hazardous items out, count each group, and photograph the route to the loading area.",
    publishedAt: "2026-12-20T18:00:05.000Z",
    cover: "warehouse-clearance-cover",
    services: ["waste-removal"],
    seoTitle: "Sort what is left in the storage unit before you book",
    seoDescription: "Self-storage unit waste collection in Dubai: confirm the rental, take out what is kept, sort the waste into groups, keep chemicals out, count each group, then ask for a collection.",
    ogTitle: "The unit, the groups and the way out",
    ogDescription: "Waste left when a self-storage unit is emptied."
  },
  {
    slug: "kids-plastic-slide-removal-dubai",
    title: "A children’s plastic slide",
    excerpt: "Clear the slide, see whether it comes apart, check for pegs or a fixing, measure its length, width and height, and walk the route out with a tape before you ask for a quote.",
    publishedAt: "2026-12-20T18:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Check whether the plastic slide comes apart before booking",
    seoDescription: "Kids plastic slide removal in Dubai: clear the slide, see whether it comes apart, check for fixings, measure it, walk the route out, then ask for a quote.",
    ogTitle: "The slide, the parts and the way out",
    ogDescription: "A children’s plastic slide."
  },
  {
    slug: "toy-chest-removal-dubai",
    title: "A toy chest after the children have grown",
    excerpt: "Empty the toy chest, check the lid, the hinge and any struts or stays, measure it with the lid closed, and walk the route out with a tape before you ask for a quote.",
    publishedAt: "2026-12-19T18:00:05.000Z",
    cover: "wardrobe-removal-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty the toy chest and check the lid before booking",
    seoDescription: "Toy chest removal in Dubai: empty the chest after the children have grown, check the lid, hinge and struts, measure it closed, then ask for a photo quote.",
    ogTitle: "The toy chest, the lid and the way out",
    ogDescription: "A toy chest after the children have grown."
  },
  {
    slug: "gift-wrapping-waste-dubai",
    title: "Wrapping paper and gift packaging after a celebration",
    excerpt: "Gather the wrapping, take out anything that is not packaging, split it into groups, flatten the boxes, bag and count each group, and photograph the pile before you ask for a pickup.",
    publishedAt: "2026-12-19T18:00:00.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Sort the wrapping paper and gift bags before pickup",
    seoDescription: "Gift wrapping waste in Dubai: gather the wrapping and gift packaging after a celebration, split it into groups, bag and count each group, then ask for a pickup.",
    ogTitle: "The wrapping, the groups and the bags",
    ogDescription: "Wrapping paper and gift packaging after a celebration."
  },
  {
    slug: "kayak-removal-dubai",
    title: "A kayak against a villa wall",
    excerpt: "Empty the kayak or paddleboard, take off the loose parts, check the brackets and straps, measure its length, and walk the route out with a tape before you ask for a quote.",
    publishedAt: "2026-12-18T18:00:05.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the kayak and measure its length before booking",
    seoDescription: "Kayak removal in Dubai: empty a kayak or paddleboard stored against a villa wall, check the brackets, measure its length, walk the route out, then ask for a quote.",
    ogTitle: "The kayak, the wall and the way out",
    ogDescription: "A kayak against a villa wall."
  },
  {
    slug: "dry-cleaner-hangers-film-dubai",
    title: "Dry-cleaner hangers and film",
    excerpt: "Take the garments off, sort the hangers by material, gather the film and garment bags, count each group, and photograph the way out of the shop before you ask for a quote.",
    publishedAt: "2026-12-18T18:00:00.000Z",
    cover: "warehouse-clearance-cover",
    services: ["waste-removal"],
    seoTitle: "Sort the hangers and bag the film before you book",
    seoDescription: "Dry-cleaner hangers and film waste in Dubai: take the garments off, sort and bundle the hangers, bag the film, count each group, then ask for a waste collection.",
    ogTitle: "The hangers, the film and the way out",
    ogDescription: "Dry-cleaner hangers and film."
  },
  {
    slug: "portable-basketball-hoop-removal-dubai",
    title: "A portable basketball hoop",
    excerpt: "Lower the hoop, empty the base of water or sand yourself, check for a fixing to the ground or a wall, measure the height and the base, and walk the route out.",
    publishedAt: "2026-12-17T18:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Lower the hoop and empty the base before you book",
    seoDescription: "Portable basketball hoop removal in Dubai: lower the hoop, empty the base yourself, check for fixings, measure the height and base, then ask for a quote.",
    ogTitle: "The hoop, the base and the way out",
    ogDescription: "A portable basketball hoop."
  },
  {
    slug: "storage-ottoman-removal-dubai",
    title: "A storage ottoman at the end of a bed",
    excerpt: "Empty the ottoman, check the lid, the hinge and any struts, measure the box with the lid closed, and walk the route out with a tape before you ask for a quote.",
    publishedAt: "2026-12-17T18:00:00.000Z",
    cover: "wardrobe-removal-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty the storage ottoman and check the lid before booking",
    seoDescription: "Storage ottoman removal in Dubai: empty the box, check the lid, hinge and struts, measure it closed, walk the route out, then ask for a photo quote.",
    ogTitle: "The ottoman, the lid and the way out",
    ogDescription: "A storage ottoman at the end of a bed."
  },
  {
    slug: "takeaway-container-stack-dubai",
    title: "A takeaway-container stack in the kitchen",
    excerpt: "Scrape the food out, sort the stack by material, bag and count each group, keep wet bags apart and photograph the way out before you ask for a pickup.",
    publishedAt: "2026-12-16T18:00:05.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Sort a kitchen stack of takeaway containers before pickup",
    seoDescription: "A takeaway-container stack in a Dubai kitchen: scrape the food out, sort by material, bag and count each group, then ask for a rubbish pickup.",
    ogTitle: "The stack, the groups and the way out",
    ogDescription: "A takeaway-container stack in the kitchen."
  },
  {
    slug: "wheelbarrow-removal-dubai",
    title: "A wheelbarrow and a rusted tool pile",
    excerpt: "Empty the tray, name the kind of barrow, sort the rusted tools into groups, keep chemicals and batteries out, and measure the route out of the yard.",
    publishedAt: "2026-12-16T18:00:00.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the wheelbarrow and sort the rusted tools first",
    seoDescription: "Wheelbarrow removal in Dubai: empty the tray, name the kind of barrow, sort the rusted tools, keep chemicals out, measure the route and ask for a photo quote.",
    ogTitle: "The barrow, the tools and the way out",
    ogDescription: "A wheelbarrow and a rusted tool pile."
  },
  {
    slug: "community-hall-event-waste-dubai",
    title: "Leftover waste after a community-hall booking",
    excerpt: "Check the booking terms, set aside what the hall owns or hired, sort the rest into groups, count the bags and photograph the way out before you ask for a collection.",
    publishedAt: "2026-12-14T18:00:05.000Z",
    cover: "office-stripout-cover",
    services: ["waste-removal"],
    seoTitle: "Sort a hall’s leftover waste into groups before pickup",
    seoDescription: "Leftover waste after a community-hall booking in Dubai: set aside hired items, sort the bags into groups, then ask for a collection.",
    ogTitle: "The hall, the groups and the way out",
    ogDescription: "Leftover waste after a community-hall booking."
  },
  {
    slug: "patio-heater-removal-dubai",
    title: "A patio heater, not a barbecue",
    excerpt: "Name the kind of heater, keep any gas cylinder apart, measure the height and the base, walk the route to the gate with a tape and photograph it before you ask for a collection.",
    publishedAt: "2026-12-14T18:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Measure the patio heater and the route before you book",
    seoDescription: "Patio heater removal in Dubai: keep the gas cylinder apart, measure the height and base, walk the route, then ask for a photo quote.",
    ogTitle: "The heater, the base and the way out",
    ogDescription: "A patio heater, not a barbecue."
  },
  {
    slug: "chaise-longue-removal-dubai",
    title: "A chaise longue that will not turn the corner",
    excerpt: "Empty it, try the legs once, measure the length and the open end, walk the route with the tape and photograph the tightest turn before you ask for a collection.",
    publishedAt: "2026-12-13T18:00:05.000Z",
    cover: "sofa-doorway-cover",
    services: ["furniture-removal"],
    seoTitle: "Measure the chaise longue and the turn before you book",
    seoDescription: "Chaise longue removal in Dubai: empty it, try the legs, measure it and the route, then ask for a photo quote.",
    ogTitle: "The chaise, the legs and the turn",
    ogDescription: "A chaise longue that will not turn the corner."
  },
  {
    slug: "party-rubbish-chute-dubai",
    title: "Party rubbish the chute will not take",
    excerpt: "Stop at the chute door, sort the pile into bottles, cups, wet bags and decorations, keep canisters and hired items apart, and count the bags before you ask for a collection.",
    publishedAt: "2026-12-13T18:00:00.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Sort party rubbish into groups when the chute is full",
    seoDescription: "Party rubbish the chute will not take in Dubai: sort bottles, cups and wet bags, keep canisters apart, then ask for a pickup.",
    ogTitle: "The pile, the groups and the way out",
    ogDescription: "Party rubbish the chute will not take."
  },
  {
    slug: "portable-clothes-rail-removal-dubai",
    title: "A portable clothes rail after a move",
    excerpt: "Take everything off the rail, try the release on each upright, measure it extended and lowered, check the wheels, and list the hangers and covers on their own lines.",
    publishedAt: "2026-12-12T18:00:05.000Z",
    cover: "wardrobe-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Describe and measure the clothes rail before you book",
    seoDescription: "Portable clothes rail removal in Dubai: empty it, try the release, measure it and the wheels, then ask for a photo quote.",
    ogTitle: "The rail, the wheels and the way out",
    ogDescription: "A portable clothes rail after a move."
  },
  {
    slug: "classroom-waste-after-term-dubai",
    title: "Classroom waste after the term ends",
    excerpt: "Split the room into paper, display leftovers, stationery and food, keep pupils’ work, batteries, paint and sharp items apart, and photograph the route before you ask for a collection.",
    publishedAt: "2026-12-12T18:00:00.000Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: ["waste-removal"],
    seoTitle: "Sort the classroom into groups before a term-end pickup",
    seoDescription: "Classroom waste after term in Dubai: sort paper, craft leftovers and stationery, keep pupils’ work apart, then photograph.",
    ogTitle: "The room, the groups and the way out",
    ogDescription: "Classroom waste after the term ends."
  },
  {
    slug: "hammock-stand-removal-dubai",
    title: "A hammock stand with the fabric already packed",
    excerpt: "Keep the packed fabric and ropes as their own line, count the frame’s pieces, measure the longest one, check for rust and ties, and measure the route out of the balcony or garden.",
    publishedAt: "2026-12-11T18:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Count the pieces and bag the fabric before you book",
    seoDescription: "Hammock stand removal in Dubai: bag the fabric and ropes as their own line, count the pieces, measure the longest one, check for rust and ties, and ask for a photo quote.",
    ogTitle: "The frame, the fabric and the route out",
    ogDescription: "A hammock stand with the fabric already packed."
  },
  {
    slug: "hallway-bench-removal-dubai",
    title: "A hallway bench that blocks the door",
    excerpt: "Measure the clear width beside the bench with the door open, say what kind of bench it is, empty it, check for fixings, and measure the hall and the lift it has to pass.",
    publishedAt: "2026-12-11T18:00:00.000Z",
    cover: "sofa-doorway-cover",
    services: ["furniture-removal"],
    seoTitle: "Measure the door and empty the bench before you book",
    seoDescription: "Hallway bench removal in Dubai: measure the clear width beside it, name the kind of bench, empty the lid or drawers, check for fixings and ask for a photo quote.",
    ogTitle: "The door, the bench and the clear width",
    ogDescription: "A hallway bench that blocks the door."
  },
  {
    slug: "movers-leftover-cartons-dubai",
    title: "Cartons the movers did not take back",
    excerpt: "Find out whose cartons are left, ask the mover in writing for a date, split the mover’s from yours and the full from the empty, then book the empties.",
    publishedAt: "2026-12-10T18:00:05.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Whose cartons are left? Check before you book a pickup",
    seoDescription: "Movers’ leftover cartons in Dubai: check whose they are, ask the mover in writing for a date, keep the mover’s heap apart and book only the empty cartons that are yours.",
    ogTitle: "The mover’s heap, yours, and the unchecked",
    ogDescription: "Cartons the movers did not take back."
  },
  {
    slug: "stepladder-removal-dubai",
    title: "A stepladder that is being replaced",
    excerpt: "Fold, lock and measure the ladder, say why it is going and whether a new one has arrived, check for damage and paint tins, and measure the route out of the cupboard.",
    publishedAt: "2026-12-10T18:00:00.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Fold, lock and measure a stepladder before you book",
    seoDescription: "Stepladder removal in Dubai: fold and lock it, measure it folded, say why it is going, keep paint tins out of the load, check the route and ask for a photo quote.",
    ogTitle: "The fold, the stays and the route out",
    ogDescription: "A stepladder that is being replaced."
  },
  {
    slug: "bakery-waste-collection-dubai",
    title: "Bakery trays and packaging at the end of the day",
    excerpt: "Split trays and crates, sacks and cartons, unused packaging, greasy paper and food waste, keep supplier crates and kept trays apart, and photograph the pile and the way out.",
    publishedAt: "2026-12-08T18:00:05.000Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: ["waste-removal"],
    seoTitle: "Sort bakery trays, sacks and food waste before a pickup",
    seoDescription: "Bakery waste collection in Dubai: split trays, sacks, cartons, greasy paper and food waste, keep supplier crates apart, keep oil and gas out, and photograph the route.",
    ogTitle: "Trays, sacks and the bags at close",
    ogDescription: "Bakery trays and packaging at the end of the day."
  },
  {
    slug: "hanging-egg-chair-removal-dubai",
    title: "A hanging egg chair",
    excerpt: "Lift out the cushions, unhook the basket, check whether the stand comes apart, leave any ceiling hook in place, and measure the basket and stand against the route out.",
    publishedAt: "2026-12-08T18:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Unhook the basket and measure the stand before you book",
    seoDescription: "Hanging egg chair removal in Dubai: bag the cushions, unhook the basket, check whether the stand comes apart, leave a ceiling hook in place, and measure the route.",
    ogTitle: "The basket, the hook and the stand",
    ogDescription: "A hanging egg chair."
  },
  {
    slug: "drinks-cabinet-removal-dubai",
    title: "A drinks cabinet from a living room",
    excerpt: "Empty every bottle and glass, check for a drop-front flap, glass shelves, a mirrored back or an internal light cable, and measure the frame against the route out.",
    publishedAt: "2026-12-07T18:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty bottles and measure the drinks cabinet before you book",
    seoDescription: "Drinks cabinet removal in Dubai: empty every bottle and glass, check for a drop-front flap, glass shelves, a mirrored back or light cable, and measure the route.",
    ogTitle: "The cabinet, emptied and measured",
    ogDescription: "A drinks cabinet from a living room."
  },
  {
    slug: "archive-cartons-home-office-dubai",
    title: "Archive cartons from a home office",
    excerpt: "Open every lid, check whose records are inside, separate empty flattened board from boxes still holding paper or binders, and count each group with the route out.",
    publishedAt: "2026-12-07T18:00:00.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: ["junk-removal"],
    seoTitle: "Open and sort home-office archive cartons before a pickup",
    seoDescription: "Archive cartons from a home office in Dubai: open every lid, check ownership, split empty flattened board from full paper boxes and binders, and photograph the route.",
    ogTitle: "Cartons open, sorted and counted",
    ogDescription: "Archive cartons from a home office."
  },
  {
    slug: "punching-bag-removal-dubai",
    title: "A standing punching bag in a spare room",
    excerpt: "Find out whether the base is empty, water or sand, check if the body separates, measure the bag and the route, and say in the first line that it is a standing bag.",
    publishedAt: "2026-12-05T18:00:05.000Z",
    cover: "bulky-item-tower-cover",
    services: ["junk-removal"],
    seoTitle: "Check the base fill and measure the route before you book",
    seoDescription: "Find out whether the base is empty, water or sand, check if the body separates, measure the bag and the route, and say in the first line that it is a standing bag.",
    ogTitle: "The bag, not the gym",
    ogDescription: "A standing punching bag in a spare room."
  },
  {
    slug: "florist-waste-collection-dubai",
    title: "Florist stem and bucket waste",
    excerpt: "Split stems, wrapping, foam and wire, buckets and cardboard into groups, empty the buckets, keep glass and blades apart, and photograph the pile and the route out.",
    publishedAt: "2026-12-05T18:00:00.000Z",
    cover: "warehouse-clearance-cover",
    services: ["waste-removal"],
    seoTitle: "Sort florist waste into groups before a pickup",
    seoDescription: "Florist waste collection in Dubai: split stems, wrapping, foam and wire, buckets and cardboard, empty the buckets, keep glass apart, and photograph the pile and the way out.",
    ogTitle: "Stems, sleeves and buckets",
    ogDescription: "Florist stem and bucket waste."
  },
  {
    slug: "inflatable-paddling-pool-removal-dubai",
    title: "An inflatable paddling pool, not a frame pool",
    excerpt: "Drain it, press out the air, dry and fold it into one parcel, count the pump and extras as their own lines, and say in the first line that it is inflatable.",
    publishedAt: "2026-12-04T18:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Drain, dry and fold the pool before you book a pickup",
    seoDescription: "Drain it, press out the air, dry and fold it into one parcel, count the pump and extras as their own lines, and say in the first line that it is inflatable.",
    ogTitle: "The pool that goes flat",
    ogDescription: "An inflatable paddling pool, not a frame pool."
  },
  {
    slug: "kitchen-dresser-removal-dubai",
    title: "A kitchen dresser with the plates already packed",
    excerpt: "Empty every drawer and shelf, check whether the top lifts off the base and whether it is fixed to the wall, measure it, and photograph it open and shut.",
    publishedAt: "2026-12-04T18:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Check the top, the wall fixing and the depth before you book",
    seoDescription: "Empty every drawer and shelf, check whether the top lifts off the base and whether it is fixed to the wall, measure it, and photograph it open and shut.",
    ogTitle: "The dresser, not the crockery",
    ogDescription: "A kitchen dresser with the plates already packed."
  },
  {
    slug: "catering-cartons-villa-dubai",
    title: "Catering cartons after a villa gathering",
    excerpt: "Split the pile into clean board, greasy boxes, things that belong to the caterer or a hire company, and the rest, then photograph the route out of the villa.",
    publishedAt: "2026-12-03T18:00:05.000Z",
    cover: "villa-clearance-groups",
    services: ["junk-removal"],
    seoTitle: "Sort catering cartons into four piles after a party",
    seoDescription: "Split the pile into clean board, greasy boxes, things that belong to the caterer or a hire company, and the rest, then photograph the route out of the villa.",
    ogTitle: "Four piles, not one heap",
    ogDescription: "Catering cartons after a villa gathering."
  },
  {
    slug: "car-seat-removal-dubai",
    title: "A car seat the child has outgrown",
    excerpt: "Settle that it is finished with, name the type, count the base and loose parts, leave the straps alone, and photograph it with the way out.",
    publishedAt: "2026-12-03T18:00:00.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Name the seat type and count its parts before a pickup",
    seoDescription: "Settle that it is finished with, name the type, count the base and loose parts, leave the straps alone, and photograph it with the way out.",
    ogTitle: "The seat, its base and its parts",
    ogDescription: "A car seat the child has outgrown."
  },
  {
    slug: "cafe-closing-waste-dubai",
    title: "Cafe packaging waste after close",
    excerpt: "Split the closing pile into bagged waste, clean packaging, used takeaway boxes and wet waste, keep sharp and liquid items out, and photograph the route.",
    publishedAt: "2026-12-02T18:00:05.000Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: ["waste-removal"],
    seoTitle: "Sort cafe packaging from bagged waste before a pickup",
    seoDescription: "Split the closing pile into bagged waste, clean packaging, used takeaway boxes and wet waste, keep sharp and liquid items out, and photograph the route.",
    ogTitle: "Packaging, bags and what stays out",
    ogDescription: "Cafe packaging waste after close."
  },
  {
    slug: "dog-kennel-removal-dubai",
    title: "A dog kennel that is coming out",
    excerpt: "Check nobody is using it, empty it, note what it is made of and how it sits on the ground, and measure the route to the gate before you book.",
    publishedAt: "2026-12-02T18:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the kennel and measure the route to the gate",
    seoDescription: "Check nobody is using it, empty it, note what it is made of and how it sits on the ground, and measure the route to the gate before you book.",
    ogTitle: "The kennel, not the garden",
    ogDescription: "A dog kennel that is coming out."
  },
  {
    slug: "bathroom-vanity-unit-removal-dubai",
    title: "A bathroom vanity unit",
    excerpt: "Empty the cabinet, confirm any water connection has already been disconnected, measure the unit where it stands, and photograph it with the bathroom door.",
    publishedAt: "2026-11-30T18:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Measure the vanity after it is already disconnected",
    seoDescription: "Empty the cabinet, confirm any water connection has already been disconnected, measure the unit where it stands, and photograph it with the bathroom door.",
    ogTitle: "The vanity, not the bathroom",
    ogDescription: "A bathroom vanity unit."
  },
  {
    slug: "marketplace-seller-cartons-dubai",
    title: "Marketplace-seller cartons in a spare room",
    excerpt: "Empty the cartons that still hold stock or orders, count the dry board in the spare room, and photograph the stack and the route to the door.",
    publishedAt: "2026-11-30T18:00:00.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Count the seller cartons in the spare room before you book",
    seoDescription: "Empty the cartons that still hold stock or orders, count the dry board in the spare room, and photograph the stack and the route to the door.",
    ogTitle: "The spare room, not the shop",
    ogDescription: "Marketplace-seller cartons in a spare room."
  },
  {
    slug: "cat-tree-removal-dubai",
    title: "A cat tree at the end of a hallway",
    excerpt: "Check no cat is inside, bag the loose parts, measure the tree and the hall, and note whether the posts come apart.",
    publishedAt: "2026-11-28T18:00:05.000Z",
    cover: "before-crew-arrives-cover",
    services: ["junk-removal"],
    seoTitle: "Measure the cat tree and the hall before it goes",
    seoDescription: "Check no cat is inside, bag the loose parts, measure the tree and the hall, and note whether the posts come apart.",
    ogTitle: "The tree, not the hall",
    ogDescription: "A cat tree at the end of a hallway."
  },
  {
    slug: "salon-end-of-day-waste-dubai",
    title: "Salon waste bags at closing time",
    excerpt: "Sort the closing pile into bagged waste, things that stay out of the bag, and a one-off load, then photograph the route out.",
    publishedAt: "2026-11-28T18:00:00.000Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: ["waste-removal"],
    seoTitle: "Sort the salon closing pile before you book a pickup",
    seoDescription: "Sort the closing pile into bagged waste, things that stay out of the bag, and a one-off load, then photograph the route out.",
    ogTitle: "The closing pile, sorted",
    ogDescription: "Salon waste bags at closing time."
  },
  {
    slug: "plastic-playhouse-removal-dubai",
    title: "A plastic playhouse in a villa garden",
    excerpt: "Empty the plastic house, name how it meets the ground, and measure the path from where it stands to the gate.",
    publishedAt: "2026-11-28T05:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the playhouse and measure the path to the gate",
    seoDescription: "Empty the plastic house, name how it meets the ground, and measure the path from where it stands to the gate.",
    ogTitle: "The house, not the garden",
    ogDescription: "A plastic playhouse in a villa garden."
  },
  {
    slug: "console-table-removal-dubai",
    title: "A hallway console table",
    excerpt: "Empty the top and any drawer, measure the table where it stands, and keep one narrow hall table as its own line.",
    publishedAt: "2026-11-28T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty the hall table and measure it where it stands",
    seoDescription: "Empty the top and any drawer, measure the table where it stands, and keep one narrow hall table as its own line.",
    ogTitle: "The table, not the hall",
    ogDescription: "A hallway console table."
  },
  {
    slug: "shop-back-room-cartons-dubai",
    title: "A carton stack in a shop back room",
    excerpt: "Count the dry cartons, keep stock out of the stack, and book the back-room pile with the rest of the load.",
    publishedAt: "2026-11-27T05:00:05.000Z",
    cover: "warehouse-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "Count the dry cartons and keep the stock out",
    seoDescription: "Count the dry cartons, keep stock out of the stack, and book the back-room pile with the rest of the load.",
    ogTitle: "The stack, not the shop",
    ogDescription: "A carton stack in a shop back room."
  },
  {
    slug: "bean-bag-removal-dubai",
    title: "A bean bag that will not compact",
    excerpt: "Empty the cover, say if it will not squash, and keep one bean bag as its own line.",
    publishedAt: "2026-11-27T05:00:00.000Z",
    cover: "sofa-doorway-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the cover and say if it will not squash",
    seoDescription: "Empty the cover, say if it will not squash, and keep one bean bag as its own line.",
    ogTitle: "The bag, not the sofa",
    ogDescription: "A bean bag that will not compact."
  },
  {
    slug: "freestanding-noticeboard-removal-dubai",
    title: "A freestanding noticeboard",
    excerpt: "Take the pins off, leave the wall alone, and keep one freestanding noticeboard as its own line.",
    publishedAt: "2026-11-26T05:00:00.000Z",
    cover: "office-furniture-cover",
    services: ["furniture-removal"],
    seoTitle: "Take the pins off and leave the wall alone",
    seoDescription: "Take the pins off, leave the wall alone, and keep one freestanding noticeboard as its own line.",
    ogTitle: "The board, not the wall",
    ogDescription: "A freestanding noticeboard."
  },
  {
    slug: "garden-hose-reel-removal-dubai",
    title: "A hose reel by a villa tap",
    excerpt: "Drain the hose, leave the tap on the wall, and keep one hose reel as its own line.",
    publishedAt: "2026-11-25T05:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["waste-removal"],
    seoTitle: "Drain the hose and leave the tap on the wall",
    seoDescription: "Drain the hose, leave the tap on the wall, and keep one hose reel as its own line.",
    ogTitle: "The reel, not the garden",
    ogDescription: "A hose reel by a villa tap."
  },
  {
    slug: "cooler-box-removal-dubai",
    title: "A cooler box from a store room",
    excerpt: "Empty the cooler, shut the lid, and keep one cooler box as its own line.",
    publishedAt: "2026-11-25T05:00:00.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the cooler and shut the lid",
    seoDescription: "Empty the cooler, shut the lid, and keep one cooler box as its own line.",
    ogTitle: "The box, not the store",
    ogDescription: "A cooler box from a store room."
  },
  {
    slug: "guitar-removal-dubai",
    title: "A guitar that is not a piano",
    excerpt: "Empty the case of small parts, leave the neck whole, and keep one guitar as its own line.",
    publishedAt: "2026-11-24T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the guitar case and leave the neck whole",
    seoDescription: "Empty the case of small parts, leave the neck whole, and keep one guitar as its own line.",
    ogTitle: "The guitar, not a piano",
    ogDescription: "A guitar that is not a piano."
  },
  {
    slug: "sewing-machine-removal-dubai",
    title: "A sewing machine in its case",
    excerpt: "Empty the bobbin area, leave the case closed, and keep one sewing machine as its own line.",
    publishedAt: "2026-11-24T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the bobbin area and leave the case closed",
    seoDescription: "Empty the bobbin area, leave the case closed, and keep one sewing machine as its own line.",
    ogTitle: "The case, not the cupboard",
    ogDescription: "A sewing machine in its case."
  },
  {
    slug: "bathroom-scale-and-bin-dubai",
    title: "A bathroom scale and a small bin",
    excerpt: "Empty the bin, leave the case closed, and keep the scale and the bin as two lines.",
    publishedAt: "2026-11-23T05:00:05.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the bin and leave the case closed",
    seoDescription: "Empty the bin, leave the case closed, and keep the scale and the bin as two lines.",
    ogTitle: "The scale, not the sink",
    ogDescription: "A bathroom scale and a small bin."
  },
  {
    slug: "magazine-file-holder-dubai",
    title: "A magazine file from a home office",
    excerpt: "Empty the holder, say whether it stands free, and keep one magazine file as its own line.",
    publishedAt: "2026-11-23T05:00:00.000Z",
    cover: "office-furniture-cover",
    services: ["furniture-removal"],
    seoTitle: "Empty the holder and say if it stands free",
    seoDescription: "Empty the holder, say whether it stands free, and keep one magazine file as its own line.",
    ogTitle: "The holder, not the desk",
    ogDescription: "A magazine file from a home office."
  },
  {
    slug: "suitcases-after-a-trip-dubai",
    title: "Suitcases that will not be used again",
    excerpt: "Empty each case of papers, try the zip, and keep the set as its own line.",
    publishedAt: "2026-11-22T05:00:05.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the cases and count the set",
    seoDescription: "Empty each case of papers, try the zip, and keep the set as its own line.",
    ogTitle: "The cases, not the list",
    ogDescription: "Suitcases that will not be used again."
  },
  {
    slug: "laundry-basket-stack-dubai",
    title: "A stack of laundry baskets",
    excerpt: "Empty each basket, try the nest, and keep the stack as its own line.",
    publishedAt: "2026-11-22T05:00:00.000Z",
    cover: "laundry-room-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the baskets and try the nest",
    seoDescription: "Empty each basket, try the nest, and keep the stack as its own line.",
    ogTitle: "The stack, not the clothes",
    ogDescription: "A stack of laundry baskets."
  },
  {
    slug: "pet-carrier-removal-dubai",
    title: "A plastic pet carrier in a store",
    excerpt: "Empty the carrier, try the door, and keep one plastic carrier as its own line.",
    publishedAt: "2026-11-21T05:00:05.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the carrier and try the door",
    seoDescription: "Empty the carrier, try the door, and keep one plastic carrier as its own line.",
    ogTitle: "The carrier, not the store",
    ogDescription: "A plastic pet carrier in a store."
  },
  {
    slug: "drying-rack-removal-dubai",
    title: "A drying rack from a balcony",
    excerpt: "Empty the rack, try the fold, and say whether it is tied to the railing.",
    publishedAt: "2026-11-21T05:00:00.000Z",
    cover: "laundry-room-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the rack and try the fold",
    seoDescription: "Empty the rack, try the fold, and say whether it is tied to the railing.",
    ogTitle: "The rack, not the balcony",
    ogDescription: "A drying rack from a balcony."
  },
  {
    slug: "ironing-board-removal-dubai",
    title: "An ironing board behind a door",
    excerpt: "Check the cover, try the fold, and name the door the board was blocking.",
    publishedAt: "2026-11-20T05:00:05.000Z",
    cover: "wardrobe-removal-cover",
    services: ["furniture-removal"],
    seoTitle: "Check the cover and try the fold",
    seoDescription: "Check the cover, try the fold, and name the door the board was blocking.",
    ogTitle: "The board, not the door",
    ogDescription: "An ironing board behind a door."
  },
  {
    slug: "pedestal-fan-removal-dubai",
    title: "A pedestal fan that will not fold",
    excerpt: "Name the joint that will not close, and keep one pedestal fan as its own line.",
    publishedAt: "2026-11-20T05:00:00.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Name the joint that will not close",
    seoDescription: "Name the joint that will not close, and keep one pedestal fan as its own line.",
    ogTitle: "The fan, not the ceiling",
    ogDescription: "A pedestal fan that will not fold."
  },
  {
    slug: "vacuum-cleaner-removal-dubai",
    title: "A vacuum cleaner from a cupboard",
    excerpt: "Empty the dust, decide the hose and the battery, and keep one vacuum out of a sack.",
    publishedAt: "2026-11-19T05:00:05.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the vacuum before it leaves the cupboard",
    seoDescription: "Empty the dust, decide the hose and the battery, and keep one vacuum out of a sack.",
    ogTitle: "The machine, not the cupboard",
    ogDescription: "A vacuum cleaner from a cupboard."
  },
  {
    slug: "shoe-cabinet-removal-dubai",
    title: "A shoe cabinet in a narrow hall",
    excerpt: "Empty the shoe cabinet, measure it in the hall, and say whether it is fixed.",
    publishedAt: "2026-11-19T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the shoe cabinet and measure the hall",
    seoDescription: "Empty the shoe cabinet, measure it in the hall, and say whether it is fixed.",
    ogTitle: "The cabinet, not the hall",
    ogDescription: "A shoe cabinet in a narrow hall."
  },
  {
    slug: "foam-wrap-from-furniture-delivery-dubai",
    title: "Foam wrap from a furniture delivery",
    excerpt: "Unroll the wrap once, take out the parts taped inside it, and count the bags.",
    publishedAt: "2026-11-18T05:00:05.000Z",
    cover: "before-crew-arrives-cover",
    services: ["junk-removal"],
    seoTitle: "Check the delivery wrap for parts",
    seoDescription: "Unroll the furniture wrap once, take out the parts taped inside it, and count the bags.",
    ogTitle: "The wrap, not the sofa",
    ogDescription: "Foam wrap from a furniture delivery."
  },
  {
    slug: "single-home-monitor-removal-dubai",
    title: "One computer monitor from a home desk",
    excerpt: "Unplug one monitor, decide which leads go with it, and keep the screen out of a waste sack.",
    publishedAt: "2026-11-18T05:00:00.000Z",
    cover: "tv-disposal-cover",
    services: ["waste-removal"],
    seoTitle: "Unplug the monitor and decide the leads",
    seoDescription: "Unplug one home monitor, decide which leads go with it, and keep it out of a sack.",
    ogTitle: "The screen, not the desk",
    ogDescription: "One computer monitor from a home desk."
  },
  {
    slug: "playpen-removal-dubai",
    title: "A playpen that will not fold",
    excerpt: "Empty the playpen, find where the fold stops, and say what shape it will leave in.",
    publishedAt: "2026-11-17T05:00:05.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Find where the playpen fold stops",
    seoDescription: "Empty the playpen, find where the fold stops, and say what shape it will leave in.",
    ogTitle: "The fold and the door",
    ogDescription: "One playpen, folded or still standing."
  },
  {
    slug: "coat-stand-removal-dubai",
    title: "A coat stand wedged in an entry",
    excerpt: "Empty the coat stand, count the hooks, and measure it against the front door.",
    publishedAt: "2026-11-17T05:00:00.000Z",
    cover: "before-crew-arrives-cover",
    services: ["furniture-removal"],
    seoTitle: "Measure the coat stand against the door",
    seoDescription: "Empty the coat stand, count the hooks, and measure it against the front door.",
    ogTitle: "The hooks and the door",
    ogDescription: "One coat stand in an entry."
  },
  {
    slug: "waiting-room-chair-stack-dubai",
    title: "A stack of waiting-room chairs",
    excerpt: "Count the waiting-room chairs that are leaving, and leave the desks off this note.",
    publishedAt: "2026-11-16T05:00:05.000Z",
    cover: "office-furniture-cover",
    services: ["furniture-removal"],
    seoTitle: "Count the waiting-room chairs",
    seoDescription: "Count the stack of waiting-room chairs, and leave the desks off this note.",
    ogTitle: "The stack, not the floor",
    ogDescription: "A stack of waiting-room chairs."
  },
  {
    slug: "office-pantry-microwave-dubai",
    title: "One microwave in an office pantry",
    excerpt: "Empty one office microwave, and keep it out of a waste sack.",
    publishedAt: "2026-11-16T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: ["waste-removal"],
    seoTitle: "Name the pantry microwave",
    seoDescription: "Empty one office microwave, and keep it out of a waste sack.",
    ogTitle: "The microwave, not the pantry",
    ogDescription: "One microwave in an office pantry."
  },
  {
    slug: "bar-stools-that-will-not-stack-dubai",
    title: "Bar stools that will not stack",
    excerpt: "Count the bar stools that are leaving, and write that they will not stack.",
    publishedAt: "2026-11-15T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Count the stools and leave them separate",
    seoDescription: "Name each bar stool that is leaving, and say the set will not stack.",
    ogTitle: "The stools, not a stack",
    ogDescription: "Bar stools that will not stack."
  },
  {
    slug: "sideboard-after-tv-removed-dubai",
    title: "A sideboard with the TV already gone",
    excerpt: "Empty the sideboard the television left, and keep the screen off this note.",
    publishedAt: "2026-11-15T05:00:00.000Z",
    cover: "tv-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Name the cabinet the screen left",
    seoDescription: "Empty the sideboard, and leave the television off this note.",
    ogTitle: "The cabinet, not the screen",
    ogDescription: "A sideboard after the television has gone."
  },
  {
    slug: "bedside-tables-only-dubai",
    title: "A pair of bedside tables, nothing else",
    excerpt: "Empty both bedside tables, name the pair, and leave the bed and the wardrobe as their own lines.",
    publishedAt: "2026-11-14T05:00:05.000Z",
    cover: "mattress-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Name the pair beside the bed",
    seoDescription: "Empty both bedside tables, and leave the bed off this note.",
    ogTitle: "The pair, and nothing else",
    ogDescription: "Two bedside tables, with the bed staying."
  },
  {
    slug: "dining-chairs-without-the-table-dubai",
    title: "Dining chairs when the table is staying",
    excerpt: "Count the dining chairs that are leaving, and leave the table as its own line.",
    publishedAt: "2026-11-14T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Count the chairs and leave the table",
    seoDescription: "Name each dining chair that is leaving, and say the table is staying.",
    ogTitle: "The chairs, not the table",
    ogDescription: "Dining chairs leaving, table staying."
  },
  {
    slug: "stroller-removal-dubai",
    title: "A stroller that will not fold flat",
    excerpt: "Fold the stroller flat only if the catch closes by hand, and name the wheels and the basket.",
    publishedAt: "2026-11-13T05:00:05.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    seoTitle: "Name the fold on the stroller",
    seoDescription: "Fold the stroller flat if the catch closes by hand, and name the wheels.",
    ogTitle: "The fold and the wheels",
    ogDescription: "One stroller, flat or still open."
  },
  {
    slug: "high-chair-removal-dubai",
    title: "A high chair that will not fold",
    excerpt: "Fold the high chair only where it already folds, and keep the tray and the straps with the chair.",
    publishedAt: "2026-11-13T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Name the fold on the high chair",
    seoDescription: "Fold the high chair if it folds by hand, and leave the tray and straps named.",
    ogTitle: "The fold and the tray",
    ogDescription: "One high chair, folded or not."
  },
  {
    slug: "camp-bed-removal-dubai",
    title: "A camp bed stored behind a wardrobe",
    excerpt: "Fold the camp bed if the joints close by hand, and leave the wardrobe as its own line.",
    publishedAt: "2026-11-12T05:00:05.000Z",
    cover: "wardrobe-removal-cover",
    services: ["furniture-removal"],
    seoTitle: "Name the camp bed behind the wardrobe",
    seoDescription: "Fold the camp bed if it folds by hand, and leave the wardrobe as its own line.",
    ogTitle: "The fold and the gap",
    ogDescription: "One camp bed behind the wardrobe."
  },
  {
    slug: "plastic-crates-after-unpacking-dubai",
    title: "Plastic crates left after the unpack",
    excerpt: "Empty each plastic crate, count the stack, and keep the cartons and the contents off this note.",
    publishedAt: "2026-11-12T05:00:00.000Z",
    cover: "before-crew-arrives-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the plastic crates first",
    seoDescription: "Count the plastic crates, empty them, and keep cartons and contents off this note.",
    ogTitle: "Crates, not the cartons",
    ogDescription: "Empty plastic crates after the unpack."
  },
  {
    slug: "floor-lamp-taller-than-doorway-dubai",
    title: "A floor lamp taller than the doorway",
    excerpt: "Lift the shade if it comes off by hand, measure the stem against the open doorway, and leave the cord uncut.",
    publishedAt: "2026-11-11T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Measure the lamp against the opening",
    seoDescription: "Name the shade, the stem and the base, and write the doorway’s clear height beside the lamp.",
    ogTitle: "Shade, stem, and the gap",
    ogDescription: "One lamp, measured at the door."
  },
  {
    slug: "dehumidifier-removal-dubai",
    title: "A dehumidifier left in a closed room",
    excerpt: "Empty the tank, unplug the cord, and book the unit only once the shut room is open.",
    publishedAt: "2026-11-11T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Empty the tank before the unit leaves",
    seoDescription: "Empty the tank, unplug the cord, and name the shut room before the unit is booked.",
    ogTitle: "Tank empty, door open",
    ogDescription: "One unit, water out."
  },
  {
    slug: "lost-property-box-managed-building-dubai",
    title: "A lost-property box the building will not store",
    excerpt: "One sealed box leaves only when a written note says the building will not keep it.",
    publishedAt: "2026-11-10T05:00:05.000Z",
    cover: "estate-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "One box the building will not store",
    seoDescription: "Copy the building’s note, name who may send the box, and book that one box on its own.",
    ogTitle: "One box, and the writing",
    ogDescription: "The building’s note names the box."
  },
  {
    slug: "shredded-paper-out-of-furniture-load-dubai",
    title: "Keep shredded paper out of the furniture",
    excerpt: "Empty every pedestal, sack the shreds on their own, and do not book a desk that still holds paper.",
    publishedAt: "2026-11-10T05:00:00.000Z",
    cover: "office-furniture-cover",
    services: ["waste-removal"],
    areas: ["difc"],
    seoTitle: "Shredded paper stays out of the desks",
    seoDescription: "Pull shredded paper out of each pedestal, sack it on its own, and book the desks only once they are empty.",
    ogTitle: "Sacks out, drawers empty",
    ogDescription: "Paper leaves in its own sacks."
  },
  {
    slug: "drum-kit-removal-dubai",
    title: "A drum kit that will not fit the lift",
    excerpt: "Name every drum and stand, measure the rigid pieces, and say which one fails the lift.",
    publishedAt: "2026-11-09T05:00:05.000Z",
    cover: "bulky-item-tower-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare a drum kit for the lift",
    seoDescription: "List the drums and stands, measure each rigid piece, and say what will not fit the lift.",
    ogTitle: "The kit is several pieces",
    ogDescription: "Shells, stands and the lift opening."
  },
  {
    slug: "projector-and-screen-removal-dubai",
    title: "A projector and a pull-down screen",
    excerpt: "Unplug the loose projector, and name a pull-down or freestanding screen that is already free.",
    publishedAt: "2026-11-09T05:00:00.000Z",
    cover: "tv-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare a loose projector and screen",
    seoDescription: "Name the loose projector and the free screen, unplug what you can see, and leave ceiling and wall fixings alone.",
    ogTitle: "Two items, fixings still in place",
    ogDescription: "A loose projector and a free screen."
  },
  {
    slug: "keyboard-and-amplifier-removal-dubai",
    title: "A keyboard and a small amplifier",
    excerpt: "Unplug the musical keyboard and the small amplifier, and leave both cases closed.",
    publishedAt: "2026-11-08T05:00:05.000Z",
    cover: "what-we-take-cover",
    services: ["junk-removal"],
    seoTitle: "Prepare a keyboard and a small amp",
    seoDescription: "Name the musical keyboard and the small amplifier, unplug both, and keep the amp case closed.",
    ogTitle: "Two items, cases still closed",
    ogDescription: "One keyboard and one small amplifier."
  },
  {
    slug: "home-standing-desk-removal-dubai",
    title: "A standing desk in a home office",
    excerpt: "Clear the top, leave the lifting mechanism alone, and book one standing desk from a home.",
    publishedAt: "2026-11-08T05:00:00.000Z",
    cover: "office-furniture-cover",
    services: ["furniture-removal"],
    seoTitle: "Prepare one standing desk at home",
    seoDescription: "Clear the top, leave the mechanism closed, and book a single standing desk from a home.",
    ogTitle: "One desk in a home, not a floor",
    ogDescription: "Top clear, mechanism unopened."
  },
  {
    slug: "freestanding-kitchen-trolley-dubai",
    title: "A freestanding kitchen trolley on wheels",
    excerpt: "Empty the drawers, check the back for a fixing, and keep the cooker and the hood off the same line.",
    publishedAt: "2026-11-07T05:00:15.000Z",
    cover: "fridge-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "A kitchen trolley that is not fitted",
    seoDescription: "Empty the trolley, confirm it is not fixed, and book it only when it stands clear of the units.",
    ogTitle: "The trolley is loose furniture",
    ogDescription: "Empty it, then keep the cooker off the list."
  },
  {
    slug: "oversized-framed-picture-removal-dubai",
    title: "An oversized framed picture on the wall",
    excerpt: "Leave the glazing in the frame, photograph the fixing, and measure the moulding before the carry.",
    publishedAt: "2026-11-07T05:00:10.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Prepare an oversized framed picture",
    seoDescription: "Name the frame and the glazing, leave the wall fixing, and book the picture as one rigid piece.",
    ogTitle: "One frame, glazing still in it",
    ogDescription: "Measure the moulding, not the print."
  },
  {
    slug: "duvets-that-will-not-fit-a-chute-dubai",
    title: "Duvets and pillows that will not fit a chute",
    excerpt: "Open every bag, count the quilts and the pillows, and keep them off the mattress.",
    publishedAt: "2026-11-07T05:00:05.000Z",
    cover: "mattress-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Bedding that will not go down a chute",
    seoDescription: "Count the quilts and pillows, bag what you can lift, and book that soft load on its own.",
    ogTitle: "Count the bedding before you bag it",
    ogDescription: "Soft bags, kept off the mattress."
  },
  {
    slug: "polystyrene-after-appliance-delivery-dubai",
    title: "Polystyrene left after an appliance delivery",
    excerpt: "Bag the shaped inserts, keep them off the cardboard, and leave every shelf and hose with the machine.",
    publishedAt: "2026-11-07T05:00:00.000Z",
    cover: "before-crew-arrives-cover",
    services: ["junk-removal"],
    seoTitle: "Bag appliance foam before you book",
    seoDescription: "Bag the foam shapes and loose beads apart from the carton, and book only the bags you can see.",
    ogTitle: "The foam is not the appliance",
    ogDescription: "Shapes, beads and film, bagged apart."
  },
  {
    slug: "old-furniture-still-there-on-delivery-day-dubai",
    title: "Old furniture still there on delivery day",
    excerpt: "Clear the doorway before the new piece arrives. One route cannot hold both movements at once.",
    publishedAt: "2026-11-06T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Old furniture blocking a delivery",
    seoDescription: "Name the piece still in the room, and finish that visit before the new furniture is due.",
    ogTitle: "The old piece leaves first",
    ogDescription: "One doorway, then the delivery."
  },
  {
    slug: "home-printer-and-cables-dubai",
    title: "A home printer and a box of old cables",
    excerpt: "Empty the printer, bundle the spare leads, and keep ink and a memory stick out of the sack.",
    publishedAt: "2026-11-06T05:00:00.000Z",
    cover: "it-equipment-disposal-cover",
    services: ["e-waste-disposal"],
    seoTitle: "Prepare a home printer and cable box",
    seoDescription: "Empty the trays, sort the cable box, and book the printer only once both lists are visible.",
    ogTitle: "One printer and one cable box",
    ogDescription: "Two lists, photographed separately."
  },
  {
    slug: "show-flat-furniture-not-yours-dubai",
    title: "Show-flat furniture that is not yours to dump",
    excerpt: "Display stock stays until the supplier releases it. Book only the pieces that release names.",
    publishedAt: "2026-11-05T05:00:05.000Z",
    cover: "estate-clearance-cover",
    services: ["furniture-removal"],
    seoTitle: "Show-flat furniture you do not own",
    seoDescription: "Keep show-flat stock in place until a written release names the pieces you may send.",
    ogTitle: "Display stock needs a written release",
    ogDescription: "Name the pieces a written release allows."
  },
  {
    slug: "parking-bay-locker-clearance-dubai",
    title: "A parking-bay locker on a different level",
    excerpt: "Open the second key, walk the route from the bay, and book only the locker you can actually reach.",
    publishedAt: "2026-11-05T05:00:00.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: ["junk-removal"],
    areas: ["downtown-dubai"],
    seoTitle: "Parking-bay locker clearance Dubai",
    seoDescription: "Use the locker's own key and route, and book it only when you know which items may leave.",
    ogTitle: "The locker is a second door",
    ogDescription: "A second key and a second route."
  },
  {
    slug: "product-boxes-not-moving-boxes-dubai",
    title: "Product boxes, not boxes from a house move",
    excerpt: "Empty the cartons that held stock, keep goods still for sale out of the pile, and book only the packaging you are allowed to send.",
    publishedAt: "2026-11-04T05:00:05.000Z",
    cover: "warehouse-clearance-cover",
    services: ["junk-removal"],
    areas: ["al-quoz"],
    seoTitle: "Product boxes versus moving boxes",
    seoDescription: "Separate empty stock cartons from a house move and book only the packaging you may send.",
    ogTitle: "Stock cartons are not a house move",
    ogDescription: "Name the empty packaging and leave the goods in place."
  },
  {
    slug: "plumbed-water-dispenser-removal-dubai",
    title: "Plumbed water dispenser: do not cut the pipe",
    excerpt: "Shut the drinking-water supply, empty the reservoir, and book the cabinet only after it stands clear of the wall.",
    publishedAt: "2026-11-04T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Plumbed water dispenser removal Dubai",
    seoDescription: "Isolate the supply, empty the reservoir, and book the cooler only after the pipe is capped.",
    ogTitle: "Cap the cooler pipe before it moves",
    ogDescription: "Empty the reservoir and leave the supply capped."
  },
  {
    slug: "bolt-together-shelving-removal-dubai",
    title: "Bolt-together metal shelving before it tips",
    excerpt: "Empty the rack from the top, identify anchors and braces, measure the complete frame, and agree whether it travels whole or as labelled parts.",
    publishedAt: "2026-11-03T05:00:05.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Bolt-together metal shelving removal Dubai",
    seoDescription: "Empty a bolt-together rack safely, identify anchors and braces, and plan whole-frame collection or controlled dismantling.",
    ogTitle: "Empty the metal rack before touching its bolts",
    ogDescription: "Show the frame, fixings and route before dismantling begins."
  },
  {
    slug: "glass-display-cabinet-removal-dubai",
    title: "Glass display cabinet: shelves out first",
    excerpt: "Empty the cabinet, count every glass panel, remove loose shelves, secure the doors, and measure the rigid frame against the complete route.",
    publishedAt: "2026-11-03T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Glass display cabinet removal Dubai",
    seoDescription: "Prepare a glass display cabinet for removal by emptying it, removing loose shelves and measuring its rigid frame and route.",
    ogTitle: "Glass shelves out before the cabinet moves",
    ogDescription: "Count loose and fixed glass, show damage and measure the route."
  },
  {
    slug: "short-let-furnished-flat-clearance-dubai",
    title: "A short-let manager clearing one furnished flat",
    excerpt: "Separate landlord stock from the furniture you are replacing, name the one unit, and book the pieces that have to leave before the date you were given.",
    publishedAt: "2026-11-02T05:00:05.000Z",
    cover: "old-sofa-delivery-cover",
    services: ["furniture-removal"],
    areas: ["jbr"],
    seoTitle: "Short-let manager clearing a furnished flat",
    seoDescription: "Separate landlord stock from the furniture you are replacing in one flat.",
    ogTitle: "One furnished flat, one removal list",
    ogDescription: "Keep landlord stock off the list and name the unit."
  },
  {
    slug: "flatmate-left-furniture-dubai",
    title: "A flatmate left furniture and moved out",
    excerpt: "Name each piece the person left, keep the rooms you still use out of the load, and book only the items you are allowed to send.",
    publishedAt: "2026-11-02T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Flatmate left furniture behind",
    seoDescription: "Name the pieces a flatmate left and book only what you may send.",
    ogTitle: "Furniture a flatmate left behind",
    ogDescription: "Confirm who owns each piece before it joins the load."
  },
  {
    slug: "bulky-pickup-after-handover-dubai",
    title: "When the bulky pickup is after handover",
    excerpt: "Put the key-return date next to the municipal confirmation. If the window is later, book the items that must be gone while you can still open the door.",
    publishedAt: "2026-11-01T05:00:05.000Z",
    cover: "landlord-inspection-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "Bulky pickup after key handover",
    seoDescription: "Compare the key-return date with the confirmed municipal window before the items have to be gone.",
    ogTitle: "Keys due before the municipal window",
    ogDescription: "Use the free bulky service only if you can still open the door for it."
  },
  {
    slug: "wet-cardboard-after-a-leak-dubai",
    title: "Wet cardboard a recycling pickup may refuse",
    excerpt: "Keep soaked board off the dry stack and name the drip. Ask what that route will take, then book the wet pile with the other junk once the sheets are waste.",
    publishedAt: "2026-11-01T05:00:00.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: ["junk-removal"],
    seoTitle: "Wet cardboard after a leak",
    seoDescription: "Separate soaked board from the dry stack and book the wet pile with the other junk.",
    ogTitle: "Soaked cardboard is not a dry recycling stack",
    ogDescription: "Split the wet sheets off the dry board before you ask for a collection."
  },
  {
    slug: "shipping-cartons-filling-a-flat-dubai",
    title: "Shipping cartons filling a flat after deliveries",
    excerpt: "Separate boxes that still hold something you are keeping, then book the empty ones with the other junk once they block the rooms you use.",
    publishedAt: "2026-10-31T05:00:05.000Z",
    updatedAt: "2026-11-01T05:00:00.000Z",
    cover: "before-crew-arrives-cover",
    services: ["junk-removal"],
    seoTitle: "Shipping cartons filling a flat",
    seoDescription: "Name each delivery pile, keep packed goods separate, and book the empty cartons with the other junk.",
    ogTitle: "Delivery cartons filling a lived-in flat",
    ogDescription: "Keep full boxes separate and book the empty ones with the junk."
  },
  {
    slug: "walk-up-stairs-no-lift-dubai",
    title: "Walk-up stairs when there is no service lift",
    excerpt: "Photograph the landings and turns, name the floor, and send the building's answer on the goods lift with the load.",
    publishedAt: "2026-10-31T05:00:00.000Z",
    cover: "weekend-junk-removal-cover",
    services: ["junk-removal"],
    areas: ["al-barsha"],
    seoTitle: "Walk-up stairs with no service lift",
    seoDescription: "Photograph each landing and turn, then book a stair carry where the building has no service lift.",
    ogTitle: "No service lift: plan the stair carry",
    ogDescription: "Show the landings, the turns and the largest piece before you book."
  },
  {
    slug: "bbq-grill-disposal-dubai",
    title: "BBQ grill disposal in Dubai: separate the fuel",
    excerpt: "Identify the grill, detach and retain every gas cylinder, empty cold ash and grease, release fixed connections, and measure the patio-to-vehicle route.",
    publishedAt: "2026-10-30T05:00:05.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["garden-waste-removal"],
    seoTitle: "BBQ grill disposal Dubai: separate the fuel",
    seoDescription: "Prepare a BBQ grill, smoker or patio heater for disposal: detach gas cylinders, empty residue, release fixed work and measure the route.",
    ogTitle: "BBQ grill disposal: separate every fuel source",
    ogDescription: "Detach the cylinder, empty the grill and prove the route before collection."
  },
  {
    slug: "trampoline-removal-dubai",
    title: "Trampoline removal in Dubai: fixings and route",
    excerpt: "Photograph the complete structure, confirm permission, identify every anchor, and measure the largest rigid section before on-site dismantling begins.",
    publishedAt: "2026-10-30T05:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: ["garden-waste-removal"],
    seoTitle: "Trampoline removal Dubai: fixings and route",
    seoDescription: "Prepare a trampoline or outdoor play set for removal: confirm ownership, show anchors, plan dismantling and measure the garden-to-vehicle route.",
    ogTitle: "Trampoline removal: show every fixing",
    ogDescription: "Confirm permission, photograph anchors and measure the route before dismantling."
  },
  {
    slug: "clear-apartment-before-selling-dubai",
    title: "Clear apartment before selling in Dubai: set the date",
    excerpt: "Mark what leaves, what stays and what is on hold, then book building access so collection finishes before the apartment has to be ready.",
    publishedAt: "2026-10-29T05:00:05.000Z",
    cover: "empty-room-before-handover",
    services: ["house-clearance"],
    seoTitle: "Clear apartment before selling in Dubai",
    seoDescription: "Mark what leaves and what stays, then book building access before the apartment must be ready.",
    ogTitle: "Clear an apartment before selling in Dubai",
    ogDescription: "Set the date, mark the inventory and book access before viewings."
  },
  {
    slug: "media-wall-unit-removal-dubai",
    title: "Media wall unit removal in Dubai: check the fixings",
    excerpt: "Name the console or wall unit, separate the television and cables, confirm who owns a wall fixing, and measure the largest rigid section before you ask for collection.",
    publishedAt: "2026-10-29T05:00:00.000Z",
    cover: "tv-disposal-cover",
    services: ["furniture-removal"],
    seoTitle: "Media wall unit removal Dubai: fixings guide",
    seoDescription: "Separate a loose TV console from a wall-fixed unit, then measure the largest section.",
    ogTitle: "Media wall unit removal: check the fixings",
    ogDescription: "Name the unit, separate the screen and measure the largest rigid section."
  },
  {
    slug: "bicycle-removal-dubai",
    title: "Bicycle removal in Dubai: locks, size and route",
    excerpt: "Count each bike, open the lock or show that it is still shut, and measure the handlebars against the door, lift or gate.",
    publishedAt: "2026-10-28T05:00:05.000Z",
    cover: "garage-clearance-dubai-cover",
    services: ["junk-removal"],
    seoTitle: "Bicycle removal Dubai: locks, size and route",
    seoDescription: "List each bicycle, deal with the lock, ask about a motor battery, and measure the handlebars.",
    ogTitle: "Bicycle removal in Dubai: locks and the route",
    ogDescription: "Name each bike, deal with the lock and measure the handlebars."
  },
  {
    slug: "cooker-hood-removal-dubai",
    title: "Cooker hood removal in Dubai: release it safely",
    excerpt: "Photograph the canopy or cupboard unit, confirm who owns it, and separate the cable and duct from the oven before you book collection.",
    publishedAt: "2026-10-28T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: ["appliance-disposal"],
    seoTitle: "Cooker hood removal Dubai: release it safely",
    seoDescription: "Identify the hood, isolate a simple plug, leave building ducts alone, and measure the canopy.",
    ogTitle: "Cooker hood removal: release it before collection",
    ogDescription: "Name the hood, separate power and duct, and measure the canopy."
  },
  {
    slug: "downsizing-clearance-dubai",
    title: "Downsizing in Dubai: Clear for a Smaller Home Without Guesswork",
    excerpt: "Measure the smaller home first, inventory every possession, separate moving and removal lists, and work backwards from the final property deadline.",
    publishedAt: "2026-10-27T05:00:10.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: ["house-clearance"],
    seoTitle: "Downsizing in Dubai: Smaller-Home Clearance Plan",
    seoDescription: "Plan a Dubai downsizing clearance: measure the new home, decide what moves, confirm recipient transfers, separate movers from removal and control access.",
    ogTitle: "Downsizing in Dubai: Plan for the Home You Will Have",
    ogDescription: "Measure capacity, separate every destination and clear only the final approved load."
  },
  {
    slug: "decluttering-service-or-junk-removal-dubai",
    title: "Decluttering Service or Junk Removal? Choose the Right Help",
    excerpt: "An organiser helps you decide what stays; a junk removal crew takes away the final outgoing load. Use the right service at the right stage.",
    publishedAt: "2026-10-27T05:00:05.000Z",
    cover: "estate-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "Decluttering Service vs Junk Removal in Dubai",
    seoDescription: "Compare a Dubai decluttering service with junk removal: who helps make decisions, who carries the outgoing load, and when you need both in sequence.",
    ogTitle: "Decluttering Service or Junk Removal?",
    ogDescription: "Choose decision support first and physical removal after the outgoing load is final."
  },
  {
    slug: "treadmill-removal-dubai",
    title: "Treadmill Removal in Dubai: Prepare the Machine and the Route",
    excerpt: "Identify the treadmill, secure the deck and loose parts, measure its largest rigid section, and prove the complete route to the collection vehicle.",
    publishedAt: "2026-10-27T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Treadmill Removal Dubai: Machine and Route Guide",
    seoDescription: "Prepare a household treadmill for removal in Dubai: identify the model, secure loose parts, measure the rigid frame and check doors, lifts and loading access.",
    ogTitle: "Treadmill Removal: Prepare the Machine and Route",
    ogDescription: "Identify the exact machine and measure every restriction before it moves."
  },
  {
    slug: "downsizing-clearance-dubai",
    title: "Downsizing in Dubai: Clear for a Smaller Home Without Guesswork",
    excerpt: "Measure the smaller home first, inventory every possession, separate moving and removal lists, and work backwards from the final property deadline.",
    publishedAt: "2026-10-27T05:00:10.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: ["house-clearance"],
    seoTitle: "Downsizing in Dubai: Smaller-Home Clearance Plan",
    seoDescription: "Plan a Dubai downsizing clearance: measure the new home, decide what moves, confirm recipient transfers, separate movers from removal and control access.",
    ogTitle: "Downsizing in Dubai: Plan for the Home You Will Have",
    ogDescription: "Measure capacity, separate every destination and clear only the final approved load."
  },
  {
    slug: "decluttering-service-or-junk-removal-dubai",
    title: "Decluttering Service or Junk Removal? Choose the Right Help",
    excerpt: "An organiser helps you decide what stays; a junk removal crew takes away the final outgoing load. Use the right service at the right stage.",
    publishedAt: "2026-10-27T05:00:05.000Z",
    cover: "estate-clearance-cover",
    services: ["junk-removal"],
    seoTitle: "Decluttering Service vs Junk Removal in Dubai",
    seoDescription: "Compare a Dubai decluttering service with junk removal: who helps make decisions, who carries the outgoing load, and when you need both in sequence.",
    ogTitle: "Decluttering Service or Junk Removal?",
    ogDescription: "Choose decision support first and physical removal after the outgoing load is final."
  },
  {
    slug: "treadmill-removal-dubai",
    title: "Treadmill Removal in Dubai: Prepare the Machine and the Route",
    excerpt: "Identify the treadmill, secure the deck and loose parts, measure its largest rigid section, and prove the complete route to the collection vehicle.",
    publishedAt: "2026-10-27T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: ["junk-removal"],
    seoTitle: "Treadmill Removal Dubai: Machine and Route Guide",
    seoDescription: "Prepare a household treadmill for removal in Dubai: identify the model, secure loose parts, measure the rigid frame and check doors, lifts and loading access.",
    ogTitle: "Treadmill Removal: Prepare the Machine and Route",
    ogDescription: "Identify the exact machine and measure every restriction before it moves."
  },
  {
    slug: "old-appliance-removal-dubai",
    title: "Old Appliance Removal: Release Every Unit Before Collection",
    excerpt: "List every appliance, confirm ownership, assign disconnection, empty and drain each unit, then coordinate one clear route with replacement deliveries.",
    publishedAt: "2026-10-25T05:00:10.000Z",
    cover: "fridge-disposal-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Old Appliance Removal Dubai: Multi-Appliance Plan",
    seoDescription: "Plan old-appliance removal in Dubai: confirm ownership, assign safe disconnection, empty and drain every unit, measure routes and coordinate delivery."
  },
  {
    slug: "next-day-junk-removal-dubai",
    title: "Next-Day Junk Removal: Use Tonight to Make Tomorrow Work",
    excerpt: "Confirm the date and deadline, freeze the load, secure building access, prepare awkward items, and give collection a clear window before tomorrow arrives.",
    publishedAt: "2026-10-25T05:00:05.000Z",
    cover: "before-crew-arrives-cover",
    services: [
      "same-day-junk-removal"
    ],
    seoTitle: "Next-Day Junk Removal Dubai: Overnight Checklist",
    seoDescription: "Prepare next-day junk removal in Dubai: confirm availability, freeze the load, secure access, ready appliances and protect the handover deadline."
  },
  {
    slug: "bulky-item-pickup-dubai",
    title: "Bulky-Item Pickup: Show the Object and the Whole Route",
    excerpt: "Name every large item, show its condition, measure the largest rigid part, photograph each route restriction, and confirm the building loading window.",
    publishedAt: "2026-10-25T05:00:00.000Z",
    cover: "old-furniture-disposal-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Bulky Item Pickup Dubai: Photo and Route Checklist",
    seoDescription: "Prepare a bulky-item pickup in Dubai with a complete inventory, useful photos, dimensions, route checks, building approval and loading access."
  },
  {
    slug: "office-waste-collection-dubai",
    title: "Office Waste Collection: Define the One-Off Load First",
    excerpt: "Separate a one-off office clearance from routine waste, freeze assets and data decisions, sort the finished load, and confirm the building route before collection.",
    publishedAt: "2026-10-24T05:00:10.000Z",
    cover: "office-furniture-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Office Waste Collection Dubai: Plan a One-Off Load",
    seoDescription: "Plan one-off office waste collection in Dubai: define the load, freeze assets, isolate records and IT, sort materials and confirm building access."
  },
  {
    slug: "apartment-furniture-removal-dubai",
    title: "Apartment Furniture Removal: Build One Lift-Ready Plan",
    excerpt: "Inventory every outgoing piece, settle ownership, dismantle only where needed, measure the largest component, and reserve one clear building route.",
    publishedAt: "2026-10-24T05:00:05.000Z",
    cover: "bulky-item-tower-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Apartment Furniture Removal Dubai: Lift-Ready Plan",
    seoDescription: "Plan apartment furniture removal in Dubai: inventory every piece, confirm ownership, measure the largest component and reserve the lift and loading route."
  },
  {
    slug: "l-shaped-sofa-removal-dubai",
    title: "L-Shaped Sofa Removal: Map Every Section and Turn",
    excerpt: "Identify every sofa module, find the intended connections, measure the largest rigid section, and test it against every doorway, turn, lift and loading point.",
    publishedAt: "2026-10-24T05:00:00.000Z",
    cover: "sofa-doorway-cover",
    services: [
      "sofa-removal"
    ],
    seoTitle: "L-Shaped Sofa Removal Dubai: Section and Route Plan",
    seoDescription: "Prepare an L-shaped sofa for removal in Dubai: identify modules and connections, measure the largest section and test every turn, lift and doorway."
  },
  {
    slug: "retail-fit-out-waste-removal-dubai",
    title: "Retail Fit-Out Waste Removal: Release, Sort and Stage Every Load",
    excerpt: "Freeze assets and stock, release fixed items through the right trades, separate each material group, and schedule collection around confirmed building access.",
    publishedAt: "2026-10-23T05:00:10.000Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Retail Fit-Out Waste Removal Dubai: Project Plan",
    seoDescription: "Plan retail fit-out waste removal in Dubai: control assets, release fixed items, sort materials, confirm access and sign off every collection phase."
  },
  {
    slug: "bedroom-furniture-removal-dubai",
    title: "Bedroom Furniture Removal: Inventory the Whole Room First",
    excerpt: "Settle ownership, empty every storage space, list the bed and mattress separately, protect mirrors, and measure the largest component against the full route.",
    publishedAt: "2026-10-23T05:00:05.000Z",
    cover: "wardrobe-removal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Bedroom Furniture Removal Dubai: Room-by-Room Plan",
    seoDescription: "Prepare bedroom furniture for removal in Dubai: confirm ownership, empty storage, separate beds and mattresses, protect glass and measure the route."
  },
  {
    slug: "villa-garden-waste-removal-dubai",
    title: "Villa Garden Waste Removal: Map Every Zone and Material",
    excerpt: "Finish the garden work, inventory every outdoor zone, separate cuttings from soil and furniture, count the load, and trace each route to the vehicle.",
    publishedAt: "2026-10-23T05:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Villa Garden Waste Removal Dubai: Map the Full Load",
    seoDescription: "Plan villa garden waste removal in Dubai: map every zone, separate green waste, soil and furniture, count the load and confirm the vehicle route."
  },
  {
    slug: "property-clearance-dubai",
    title: "Property Clearance: Confirm Authority Before Anything Leaves",
    excerpt: "Confirm who can approve the work, inspect and photograph the contents, hold uncertain items, arrange access and quote the whole property before the crew arrives.",
    publishedAt: "2026-10-22T05:00:10.000Z",
    updatedAt: "2026-11-02T05:00:00.000Z",
    cover: "empty-room-before-handover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Property Clearance Dubai: Authority and Access Plan",
    seoDescription: "Plan a Dubai property clearance for an owner, agent or landlord: confirm authority, record contents, protect uncertain items, arrange access and quote the full scope."
  },
  {
    slug: "office-desk-removal-dubai",
    title: "Office Desk Removal: Clear Drawers, Cables and Ownership First",
    excerpt: "Inventory every desk, empty drawers and lockers, separate screens and cables, check fixed or modular parts, and measure the route before removal.",
    publishedAt: "2026-10-22T05:00:05.000Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Office Desk Removal Dubai: Prepare Every Workstation",
    seoDescription: "Prepare office desks for removal in Dubai: inventory workstations, clear drawers, separate IT and cables, check fixed units and plan the building route."
  },
  {
    slug: "hedge-trimming-waste-removal-dubai",
    title: "Hedge Trimming Waste Removal: Separate Stems, Leaves and Sharp Cuttings",
    excerpt: "Separate cutting from collection, split soft leaves from woody and thorny stems, count the finished bags and bundles, and show the full route to the vehicle.",
    publishedAt: "2026-10-22T05:00:00.000Z",
    cover: "cut-palm-fronds-on-the-ground",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Hedge Trimming Waste Removal Dubai: Prepare the Load",
    seoDescription: "Prepare hedge trimmings for collection in Dubai: separate stems from leaves, control sharp cuttings, count the finished load and plan the route."
  },
  {
    slug: "school-office-clearance-dubai",
    title: "School Office Clearance: Freeze Assets Before the Closure Window",
    excerpt: "Approve the unwanted inventory, isolate records and IT, protect school access, and clear each office against a controlled asset list during the confirmed window.",
    publishedAt: "2026-10-21T05:00:10.000Z",
    cover: "office-furniture-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "School Office Clearance Dubai: Asset and Access Plan",
    seoDescription: "Plan a Dubai school-office clearance by controlling assets, records, IT, fixed items, site access and room-by-room sign-off during a closure window."
  },
  {
    slug: "studio-apartment-clearance-dubai",
    title: "Studio Apartment Clearance: Make Every Item Decision First",
    excerpt: "Protect personal and landlord property, inventory the whole studio, prepare large items and appliances, and reserve one clear route through the building.",
    publishedAt: "2026-10-21T05:00:05.000Z",
    cover: "before-crew-arrives-cover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Studio Apartment Clearance Dubai: A One-Room Plan",
    seoDescription: "Plan a Dubai studio-apartment clearance with ownership checks, a complete inventory, appliance preparation, building access and handover sequencing."
  },
  {
    slug: "grass-clippings-disposal-dubai",
    title: "Grass Clippings Disposal: Count the Finished Bags, Not the Lawn",
    excerpt: "Separate mowing from collection, disclose wet clippings, keep soil and chemicals out, and quote the finished bags with the full garden-to-vehicle route.",
    publishedAt: "2026-10-21T05:00:00.000Z",
    cover: "cut-palm-fronds-on-the-ground",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Grass Clippings Disposal Dubai: Prepare the Load",
    seoDescription: "Prepare grass clippings for collection in Dubai: count the finished bags, disclose moisture, separate mixed materials and show the route to the vehicle."
  },
  {
    slug: "office-relocation-junk-removal-dubai",
    title: "Office Relocation Junk Removal: Keep the Move and Clearance Separate",
    excerpt: "Approve the unwanted load separately from relocation stock, protect data and leased assets, and schedule removal around movers, technicians and building access.",
    publishedAt: "2026-10-20T05:00:10.000Z",
    cover: "office-furniture-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Office Relocation Junk Removal Dubai: Clearance Plan",
    seoDescription: "Plan junk removal during a Dubai office relocation by separating move stock, assets, data, furniture and specialist items before the handover window."
  },
  {
    slug: "villa-storage-clearance-dubai",
    title: "Villa Storage Clearance: Inventory Every Store Before Loading",
    excerpt: "Map every storage zone, settle ownership, isolate personal and specialist items, and clear the villa in a sequence that keeps retained belongings protected.",
    publishedAt: "2026-10-20T05:00:05.000Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Villa Storage Clearance Dubai: A Zone-by-Zone Plan",
    seoDescription: "Plan a Dubai villa storage clearance by mapping every store, confirming ownership, sorting specialist materials and controlling the route zone by zone."
  },
  {
    slug: "tree-branch-removal-dubai",
    title: "Tree Branch Removal: Quote the Cut Load, Not the Tree",
    excerpt: "Separate cutting from collection, measure the longest pieces, keep soil and chemicals apart, and confirm the complete route from the garden to the vehicle.",
    publishedAt: "2026-10-20T05:00:00.000Z",
    cover: "cut-palm-fronds-on-the-ground",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Tree Branch Removal Dubai: Prepare the Cut Load",
    seoDescription: "Prepare cut branches for removal in Dubai: separate tree work from collection, describe the finished load, control sharp pieces and plan the route."
  },
  {
    slug: "restaurant-equipment-removal-dubai",
    title: "Restaurant Equipment Removal: Disconnect, Empty and Plan the Loading Route",
    excerpt: "Settle ownership, food and utility responsibilities before equipment moves, then inventory every appliance and align technical disconnection with the loading window.",
    publishedAt: "2026-10-19T05:00:10.000Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Restaurant Equipment Removal Dubai: A Clearance Plan",
    seoDescription: "Plan restaurant equipment removal in Dubai: verify ownership, empty stock and liquids, arrange safe disconnection, measure the route and coordinate loading."
  },
  {
    slug: "majlis-clearance-dubai",
    title: "Majlis Clearance: Protect Personal Items and Plan Every Large Piece",
    excerpt: "Confirm ownership, protect significant belongings, inventory seating, rugs, tables and electronics, and measure the complete route before the majlis is cleared.",
    publishedAt: "2026-10-19T05:00:05.000Z",
    cover: "villa-handover-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Majlis Clearance Dubai: Inventory, Ownership and Access",
    seoDescription: "Plan a Dubai majlis clearance by confirming ownership, protecting personal items, inventorying seating and rugs, and measuring the route for large pieces."
  },
  {
    slug: "landscaping-waste-removal-dubai",
    title: "Landscaping Waste Removal: Sort the Finished Load Before Collection",
    excerpt: "Separate cut greenery, branches, soil, pots, hardware and chemicals, then count the finished groups and confirm how they travel from the garden to the vehicle.",
    publishedAt: "2026-10-19T05:00:00.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Landscaping Waste Removal Dubai: Sort and Plan the Load",
    seoDescription: "Plan landscaping waste removal in Dubai by separating branches, greenery, soil, pots and hardware, controlling access and describing the finished load."
  },
  {
    slug: "shop-clearance-dubai",
    title: "Closing or Refitting a Shop? Plan the Clearance by Asset and Access",
    excerpt: "Separate stock, landlord fixtures, business assets, electronics and approved disposal before the last trading day, then align the work with the building's access window.",
    publishedAt: "2026-10-18T05:00:10.000Z",
    updatedAt: "2026-10-19T05:00:20.000Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Shop Clearance Dubai: Stock, Fixtures and Access Plan",
    seoDescription: "Plan a Dubai shop clearance by separating stock, assets, data-bearing equipment and fixed fit-out, then confirming mall access, loading and handover timing."
  },
  {
    slug: "maids-room-clearance-dubai",
    title: "Clearing a Maid's Room: Consent, Ownership and a Complete Inventory",
    excerpt: "Protect personal belongings first, confirm what belongs to the occupant or property, inventory furniture and appliances, and include the room in the wider clearance plan.",
    publishedAt: "2026-10-18T05:00:05.000Z",
    cover: "villa-handover-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Maid's Room Clearance Dubai: Ownership and Inventory Guide",
    seoDescription: "Plan a maid's-room clearance in Dubai with consent, ownership checks, a complete inventory, furniture and appliance preparation, access and handover timing."
  },
  {
    slug: "furniture-dismantling-dubai",
    title: "Should You Dismantle Furniture Before Collection?",
    excerpt: "Inspect the construction, measure the largest parts and agree who dismantles before removing screws. Disposal and reuse need different preparation.",
    publishedAt: "2026-10-18T05:00:00.000Z",
    cover: "flatpack-furniture-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Furniture Dismantling Dubai: What to Check Before Collection",
    seoDescription: "When to dismantle furniture before collection in Dubai: check ownership, construction, damage, route dimensions, loose parts and the provider's scope."
  },
  {
    slug: "dishwasher-removal-dubai",
    title: "Dishwasher Removal: Disconnect, Drain and Protect the Kitchen",
    excerpt: "Identify every connection before the machine moves. Isolate the power and water, control retained drain water, release cabinet fixings and plan the route out.",
    publishedAt: "2026-10-17T05:00:10.000Z",
    cover: "laundry-room-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Dishwasher Removal Dubai: Disconnect, Drain and Collect",
    seoDescription: "How to remove an old dishwasher in Dubai: confirm ownership, arrange safe disconnection, manage retained water, release cabinet fixings and book collection."
  },
  {
    slug: "oven-removal-dubai",
    title: "Old Oven to Remove? Separate Disconnection From Collection",
    excerpt: "Built-in, freestanding, electric and gas ovens need different preparation. Confirm ownership, arrange the right disconnection and show the route before collection.",
    publishedAt: "2026-10-17T05:00:05.000Z",
    cover: "before-crew-arrives-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Oven Removal Dubai: Built-In, Electric and Gas Cookers",
    seoDescription: "How to remove an old oven in Dubai: identify built-in, electric or gas connections, arrange safe disconnection, clear the route and choose collection."
  },
  {
    slug: "freezer-disposal-dubai",
    title: "Freezer Disposal: Empty, Defrost, Dry, Then Collect",
    excerpt: "Plan the food first, allow time for all the ice to melt, contain the water and show the collector whether the freezer is upright, chest or built in.",
    publishedAt: "2026-10-17T05:00:00.000Z",
    cover: "fridge-disposal-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Freezer Disposal Dubai: Empty, Defrost, Then Collect",
    seoDescription: "How to dispose of a freezer in Dubai: plan the food, defrost and dry it, check water connections, measure the route and choose a collection option."
  },
  {
    slug: "armchair-removal-dubai",
    title: "Wingback, Recliner or Swivel? Getting an Old Armchair Out",
    excerpt: "An armchair's arms, back and any recliner mechanism decide how it leaves. Close and unplug it, measure its widest point and choose a route before you book a collection.",
    publishedAt: "2026-10-16T05:00:10.000Z",
    cover: "before-crew-arrives-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Armchair Removal Dubai: Recliners and Wingbacks",
    seoDescription: "How to remove an old armchair in Dubai: close and unplug recliners, measure the widest point, check reuse realistically and choose a collection route."
  },
  {
    slug: "dining-table-removal-dubai",
    title: "Glass, Stone or Wood? How a Dining Table Leaves the Apartment",
    excerpt: "The top decides the job: wood can be unbolted, glass lifts off a frame and stone needs careful support. Count the chairs, measure the longest piece and pick a route.",
    publishedAt: "2026-10-16T05:00:05.000Z",
    cover: "old-furniture-disposal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Dining Table Removal Dubai: Glass, Marble, Wood",
    seoDescription: "How to remove an old dining table in Dubai: handle glass and stone tops, extension leaves and chairs, measure the route and choose a collection route."
  },
  {
    slug: "dryer-disposal-dubai",
    title: "Getting Rid of a Tumble Dryer: Unplug, Empty, Unstack, Collect",
    excerpt: "Check the dryer is yours to remove, empty any water, deal with the vent hose or stacking kit, then send photos of the machine and the route out of the laundry space.",
    publishedAt: "2026-10-16T05:00:00.000Z",
    cover: "laundry-room-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Dryer Disposal Dubai: Vented, Condenser and Stacked Dryers",
    seoDescription: "How to dispose of an old tumble dryer in Dubai: check ownership, empty the water tank, handle vent hoses and stacked units, and choose a collection route."
  },
  {
    slug: "water-heater-removal-dubai",
    title: "Taking Out an Old Water Heater: Ownership, Draining and Collection",
    excerpt: "Confirm the heater is yours to remove, have a qualified technician disconnect and drain it, then book collection with photos of the unit and the route out.",
    publishedAt: "2026-10-15T19:36:05.444Z",
    updatedAt: "2026-10-15T19:36:05.447Z",
    cover: "laundry-room-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "Water Heater Removal Dubai: Drain, Then Collect",
    seoDescription: "How to remove an old water heater in Dubai: check landlord ownership, arrange disconnection and draining, plan the route out and choose a disposal route."
  },
  {
    slug: "sofa-bed-removal-dubai",
    title: "Sofa Bed Removal in Dubai: Secure the Mechanism Before It Moves",
    excerpt: "A sofa bed hides a heavy folding frame. Identify the type, strap the mechanism shut, check inside for lost items and measure it closed before asking for collection.",
    publishedAt: "2026-10-15T19:36:01.628Z",
    updatedAt: "2026-10-15T19:36:01.631Z",
    cover: "old-sofa-delivery-cover",
    services: [
      "sofa-removal"
    ],
    seoTitle: "Sofa Bed Removal Dubai: Secure the Mechanism",
    seoDescription: "How to remove a sofa bed in Dubai: secure the pull-out mechanism, decide on the mattress, measure it closed, choose a route and plan lift or stair access."
  },
  {
    slug: "carpet-disposal-dubai",
    title: "Old Carpet or Rug to Clear? Roll It, Check It, Then Book the Route",
    excerpt: "A loose rug can be rolled and collected; a fitted carpet has to be lifted first. Check who owns it, its condition and whether the roll fits your lift before booking.",
    publishedAt: "2026-10-15T19:35:57.275Z",
    updatedAt: "2026-10-15T19:35:57.296Z",
    cover: "before-crew-arrives-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Carpet Disposal Dubai: Rugs, Fitted Carpet, Underlay",
    seoDescription: "How to dispose of an old carpet or rug in Dubai: roll and tie it, handle fitted carpet, underlay and gripper strips, and check the lift route before collection."
  },
  {
    slug: "broken-furniture-disposal-dubai",
    title: "Broken Furniture in Dubai: When It Can't Be Reused, Plan the Removal",
    excerpt: "Snapped frames, swollen board and cracked glass rule out reuse. Make the piece safe, keep it indoors, describe the damage honestly and book a route that can carry it.",
    publishedAt: "2026-10-13T20:56:22.563Z",
    updatedAt: "2026-10-13T20:56:22.568Z",
    cover: "old-furniture-disposal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Broken Furniture Disposal Dubai: Safe Handling and Removal",
    seoDescription: "How to dispose of broken furniture in Dubai: when damage rules out reuse, making unsafe pieces safe, keeping it away from the bins, and what to send for a quote."
  },
  {
    slug: "townhouse-clearance-dubai",
    title: "Townhouse Clearance: Start at the Top Floor, Plan Around the Stairs",
    excerpt: "Clear a townhouse from the top floor down: measure the stair turns, find space to stage items, separate special materials and send photos of every level.",
    publishedAt: "2026-10-13T20:56:19.165Z",
    updatedAt: "2026-10-13T20:56:19.170Z",
    cover: "gated-community-clearance-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Townhouse Clearance Dubai: Plan Floor by Floor",
    seoDescription: "How to clear a Dubai townhouse: work top-down, measure the staircase, stage items without blocking neighbours, and choose house or villa clearance scope."
  },
  {
    slug: "bed-frame-disposal-dubai",
    title: "Old Bed Frame to Get Rid Of? Strip It Down or Take It Whole",
    excerpt: "A bed frame usually leaves in parts: rails, slats, headboard and fixings. Identify the type, check it against the doorway and choose a route before the new bed arrives.",
    publishedAt: "2026-10-13T20:56:15.798Z",
    updatedAt: "2026-10-13T20:56:15.803Z",
    cover: "flatpack-furniture-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Bed Frame Disposal Dubai: Divans and Storage Beds",
    seoDescription: "How to get rid of an old bed frame in Dubai: identify divans, storage and metal frames, measure the route, choose a disposal route and plan tower or villa access."
  },
  {
    slug: "packing-material-disposal-dubai",
    title: "Packing Material After a Move: Sort It Before You Book a Pickup",
    excerpt: "Flattened, dry cartons can follow your building's recycling route; foam, film, wet cardboard and crates need separating, and a full room of boxes is a collection job.",
    publishedAt: "2026-10-12T20:56:12.425Z",
    updatedAt: "2026-11-01T05:00:00.000Z",
    cover: "leaving-dubai-checklist-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Packing Material Disposal Dubai: Moving Boxes and Cardboard",
    seoDescription: "How to dispose of packing material after a move in Dubai: sort cardboard, foam and crates, use the building route, and book cardboard removal for large piles."
  },
  {
    slug: "childrens-room-clearance-dubai",
    title: "Clearing a Child's Room in Dubai: Keepsakes First, Furniture Second",
    excerpt: "Sort keepsakes and devices before anything goes, check cots and bunk beds before offering them on, then photograph the whole room and route for one accurate collection quote.",
    publishedAt: "2026-10-12T20:56:08.577Z",
    updatedAt: "2026-10-12T20:56:08.582Z",
    cover: "estate-clearance-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Children's Room Clearance Dubai: Cots, Bunk Beds and Toys",
    seoDescription: "How to clear a child's room in Dubai: separate keepsakes, judge cots and bunks for reuse, sort toys and batteries safely, and plan the tower or villa route."
  },
  {
    slug: "balcony-clearance-dubai",
    title: "Balcony Clearance in Dubai: What Leaves, What Stays, How It Gets Out",
    excerpt: "Sort furniture, pots, packaging and hazardous items into separate groups, check what belongs to the property, and plan the indoor and building route before booking a pickup.",
    publishedAt: "2026-10-12T20:56:05.047Z",
    updatedAt: "2026-10-12T20:56:05.052Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Balcony Clearance Dubai: What Leaves, What Stays",
    seoDescription: "How to clear a balcony in Dubai: sort outdoor furniture, pots and packaging, keep gas cylinders and chemicals separate, and plan lift access before collection."
  },
  {
    slug: "garden-furniture-disposal-dubai",
    title: "Garden Furniture Disposal in Dubai: What to Keep Separate",
    excerpt: "Assess an old outdoor set, separate furniture from garden trimmings and heavy pots, then plan a collection that fits the property and deadline.",
    publishedAt: "2026-10-10T16:40:18.080Z",
    updatedAt: "2026-10-19T05:00:20.000Z",
    cover: "garden-furniture-disposal-dubai-cover",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Garden Furniture Disposal Dubai: What to Separate",
    seoDescription: "How to dispose of old garden furniture in Dubai: decide whether to pass it on, separate furniture from green waste, and coordinate collection across villas and towers."
  },
  {
    slug: "garage-clearance-dubai",
    title: "Garage Clearance in Dubai: Sort Mixed Contents Before Collection",
    excerpt: "Plan a villa garage clear-out around what stays, heavy and awkward items, chemicals that need another route, and access for loading.",
    publishedAt: "2026-10-10T16:40:11.931Z",
    updatedAt: "2026-10-14T20:56:48.884Z",
    cover: "garage-clearance-dubai-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Garage Clearance Dubai: Sort Before Collection",
    seoDescription: "How to clear a villa garage in Dubai: sort mixed items, identify restricted chemicals, manage heavy and awkward loads, and coordinate gated community access."
  },
  {
    slug: "storage-room-clearance-dubai",
    title: "Storage Room Clearance in Dubai: Sort It, Quote It, Empty It",
    excerpt: "Empty a packed apartment store without losing what matters: decide what stays, separate special materials, photograph the load and book the tower route.",
    publishedAt: "2026-10-10T16:40:06.193Z",
    updatedAt: "2026-10-15T19:36:11.358Z",
    cover: "article-storage-room-clearance-dubai-cover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Storage Room Clearance Dubai: Sort, Quote, Empty",
    seoDescription: "How to clear an apartment storage room in Dubai: sort keep from collection, handle special materials, photograph for quotes, and manage tower service lift access."
  },
  {
    slug: "pre-ramadan-clear-out-dubai",
    title: "Clearing Out the Home Before Ramadan: Make Room Before the Month Begins",
    excerpt: "Finish the heavy clearing in the weeks before Ramadan: ready the majlis, guest room and kitchen, pass on what others can use, and have bulky items collected with days to spare.",
    publishedAt: "2026-10-09T13:18:48.447Z",
    updatedAt: "2026-10-09T13:18:48.449Z",
    cover: "villa-handover-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Ramadan Home Clear-Out in Dubai: What to Do Before the Month",
    seoDescription: "A pre-Ramadan home clear-out for Dubai households: a four-week timeline, making room for guests, passing on usable furniture and booking bulky collections in time.",
    ogTitle: "Clearing Out the Home Before Ramadan",
    ogDescription: "A timeline for readying hosting spaces and clearing bulky items before the month begins."
  },
  {
    slug: "seasonal-clear-out-dubai",
    title: "A Seasonal Clear-Out in Dubai: Set the Collection Date, Then Sort",
    excerpt: "A spring-cleaning clear-out finishes when it has a fixed end. Book the collection day first, sort each space into clear groups, and have everything leave in one visit.",
    publishedAt: "2026-10-09T13:18:43.762Z",
    updatedAt: "2026-10-14T20:56:32.889Z",
    cover: "estate-clearance-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Seasonal Clear-Out in Dubai: Set the Date First",
    seoDescription: "Plan a spring-cleaning clearance in Dubai: pick the moment, set the collection date, sort storage rooms, garages and wardrobes, and separate items that need another route.",
    ogTitle: "A Seasonal Clear-Out That Actually Finishes",
    ogDescription: "Set the collection date first, then work backwards through every space."
  },
  {
    slug: "decluttering-small-dubai-apartment",
    title: "Decluttering a Small Dubai Apartment: Start With What Takes Up Floor Space",
    excerpt: "In a small flat, a few unused pieces of furniture cost more room than every drawer combined. Clear them first, set up four exits for everything else, then work room by room.",
    publishedAt: "2026-10-09T13:18:38.008Z",
    updatedAt: "2026-10-10T16:40:25.607Z",
    cover: "what-we-take-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Decluttering Tips for a Small Dubai Apartment",
    seoDescription: "Practical decluttering tips for a small Dubai apartment: what to clear first, four exits for every item, room-by-room steps and how bulky pieces leave the tower.",
    ogTitle: "Decluttering a Small Dubai Apartment",
    ogDescription: "Clear the big unused pieces first, then give every item an exit."
  },
  {
    slug: "landlord-inspection-clearance-dubai",
    title: "Landlord Inspection Clearance in Dubai: Passing Handover Without Deductions",
    excerpt: "Pass your Dubai landlord move-out inspection without deposit cuts: clear hidden items, remove tenant alterations, coordinate key handover and document the final walkthrough.",
    publishedAt: "2026-10-07T20:19:10.995Z",
    updatedAt: "2026-10-07T20:19:11.002Z",
    cover: "landlord-inspection-clearance-cover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Landlord Inspection Clearance Dubai: Move-Out Handover Guide",
    seoDescription: "How to pass your Dubai landlord move-out inspection: what must be removed, avoiding deposit deductions, documentation tips and scheduling same-day clearance before handover."
  },
  {
    slug: "weekend-junk-removal-dubai",
    title: "Weekend Junk Removal in Dubai: Booking, Building Access and Timing",
    excerpt: "Planning a Saturday or Sunday junk collection in Dubai? How weekend security approvals, service lift hours, noise rules and crew scheduling actually work across towers and villas.",
    publishedAt: "2026-10-07T20:19:06.615Z",
    updatedAt: "2026-10-07T20:19:06.620Z",
    cover: "weekend-junk-removal-cover",
    services: [
      "same-day-junk-removal"
    ],
    seoTitle: "Weekend Junk Removal Dubai: Saturday & Sunday",
    seoDescription: "How weekend junk removal in Dubai works: book Saturday or Sunday slots, secure building security approval, manage service lift hours and clear your home without delays."
  },
  {
    slug: "it-equipment-disposal-dubai",
    title: "Old Office IT Equipment Disposal in Dubai: Practical and Responsible Steps",
    excerpt: "A practical guide to clearing office computers, servers and electronics in Dubai: separate data-bearing drives, arrange building permissions and coordinate e-waste collection.",
    publishedAt: "2026-10-07T20:19:01.760Z",
    updatedAt: "2026-10-07T20:19:01.795Z",
    cover: "it-equipment-disposal-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "IT Equipment Disposal Dubai: Computers & E-Waste",
    seoDescription: "How to dispose of office IT equipment in Dubai: data-security boundaries, separating electronics, arranging building loading bay access and compliant e-waste removal."
  },
  {
    slug: "renovation-waste-removal-dubai",
    title: "Renovation Waste in Dubai: Clearing As You Go",
    excerpt: "Plan renovation debris collection around your project: separate rubble and offcuts, isolate excluded materials, protect the building route and schedule pickups.",
    publishedAt: "2026-10-07T13:28:03.166Z",
    updatedAt: "2026-10-07T13:28:03.171Z",
    cover: "renovation-waste-cover",
    services: [
      "waste-removal"
    ],
    seoTitle: "Renovation Waste Removal Dubai: Plan Each Load",
    seoDescription: "How to arrange renovation waste removal in Dubai: describe the debris, separate exclusions, plan lift access and collect at useful project stages."
  },
  {
    slug: "office-furniture-removal-dubai",
    title: "What Happens to Old Office Furniture in Dubai",
    excerpt: "Plan office furniture removal by inventory, condition, reuse potential and building access. Keep confidential material and IT devices in their own workstream.",
    publishedAt: "2026-10-07T13:27:59.603Z",
    updatedAt: "2026-10-07T20:19:17.722Z",
    cover: "office-furniture-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Office Furniture Removal Dubai: Sorting and Access",
    seoDescription: "A practical office furniture clearance plan for Dubai: inventory desks and chairs, separate reusable items, book building access and isolate IT."
  },
  {
    slug: "tv-disposal-dubai",
    title: "Old TV Disposal in Dubai: Where Screens Actually Go",
    excerpt: "A practical route for working and broken TVs in Dubai: test for reuse, protect the screen, arrange building access and choose an electronics collection option.",
    publishedAt: "2026-10-07T13:27:55.739Z",
    updatedAt: "2026-10-07T13:27:55.761Z",
    cover: "tv-disposal-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "TV Disposal in Dubai: Reuse, E-Waste and Collection",
    seoDescription: "How to dispose of a TV in Dubai: reuse a working screen, use designated electronics routes for broken sets, and plan safe building pickup."
  },
  {
    slug: "garden-waste-bins-dubai",
    title: "Garden Waste in Dubai: What the Bins Won't Take",
    excerpt: "Community bins in Dubai are not designed for garden waste. Learn why branches, fronds, soil and heavy pots are rejected, and how to arrange proper collection for your landscaping waste.",
    publishedAt: "2026-10-06T16:45:44.245Z",
    updatedAt: "2026-10-10T16:40:45.517Z",
    cover: "cut-palm-fronds-on-the-ground",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Garden Waste in Dubai: What Bins Will Not Take",
    seoDescription: "Why Dubai residential bins reject garden waste: restrictions on branches, palm fronds, soil, and pots, municipal rules, and how to arrange legal green waste collection.",
    ogDescription: "Why community bins reject garden and landscaping waste, and how to dispose of green waste legally in Dubai."
  },
  {
    slug: "what-happens-to-your-junk-dubai",
    title: "What Actually Happens to Your Junk After We Take It",
    excerpt: "Follow the journey of cleared junk in Dubai: sorting for reuse, materials recovery for metals and cardboard, licensed e-waste handling and legal disposal at municipal facilities.",
    publishedAt: "2026-10-06T16:45:39.268Z",
    updatedAt: "2026-10-06T16:45:39.271Z",
    cover: "what-we-take-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Where Does Junk Go After Removal in Dubai? The Full Journey",
    seoDescription: "What happens to junk after collection in Dubai: sorting for reuse, scrap metal and cardboard recycling, e-waste handling, and legal municipal transfer stations.",
    ogDescription: "The real journey of collected junk in Dubai from on-site segregation to licensed recycling and municipal transfer."
  },
  {
    slug: "donate-furniture-dubai",
    title: "Where to Donate Furniture in Dubai: What Can Be Passed On",
    excerpt: "Donating furniture in Dubai works when items are clean, sturdy and collected on time. Learn what organisations need, when collection is offered and what to do if donation is not an option.",
    publishedAt: "2026-10-06T16:45:33.617Z",
    updatedAt: "2026-10-06T16:45:33.627Z",
    cover: "old-furniture-disposal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Donate Furniture in Dubai: What Can Be Passed On",
    seoDescription: "How to donate furniture in Dubai: what charities and recipients accept, why damaged pieces are rejected, collection logistics and removal options.",
    ogDescription: "What recipients accept, how collection works and what to do when donation is not an option."
  },
  {
    slug: "soil-sand-pots-disposal-dubai",
    title: "Soil, Sand and Pots: The Garden Waste People Forget to Plan For",
    excerpt: "Bagged soil and empty pots go with a normal garden load. Loose soil, sand and full planters are heavy, so photograph them first and the right crew and truck can be confirmed.",
    publishedAt: "2026-10-05T15:11:08.451Z",
    updatedAt: "2026-10-06T16:46:00.538Z",
    cover: "villa-clearance-groups",
    services: [
      "garden-waste-removal"
    ],
    seoTitle: "Soil Removal in Dubai: Sand, Soil Bags and Plant Pots",
    seoDescription: "How to get soil, sand and plant pots removed in Dubai: bagged versus loose material, full planters, balcony and villa gardens, and what to photograph for a quote.",
    ogTitle: "Soil, Sand and Pots: Plan the Heavy Garden Waste",
    ogDescription: "Bag what you can, empty what you can, and show the real volume before booking."
  },
  {
    slug: "how-long-villa-clearance-dubai",
    title: "How Long Does a Villa Clearance Actually Take?",
    excerpt: "A full villa clearance is planned as half a day to two days, with four or more crew and several loads. Volume, carry route, garden material and preparation decide which.",
    publishedAt: "2026-10-05T15:11:03.483Z",
    updatedAt: "2026-10-10T16:40:34.733Z",
    cover: "truck-load-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "How Long Does a Villa Clearance Take in Dubai?",
    seoDescription: "How long a Dubai villa clearance takes: the half-day to two-day range, what moves a job between them, and how to plan backwards from a handover date.",
    ogDescription: "What decides whether your villa clears in one day or two, and how to keep the plan on time."
  },
  {
    slug: "out-of-hours-clearance-dubai",
    title: "Why Offices Book Clearances for Nights and Weekends",
    excerpt: "An evening or weekend clearance keeps lifts, corridors and loading bays free of staff and visitors. It works when the building approves the window and the load is ready.",
    publishedAt: "2026-10-05T15:10:57.880Z",
    updatedAt: "2026-10-05T15:10:57.895Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Out of Hours Clearance in Dubai: Nights and Weekends",
    seoDescription: "When an out-of-hours office, shop or warehouse clearance makes sense in Dubai, what the building must approve, and how to prepare so the window is spent loading.",
    ogDescription: "Agree the window with the building, prepare the floor and keep the route clear."
  },
  {
    slug: "junk-removal-cost-dubai",
    title: "What Junk Removal Costs in Dubai: Pricing Factors and How Quotes Work",
    excerpt: "Understand what determines junk removal costs in Dubai: volume, access, lift availability, dismantling, and municipal fees. Learn how transparent photo quotes eliminate surprise charges.",
    publishedAt: "2026-10-04T07:43:33.264Z",
    updatedAt: "2026-10-04T07:43:33.265Z",
    cover: "junk-removal-cost-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Junk Removal Cost Dubai: What Changes the Quote",
    seoDescription: "What drives junk removal costs in Dubai: truck volume, access, floor level, dismantling, and municipal disposal fees. How fixed upfront photo quotes work.",
    ogTitle: "What Junk Removal Actually Costs in Dubai",
    ogDescription: "Learn the verified variables that determine junk removal costs in Dubai and how transparent upfront photo quoting works."
  },
  {
    slug: "how-much-fits-in-one-load-dubai",
    title: "How Much Fits in One Load? Estimating Junk Removal Truck Space in Dubai",
    excerpt: "Wondering how much fits in a Dubai junk removal truck? Learn how standard 3-ton trucks are loaded, volume fractions from single items to full loads, and how to estimate your space.",
    publishedAt: "2026-10-04T07:43:29.851Z",
    updatedAt: "2026-10-04T07:43:29.852Z",
    cover: "truck-load-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "How Much Fits in One Junk Load in Dubai",
    seoDescription: "How much junk fits in a standard Dubai removal truck: 3-ton capacity, volume fractions, apartment vs villa loads, and how professional packing maximizes space.",
    ogTitle: "How Much Actually Fits in One Load?",
    ogDescription: "Understand 3-ton truck volume fractions, packing methods, and how to estimate your clearance load in Dubai."
  },
  {
    slug: "what-we-take-dubai",
    title: "What We Take, What We Don’t, and Why: Dubai Junk Removal Acceptance Guide",
    excerpt: "Understand what Dubai junk removal crews can take, what hazardous items are strictly excluded by law, and how mixed household and commercial loads are handled.",
    publishedAt: "2026-10-04T07:43:25.274Z",
    updatedAt: "2026-10-04T07:43:25.284Z",
    cover: "what-we-take-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "What We Take in Dubai: Accepted Items & Exclusions",
    seoDescription: "Clear guide to what Dubai junk removal companies take: furniture, white goods, electronics, garden waste, plus strictly excluded hazardous materials.",
    ogTitle: "What We Take, What We Don’t, and Why",
    ogDescription: "Check what Dubai junk removal crews take, what hazardous materials are excluded, and how mixed loads are handled."
  },
  {
    slug: "leaving-dubai-clearance-checklist",
    title: "Leaving Dubai: The Clearance Part of the Checklist",
    excerpt: "Relocating from Dubai? Clearance delays and leftover furniture risk security deposits. Here is a practical four-week clearance timeline working back from your handover day.",
    publishedAt: "2026-10-03T17:30:28.684Z",
    updatedAt: "2026-10-03T17:30:28.688Z",
    cover: "leaving-dubai-checklist-cover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Moving Out of Dubai Checklist: The Clearance Timeline",
    seoDescription: "The clearance countdown for moving out of Dubai: sorting belongings, booking building NOCs, DEWA final disconnection, furniture removal, and handover inspection.",
    ogDescription: "Plan your clearance before moving out of Dubai: 4-week timeline, building NOCs, DEWA disconnection, and passing final tenancy inspection."
  },
  {
    slug: "deposit-deductions-left-furniture-dubai",
    title: "Can a Landlord Deduct Your Deposit for Furniture You Left Behind?",
    excerpt: "Leaving furniture behind in a rented Dubai home allows landlords to deduct removal costs from your deposit. Learn what Dubai tenancy law says and how to protect your money.",
    publishedAt: "2026-10-03T17:30:25.173Z",
    updatedAt: "2026-11-02T05:00:00.000Z",
    cover: "deposit-deductions-cover",
    services: [
      "house-clearance"
    ],
    seoTitle: "Can Landlord Deduct Deposit for Left Furniture Dubai?",
    seoDescription: "What Dubai tenancy law says about furniture left behind: security deposit deductions, Article 21 handover obligations, contractor costs, and how to clear your home cleanly.",
    ogTitle: "Can a Landlord Deduct Deposit for Furniture Left Behind?",
    ogDescription: "Understand landlord deposit deductions under Dubai tenancy law, contractor disposal charges, and how to hand over a spotless property."
  },
  {
    slug: "noc-moving-furniture-dubai",
    title: "Do You Need an NOC to Move Furniture Out in Dubai?",
    excerpt: "Dubai towers and communities require a move-out permit or NOC before furniture leaves. Here is what building management checks, who applies, and how to avoid gate delays.",
    publishedAt: "2026-10-03T17:30:20.648Z",
    updatedAt: "2026-10-03T17:30:20.660Z",
    cover: "noc-moving-furniture-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Do You Need an NOC to Move Furniture in Dubai?",
    seoDescription: "Dubai building NOC and move-out permit rules explained: what building management requires, documents needed, elevator bookings, and how clearance crews operate.",
    ogDescription: "How Dubai building move-out permits and NOCs work, what security checks at the loading bay, and how to clear furniture without delays."
  },
  {
    slug: "old-ac-unit-disposal-dubai",
    title: "Getting Rid of an Old AC Unit in Dubai",
    excerpt: "An old air conditioner holds refrigerant gas. Have a qualified technician disconnect it first, then send the unit through an appliance disposal route.",
    publishedAt: "2026-10-02T13:23:39.932Z",
    updatedAt: "2026-10-02T13:23:39.935Z",
    cover: "fridge-disposal-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "AC Unit Removal in Dubai: Disconnect, Then Dispose",
    seoDescription: "How to remove an old AC unit in Dubai: why refrigerant needs a qualified technician, which disposal routes fit, and how to get the unit out safely.",
    ogDescription: "Deal with the refrigerant first, then plan the route out and the disposal."
  },
  {
    slug: "what-dubai-bins-wont-take",
    title: "What You Can’t Put in a Dubai Bin",
    excerpt: "Dubai bins take general waste and clean recyclables. Furniture, electronics, batteries, chemicals and gas cylinders each have their own Municipality route.",
    publishedAt: "2026-10-02T13:23:35.067Z",
    updatedAt: "2026-10-06T16:45:55.091Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: [
      "junk-removal"
    ],
    seoTitle: "What You Can’t Throw in Dubai Bins",
    seoDescription: "Dubai Municipality’s Waste Segregation Guide explained: the three-bin system, non-recyclable items and the routes for furniture, e-waste and hazardous items.",
    ogTitle: "What Dubai Bins Won’t Take, and Where It Goes",
    ogDescription: "Sort each item into the right route before it leaves your home."
  },
  {
    slug: "e-waste-disposal-dubai",
    title: "E-Waste Disposal in Dubai: The Rules and the Routes",
    excerpt: "Electronics, batteries and lamps don’t go in Dubai’s household bins. Use a Smart Sustainability Oasis, an approved e-waste company or bulky-waste collection.",
    publishedAt: "2026-10-02T13:23:29.587Z",
    updatedAt: "2026-10-07T13:28:08.305Z",
    cover: "municipality-bulky-waste-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "E-Waste Disposal in Dubai: Rules and Routes",
    seoDescription: "Where Dubai Municipality sends e-waste, batteries and lamps: Smart Sustainability Oasis drop-off, approved e-waste companies and bulky-waste collection.",
    ogTitle: "E-Waste Disposal in Dubai: The Official Routes",
    ogDescription: "Wipe your data, sort the load and match each item to the right route."
  },
  {
    slug: "illegal-dumping-fines-dubai",
    title: "Fines for Dumping Furniture in Dubai: What the Law Says",
    excerpt: "Dubai’s waste law bans leaving waste in public places and caps fines at AED 500,000, doubled for a repeat. Keep bulky items inside until a lawful collection.",
    publishedAt: "2026-10-01T09:56:21.879Z",
    updatedAt: "2026-10-01T09:56:21.884Z",
    cover: "gated-community-clearance-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Fines for Dumping Furniture in Dubai: The Law",
    seoDescription: "What Law No. 18 of 2024 says about dumping waste in Dubai public places, how fines are set and the lawful routes for old furniture.",
    ogTitle: "Dumping Furniture in Dubai: The Legal Position",
    ogDescription: "Keep bulky items inside until a lawful collection takes them."
  },
  {
    slug: "free-junk-removal-dubai-truth",
    title: "“Free Junk Removal” in Dubai: What’s Genuinely Free and What Isn’t",
    excerpt: "Dubai Municipality’s bulky-waste service is genuinely free for eligible household items. Donations and private free offers carry conditions worth checking first.",
    publishedAt: "2026-10-01T09:56:17.356Z",
    updatedAt: "2026-10-01T09:58:01.702Z",
    cover: "before-crew-arrives-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Free Junk Removal in Dubai: What’s Genuinely Free",
    seoDescription: "Understand Dubai Municipality’s free bulky-waste service, donation and private free offers, their conditions and when paid removal fits better.",
    ogTitle: "What’s Genuinely Free for Junk Removal in Dubai",
    ogDescription: "Check the conditions behind every free route before relying on it."
  },
  {
    slug: "municipality-vs-paid-junk-removal-dubai",
    title: "Free Municipality Collection or a Paid Crew? A Straight Comparison",
    excerpt: "Dubai Municipality’s bulky-waste service is free for eligible addresses. A paid crew fits when you need carrying, a fixed date or a mixed load cleared.",
    publishedAt: "2026-10-01T09:56:11.928Z",
    updatedAt: "2026-10-01T09:56:11.939Z",
    cover: "municipality-bulky-waste-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Junk Removal vs Municipality Collection in Dubai",
    seoDescription: "Compare Dubai Municipality’s free bulky-waste collection with a paid junk removal crew on eligibility, carrying, timing, accepted items and cost.",
    ogTitle: "Free Municipality Collection or a Paid Crew?",
    ogDescription: "Match your address, route out, deadline and load to the route that finishes the job."
  },
  {
    slug: "dubai-municipality-bulky-waste",
    title: "How Dubai Municipality Bulky Waste Collection Works",
    excerpt: "Check current address eligibility, list every item and follow the official staging instructions before using Dubai Municipality’s bulky-waste service.",
    publishedAt: "2026-09-30T08:54:29.970Z",
    updatedAt: "2026-11-01T05:00:00.000Z",
    cover: "municipality-bulky-waste-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Bulky Waste Collection: Municipality Guide",
    seoDescription: "Bulky waste collection by Dubai Municipality: eligibility, the official application, accepted household items and how to prepare them.",
    ogTitle: "Use Dubai Municipality Bulky-Waste Collection",
    ogDescription: "Verify the address, list the load and follow the current official collection instructions."
  },
  {
    slug: "dispose-fridge-dubai",
    title: "How to Dispose of a Fridge in Dubai",
    excerpt: "Choose an eligible official or paid appliance route, then prepare the refrigerator, connections, doors and complete building path before collection.",
    publishedAt: "2026-09-30T08:54:23.440Z",
    updatedAt: "2026-09-30T08:54:23.444Z",
    cover: "fridge-disposal-cover",
    services: [
      "appliance-disposal"
    ],
    seoTitle: "How to Dispose of a Fridge in Dubai",
    seoDescription: "Plan fridge disposal in Dubai using the official bulky-waste route or paid collection, with checks for preparation, connections, lifts and access.",
    ogTitle: "Prepare a Refrigerator for Collection in Dubai",
    ogDescription: "Verify the route, empty the appliance and plan every doorway before it moves."
  },
  {
    slug: "dispose-old-furniture-dubai",
    title: "How to Dispose of Old Furniture in Dubai",
    excerpt: "Compare repair, confirmed reuse, Dubai Municipality’s eligible bulky-waste service and paid collection before moving old furniture outside.",
    publishedAt: "2026-09-30T08:54:17.344Z",
    updatedAt: "2026-10-14T20:56:54.314Z",
    cover: "old-furniture-disposal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "How to Dispose of Old Furniture in Dubai",
    seoDescription: "Compare repair, reuse, Dubai Municipality bulky-waste eligibility and paid collection, then prepare furniture and property access safely.",
    ogTitle: "Four Routes for Old Furniture in Dubai",
    ogDescription: "Match condition, address, access and timing to the right disposal route."
  },
  {
    slug: "choosing-junk-removal-dubai",
    title: "How to Choose a Junk Removal Company in Dubai",
    excerpt: "Compare the same complete job across providers: item list, access, labour, vehicle, exclusions, timing and the process for changes.",
    publishedAt: "2026-09-29T09:44:14.043Z",
    updatedAt: "2026-09-29T09:44:14.051Z",
    cover: "choosing-provider-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "How to Choose a Junk Removal Company in Dubai",
    seoDescription: "Compare junk removal companies in Dubai using one item list and clear checks for identity, access, labour, vehicle capacity, exclusions and timing.",
    ogTitle: "Choose a Junk Removal Company with Clear Evidence",
    ogDescription: "Compare equal scopes and resolve assumptions before the collection vehicle arrives."
  },
  {
    slug: "flatpack-furniture-disposal-dubai",
    title: "Flat-Pack Furniture: Will It Survive Another Move?",
    excerpt: "Inspect panels, joints and hardware before moving flat-pack furniture. Condition and access determine whether it should stay intact, be dismantled or removed.",
    publishedAt: "2026-09-29T09:44:10.209Z",
    updatedAt: "2026-09-29T09:44:10.213Z",
    cover: "flatpack-furniture-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Flat-Pack Furniture Disposal Dubai: Move or Remove?",
    seoDescription: "Assess flat-pack furniture before disposal or moving in Dubai, including panel condition, joints, hardware, dismantling, storage and access.",
    ogTitle: "Will Flat-Pack Furniture Survive Another Move?",
    ogDescription: "Inspect the panels, joints, hardware and route before deciding how the item should leave."
  },
  {
    slug: "estate-clearance-dubai",
    title: "Clearing a Home After a Bereavement: A Respectful Plan",
    excerpt: "Protect documents and personal items, confirm decision authority and sort the home into clear groups before arranging a respectful estate clearance.",
    publishedAt: "2026-09-29T09:44:06.023Z",
    updatedAt: "2026-09-29T09:44:06.048Z",
    cover: "estate-clearance-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Estate Clearance Dubai: A Respectful Home Plan",
    seoDescription: "Plan an estate clearance in Dubai with clear authority, protected documents, family decision groups, a complete inventory and careful collection.",
    ogTitle: "A Respectful Plan for Clearing a Home",
    ogDescription: "Protect important items, organise decisions and arrange removal only after the scope is clear."
  },
  {
    slug: "gated-community-clearance-dubai",
    title: "Gated Communities: Access, Permits and Timing for a Clearance",
    excerpt: "Confirm the community’s current entry process, approved gate, vehicle restrictions and villa route before arranging a household clearance.",
    publishedAt: "2026-09-28T07:07:45.762Z",
    updatedAt: "2026-09-28T07:07:45.764Z",
    cover: "gated-community-clearance-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Gated Community Clearance Dubai: Access Guide",
    seoDescription: "Plan a gated-community clearance in Dubai with current entry approval, correct gate details, vehicle access, villa routes and realistic timing.",
    ogTitle: "Plan Access for a Gated-Community Clearance",
    ogDescription: "Confirm entry, vehicle and property-route details before the crew is dispatched."
  },
  {
    slug: "warehouse-clearance-dubai",
    title: "Warehouse Clear-Outs: Plan Around Stock and Access",
    excerpt: "Separate live stock from removals, protect warehouse operations and plan staging, traffic and loading access before a large-scale clear-out begins.",
    publishedAt: "2026-09-28T07:07:41.938Z",
    updatedAt: "2026-09-28T07:09:42.600Z",
    cover: "warehouse-clearance-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Warehouse Clearance Dubai: Stock and Access Plan",
    seoDescription: "Plan a Dubai warehouse clearance around live stock, staging zones, traffic controls, loading access, vehicle capacity and documented close-out.",
    ogTitle: "Warehouse Clear-Outs: Protect Stock and Access",
    ogDescription: "Separate ownership, release controlled zones and keep the loading route operational."
  },
  {
    slug: "office-strip-out-dubai",
    title: "Office Strip-Out in Dubai: Clear a Floor Without Disruption",
    excerpt: "Define the end condition, phase the floor and coordinate building access before an office strip-out. A controlled scope protects operations and handover plans.",
    publishedAt: "2026-09-28T07:07:37.588Z",
    updatedAt: "2026-10-07T13:28:13.881Z",
    cover: "office-stripout-cover",
    services: [
      "commercial-junk-removal"
    ],
    seoTitle: "Office Strip-Out Dubai: Planning and Access Guide",
    seoDescription: "Plan an office strip-out in Dubai with a defined scope, phased work zones, building access, service-lift coordination and documented close-out.",
    ogTitle: "Plan an Office Strip-Out Without Disruption",
    ogDescription: "Define the scope, phase the floor and coordinate the building before work begins."
  },
  {
    slug: "skip-hire-vs-junk-removal-dubai",
    title: "Skip Hire or Junk Removal? Choose the Right Setup",
    excerpt: "Compare the full job: material, duration, placement, loading labour, building rules and final cost. Choose the setup that fits the actual project.",
    publishedAt: "2026-09-23T06:12:20.800Z",
    updatedAt: "2026-10-07T13:28:19.469Z",
    cover: "skip-hire-comparison-cover",
    services: [
      "waste-removal"
    ],
    seoTitle: "Skip Hire Alternative Dubai: Compare Junk Removal",
    seoDescription: "Compare skip hire and direct junk removal in Dubai by material, project duration, placement, labour, access, building rules and complete cost.",
    ogTitle: "Skip Hire or Direct Junk Removal?",
    ogDescription: "Compare space, labour, timing and material before choosing a waste-removal setup."
  },
  {
    slug: "before-the-crew-arrives-dubai",
    title: "Before the Junk Removal Crew Arrives: A Practical Checklist",
    excerpt: "Prepare the item list, decisions, access and clear route before collection. This practical checklist helps the crew begin safely and without delay.",
    publishedAt: "2026-09-23T06:12:17.045Z",
    updatedAt: "2026-09-23T06:12:17.047Z",
    cover: "before-crew-arrives-cover",
    services: [
      "junk-removal"
    ],
    seoTitle: "Before Junk Removal Arrives: Dubai Checklist",
    seoDescription: "Prepare for a Dubai junk removal crew with a practical checklist for item decisions, quotes, building access, parking, routes and collection day.",
    ogTitle: "Before the Junk Removal Crew Arrives",
    ogDescription: "Confirm the load, building access and route so collection can begin without delay."
  },
  {
    slug: "wardrobe-removal-dubai",
    title: "Wardrobe Removal in Dubai: Dismantle or Move It Whole?",
    excerpt: "A wardrobe may move whole, in designed sections or as controlled disposal panels. Check its construction, mirrors, route and lift access before collection.",
    publishedAt: "2026-09-23T06:12:12.925Z",
    updatedAt: "2026-09-23T06:12:12.932Z",
    cover: "wardrobe-removal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Wardrobe Removal Dubai: Dismantling and Access Guide",
    seoDescription: "Plan wardrobe removal in Dubai with checks for construction, mirrors, dismantling, doorways, service lifts, building access and safe collection.",
    ogTitle: "Wardrobe Removal: Dismantle or Move It Whole?",
    ogDescription: "Check the wardrobe, route, mirrors and access before deciding how it should leave."
  },
  {
    slug: "old-sofa-before-new-delivery-dubai",
    title: "Remove the Old Sofa Before the New One Arrives",
    excerpt: "Separate removal and delivery into a controlled sequence. Confirm the retailer’s scope, clear the route and leave time to clean before the replacement arrives.",
    publishedAt: "2026-09-22T06:09:56.808Z",
    updatedAt: "2026-09-22T06:09:56.811Z",
    cover: "old-sofa-delivery-cover",
    services: [
      "sofa-removal"
    ],
    seoTitle: "Remove an Old Sofa Before New Delivery in Dubai",
    seoDescription: "Plan old-sofa removal before a new delivery in Dubai, including retailer terms, measurements, lift bookings, timing, dismantling and room preparation.",
    ogTitle: "Old Sofa Out Before the New Delivery",
    ogDescription: "Use separate windows for removal, cleaning and delivery so the route stays clear."
  },
  {
    slug: "bulky-items-tower-dubai",
    title: "Getting Bulky Items Out of a Dubai Tower",
    excerpt: "The item, doorway, corridor, service lift and loading bay must work as one route. Measure every restriction and confirm building access before pickup.",
    publishedAt: "2026-09-22T06:09:53.226Z",
    updatedAt: "2026-09-22T06:09:53.229Z",
    cover: "bulky-item-tower-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Getting Bulky Items Out of a Dubai Tower",
    seoDescription: "A practical Dubai tower checklist for measuring bulky items, booking the service lift, protecting the route and planning loading-bay access.",
    ogTitle: "Bulky Item in a Tower? Measure the Entire Route",
    ogDescription: "Plan the room, doors, turns, lift and loading bay before the item starts moving."
  },
  {
    slug: "mattress-disposal-dubai",
    title: "Mattress Disposal in Dubai: Plan the Whole Route",
    excerpt: "A mattress needs more than a pickup time. Check reuse, size, wrapping, doorways, lift access and the complete bed set before collection day.",
    publishedAt: "2026-09-22T06:09:49.387Z",
    updatedAt: "2026-10-14T20:56:43.448Z",
    cover: "mattress-disposal-cover",
    services: [
      "furniture-removal"
    ],
    seoTitle: "Mattress Disposal Dubai: Access and Collection Guide",
    seoDescription: "Plan mattress disposal in Dubai with practical checks for reuse, wrapping, doorways, lift booking, bed frames and replacement delivery timing.",
    ogTitle: "Mattress Disposal: Plan the Route Before Pickup",
    ogDescription: "Measure the mattress, clear the route and confirm building access before collection."
  },
  {
    slug: "villa-handover-clearance-dubai",
    title: "Villa Handover: What Has to Be Gone Before Inspection",
    excerpt: "A villa handover needs more than an empty living room. Build a full inventory, settle ownership, clear every storage area and leave time for cleaning and repairs.",
    publishedAt: "2026-09-21T14:14:56.345Z",
    updatedAt: "2026-10-19T05:00:20.000Z",
    cover: "villa-handover-cover",
    services: [
      "villa-clearance"
    ],
    seoTitle: "Villa Handover Clearance Dubai: Room-by-Room Guide",
    seoDescription: "Plan a Dubai villa handover clearance room by room, including ownership checks, appliances, garden waste, access, cleaning and the final inspection.",
    ogTitle: "Villa Handover Clearance: What Must Be Gone",
    ogDescription: "A practical room-by-room plan for clearing a villa before inspection and key return.",
  },
  {
    slug: "service-lift-booking-dubai",
    title: "Service Lift Booking in Dubai Buildings: How It Actually Works",
    excerpt: "The building controls the service lift, while the removal provider plans around the approved window. Here is what to confirm before fixing a collection time.",
    publishedAt: "2026-09-21T14:14:52.347Z",
    updatedAt: "2026-10-31T05:00:00.000Z",
    cover: "service-lift-cover",
    services: [
      "residential-junk-removal"
    ],
    seoTitle: "Service Lift Booking for Junk Removal in Dubai Buildings",
    seoDescription: "How to confirm a service-lift window, building documents, protection rules, loading access and removal timing in a Dubai tower.",
    ogTitle: "How Service Lift Booking Works for Junk Removal",
    ogDescription: "Match building approval, lift access and the collection booking before removal day.",
  },
  {
    slug: "sofa-wont-fit-through-door-dubai",
    title: "Your Sofa Won't Fit Through the Door. Here's What Actually Happens Next",
    excerpt: "A sofa that stops at the doorway needs a route assessment, not more force. Learn what to measure, when sections or feet may come off, and what to send before booking.",
    publishedAt: "2026-09-21T14:14:47.979Z",
    updatedAt: "2026-10-15T19:36:17.371Z",
    cover: "sofa-doorway-cover",
    services: [
      "sofa-removal"
    ],
    seoTitle: "Sofa Won't Fit Through the Door in Dubai? What Happens Next",
    seoDescription: "What to measure when a sofa will not fit through a doorway, how sectional parts and access routes affect removal, and what to send before booking.",
    ogTitle: "Sofa Won't Fit? Plan the Route Before Removal",
    ogDescription: "A practical Dubai guide to sofa dimensions, doorways, turns, lift access and dismantling decisions.",
  },
  {
    slug: "washing-machine-removal-dubai",
    title: "Washing Machine Removal in Dubai: What the Crew Needs to Know First",
    excerpt: "A washing machine is denser than it looks and usually sits in the tightest room in the flat. Here’s what decides the job, and the one thing worth confirming before you book.",
    publishedAt: "2026-09-20T17:19:32.057Z",
    updatedAt: "2026-10-15T19:36:23.181Z",
    cover: "laundry-room-cover",
    services: [
      "appliance-disposal",
      "residential-junk-removal",
      "house-clearance"
    ],
    seoTitle: "Washing Machine Removal in Dubai: What to Check First",
    seoDescription: "Why the room matters more than the machine, the one thing to confirm before booking, and how upper floors without a lift change the job.",
    ogTitle: "Washing Machine Removal in Dubai: What to Check",
    ogDescription: "The room is usually the constraint, not the machine. What decides the job, and the one thing worth confirming before you book.",
  },
  {
    slug: "palm-frond-disposal-dubai",
    title: "What to Do With Palm Fronds in Dubai",
    excerpt: "Fronds are heavy, sharp and awkward to bag, and they pile up fast after a trim. Here’s who does the cutting, who does the removal, and what a garden collection actually takes.",
    publishedAt: "2026-09-20T17:19:32.044Z",
    updatedAt: "2026-09-21T09:08:22.668Z",
    cover: "cut-palm-fronds-on-the-ground",
    services: [
      "garden-waste-removal",
      "villa-clearance",
      "furniture-removal"
    ],
    seoTitle: "Palm Fronds in Dubai: Who Cuts Them, Who Takes Them Away",
    seoDescription: "Cutting and removal are two different jobs. What goes in a green-waste load, how a garden collection runs, and what to send for a fixed quote.",
    ogTitle: "Palm Fronds in Dubai: Who Cuts, Who Clears",
    ogDescription: "A landscaper cuts; a collection takes it away. What goes in a green-waste load and how the pickup actually runs.",
  },
  {
    slug: "junk-gone-today-dubai",
    title: "Need It Gone Today? What’s Actually Possible in Dubai, and By When",
    excerpt: "Same-day depends on whether a crew is already near you with room left on the route. Here’s what decides it, what to send, and what happens when today isn’t possible.",
    publishedAt: "2026-09-20T17:19:32.030Z",
    updatedAt: "2026-10-14T20:56:37.822Z",
    cover: "pickup-truck-loaded-with-waste-final",
    services: [
      "same-day-junk-removal",
      "residential-junk-removal",
      "house-clearance"
    ],
    seoTitle: "Need Junk Gone Today in Dubai? What’s Actually Possible",
    seoDescription: "Same-day depends on routing, not speed. What decides whether today works, what to send for a straight answer, and what happens when it cannot be today.",
    ogTitle: "Need It Gone Today? What’s Actually Possible in Dubai",
    ogDescription: "Same-day is a routing question. What decides it, what to send, and the honest answer when today is not possible.",
  },
  {
    slug: "end-of-tenancy-clearance-dubai",
    title: "End of Tenancy in Dubai: What Has to Be Gone Before Handover",
    excerpt: "Handover day has a fixed time attached, and \"empty\" usually means more than furniture. Here’s what typically has to go, and how to work backwards from the inspection.",
    publishedAt: "2026-09-20T17:19:32.017Z",
    updatedAt: "2026-11-02T05:00:00.000Z",
    cover: "empty-room-before-handover",
    services: [
      "house-clearance",
      "villa-clearance",
      "appliance-disposal"
    ],
    seoTitle: "End of Tenancy Clearance in Dubai: What Has to Be Gone",
    seoDescription: "What has to be cleared before a Dubai handover, what a clearance does and does not cover, and how to work backwards from the inspection time.",
    ogTitle: "End of Tenancy in Dubai: What Has to Be Gone",
    ogDescription: "Handover has a fixed time attached. What typically has to go, what a clearance does not cover, and how to plan backwards from the inspection.",
  }
];
