import type { CarEvent } from "@/lib/types";

// Organiser-confirmed listings from Car Events Near Me outreach replies,
// continued from lib/seed11.ts (same id sequence). Added 26 Nov 2026.
export const SEED_12: CarEvent[] = [
  // Sizewell Classic & Vintage Vehicle Show — added 26 Nov 2026. Sonny
  // Cracknell (Leiston Events Group, leistonevents@outlook.com) replied 14:57
  // to that morning's outreach: "This sounds great, we haven't advertised
  // next year's date yet, however it's 20th June 2027." Oli asked for it to
  // go live.
  //
  // Verified 26 Nov 2026 on leistoneventsgroup.com (show page and homepage)
  // and visit-leiston.co.uk (2026 listing, Sun 21 June 2026):
  // - "Vehicle exhibitors are welcome to attend free of charge."
  // - "Public entry is just £1 per person." ... "with no booking required".
  // - Venue Sizewell Sports & Social Club; the group also runs monthly coffee
  //   mornings at the Leiston Community Centre.
  // - Times not captured, so none are stated.
  {
    id: 1727,
    name: "Sizewell Classic & Vintage Vehicle Show",
    type: "show",
    categories: ["classic"],
    region: "East of England",
    county: "Suffolk",
    town: "Sizewell",
    venue: "Sizewell Sports & Social Club, Sizewell, Suffolk",
    start: "2027-06-20",
    end: "2027-06-20",
    img: 2272281,
    organiser: "Leiston Events Group",
    desc:
      "The Leiston Events Group's Sizewell Classic & Vintage Vehicle Show returns on Sunday 20 June 2027 at the Sizewell Sports & Social Club on the Suffolk coast. It's a friendly, low-cost day out: vehicle exhibitors are welcome free of charge with no booking needed, and public entry was just £1 per person in 2026 (2027 price to be confirmed). The group also runs monthly coffee mornings at the Leiston Community Centre.",
    tiers: [{ name: "Public entry (2026 price; 2027 not yet confirmed)", price: 1 }],
    free: false,
    bookingUrl: "https://leistoneventsgroup.com/sizewell-vintage-classic-vehicle-show/",
  },

  // The Sandown Motor Show — added 26 Nov 2026. Jay Jones (Daily Driven
  // Events, info@dailydrivenevents.com) replied 17:06 to that morning's
  // outreach: "Thanks Oli, please do share the event on your platforms."
  //
  // Verified 26 Nov 2026 on dailydrivenevents.com (homepage and
  // sandown-display-your-vehicle) and the Ticket Tailor event page
  // (tickettailor.com/events/dailydrivenbrit/2265202):
  // - Saturday 19 June 2027 at Sandown Park, Esher, Surrey.
  // - "hundreds of cars, bikes, trucks and customs"; "Displaying is free,
  //   with entry for you and a guest."
  // - Adult £20 until 31 Dec 2026, £24 from 1 Jan to 18 Jun 2027, £28 on
  //   the gate (Ticket Tailor). Child prices not captured, so not listed.
  {
    id: 1728,
    name: "The Sandown Motor Show",
    type: "show",
    region: "South East",
    county: "Surrey",
    town: "Esher",
    venue: "Sandown Park, Esher, Surrey",
    start: "2027-06-19",
    end: "2027-06-19",
    img: 17075732,
    // Show image sent by Jay Jones (Daily Driven Events) 4 Dec 2026: "No credit needed."
    imgUrl: "https://careventsnearme.uk/photos/sandown-motor-show-logo.jpg",
    organiser: "Daily Driven Events",
    desc:
      "Daily Driven Events' flagship Sandown Motor Show takes over Sandown Park in Esher on Saturday 19 June 2027, with hundreds of cars, bikes, trucks and customs on display. Got a car, bike or truck worth showing? Displaying is free and includes entry for you and a guest. Adult tickets are cheapest booked early: £20 until 31 December 2026, then £24 from 1 January, with gate tickets at £28.",
    tiers: [
      { name: "Adult, advance (until 31 Dec 2026)", price: 20 },
      { name: "Adult, advance (1 Jan to 18 Jun 2027)", price: 24 },
      { name: "Adult, on the gate", price: 28 },
    ],
    free: false,
    bookingUrl: "https://www.tickettailor.com/events/dailydrivenbrit/2265202",
  },

  // Ripon Classic Car Gathering — added 27 Nov 2026. Phill (Ripon Old Cars,
  // riponclassiccargathering@gmail.com) replied 15:02 to that morning's
  // outreach: "List me".
  //
  // Verified 27 Nov 2026 on riponclassiccargathering.co.uk (homepage):
  // - "Sunday 25th July 2027", Ripon Racecourse, Boroughbridge Road, Ripon
  //   HG4 1UG. Gates from 9:00am (free car park), entertainment from about
  //   10:15am, ends 5:00pm.
  // - £5 to enter a car in advance, £3 a motorbike; £10 late entry on the day
  //   (not judged). Visitors £5, children under 14 free with an adult.
  //   Entries by PDF form, cheque or BACS only, closing 11 July 2027.
  // - Vehicles up to December 2002; cars, motorbikes, vintage tractors,
  //   commercial & military, kit cars, owners' club stands.
  // - "nearly one thousand exhibitors" last year; proceeds go to charity.
  {
    id: 1729,
    name: "Ripon Classic Car Gathering",
    type: "show",
    categories: ["classic"],
    region: "Yorkshire",
    county: "North Yorkshire",
    town: "Ripon",
    venue: "Ripon Racecourse, Boroughbridge Road, Ripon HG4 1UG",
    start: "2027-07-25",
    end: "2027-07-25",
    img: 248687,
    organiser: "Ripon Old Cars",
    desc:
      "Ripon Old Cars' Classic Car Gathering fills Ripon Racecourse on Sunday 25 July 2027, with nearly a thousand exhibitors on the field last year: cars, motorbikes, vintage tractors, commercial and military vehicles, kit cars and owners' club stands, all up to December 2002. Gates open at 9am with a free car park and the show runs until 5pm, raising money for charity. Visitors pay £5 (under-14s free with an adult). Exhibitors enter in advance by form for £5 a car or £3 a motorbike (entries close 11 July 2027), or £10 as a late entry on the day.",
    tiers: [
      { name: "Visitor (under-14s free with an adult)", price: 5 },
      { name: "Car entry, advance", price: 5 },
      { name: "Motorbike entry, advance", price: 3 },
      { name: "Late vehicle entry, on the day", price: 10 },
    ],
    free: false,
    bookingUrl: "https://riponclassiccargathering.co.uk/",
  },

  // Father's Day Classic Car Show, Walled Garden Baumber — added 27 Nov 2026.
  // Grace (walledgardenbaumber@yahoo.co.uk) replied 13:36 to the 27 Nov
  // follow-up: "If you want to list it on your page you are very welcome
  // to. We are hosting it this year on the 20th June ... it will be the same
  // this year just with the new date." (20 June 2027 is Father's Day.)
  //
  // Details as verified on the venue's event page on 20 Nov 2026 (2026 show,
  // Sun 21 June): "FREE entry", 10am-4pm, cars register through the venue's
  // own sign-up; access "only from the A158 between Baumber and Wragby".
  // Homepage (27 Nov 2026): tearoom; "FREE admission - Dogs on leads are
  // welcome."
  {
    id: 1730,
    name: "Father's Day Classic Car Show at the Walled Garden Baumber",
    type: "show",
    categories: ["classic"],
    region: "East Midlands",
    county: "Lincolnshire",
    town: "Horncastle",
    venue: "The Walled Garden, Baumber, Horncastle, Lincolnshire",
    start: "2027-06-20",
    end: "2027-06-20",
    img: 2272281,
    organiser: "Walled Garden Baumber",
    desc:
      "The Walled Garden Baumber's Father's Day Classic Car Show returns on Sunday 20 June 2027, one of the garden's busiest days of the year. Entry is free, the 2026 show ran from 10am to 4pm, and there's the garden and the Potting Shed Tearoom to enjoy too. Show cars register through the Walled Garden (2027 registration details to follow in the new year). Access is only from the A158 between Baumber and Wragby.",
    tiers: [{ name: "Free entry", price: 0 }],
    free: true,
    bookingUrl: "https://www.walledgardenbaumber.co.uk/",
  },
  // West Wilts Charity Classic Car Show + monthly club meets — added 27 Nov
  // 2026. Pete and Tom (West Wilts Classic Car Club, wwclassiccarclub@gmail.com)
  // replied 13:33 to the 27 Nov follow-up: "Yes we are very much interested,
  // Our Club meets will start back up in March every month through to October
  // last Thursday ... The definite one is our Charity Car show 24th July
  // working on details 12 noon to Midnight car show in the afternoon with live
  // music in the evening."
  //
  // Verified 27 Nov 2026 on westwiltsclassiccarclub.co.uk (/carshow,
  // /clubmeet, /carshow-1): first show "held on 23rd August" with
  // "approximately 170 vehicles", "we raised an incredible £3,015.10!" for
  // Dorothy House Hospice & Wessex Multiple Sclerosis Therapy Centre; 2026
  // show at Bramble Farm, North Bradley; monthly meet "on the last Thursday
  // of each month, at the Royal Oak in Corsley" (Royal Oak, Corsley Heath).
  // NOT known yet, so not stated: 2027 show venue, prices, meet start time.
  {
    id: 1731,
    name: "West Wilts Charity Classic Car Show",
    type: "show",
    categories: ["classic"],
    region: "South West",
    county: "Wiltshire",
    town: "Trowbridge",
    venue: "Venue to be confirmed (2026 show: Bramble Farm, North Bradley)",
    start: "2027-07-24",
    end: "2027-07-24",
    img: 17075732,
    organiser: "West Wilts Classic Car Club",
    desc:
      "West Wilts Classic Car Club's charity show is back on Saturday 24 July 2027, running from 12 noon to midnight: a classic car show in the afternoon, then live music into the evening. The club's first show in 2026 drew around 170 vehicles and raised £3,015.10 for Dorothy House Hospice and the Wessex Multiple Sclerosis Therapy Centre. Venue, entry details and prices for 2027 are still being worked out, so check with the club before you travel.",
    tiers: [],
    bookingUrl: "https://www.westwiltsclassiccarclub.co.uk/carshow",
  },
  // Monthly meets, last Thursday of each month, March to October 2027
  // (club: "meets will start back up in March every month through to
  // October last Thursday"). Ids 1732-1739.
  ...["2027-03-25", "2027-04-29", "2027-05-27", "2027-06-24", "2027-07-29", "2027-08-26", "2027-09-30", "2027-10-28"].map(
    (d, i): CarEvent => ({
      id: 1732 + i,
      name: "West Wilts Classic Car Club Monthly Meet",
      type: "meet",
      categories: ["classic"],
      region: "South West",
      county: "Wiltshire",
      town: "Corsley",
      venue: "The Royal Oak, Corsley Heath",
      start: d,
      end: d,
      img: 33419743,
      organiser: "West Wilts Classic Car Club",
      desc:
        "West Wilts Classic Car Club meets on the last Thursday of every month from March to October at the Royal Oak in Corsley Heath: a friendly get-together for local classic owners and anyone who enjoys old cars. Start time not yet published, so check with the club before you go.",
      tiers: [],
      bookingUrl: "https://www.westwiltsclassiccarclub.co.uk/clubmeet",
    }),
  ),

  // North Berwick Rotary Classic Car Tour — added 29 Nov 2026. Peter Shaw
  // (pshawnb02@gmail.com; listed organiser contact peter.shaw02@tiscali.co.uk)
  // replied "LIST ME" on 27 Nov 2026 20:19 to the 1 Oct 2026 outreach, then
  // on 29 Nov 2026 11:15: "Date is Sunday 25th April 2027".
  //
  // Verified 29 Nov 2026 on classicshowsuk.co.uk (event id 975), 2026 tour
  // details: "Sunday 26th April 2026", 09:00-18:00, start North Berwick Tesco
  // Car Park, Tantallon Road EH39 5NF, finish The Marine Hotel, North Berwick;
  // "The route is 130 miles long", lunch at the Tinto Hotel, Symington;
  // "Entries will be limited to 60 cars"; "no competitive element";
  // "Public can view cars before departure". Entry fee and charity not printed.
  // 2027 route, times and start point not confirmed, so described as 2026.
  {
    id: 1740,
    name: "North Berwick Rotary Classic Car Tour",
    type: "classic",
    region: "Scotland",
    county: "East Lothian",
    town: "North Berwick",
    venue: "North Berwick, East Lothian (2026 tour started at Tesco Car Park, Tantallon Road, EH39 5NF, and finished at The Marine Hotel)",
    start: "2027-04-25",
    end: "2027-04-25",
    img: 248687,
    organiser: "Rotary Club of North Berwick",
    desc:
      "The North Berwick Rotary Classic Car Tour returns on Sunday 25 April 2027: a relaxed scenic drive for up to 60 classic cars, with no competitive element, run purely for the pleasure of driving. In 2026 the tour set off from North Berwick at 9am on a 130-mile route west towards Biggar, with lunch at the Tinto Hotel in Symington, before finishing back at The Marine Hotel. The public are welcome to see the cars before they leave. Check with the Rotary club for 2027 entry details.",
    tiers: [],
    bookingUrl: "http://northberwickrotaryclub.org/",
  },

  // Skipton Car Show — added 30 Nov 2026. Mark Dale (admin@skiptoncarshow.co.uk)
  // replied 10:36 to that morning's outreach: "List me". 2027 date confirmed
  // by Mark 30 Nov 2026 12:37: "Yes, it's the first Sunday in June, so, the
  // 6th" (Sunday 6 June 2027). Photos: "grab any photos from here -
  // https://www.facebook.com/SkiptonCarShow/photos" (not yet added).
  //
  // Verified 30 Nov 2026 on skiptoncarshow.co.uk (home, application, FAQs,
  // rules, parking, contact):
  // - "7th June 2026 - Skipton High Street - Free Entry for Visitors";
  //   footer "1st Sunday in June 10am – 4pm" (2027 date NOT stated, so not
  //   set; asked Mark to confirm).
  // - Rules: show on "High St and Sheep St"; vehicles in place by 9.45am.
  // - "classic, vintage, retro, American and hot rods to motorcycles and the
  //   occasional truck"; "Generally, we ask for PRE-2005 cars only".
  // - "the £10 booking fee is to secure your place"; pre-booked only, "There
  //   is NO turn up and show". "First held in 2015"; run by Mark Dale since
  //   2023; not-for-profit, supported by Skipton BID; charities raise funds
  //   on the day.
  // free is left false on purpose: free: true renders "no booking needed",
  // which is wrong for show vehicles. The visitor tier shows as free.
  {
    id: 1741,
    name: "Skipton Car Show",
    type: "show",
    categories: ["classic"],
    region: "Yorkshire",
    county: "North Yorkshire",
    town: "Skipton",
    venue: "Skipton High Street and Sheep Street, Skipton, North Yorkshire",
    start: "2027-06-06",
    end: "2027-06-06",
    img: 248687,
    organiser: "Skipton Car Show (Mark Dale)",
    desc:
      "On Sunday 6 June 2027 the Skipton Car Show fills Skipton High Street and Sheep Street with classic, vintage, retro, American and hot-rod cars, plus motorcycles and the occasional truck, from 10am to 4pm. First held in 2015, it's a not-for-profit day supported by Skipton BID, with local charities raising funds on the day, and it's free for visitors. Show vehicles (generally pre-2005) must be booked in advance, with a £10 booking fee to secure a place; there's no turn-up-and-show.",
    tiers: [
      { name: "Visitor entry", price: 0 },
      { name: "Show vehicle booking fee (2026 price; pre-booked only)", price: 10 },
    ],
    free: false,
    bookingUrl: "https://skiptoncarshow.co.uk/",
  },

  // Winchester's Wonderful New Year's Bus Day — added 30 Nov 2026. James
  // Freeman (Friends of King Alfred Buses, replying from jdffreeman@hotmail.com
  // to the outreach sent to info@kingalfredbuses.org.uk) replied 11:25:
  // "LIST ME ... This looks like a great idea. Thank you!"
  //
  // Day details from James by email, 30 Nov 2026 12:15:
  // - "Buses run regularly from Winchester Broadway SO23 9BE between 0900 and
  //   1600 - free car parking is available nearby at the Chesil Street
  //   multi-storey car park."
  // - "regular free rides to city destinations including Stanmore, Oliver's
  //   Battery, Weeke, Harestock, Springvale & Winall and to surrounding
  //   villages including Sparsholt, Crawley, Sutton Scotney, Alresford,
  //   Cheriton, Owslebury, Twyford & Colden Common."
  // - "an hourly free service to and from the famous Flower Pots at Cheriton."
  // - "a half hourly free service to the Royal Logistics Corps Museum (where
  //   there is free entry) at Worthy Down"
  // - "Fifteen buses will be in service - the oldest dating from 1935."
  // Photo: given by James with the same email (HOR 811 loading at a running
  // day), resized to 1200x800 and uploaded by Oli to
  // public/photos/king-alfred-buses-hor811-new-years-bus-day.jpg. No credit
  // asked for yet (asked James whether he wants one).
  //
  // From kingalfredbuses.org.uk (30 Nov 2026): "Friday 1st January 2027";
  // registered charity 1175535; programme pre-order "£8.10, which includes
  // the cost of postage", delivered "early December".
  {
    id: 1742,
    name: "Winchester's Wonderful New Year's Bus Day",
    type: "show",
    categories: ["classic"],
    region: "South East",
    county: "Hampshire",
    town: "Winchester",
    venue: "Winchester Broadway, Winchester SO23 9BE",
    start: "2027-01-01",
    end: "2027-01-01",
    img: 2272281,
    imgUrl: "https://careventsnearme.uk/photos/king-alfred-buses-hor811-new-years-bus-day.jpg",
    organiser: "Friends of King Alfred Buses",
    desc:
      "Start the year on a vintage bus: on Friday 1 January 2027 the Friends of King Alfred Buses put fifteen heritage buses into service from Winchester Broadway, the oldest dating from 1935, running regularly from 9am to 4pm. Every ride is free. Buses run to city destinations including Stanmore, Oliver's Battery, Weeke, Harestock, Springvale and Winnall, and out to villages including Sparsholt, Crawley, Sutton Scotney, Alresford, Cheriton, Owslebury, Twyford and Colden Common. There's an hourly free service to and from the famous Flower Pots at Cheriton, and a half-hourly free service to the Royal Logistics Corps Museum at Worthy Down, which is free to enter. Free parking is nearby at the Chesil Street multi-storey car park. A souvenir programme can be pre-ordered from the Friends' online shop for £8.10 including postage.",
    tiers: [{ name: "Bus rides (all routes)", price: 0 }],
    free: true,
    bookingUrl: "https://www.kingalfredbuses.org.uk/",
  },

  // Monmouthshire Vintage & Classic Car Show — added 2 Dec 2026. Adrian Martin
  // (moncarshow@hotmail.com) replied 08:47 to the 2 Dec follow-up of the
  // 25 Nov outreach: "LIST ME".
  //
  // Verified 2 Dec 2026 on visitmonmouthshire.com (event p2589221):
  // - "Monmouthshire Freemasons" / "11th Annual Classic & Vintage Vehicle Show"
  // - "Saturday 20th June 2026"; "Gates Open at 10AM" (no closing time printed)
  // - "The Hogs Head, Llantilio Crossenny, Abergavenny, Monmouthshire, NP7 8TA"
  // - "Adults £5 - All Proceeds To Charity"; "Free entry for exhibitors"
  // - "300+ Vehicles, Cars, Motorbikes, Trucks, Military Vehicles, Trade
  //   stalls, Family Fun, Craft Stalls"; "Licensed Bar", "Ice Cream van",
  //   "Local Crafts and Autojumble", "On-site caterers serving freshly cooked
  //   Rolls, Burgers and Hot Dogs"
  // - Enquiries: Adrian Martin, moncarshow@hotmail.com; website moncarshow.com
  //
  // NO 2027 DATE IS PUBLISHED YET. Dates are left on the 2026 show so nothing
  // invented goes live; datesTBA keeps it live in browse/search. When Adrian
  // sends the 2027 date, set start/end and delete datesTBA.
  {
    id: 1743,
    name: "Monmouthshire Vintage & Classic Car Show",
    type: "show",
    categories: ["classic"],
    region: "Wales",
    county: "Monmouthshire",
    town: "Llantilio Crossenny",
    venue: "The Hogs Head, Llantilio Crossenny, Abergavenny, Monmouthshire, NP7 8TA",
    start: "2026-06-20",
    end: "2026-06-20",
    datesTBA: "2027 date TBA",
    img: 2272281,
    organiser: "Monmouthshire Freemasons",
    desc:
      "The Monmouthshire Freemasons' annual Vintage & Classic Car Show brings 300+ vehicles to The Hogs Head, Llantilio Crossenny, near Abergavenny: cars, motorbikes, trucks and military vehicles, plus trade and craft stalls, an autojumble and family fun. The 2026 show on Saturday 20 June was the 11th, with gates open from 10am. There's a licensed bar, an ice cream van, a sweet stall and on-site caterers serving freshly cooked rolls, burgers and hot dogs. Adult entry was £5 in 2026, with all proceeds to charity, and exhibitors get in free. The 2027 date is still to be announced. For enquiries, contact Adrian Martin at moncarshow@hotmail.com.",
    tiers: [
      { name: "Adult (2026 price; 2027 not yet confirmed)", price: 5 },
      { name: "Exhibitors", price: 0 },
    ],
    free: false,
    bookingUrl: "https://moncarshow.com/",
  },

  // Dubs in the Orchard VW Festival 2027 — added 2 Dec 2026. Sarah (Scrumpy
  // Dubbers VW Club, scrumpydubbers@yahoo.co.uk) replied 13:47 to that
  // morning's outreach: "Yes please list us thank you! We only have day
  // tickets now available or a couple glamping pods. Day tickets also
  // available on the gates."
  //
  // Verified 2 Dec 2026 on scrumpydubbers.org.uk (home, /dubs-in-the-orchard/)
  // and wegottickets.com/f/24058:
  // - Club pages: "23rd to 25th April 2027" (WeGotTickets runs the listing
  //   "Thursday 22nd April, 2027 to Sunday 25th April, 2027"); club dates used.
  // - "North Down Orchard, Haselbury, Crewkerne, TA18 7PL"; "the fourteenth
  //   festival hosted by the Scrumpy Dubbers VW Club, and the second on this
  //   wonderful Somerset Cider Farm"; club founded 2010.
  // - Sat 24th: "Dog Show, Children's games, Petting Zoo and music from noon
  //   until late"; Sun 25th: "show and shine, music and children's
  //   entertainment"; "quality trade stands"; camping in vans and tents plus
  //   glamping (bell tents, shepherd's hut); "we can now host 200 vans".
  // - Charity: "Somerset and Dorset Air Ambulance".
  // - Day tickets (face value, + booking fee online): Sat adult £6.50
  //   (9.30am-11.30pm), Sun adult £6.50 (9.30am-3.30pm), child 5-15 £2, under
  //   5 free; "for our day visitors booking online is cheaper than paying on
  //   the gate" (gate price not printed). Pitch + adult weekend ticket shows
  //   "No tickets available" (waiting list), matching Sarah's reply.
  // - No vehicle restriction printed, so none stated.
  {
    id: 1744,
    name: "Dubs in the Orchard VW Festival",
    type: "show",
    categories: ["modified"],
    region: "South West",
    county: "Somerset",
    town: "Crewkerne",
    venue: "North Down Orchard, Haselbury, Crewkerne, Somerset TA18 7PL",
    start: "2027-04-23",
    end: "2027-04-25",
    img: 2272281,
    organiser: "Scrumpy Dubbers VW Club",
    desc:
      "The Scrumpy Dubbers VW Club's fourteenth Dubs in the Orchard festival returns to North Down Orchard, a cider farm near Crewkerne, from 23 to 25 April 2027. Saturday brings a dog show, children's games, a petting zoo and music from noon until late; Sunday is the show and shine, with more music and children's entertainment, plus quality trade stands all weekend. Camping pitches have sold out (there's a waiting list), but a few glamping options and day tickets are still available: Saturday and Sunday adult day tickets are £6.50 online (plus booking fee), children 5-15 £2 and under-5s free, and day tickets are also sold on the gate, though booking online is cheaper. This year's charity is the Somerset and Dorset Air Ambulance.",
    tiers: [
      { name: "Saturday day ticket, adult (9.30am-11.30pm; online, plus booking fee)", price: 6.5 },
      { name: "Sunday day ticket, adult (9.30am-3.30pm; online, plus booking fee)", price: 6.5 },
      { name: "Day ticket, child 5-15", price: 2 },
      { name: "Under 5", price: 0 },
    ],
    free: false,
    bookingUrl: "https://wegottickets.com/f/24058",
  },

  // Verwood Rustic Fayre Classic Vehicle Show — added 3 Dec 2026. Paul
  // Buttolph (Community Team Lead, Rotary Club of Verwood,
  // community@verwoodrotary.org.uk) replied "This sounds great. LIST ME"
  // 2 Dec 2026 23:00 to the 1 Dec outreach.
  //
  // Verified 3 Dec 2026 on verwoodrotary.org.uk (home + /verwood-rustic-fayre-2026/):
  // - "Join us at Potterne Park on August Bank Holiday Monday"; 2026 date
  //   Mon 31 Aug 2026 (TR Register Wessex listing; Aug BH Monday). No 2027
  //   date printed, so datesTBA. No postcode printed.
  // - Classic vehicles: "Vote for your favourite to win 'Best in Show'!";
  //   "start your engines"; arena "2.45PM Classic vehicles engine run and
  //   'Best in Show'". Classic Cars contact community@verwoodrotary.org.uk.
  // - Also: BMX stunt show, live music, duck races, dog show, magic show,
  //   beer tent, free games area. Arena from 12 noon.
  // - "£12,500 raised at the Rustic Fayre" (home page news, 1 Oct 2026).
  // - No admission prices or ticket link printed, so tiers empty.
  //
  // Updated 5 Dec 2026 from Paul Buttolph's email (4 Dec 2026 17:59):
  // - "the 2027 Rustic Fayre will be held on Monday 30th August" (datesTBA removed).
  // - "Car bookings are done through Wessex TR Register. There will be a link
  //   on our website, once we go live." Car tickets include entry for 2
  //   people and a programme (no price given yet).
  // - The engine run "is conducted in situ rather than in the arena".
  // - Arena events not confirmed; the BMX stunt show may be replaced.
  {
    id: 1745,
    name: "Verwood Rustic Fayre Classic Vehicle Show",
    type: "show",
    categories: ["classic"],
    region: "South West",
    county: "Dorset",
    town: "Verwood",
    venue: "Potterne Park, Verwood, Dorset",
    start: "2027-08-30",
    end: "2027-08-30",
    img: 2272281,
    // Photo of the classic vehicle display at a past fayre, sent by Paul Buttolph 8 Dec 2026 (see public/photos/README.md).
    imgUrl: "https://careventsnearme.uk/photos/verwood-rustic-fayre-classic-line-up.jpg",
    organiser: "Rotary Club of Verwood",
    desc:
      "The Rotary Club of Verwood's Rustic Fayre fills Potterne Park on August Bank Holiday Monday, 30 August 2027, and its classic vehicle display is one of the highlights: visitors vote for their favourite to win Best in Show, and in the afternoon the vehicles take part in a 'start your engines' engine run, right where they are parked. Around it there's live music, duck races, a dog show, a magic show, a beer tent, a free games area and an arena programme from noon (the 2027 arena line-up is still being confirmed). The 2026 fayre raised £12,500. Car bookings are handled by the Wessex TR Register, with a booking link on the Rotary Club's website once it goes live; a car ticket includes entry for two people and a programme. Classic vehicle enquiries: community@verwoodrotary.org.uk.",
    tiers: [],
    bookingUrl: "https://verwoodrotary.org.uk/verwood-rustic-fayre-2026/",
  },

  // Ultimate BMW Meet 2027 + Ultimate German Car Meet — added 3 Dec 2026.
  // Oli spoke to Parmi Singh (Ultimate Meets, info@ultimatemeets.co.uk) by
  // phone 3 Dec 2026: he wants both shows listed (BMW in April, German in
  // August, both at the British Motor Museum, Gaydon). Photos requested.
  //
  // Verified 3 Dec 2026 on britishmotormuseum.co.uk/whats-on/ultimate-bmw-meet:
  // - "25 April 2027"; 10am-3pm Sunday 25 April; exhibitor gates 7.30am,
  //   display vehicles in place by 9.30am.
  // - Advance "£22.50 per adult, £9 per child, £19 per concession";
  //   "Vehicle Exhibitor tickets cost just £22.50 per adult".
  // - Exhibitors "must contact the organisers directly, to apply and be
  //   approved, before receiving a promotional code".
  // - "Tickets give admission to the meet, Museum and Collections Centre."
  // - "MINIs on the Hill" display returning for its second year (up to 120
  //   MINIs). Annual Passes and promotional vouchers not valid.
  // - Booking: the Museum's event page (its Book Now buttons). The Ticketsolve
  //   event link on that page didn't open for Oli on 3 Dec 2026, so not used.
  {
    id: 1746,
    name: "Ultimate BMW Meet",
    type: "show",
    region: "West Midlands",
    county: "Warwickshire",
    town: "Gaydon",
    venue: "British Motor Museum, Gaydon, Warwickshire",
    start: "2027-04-25",
    end: "2027-04-25",
    img: 17075732,
    // Photo from the 2026 meet sent by Parmi Singh 7 Dec 2026 (spares in public/photos/README.md).
    imgUrl: "https://careventsnearme.uk/photos/ultimate-bmw-meet-2026-m-cars.jpg",
    organiser: "Ultimate Meets",
    desc:
      "The Ultimate BMW Meet returns to the British Motor Museum at Gaydon on Sunday 25 April 2027, from 10am to 3pm: a huge gathering of BMWs and MINIs, with the MINIs on the Hill display back for its second year. Your ticket also gets you into the Museum and the Collections Centre. Advance tickets are £22.50 for adults, £9 for children and £19 for concessions. Want to show your car? Club and non-club cars are both welcome: apply to Ultimate Meets first, by email to info@ultimatemeets.co.uk or through their socials (Facebook: Ultimate BMW Meet; Instagram: @ultimatebmwmeetuk; TikTok: @ultimatebmwofficial; Ultimate Meets UK on Instagram and Facebook); approved cars get a code to buy an exhibitor ticket (£22.50 per adult), with exhibitor gates opening at 7.30am and display cars in place by 9.30am. Annual Passes and promotional vouchers aren't valid for this event.",
    tiers: [
      { name: "Adult (advance)", price: 22.5 },
      { name: "Child (advance)", price: 9 },
      { name: "Concession (advance)", price: 19 },
      { name: "Show car exhibitor, per adult (approved cars only)", price: 22.5 },
    ],
    free: false,
    bookingUrl: "https://www.britishmotormuseum.co.uk/whats-on/ultimate-bmw-meet",
  },
  // Ultimate German Car Meet — verified 3 Dec 2026 on
  // britishmotormuseum.co.uk/whats-on/the-ultimate-german-car-meet (still the
  // 2026 event): "9 AUG 2026", 9.30am-3pm; exhibitor gates 8am, display
  // vehicles in place by 9.30am; "£18 per adult, £9 per child, £16 per
  // concession"; exhibitor tickets "£18 per adult"; "as long as your car was
  // made by a German manufacturer"; exhibitors apply to the event partner
  // first.
  // UPDATED 7 Dec 2026 from Parmi Singh's email of 5 Dec 2026 18:21: "it will be
  // Sunday August 8th 2027, ticket pricing will be the same as ultimate bmw
  // 2027"; "Car clubs and non car club members are able to display - best way
  // would be to contact on social media platforms ... or email
  // info@ultimatemeets.co.uk". He plans to announce it officially around the
  // end of January 2027. 2027 opening times not given, so 2026 times are
  // labelled as 2026.
  {
    id: 1747,
    name: "The Ultimate German Car Meet",
    type: "show",
    region: "West Midlands",
    county: "Warwickshire",
    town: "Gaydon",
    venue: "British Motor Museum, Gaydon, Warwickshire",
    start: "2027-08-08",
    end: "2027-08-08",
    img: 17075732,
    // Photo from the 2026 meet sent by Parmi Singh 5 and 7 Dec 2026 (see public/photos/README.md).
    imgUrl: "https://careventsnearme.uk/photos/ultimate-german-car-meet-2026-panorama.jpg",
    organiser: "Ultimate Meets",
    desc:
      "The Ultimate German Car Meet returns to the British Motor Museum at Gaydon on Sunday 8 August 2027, and if your car was made by a German manufacturer, it's welcome. Tickets include the Museum and the Collections Centre, and 2027 prices match the Ultimate BMW Meet: £22.50 for adults, £9 for children and £19 for concessions in advance. The 2026 meet ran from 9.30am to 3pm. Club and non-club cars can both display: apply to Ultimate Meets first, by email to info@ultimatemeets.co.uk or through their socials (Facebook: Ultimate German Car Meet; Instagram: ultimate german car meet uk; TikTok: ultimate german car meet; Ultimate Meets UK on Instagram and Facebook). Exhibitor places are limited, and approved cars book an exhibitor ticket (£22.50 per adult).",
    tiers: [
      { name: "Adult (advance)", price: 22.5 },
      { name: "Child (advance)", price: 9 },
      { name: "Concession (advance)", price: 19 },
      { name: "Show car exhibitor, per adult (approved cars only)", price: 22.5 },
    ],
    free: false,
    bookingUrl: "https://www.britishmotormuseum.co.uk/whats-on/the-ultimate-german-car-meet",
  },

  // MOC Microcar Rally 2027 — added 3 Dec 2026. Dennis Shaw (rally organiser,
  // Messerschmitt Owners' Club, denshaw51@gmail.com) replied "List Me" 3 Dec
  // 2026 16:01 to the 2 Dec outreach.
  //
  // Verified 3 Dec 2026 on messerschmitt.co.uk/events (last updated 18 Oct
  // 2026): "29th July – 1st August 2027 The Messerschmitt Owners' Club
  // Microcar Rally – all microcars welcome!"; "Bramblewood Caravan Park /
  // Whitchurch / Shropshire / SY13 4BU"; "Itinerary to be announced in due
  // course". No 2027 prices or form yet.
  // 2026 booking form (Maryport rally): "Rally entry fee Per Car / Family
  // £18"; "Camping (pitch only) ... £14 a night"; "Electric Hookup, £4 a
  // night"; book by returning the form to Dennis Shaw by email or post; road
  // runs, a club concours and a Sunday show day with auction and prize
  // giving. Shown as 2026 prices; public/day-visitor access not stated, so
  // not claimed.
  {
    id: 1748,
    name: "MOC Microcar Rally 2027",
    type: "meet",
    categories: ["classic"],
    region: "West Midlands",
    county: "Shropshire",
    town: "Whitchurch",
    venue: "Bramblewood Caravan Park, Whitchurch, Shropshire SY13 4BU",
    start: "2027-07-29",
    end: "2027-08-01",
    img: 248687,
    // Photos from the 2026 rally sent by Dennis Shaw 5 Dec 2026 (spares in public/photos/README.md).
    imgUrl: "https://careventsnearme.uk/photos/moc-microcar-rally-2026-line-up.jpg",
    organiser: "Messerschmitt Owners' Club",
    desc:
      "The Messerschmitt Owners' Club Microcar Rally comes to Bramblewood Caravan Park near Whitchurch, Shropshire, from Thursday 29 July to Sunday 1 August 2027, and all microcars are welcome, not just Messerschmitts. It's a camping weekend for microcar owners: the 2026 rally had road runs out into the countryside, a club concours and a traditional Sunday show day with an auction and prize giving. The 2027 itinerary is still to be announced. In 2026 rally entry was £18 per car or family, with camping at £14 a night (pitch only) plus £4 a night for electric hook-up. Bookings are made on the club's rally booking form, returned to organiser Dennis Shaw (denshaw51@gmail.com).",
    tiers: [
      { name: "Rally entry, per car or family (2026 price; 2027 not yet confirmed)", price: 18 },
      { name: "Camping, pitch only, per night (2026 price)", price: 14 },
      { name: "Electric hook-up, per night (2026 price)", price: 4 },
    ],
    free: false,
    bookingUrl: "https://messerschmitt.co.uk/events/",
  },

  // Eastbourne Classic Bus Running Day — added 5 Dec 2026. Steven Wood
  // (steven.wood@clara.co.uk) replied 4 Dec 2026 15:25 to the 3 Dec outreach:
  // "Happy for the event to be listed", attaching the 2027 flyer
  // (Eastbourne_Poster_2027.docx). Everything below is from that flyer:
  // - "Sunday 4th July 2027 - Eastbourne Station"
  // - "Historic buses serving many local destinations"; "Open toppers to
  //   Beachy Head and Birling Gap"; "A seafront service using preserved
  //   Eastbourne Buses"; "Sales stands on station concourse"
  // - "Programme/timetable £10.00 on the day or £9.50 in advance"; advance
  //   orders by email to steven.wood@clara.co.uk
  // - www.eastbourne-classicbus.co.uk / facebook.com/classicbuseseastbourne
  // Ride fares are not stated on the flyer, so no ride price is shown.
  // Photo: the line-up of preserved Eastbourne buses from the flyer (stored
  // upside down in the docx, rotated upright and resized to 1200x900).
  {
    id: 1749,
    name: "Eastbourne Classic Bus Running Day",
    type: "show",
    categories: ["classic"],
    region: "South East",
    county: "East Sussex",
    town: "Eastbourne",
    venue: "Eastbourne Railway Station, Eastbourne, East Sussex",
    start: "2027-07-04",
    end: "2027-07-04",
    img: 2272281,
    imgUrl: "https://careventsnearme.uk/photos/eastbourne-classic-bus-line-up.jpg",
    organiser: "Eastbourne Classic Bus",
    desc:
      "Eastbourne Classic Bus brings historic buses back into service from Eastbourne Railway Station on Sunday 4 July 2027. Heritage buses run to many local destinations, open-toppers head out to Beachy Head and Birling Gap, and a seafront service runs with preserved Eastbourne Buses, with sales stands on the station concourse. The programme and timetable costs £10 on the day or £9.50 in advance; to order one in advance, email steven.wood@clara.co.uk.",
    tiers: [
      { name: "Programme/timetable, in advance", price: 9.5 },
      { name: "Programme/timetable, on the day", price: 10 },
    ],
    free: false,
    bookingUrl: "https://www.eastbourne-classicbus.co.uk/",
  },

  // Rali Glyndŵr 2027 (Pre-War Minor Network) — added 7 Dec 2026. Jeremy Evans
  // (PWMN rally host, morrismulliner@gmail.com) replied 6 Dec 2026 08:02 to the
  // 2 Dec outreach: "happy for you to list this event". He also offered
  // details of the 2028 event (centenary of the Morris Minor and MG M-type)
  // once they have them.
  //
  // Verified 7 Dec 2026 on prewarminor.com/2027-pwmn-rali-glyndwr and the
  // Rali-Glyndwr.pdf entry form linked from it:
  // - "Rali Glyndŵr – Friday 11th to Sunday 13th June 2027"; "our 17th rally"
  // - base "Aberystwyth Park Lodge Hotel", "on the edge of Aberystwyth town"
  //   (no street address/postcode on the page, so none given here)
  // - Saturday route "starts in Aberystwyth and travels through some amazing
  //   countryside, north to Machynlleth"; Friday meet and greet, Saturday
  //   "Annual Dinner and Awards Ceremony", Sunday farewell evening
  // - "your entry fee of £25"; "capped at 30"; no competitive element;
  //   vehicles must be road legal
  // - hotel group rate "£165 for double occupancy and £155 for single
  //   occupancy per night", book on 01970 636333 quoting PWMN2027
  // - dinner and other options costs "requested separately by email in
  //   March/April" (not stated, so not shown). No entry deadline stated.
  // Jeremy's home address and mobile are on the form but deliberately not
  // repeated here; the listing links to the page.
  {
    id: 1750,
    name: "Rali Glyndŵr 2027 (Pre-War Minor Network Rally)",
    type: "meet",
    categories: ["classic"],
    region: "Wales",
    county: "Ceredigion",
    town: "Aberystwyth",
    venue: "Aberystwyth Park Lodge Hotel, Aberystwyth, Ceredigion",
    start: "2027-06-11",
    end: "2027-06-13",
    img: 2272281,
    // Photos "from last year" sent by Jeremy Evans 7 Dec 2026 (rally plates read "1066 Rally")
    // (spare in public/photos/README.md). No credit asked for.
    imgUrl: "https://careventsnearme.uk/photos/rali-glyndwr-pwmn-line-up.jpg",
    organiser: "Pre-War Minor Network",
    desc:
      "Rali Glyndŵr is the Pre-War Minor Network's 17th rally, running from Friday 11 to Sunday 13 June 2027 and based at the Aberystwyth Park Lodge Hotel on the edge of Aberystwyth. It opens with a Friday evening meet and greet. On Saturday the route heads out from Aberystwyth through some superb mid-Wales countryside, north to Machynlleth, home of Owain Glyndŵr's Parliament building, and the day ends with the Annual Dinner and Awards Ceremony. A Sunday route and farewell evening round off the weekend. There's no competitive element, but every car must be road legal. Entry is £25, and places are capped at 30 entries, so book early. To enter, download the entry form from the Network's rally page and return it to the rally host, Jeremy Evans (morrismulliner@gmail.com). Dinner and other options are paid separately, with details by email in March/April. The hotel has a group rate of £165 a night for a double or £155 for a single: ring 01970 636333 and quote PWMN2027. June is peak season, so book rooms early.",
    tiers: [
      { name: "Rally entry", price: 25 },
    ],
    free: false,
    bookingUrl: "https://www.prewarminor.com/2027-pwmn-rali-glyndwr",
  },
];
