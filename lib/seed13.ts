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
    organiser: "Biddenden Tractorfest",
    desc:
      "Biddenden Tractorfest returns to the fields of Holden Farm, Sissinghurst Road, on Saturday 21 and Sunday 22 August 2027, its 13th year. Tractors are the heart of it, with around 300 expected to exhibit over the weekend, alongside steam engines, horticultural machinery, stationary engines, classic cars and emergency vehicles. The arenas have vehicle displays, falconry, a fun dog show and a sheep show, plus craft demonstrations such as wood turning, spinning and chainsaw carving, with live music, local food and drink and a curated line-up of local businesses, makers and charities. It's run entirely by volunteers with the support of the Kent County Agricultural Society, and since 2013 it has donated over £220,000 to local charities and groups. Tickets go on sale in spring 2027. Each day has a capacity limit and the organisers expect tickets to sell out in advance, with none available on the gate, so book early. Classic car, motorcycle and commercial vehicle owners apply to exhibit through the Exhibit page on the Tractorfest website. Enquiries: info@tractorfest.co.uk.",
    tiers: [],
    bookingUrl: "https://www.tractorfest.co.uk/prices/",
  },
];
