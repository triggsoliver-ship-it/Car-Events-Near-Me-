import type { CarEvent } from "@/lib/types";

// Organiser-confirmed listings from Car Events Near Me outreach replies,
// continued from lib/seed12.ts (same id sequence). Added 8 Dec 2026.
export const SEED_13: CarEvent[] = [
  // Biddenden Tractorfest 2027 — added 8 Dec 2026. Lucy Hegarty (organiser,
  // info@tractorfest.co.uk) replied 8 Dec 2026 11:00 to the 4 Dec follow-up:
  // "I'm happy for you to list us as an event - please can you let me know
  // when you have done it so I can check it." She added: "We already have our
  // agreement with SRV in place so I'm not looking for a new ticketing
  // solution" — do NOT pitch ticketing to Tractorfest again.
  //
  // Verified 8 Dec 2026 live in the browser on tractorfest.co.uk (home, /about/,
  // /prices/): "21st & 22nd August 2027"; "Saturday 21st & Sunday 22nd August
  // 2027"; "Holden Farm, Sissinghurst Road, Biddenden, Kent TN27 8EZ"; "the
  // 13th year"; "around 300 expected to exhibit"; steam engines, horticultural
  // machinery, stationary engines, classic cars and emergency vehicles; arena
  // "vehicle displays, falconry, fun dog show and sheep show"; "Tickets ... on
  // sale spring 2027"; daily capacity limit, "no tickets will be available on
  // the gate"; volunteer-run with the Kent County Agricultural Society
  // (charity 1001191); "donated over £220,000" since 2013. No 2027 prices or
  // opening times published yet, so none shown. Booking link = the site's
  // prices page until the 2027 SRV (TicketSrv) link is live.
  //
  // Photo: Lucy sent "20250817-Tractorest25-0027.jpg" on 16 Dec 2026 11:09
  // ("I've attached a photo for use"), classic cars and a Model T van at the
  // 2025 show. No credit asked for, so no IMAGE_CREDITS entry.
  {
    id: 1751,
    name: "Biddenden Tractorfest",
    type: "show",
    categories: ["classic"],
    region: "South East",
    county: "Kent",
    town: "Biddenden",
    venue: "Holden Farm, Sissinghurst Road, Biddenden, Kent TN27 8EZ",
    start: "2027-08-21",
    end: "2027-08-22",
    img: 2272281,
    imgUrl: "https://careventsnearme.uk/photos/biddenden-tractorfest-2025-classics.jpg",
    organiser: "Biddenden Tractorfest",
    desc:
      "Biddenden Tractorfest returns to the fields of Holden Farm, Sissinghurst Road, on Saturday 21 and Sunday 22 August 2027, its 13th year. Tractors are the heart of it, with around 300 expected to exhibit over the weekend, alongside steam engines, horticultural machinery, stationary engines, classic cars and emergency vehicles. The arenas have vehicle displays, falconry, a fun dog show and a sheep show, plus craft demonstrations such as wood turning, spinning and chainsaw carving, with live music, local food and drink and a curated line-up of local businesses, makers and charities. It's run entirely by volunteers with the support of the Kent County Agricultural Society, and since 2013 it has donated over £220,000 to local charities and groups. Tickets go on sale in spring 2027. Each day has a capacity limit and the organisers expect tickets to sell out in advance, with none available on the gate, so book early. Classic car, motorcycle and commercial vehicle owners apply to exhibit through the Exhibit page on the Tractorfest website. Enquiries: info@tractorfest.co.uk.",
    tiers: [],
    bookingUrl: "https://www.tractorfest.co.uk/prices/",
  },

  // Shanes Castle May Day Steam Rally 2027 — added 14 Dec 2026. Rachel
  // (Booking Office, shanescastlebookings@gmail.com) said yes on 30 Nov 2026
  // ("we would love to have a page on the site") and asked us to wait for
  // their new website. On 14 Dec 2026 15:48 she sent the new site, the dates
  // ("Sunday 2nd & Monday 3rd May 2027 from 10am onwards") and an aerial
  // photo: "I am happy for you to use". The photo carries the watermark
  // "Photos by Brian Millar", so he is credited in IMAGE_CREDITS.
  //
  // Verified 14 Dec 2026 on shanescastlesteamrally.co.uk (home, /prices, /map):
  // - "Sunday 2nd & Monday 3rd May 2027"; "Rally Open 10am - 5pm"
  // - "Shanes Castle Estate, near Antrim" (no road or postcode on the new
  //   site, so none given here)
  // - "15k-18k over the two days"; "over 800 exhibitors"; logo "Est. 2000"
  // - Early Bird: Adult £17, Students (11-17yrs) £11, Children (10 and under)
  //   free; car parking free; tickets also "at the gate by cash or card" (gate
  //   price not stated, so not shown); fast-track lane for pre-booked tickets
  // - dogs welcome on leads
  // - tickets on Ticketebo; exhibitor, trader, camping and craft bookings on
  //   the site's /bookings page ("Exhibitors will be able to enter their
  //   vehicles shortly" — Rachel, 14 Dec)
  {
    id: 1752,
    name: "Shanes Castle May Day Steam Rally",
    type: "show",
    categories: ["classic"],
    region: "Northern Ireland",
    county: "County Antrim",
    town: "Antrim",
    venue: "Shanes Castle Estate, near Antrim, County Antrim",
    start: "2027-05-02",
    end: "2027-05-03",
    img: 2272281,
    imgUrl: "https://careventsnearme.uk/photos/shanes-castle-steam-rally-aerial.jpg",
    organiser: "Shanes Castle Steam Rally",
    desc:
      "The Shanes Castle May Day Steam Rally fills the Shanes Castle Estate near Antrim over the May bank holiday: Sunday 2 and Monday 3 May 2027, open 10am to 5pm both days. Running since 2000, it draws over 800 exhibitors and crowds of 15,000 to 18,000 across the two days. Expect steam engines, vintage tractors, commercial vehicles, classic cars, stationary engines, threshing mills and stonebreakers, with working arenas for threshing, baling, timber sawing and stone breaking. Craft demonstrations include blacksmithing, stone carving, basket weaving and bread baking, and there are steam engine rides, a fairground with more than thirty rides and side shows, a mobile open farm, stunt riding, RTC rescue, birds of prey and Army displays. Early-bird tickets are £17 for adults and £11 for students aged 11 to 17, and children aged 10 and under go free. Car parking is free. Tickets are also sold at the gate by cash or card, and pre-booked ticket holders get a fast-track lane. Dogs are welcome on leads. Exhibitors, traders, campers and craft stalls book through the rally website's 2027 bookings page. Enquiries: shanescastlebookings@gmail.com.",
    tiers: [
      { name: "Early Bird Adult", price: 17 },
      { name: "Early Bird Student (11-17)", price: 11 },
      { name: "Child (10 and under)", price: 0 },
    ],
    free: false,
    bookingUrl: "https://www.ticketebo.co.uk/shanes-castle-steam-rally/shanes-castle-may-day-steam-rally-2027",
  },

  // London to Southend Classic Vehicle Run 2027 — added 18 Dec 2026. Craig
  // Smith (london2southendvehiclerun@outlook.com) replied 17 Dec 2026 19:45 to
  // the 2 Dec follow-up: "I had to wait for Southend Council to approve the
  // date of the 25th July 2027 before we could advertise the date and now we
  // are ready to advertise the date, we dont advertise entry to non members
  // of our club until April 2027."
  //
  // Verified 18 Dec 2026 in the browser on essexclassicvehicles.co.uk/l2s:
  // "Save the Date Sunday 25th July 2027"; "Application dates will be
  // released in the spring"; starts "from Fairlop Waters Country Park in
  // Ilford", "approximately 50 miles" of Essex roads and lanes to Southend on
  // Sea; "open to all vehicles, cars, bikes, light goods and military age 25
  // and older"; navigator advised; can join "directly at Southend"; "The
  // finish again was at Southchurch Park East, Southend" (latest run); "helps
  // raise money for local charities". No 2027 times, fees or finish venue
  // published, so none shown. No photo yet: stock fallback image.
  {
    id: 1753,
    name: "London to Southend Classic Vehicle Run",
    type: "classic",
    region: "East of England",
    county: "Essex",
    town: "Southend-on-Sea",
    venue: "Starts at Fairlop Waters Country Park, Ilford, and finishes in Southend-on-Sea",
    start: "2027-07-25",
    end: "2027-07-25",
    img: 248687,
    organiser: "South Eastern Vintage & Classic Vehicle Club",
    desc:
      "The South Eastern Vintage & Classic Vehicle Club's annual pilgrimage to the seaside returns on Sunday 25 July 2027. The London to Southend Classic Vehicle Run sets off from Fairlop Waters Country Park in Ilford and follows roughly 50 miles of Essex roads and country lanes before dropping down into Southend-on-Sea. It is open to cars, motorcycles, light goods and military vehicles aged 25 years and older. The route is driven from written run instructions, so a navigator is a good idea, and owners whose vehicles are not up to the full distance can join the club directly at Southend. Recent runs have come along the seafront before finishing at Southchurch Park East, where everyone gathers to catch up. The event helps raise money for local charities. Entry for drivers who are not club members opens in April 2027, through the club's run page. Enquiries: london2southendvehiclerun@outlook.com.",
    tiers: [],
    bookingUrl: "https://www.essexclassicvehicles.co.uk/l2s",
  },

  // British Commercial Vehicle Museum, Classic Motorcycle Show and Autumn
  // Transport Show 2027 — added 22 Dec 2026 from Alice's 19 Dec 2026 14:22
  // email (enquiries@britishcommercialvehiclemuseum.com) listing the 2027
  // dates. The museum's general listing (1726, lib/seed11.ts) is now the
  // Spring Transport Show.
  //
  // Verified 22 Dec 2026 on the museum's event pages: "23 May 2027", "In
  // conjunction with the VMCC ... Veteran, Vintage and Classic motorcycles
  // ... Open to non-member owners also", "Non-Members' Entries are FREE";
  // "26 Sep 2027", "Our annual show of Classic Trucks, Buses, Vans and Cars,
  // including some surprises from overseas", Lorry Driving Simulator and
  // cinema, "Vehicle Entries are FREE". No show times or visitor prices
  // published, so none shown.
  {
    id: 1754,
    name: "Classic Motorcycle Show (British Commercial Vehicle Museum)",
    type: "show",
    categories: ["classic"],
    region: "North West",
    county: "Lancashire",
    town: "Leyland",
    venue: "British Commercial Vehicle Museum, King Street, Leyland, Lancashire, PR25 2LE",
    start: "2027-05-23",
    end: "2027-05-23",
    img: 2272281,
    organiser: "British Commercial Vehicle Museum",
    desc:
      "The British Commercial Vehicle Museum in Leyland hosts its Classic Motorcycle Show on Sunday 23 May 2027, run in conjunction with the Vintage Motor Cycle Club (VMCC). Expect veteran, vintage and classic motorcycles. The show is open to owners who aren't VMCC members too, and their entries are free. The museum's own collection of Leyland, Albion, AEC, Maudslay, Thornycroft and Scammell vehicles is on display as well. Show times and visitor prices aren't published yet, so check the museum's website before you travel. The museum is 3 minutes from M6 junction 28.",
    tiers: [],
    bookingUrl: "https://www.britishcommercialvehiclemuseum.com/upcoming-events/classic-motorcycle-show/",
  },

  {
    id: 1755,
    name: "Autumn Transport Show (British Commercial Vehicle Museum)",
    type: "show",
    categories: ["classic"],
    region: "North West",
    county: "Lancashire",
    town: "Leyland",
    venue: "British Commercial Vehicle Museum, King Street, Leyland, Lancashire, PR25 2LE",
    start: "2027-09-26",
    end: "2027-09-26",
    img: 2272281,
    organiser: "British Commercial Vehicle Museum",
    desc:
      "The British Commercial Vehicle Museum's annual Autumn Transport Show returns on Sunday 26 September 2027, bringing classic trucks, buses, vans and cars to Leyland, including some surprises from overseas. Vehicle entries are free. While you're there, try the museum's lorry driving simulator or watch a film in its cinema, and see the collection of Leyland, Albion, AEC, Maudslay, Thornycroft and Scammell vehicles. Show times and visitor prices aren't published yet, so check the museum's website before you travel. The museum is 3 minutes from M6 junction 28.",
    tiers: [],
    bookingUrl: "https://www.britishcommercialvehiclemuseum.com/upcoming-events/autumn-transport-show-2/",
  },
];
