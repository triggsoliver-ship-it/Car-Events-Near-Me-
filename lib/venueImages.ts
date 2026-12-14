import type { CarEvent, EventType } from "@/lib/types";

/**
 * Code-level image resolver keyed on each event's name / venue / organiser.
 *
 * The live site serves events from Supabase (ids 1000+) that only carry a
 * Pexels stock-photo id, so without this resolver almost every event shows the
 * same handful of generic stock images. Because `imgUrl` only exists on a few
 * seed rows, we instead match on strings that EVERY event has — `name`,
 * `venue` and `organiser` — and pull a real, relevant photo through.
 *
 * Where an event has an official / booking website with a usable photographic
 * og:image (or hero photo), we copy that exact image URL and serve it through
 * our own /img proxy so it loads regardless of cross-origin hotlink protection.
 * Only photos actually retrieved and verified from each event's own site are
 * used here; anything without a usable real photo falls back to a relevant,
 * licence-free Pexels image — either a curated per-series rule below or a
 * category pool from CATEGORY_IMAGES. Every Pexels id used here was verified to
 * exist and was chosen because its description genuinely matches the event
 * (a cars-and-coffee meet, a classic show, a JDM gathering, etc.).
 *
 * IMPORTANT — permission: only map a brand's own photography here if we have
 * that brand's permission to use it. In September 2026 the organisers of The
 * British Motor Show asked us to stop using one of their photos; that rule has
 * been removed (see the note in VENUE_IMAGE_RULES) and their host dropped from
 * the /img allow-list. If in doubt, use a licence-free Pexels image instead.
 *
 * This module is intentionally plain TypeScript data plus one pure function so
 * it can be imported by client components (e.g. components/Explore.tsx) as well
 * as server components. No server-only APIs, no new dependencies.
 */

// Pexels helper mirroring lib/util.ts `px` but producing a wide hero crop.
const pex = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800`;

// Real photos are served through our own /img proxy when the source blocks
// cross-origin hotlinking (see app/img/route.ts). Every host wrapped here must
// be present in that route's ALLOW set.
const proxy = (url: string) => `/img?u=${encodeURIComponent(url)}`;

// The real Goodwood Festival of Speed hero (Jayson Fong) already used by the
// `/goodwood/` rule. Reused for Goodwood Breakfast Club so that series shows a
// genuine Goodwood photo rather than stock.
const GOODWOOD_HERO = proxy(
  "https://www.goodwood.com/bynderassets/5498/Website-FOS2022_JaysonFong_0292.jpg",
);

// Organiser-supplied photography that WE host, in public/photos. Absolute URL
// so it also works as an og:image / twitter:image. Anything added here needs a
// row in public/photos/README.md and an IMAGE_CREDITS entry below.
const HILLS_FORD_PHOTO =
  "https://careventsnearme.uk/photos/hills-ford-stages-water-splash.jpg";

// Three Castles Trial — given by Ian Crammond, Event Director, 15 Oct 2026
// ("those images are all ours, taken on the 2026 event, copyright Three
// Castles/Will Aron — we don't use stock photography or AI"). Used directly as
// the seed row's `imgUrl` in lib/seed9.ts (id 1703), not via a rule below —
// this constant exists so IMAGE_CREDITS can key on the exact same string.
const THREE_CASTLES_PHOTO =
  "https://careventsnearme.uk/photos/ThreeCastles26WA-7807.jpeg";

// Classics on the Common, Harpenden — given by John Murray for the Classics on
// the Common Committee of Rotary in Harpenden, 24 Nov 2026: photos "supplied
// FOC to us, providing we acknowledge the copyright... Ground level: Steve
// Collins Photography." Used as the seed row's `imgUrl` in lib/seed10.ts
// (id 1720); this constant exists so IMAGE_CREDITS can key on the same string.
const CLASSICS_ON_THE_COMMON_PHOTO =
  "https://careventsnearme.uk/photos/cotc-2025-crowd.jpg";

// MOC Microcar Rally — 2026 rally photos given by Dennis Shaw (rally organiser,
// Messerschmitt Owners' Club), 5 Dec 2026. Asked who to credit, he replied
// "Editor Kabinews." Used as the seed row's `imgUrl` in lib/seed12.ts
// (id 1748); this constant exists so IMAGE_CREDITS can key on the same string.
const MOC_MICROCAR_RALLY_PHOTO =
  "https://careventsnearme.uk/photos/moc-microcar-rally-2026-line-up.jpg";

// Aerial photo of the Shanes Castle May Day Steam Rally, sent by Rachel
// (Booking Office, shanescastlebookings@gmail.com) on 14 Dec 2026: "I am
// happy for you to use". Watermarked "Photos by Brian Millar".
const SHANES_CASTLE_PHOTO =
  "https://careventsnearme.uk/photos/shanes-castle-steam-rally-aerial.jpg";

// Ultimate BMW Meet and Ultimate German Car Meet — 2026 photos given by Parmi
// Singh (Ultimate Meets, info@ultimatemeets.co.uk), 5 and 7 Dec 2026. On
// credit he wrote: "Credited can just be the instagram or facebook handle".
// Used as the seed rows' `imgUrl` in lib/seed12.ts (ids 1746 and 1747).
const ULTIMATE_BMW_MEET_PHOTO =
  "https://careventsnearme.uk/photos/ultimate-bmw-meet-2026-m-cars.jpg";
const ULTIMATE_GERMAN_CAR_MEET_PHOTO =
  "https://careventsnearme.uk/photos/ultimate-german-car-meet-2026-panorama.jpg";

// NOTE: track days previously rotated through three photos from
// cdn.trackdays.co.uk. Those were that company's own marketing images, and we
// were applying them to track days run by nine different operators (MSV,
// BookaTrack, Javelin, Open Track, Goldtrack, No Limits, Circuit Days, Santa
// Pod, TrackDays UK). Replaced in September 2026 with the licence-free pool in
// CATEGORY_IMAGES["track day"] — see the short-circuit in resolveEventImage.
// trackdays.co.uk remains a booking partner (lib/importers.ts reads their RSS
// feed and seed4 links bookings to them); only their imagery is no longer used.

export type VenueImageRule = { test: RegExp; url: string };

/**
 * Real photos for specific event series, sourced from each event's own official
 * site and verified to load via an in-browser `new Image()` check (clearly
 * showing the event). Served through the /img proxy; every host below is
 * allow-listed in app/img/route.ts.
 *
 * These are checked FIRST in resolveEventImage — before the track-day
 * short-circuit and before MARQUE_RULES — so they always take precedence over
 * the generic JDM / VW / marque photos for these series.
 *
 * Scope each pattern to the ONE show the photo actually depicts. A photo of
 * show A must never illustrate show B, even a similar one by another organiser.
 *
 * An entry here may also be a licence-free Pexels photo rather than a real
 * event photo, where its job is to STOP a later rule firing wrongly — see the
 * Hills Ford Stages entry, which exists because that rally's title sponsor is a
 * Ford dealer group and would otherwise be matched by the \bford\b marque rule.
 *
 * The Beaulieu block below gives each Beaulieu / National Motor Museum event
 * its OWN dedicated photo from the official Beaulieu events listing
 * (beaulieu.co.uk/events), instead of every Beaulieu event sharing the single
 * generic venue photo in VENUE_IMAGE_RULES. Because these run before
 * MARQUE_RULES, the dedicated "Simply [Marque]" photos win over the generic
 * marque photos too. Each title regex is scoped tightly so the Simply events
 * don't collide (e.g. /simply japanese/ vs /simply jaguar/, /simply italian/).
 */
export const EVENT_PHOTO_RULES: VenueImageRule[] = [
  // Hills Ford Stages (Cheltenham Motor Club, Shropshire) — the organiser's own
  // photo, given to us by their media officer on 14 Sep 2026 and served from
  // our own origin. Credited via IMAGE_CREDITS below. See public/photos/README.md.
  //
  // This entry also does a second job, so do not delete it as redundant:
  // "Hills Ford" is the rally's title SPONSOR — a Ford dealer group — not a
  // marque theme. Without a rule here the \bford\b rule in MARQUE_RULES matches
  // the title and illustrates a Shropshire closed-road stage rally with a 1966
  // Mustang. Sponsor names in event titles are a general trap for MARQUE_RULES;
  // check for one before adding any marque-named event.
  //
  // (It briefly held a licence-free Pexels photo of a gravel rally. Their media
  // officer spotted it immediately — theirs is a closed-TARMAC rally. Stock is
  // safe, but a wrong-surface photo is obvious to the people who run the event.)
  { test: /hills ford stages/, url: HILLS_FORD_PHOTO },
  // Japfest — real photo of JDM cars at the show (CarEvents.com gallery).
  { test: /japfest/, url: proxy("https://www.carevents.com/uk/wp-content/uploads/sites/3/2024/11/japfest3-1024x684.jpg") },
  // CarFest — real photo of cars at the festival (CarEvents.com gallery).
  { test: /carfest/, url: proxy("https://www.carevents.com/uk/wp-content/uploads/sites/3/2025/10/CarFest_Sunday_53583_websize-1024x683.jpg") },
  // Ultimate Dubs — real photo of VWs at that show. Scoped to Ultimate Dubs
  // ONLY: this photo is of Ultimate Dubs, so it must not be used to illustrate
  // Dubshed, which is a different show by a different organiser. Dubshed falls
  // through to the licence-free VW photo in MARQUE_RULES instead.
  { test: /ultimate dubs/, url: proxy("https://www.cumbriavag.co.uk/wp-content/uploads/2016/03/IMG_2260-6-1024x654.jpg") },
  // Podium Place — real photo of supercars at the Podium Place venue.
  { test: /podium place/, url: proxy("https://visitnewbury.org.uk/wp-content/uploads/2021/04/Podium-Place-Super-Cars-scaled.jpg") },

  // ── Beaulieu / National Motor Museum (dedicated per-event photos) ─────────
  // Each photo below was read directly from the official Beaulieu events page
  // (https://www.beaulieu.co.uk/events/) where every event card carries its own
  // distinct image, and verified to load via an in-browser new Image() check.
  // Served through the /img proxy (www.beaulieu.co.uk is allow-listed). Ordered
  // so the more specific Simply titles never collide with one another.
  { test: /swedish takeover/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2024/11/Image-Image-4.jpg") },
  { test: /simply land[ -]?rover/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2016/11/Simply-Land-Rover-Image.jpg") },
  { test: /simply audi/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2024/03/Main-1.jpg") },
  { test: /simply japanese/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2016/11/Simply-Japanese-Image.jpg") },
  { test: /simply aston( martin)?/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2024/03/Simply-Aston-Image.jpg") },
  { test: /simply mercedes/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2018/11/Simply-Mercedes-Image.jpg") },
  { test: /simply jaguar/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2016/11/Simply-Jaguar-Image.jpg") },
  { test: /simply bmw/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2020/01/main-1.jpg") },
  { test: /simply smart/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2022/12/image-image.jpg") },
  { test: /simply italian/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2024/03/Grid-Image-Image.jpg") },
  { test: /supercar weekend/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2016/11/Supercar-Weekend-2024-HERO-IMAGE-LANDSCAPE-4-e1720691764265.jpg") },
  { test: /international autojumble/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2016/11/IAJ24_Automobile-890-x-475-1-scaled-e1720691672107.jpg") },
  { test: /oak run/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2022/01/Oak-Run-desktop-calendar.jpg") },
  { test: /vauxall/, url: proxy("https://www.beaulieu.co.uk/wp-content/uploads/2025/06/image-image.jpg") },
  // Note: Spring Autojumble is intentionally left unmapped — the Beaulieu events
  // page showed no distinct photo for it (only International Autojumble), so it
  // keeps the generic Beaulieu venue photo / autojumble category fallback.
];

/**
 * Marque / car-type rules matched against the event TITLE only.
 *
 * Many events name a specific make or type in their title — e.g. "Simply
 * Jaguar", "Simply Audi", "Auto Italia", "Japfest", "Ultimate Dubs" — yet are
 * held at generic venues, so before these rules existed they showed the venue's
 * generic photo. These rules run BEFORE the venue rules (see resolveEventImage)
 * so a "Simply Jaguar at Beaulieu" shows a Jaguar rather than the Beaulieu
 * stock photo.
 *
 * Each `test` is a word-boundary regex deliberately scoped tight enough to
 * avoid false hits from venue words — e.g. \bford\b must NOT fire on
 * "Bedford Autodrome", and \bmini\b must not fire on "minimum". Every Pexels id
 * below was searched for that marque, picked because its ALT text clearly shows
 * the right make/type, and verified to load at the hero crop.
 *
 * Word boundaries are not enough on their own: a TITLE SPONSOR can put a marque
 * name in the title of an event that has nothing to do with that make ("Hills
 * Ford Stages Rally"). Those need an earlier EVENT_PHOTO_RULES entry — see the
 * one at the top of that list.
 */
export const MARQUE_RULES: VenueImageRule[] = [
  // Jaguar — black Jaguar XK convertible sports car in an outdoor setting.
  { test: /\bjaguar\b/, url: pex(18037176) },
  // Audi — white Audi R8 luxury car on a contemporary urban street.
  { test: /\baudi\b/, url: pex(12351517) },
  // BMW — luxurious BMW Z4 convertible on a picturesque road.
  { test: /\bbmw\b/, url: pex(93615) },
  // Mercedes — black Mercedes-Benz AMG parked outdoors, showcasing elegance.
  { test: /mercedes/, url: pex(12066299) },
  // Porsche — front view of a luxury white Porsche 911 sports car in daylight.
  { test: /\bporsche\b/, url: pex(35715223) },
  // Ferrari — sleek red Ferrari supercar elegantly parked outdoors.
  { test: /ferrari/, url: pex(12506011) },
  // Lamborghini — orange Lamborghini Aventador parked on a city street.
  { test: /lamborghini/, url: pex(24983827) },
  // Italian (Alfa / Auto Italia) — classic red Alfa Romeo convertible on a street.
  { test: /alfa|auto italia|\bitalian\b/, url: pex(23945282) },
  // Japanese (Japfest / JDM / Skyline) — two Nissan GTR R34 at Japfest 2025, England.
  { test: /japanese|japfest|\bjdm\b|skyline/, url: pex(31673911) },
  // Dubs (VW / Beetle / Golf GTI / Dubshed) — vintage VW Beetles at a car show.
  { test: /volkswagen|\bvw\b|\bdub(s|shed)?\b|beetle|golf gti/, url: pex(15241021) },
  // Vauxhall (incl. the "VauxALL" spelling) — front view of a blue Vauxhall Corsa.
  { test: /vauxhall|vauxall/, url: pex(17078642) },
  // Land Rover / Defender — classic Land Rover Defender parked in a natural setting.
  { test: /land[ -]?rover|defender/, url: pex(13431742) },
  // Aston Martin — silver Aston Martin DB11 parked in a modern city street.
  { test: /aston martin/, url: pex(8190663) },
  // Mini — red Mini Cooper S with a Union Jack design parked outdoors.
  { test: /\bmini\b/, url: pex(15274844) },
  // Swedish (Volvo / Saab) — black Volvo V60 parked on a winter city street.
  { test: /\bvolvo\b|\bsaab\b|swedish/, url: pex(15941295) },
  // Ford — classic white 1966 Ford Mustang (\bford\b so it never matches
  // Bedford; sponsor-named events are headed off in EVENT_PHOTO_RULES).
  { test: /\bford\b/, url: pex(32957941) },
  // Lotus — sleek Lotus Evora 400 parked on a suburban street.
  { test: /\blotus\b/, url: pex(9805735) },
  // Smart — white Smart Fortwo parked outdoors under a clear sky.
  { test: /\bsmart\b/, url: pex(27576117) },
  // American muscle — classic red Chevrolet Camaro SS in an urban setting.
  { test: /muscle|american/, url: pex(32726136) },
];

/**
 * Ordered list of rules. The first rule whose `test` matches the combined
 * lowercased `${name} ${venue} ${organiser}` string wins, so put more specific
 * patterns before broader ones.
 *
 * Because the haystack includes `organiser`, a rule naming one company's event
 * WILL also capture a different organiser whose name contains that string, and
 * a venue rule WILL capture every promoter who hires that venue. Where a rule
 * points at a brand's own photography, any event run by somebody else must be
 * matched by an earlier, narrower rule — see the Players and Iconic
 * Auctioneers entries below, both of which are deliberately hoisted.
 */
export const VENUE_IMAGE_RULES: VenueImageRule[] = [
  // Players (Players Classic / Players Show) — modified/stance cars in a park.
  // MUST stay ABOVE the Goodwood rules: Players events are held at Goodwood
  // Motor Circuit but are run by a different promoter, so the venue rule would
  // otherwise brand them with Goodwood's own commissioned photography.
  { test: /\bplayers\b/, url: pex(29013423) },

  // ── Goodwood (FoS / Revival / Members' Meeting / Breakfast Club) ──────────
  // Real Goodwood hero photography (Jayson Fong) pulled from goodwood.com via
  // an in-browser DOM read, served through /img. Breakfast Club reuses the real
  // Goodwood FoS hero so it is genuine Goodwood imagery, not stock.
  { test: /goodwood breakfast club/, url: GOODWOOD_HERO },
  { test: /goodwood revival/, url: proxy("https://www.goodwood.com/bynderassets/90937/Website-Revival2018_JaysonFong_0031.jpg") },
  { test: /goodwood/, url: proxy("https://www.goodwood.com/bynderassets/5498/Website-FOS2022_JaysonFong_0292.jpg") },

  // ── Venues / shows (real photo from each event's own official site) ───────
  { test: /beaulieu|national motor museum/, url: "https://www.beaulieu.co.uk/wp-content/uploads/2016/11/2-e1740762014153.jpg" },
  // Iconic Auctioneers — real classic-car photo from their official site
  // (og:image). MUST stay ABOVE the NEC rule: their sales are held AT the NEC,
  // so the venue rule would otherwise put the NEC Classic Motor Show's own
  // promotional artwork on this auction house's listings.
  { test: /iconic auctioneers|iconic auction/, url: proxy("https://www.iconicauctioneers.com/images/2023/08/09/ia002_brochure_2023_02_dg-pt-amends_page_10_image_0001.jpg") },
  // NEC Classic Motor Show — real hero of classic cars from the official site's
  // ASP Events CDN, served via /img.
  { test: /\bnec\b|necbirmingham|birmingham nec/, url: proxy("https://cdn.asp.events/CLIENT_CL_EE_9A415A31_C601_41ED_1AF7C7E527DCB474/sites/classic-motor-show-2025/media/graphics/CMS-DYNAMIC-BACKGROUND-2026-3-main-cars.png") },
  // The British Motor Show (Farnborough International) — DELIBERATELY NOT
  // MAPPED. We previously served a crowd photo from thebritishmotorshow.live
  // here. The show's organisers (Automotion Events / Farnborough
  // International) contacted us in September 2026: they had not given
  // permission for that photo to be used, and the rule was matching on the
  // substring "british motor show", so it also branded an UNRELATED event —
  // the Yorkshire Classic & Performance Motor Show, whose organiser is
  // "Great British Motor Shows" — with their photography, implying an
  // association that does not exist.
  //
  // Both problems are fixed by not using their image at all: these events now
  // fall through to the licence-free CATEGORY_IMAGES pool. Do not re-add a
  // rule for their photography without written permission.
  { test: /blenheim|salon priv/, url: "https://www.salonpriveconcours.com/wp-content/uploads/2021/03/salonprive-facebook-blue.jpg" },
  // Concours of Elegance (Hampton Court Palace) — real car photo from the
  // official concoursofelegance.co.uk media library, served via /img.
  { test: /hampton court|concours of elegance/, url: proxy("https://concoursofelegance.co.uk/wp-content/uploads/2025/11/Concours-of-Elegance-Side-Exhaust.jpg") },
  { test: /brooklands/, url: "https://www.brooklandsmuseum.com/media/bx3fphxr/brooklands-museum-surrey-concorde-aviation-aircraft-family.jpg" },
  // Bonhams Cars / "THE MARKET" (MPH, Bicester) — real Ferrari Testarossa
  // hero photo from their official CDN, served via /img.
  { test: /bonhams|\bmph\b|bicester/, url: proxy("https://cdn.themarket.co.uk/content/2688x800/7a9486ac15/ferrari-testarossa.jpg") },
  // Race Retro (Stoneleigh Park) — real event photo from the official site's
  // ASP Events CDN, served via /img.
  { test: /stoneleigh|race retro/, url: proxy("https://cdn.asp.events/CLIENT_CL_EE_9A415A31_C601_41ED_1AF7C7E527DCB474/sites/race-retro-2026/media/pages/welcome/220225_RAC_0939.jpg/fit-in/1920x9999/filters:no_upscale()") },
  { test: /telford/, url: pex(20406502) },
  { test: /eikon/, url: pex(20406502) },
  { test: /olympia/, url: "https://www.thelondonclassiccarshow.co.uk/wp-content/uploads/Main-Slider-shots-1-1.jpg" },

  // ── Meet series (curated, distinct licence-free Pexels photos) ────────────
  // Each pattern below points at a different, genuinely on-topic photo so the
  // series don't all repeat one stock image. Keep these AFTER the real-venue
  // rules above and BEFORE the broad category fallback.
  // Caffeine & Machine — real photo from their own media CDN (unchanged).
  { test: /caffeine ?(&|and)? ?machine/, url: "https://media.caffeineandmachine.com/20250311150854/Caffeine-and-Machine-1024x576.jpg" },
  // Cars & Coffee — vintage BMW at an outdoor car event with people socialising.
  { test: /cars ?(&|and)? ?coffee/, url: pex(29237049) },
  // Podium Place — nighttime urban car meet under city lights.
  { test: /podium place/, url: pex(13010597) },
  // Crystal Palace — aerial view of a group enjoying a car meet in a city park.
  { test: /crystal palace/, url: pex(11638941) },
  // Newlands Corner — outdoor car meet, classic vehicles, people and motorbikes.
  { test: /newlands corner/, url: pex(9331881) },
  // Shift Social — real photo from the organiser's own Wix gallery
  // (shift-social.co.uk/gallery), served through /img. Verified to load at
  // 1600x1066 via an in-browser new Image() check.
  { test: /shift social/, url: proxy("https://static.wixstatic.com/media/0f1712_0e0acc58d1e243149e93176850e2c7ad~mv2.jpg") },
  // Ace Cafe — classic Mercedes on a city street (classic cafe-meet feel).
  { test: /ace cafe/, url: pex(32968061) },
  // Cotswold / Lygon Arms meets — classic vintage car in a sunlit setting.
  { test: /cotswold|lygon/, url: pex(18239712) },
  // Newcastle Quayside — evening car meet with various people and cars.
  { test: /newcastle quayside/, url: pex(9331880) },
  // CarFest — vibrant gathering of classic cars with enthusiastic crowds.
  { test: /carfest/, url: pex(9545305) },
  // Ultimate Dubs — VW Beetles on display at an urban classic-car show.
  { test: /ultimate dubs/, url: pex(15241077) },
  // JapFest — lineup of classic JDM cars incl. Nissan Skyline R32.
  { test: /japfest/, url: pex(30145523) },
  // Tatton Park shows — row of colourful vintage cars at an outdoor exhibition.
  { test: /tatton/, url: pex(37768141) },
  // Longleat — luxury sports cars and people mingling at an outdoor event.
  { test: /longleat/, url: pex(12590793) },
  // Bromley Pageant of Motoring — row of vintage muscle cars side by side.
  { test: /bromley/, url: pex(28470707) },
  // Harrogate shows — vintage cars on display at an outdoor automotive gathering.
  { test: /harrogate/, url: pex(29366940) },
  // Bristol Classic Car Show — vintage cars in a stylish indoor showroom.
  { test: /bristol classic/, url: pex(30934036) },
  // Auto Italia — classic red Alfa Romeo at a bustling car show (Italian theme).
  { test: /auto italia/, url: pex(16210132) },
];

/**
 * Relevant licence-free Pexels photos per category, used when no venue rule
 * matches. A stable per-event index spreads events across each array so
 * visually-similar events don't all repeat one picture. Each category keeps
 * four DISTINCT, on-topic automotive photographs so the long-tail catch-all
 * still looks varied and relevant. Every id was verified to exist and chosen
 * because its description matches the category (show crowds/displays for shows,
 * casual meets for meets, modified/JDM for modified, vintage cars for classic,
 * cars on track for track day, indoor hall lineups for auction, engine/parts
 * imagery for autojumble, historic racing for motorsport).
 */
export const CATEGORY_IMAGES: Record<EventType, string[]> = {
  // Car-show crowds and outdoor displays.
  show: [pex(17075732), pex(33815997), pex(8878672), pex(12565876)],
  // Casual car meets and gatherings.
  meet: [pex(9661296), pex(12765686), pex(18385836), pex(32107427)],
  // Modified / JDM / custom cars.
  modified: [pex(22039970), pex(26448051), pex(29236908), pex(34388184)],
  // Vintage / classic cars.
  classic: [pex(31114473), pex(33419702), pex(37958112), pex(33924797)],
  // Cars on track. Also used directly by the track-day short-circuit in
  // resolveEventImage, so every id here must be genuine on-track imagery.
  "track day": [pex(15155737), pex(11488012), pex(12789344), pex(3354648)],
  // Classic cars lined up in indoor halls / showrooms.
  auction: [pex(29831803), pex(14065436), pex(12203663), pex(18435526)],
  // Engine bays and car parts (swap-meet / autojumble imagery).
  autojumble: [pex(11456554), pex(13690605), pex(6517339), pex(19499386)],
  // Historic / vintage motor racing.
  motorsport: [pex(13602135), pex(34214809), pex(33184111), pex(6134249)],
};

/**
 * Photo credits, keyed on the exact image URL that ends up on the page.
 *
 * Keyed on the URL rather than the event name on purpose: `eventImg()` can
 * return a stored Supabase `img_url` or a stock photo instead of the one this
 * module picked, and a credit line under somebody else's photograph is worse
 * than no credit at all. Keying on the result means the credit appears only
 * when that exact image is the one being shown.
 *
 * Add an entry whenever an organiser gives us a photo. Several of them have
 * asked to be credited a particular way — use their wording, not ours.
 */
export const IMAGE_CREDITS: Record<string, string> = {
  // Given by Steve Andrews, Media Officer, Hills Ford Stages, 14 Sep 2026:
  // "Just credit images to Hills ford Stages for now."
  [HILLS_FORD_PHOTO]: "Hills Ford Stages",
  // Given by Ian Crammond, Event Director, Three Castles, 15 Oct 2026:
  // "copyright Three Castles/Will Aron... Same credits" (for all photos sent).
  [THREE_CASTLES_PHOTO]: "Three Castles / Will Aron",
  // Given by John Murray, Classics on the Common, 24 Nov 2026: copyright to be
  // acknowledged; ground-level shots are Steve Collins Photography.
  [CLASSICS_ON_THE_COMMON_PHOTO]: "Steve Collins Photography",
  // Given by Dennis Shaw, MOC Microcar Rally, 5 Dec 2026: credit "Editor Kabinews."
  [MOC_MICROCAR_RALLY_PHOTO]: "Editor, Kabinews",
  // Given by Parmi Singh, Ultimate Meets, 7 Dec 2026: "Credited can just be the
  // instagram or facebook handle". BMW: the Instagram handle he gave on 5 Dec.
  // German: he gave no exact Instagram handle ("ultimate german car meet uk"),
  // so the Facebook page name he gave is used rather than a guessed handle.
  [ULTIMATE_BMW_MEET_PHOTO]: "@ultimatebmwmeetuk",
  [ULTIMATE_GERMAN_CAR_MEET_PHOTO]: "Ultimate German Car Meet on Facebook",
  // Watermark on the photo Rachel sent, 14 Dec 2026: "Photos by Brian Millar".
  [SHANES_CASTLE_PHOTO]: "Brian Millar",
};

/**
 * Resolve a real, relevant image URL for an event.
 *
 * 0. The EVENT_PHOTO_RULES series (Japfest, CarFest, Ultimate Dubs, Podium
 *    Place, and the per-event Beaulieu photos) get their genuine event
 *    photo — checked FIRST so these always win over the track-day short-circuit
 *    and the JDM/VW/marque photos. The dedicated Beaulieu "Simply [Marque]"
 *    photos therefore beat the generic MARQUE_RULES photos.
 * 1. Track-day events get a licence-free cars-on-track photo (rotated by id),
 *    ahead of the venue rules so a branded venue never lends its own photo.
 * 2. Otherwise, if the event TITLE names a marque / car type (Simply Jaguar,
 *    Auto Italia, Japfest, …), the first matching MARQUE_RULES rule wins so the
 *    photo shows that make rather than the generic venue photo.
 * 3. Otherwise the first VENUE_IMAGE_RULES rule whose `test` matches wins.
 * 4. Otherwise pick from CATEGORY_IMAGES[e.type] using a stable id-based index.
 * 5. Returns undefined if nothing applies (caller falls back to the Pexels id).
 *
 * NOTE: lib/util.ts resolves `e.imgUrl || resolveEventImage(e) || px(e.img)`,
 * so a per-row `imgUrl` (seeded, or submitted through /api/events/submit)
 * OVERRIDES everything here. Removing a photo from this file is therefore not
 * enough on its own — check the seed rows and the stored img_url too, and add
 * the host to BLOCKED_IMAGE_HOSTS in lib/util.ts to cover all routes at once.
 */
export function resolveEventImage(e: CarEvent): string | undefined {
  // Real photos for the specific event series take precedence over
  // everything else — including the track-day short-circuit and MARQUE_RULES.
  const name = e.name.toLowerCase();
  for (const rule of EVENT_PHOTO_RULES) {
    if (rule.test.test(name)) return rule.url;
  }
  // Track days short-circuit to the licence-free track pool BEFORE the venue
  // rules run. That ordering is load-bearing, not redundant: without it a track
  // day held at a venue with its own branded rule (Goodwood, Bicester, the NEC,
  // Telford…) would match that rule and be illustrated with the VENUE's
  // commissioned photography, even though the day is run by an independent
  // operator. Imported events (TrackDays RSS, ids 1000+) can be at any circuit,
  // so this must stay ahead of VENUE_IMAGE_RULES.
  if (e.type === "track day") {
    const pool = CATEGORY_IMAGES["track day"];
    const i = ((e.id % pool.length) + pool.length) % pool.length;
    return pool[i];
  }
  // Marque rules run on the TITLE only, before venue/series rules, so an event
  // that names a make wins over its (generic) venue photo.
  const title = e.name.toLowerCase();
  for (const rule of MARQUE_RULES) {
    if (rule.test.test(title)) return rule.url;
  }
  const hay = `${e.name} ${e.venue} ${e.organiser}`.toLowerCase();
  for (const rule of VENUE_IMAGE_RULES) {
    if (rule.test.test(hay)) return rule.url;
  }
  const pool = CATEGORY_IMAGES[e.type];
  if (pool && pool.length) {
    const idx = ((e.id % pool.length) + pool.length) % pool.length;
    return pool[idx];
  }
  return undefined;
}
