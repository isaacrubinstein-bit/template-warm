// ============================================================================
// SITE CONFIG — edit per-client. Schema matches template-modern & template-clean.
// ============================================================================

export interface SiteConfig {
  business: {
    name: string;
    shortName?: string;
    tagline: string;
    established: string;
    phone: string;
    phoneRaw: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    };
    hours: Array<{ day: string; hours: string }>;
  };
  hero: {
    handwritten: string;
    headline: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  founderNote: {
    name: string;
    signature: string;
    note: string[];
  };
  menu: Array<{
    category: string;
    items: Array<{ name: string; detail?: string; price?: string }>;
  }>;
  about: {
    eyebrow: string;
    headline: string;
    body: string[];
    badges: Array<{ label: string; sub?: string }>;
  };
  reviews: Array<{
    name: string;
    note: string;
    text: string;
  }>;
  seo: {
    title: string;
    description: string;
  };
}

export const siteConfig: SiteConfig = {
  business: {
    name: "Rosie's Corner Bakery",
    shortName: "Rosie's",
    tagline:
      "Real bread, real butter, real early mornings on the corner of 3rd & Main since 1987.",
    established: "1987",
    phone: "(608) 555-0174",
    phoneRaw: "+16085550174",
    email: "hello@rosiescorner.com",
    address: {
      street: "312 East 3rd Street",
      city: "Stoughton",
      state: "WI",
      zip: "53589",
    },
    hours: [
      { day: "Tue – Fri", hours: "6:30 am – 2:00 pm" },
      { day: "Saturday", hours: "6:30 am – 3:00 pm" },
      { day: "Sunday", hours: "7:00 am – noon" },
      { day: "Monday", hours: "Closed (we rest)" },
    ],
  },

  hero: {
    handwritten: "bread · pastry · coffee · good mornings",
    headline: "Baked this morning, probably still warm.",
    body:
      "A small corner bakery in downtown Stoughton. Sourdough, cardamom buns, the sticky buns our grandmother taught us to make, and strong coffee to go with them. We open at 6:30. Come by before the loaves are gone.",
    primaryCta: "See today's menu",
    secondaryCta: "Call in a whole-cake order",
  },

  founderNote: {
    name: "Rosie Andersen",
    signature: "— Rosie",
    note: [
      "My grandmother Margit opened this bakery on my second birthday. She taught me to braid challah on a stool in this kitchen before I could read.",
      "Almost forty years later the bakery is mine and Anders's (our youngest son). The recipes haven't changed — the butter is still European, the flour is still from Lonesome Stone Mill, and the first coffee still goes on at 4:45 a.m.",
      "If you're passing through Stoughton, poke your head in. We'll probably be covered in flour. That's usually a good sign.",
    ],
  },

  menu: [
    {
      category: "From the oven",
      items: [
        { name: "Country sourdough", detail: "24-hr levain, cast-iron crust", price: "$8" },
        { name: "Rye caraway boule", detail: "baked Wednesdays", price: "$9" },
        { name: "Cardamom buns", detail: "butter, cardamom, pearl sugar", price: "$4.50" },
        { name: "Morning sticky buns", detail: "grandmother's recipe", price: "$5" },
      ],
    },
    {
      category: "Pastry & sweets",
      items: [
        { name: "Butter croissants", detail: "laminated by hand", price: "$4" },
        { name: "Almond-cherry galette", detail: "seasonal", price: "$6" },
        { name: "Brown-butter blondies", price: "$4" },
        { name: "Kringle slices", detail: "Thursdays and Fridays", price: "$4.50" },
      ],
    },
    {
      category: "Coffee & chocolate",
      items: [
        { name: "Drip coffee", detail: "Kickapoo, Viroqua WI", price: "$3" },
        { name: "Espresso + milk", detail: "cortado · flat white · latte", price: "$4 – $5" },
        { name: "Hot chocolate", detail: "with Anders's whipped cream", price: "$4.50" },
      ],
    },
  ],

  about: {
    eyebrow: "Our corner of the world",
    headline: "Three generations. One oven.",
    body: [
      "The building on 3rd & Main was a drugstore when Margit Andersen bought it in 1987, down to the hand-painted tin ceiling. She knocked out a wall, dropped in a wood-fired oven from a retired pizzeria in Madison, and started baking the breads she grew up with in Gudbrandsdalen.",
      "The oven still runs. The tin ceiling is still there. Some of our regulars have been coming in since the morning we opened.",
    ],
    badges: [
      { label: "Butter from", sub: "Organic Valley, La Farge WI" },
      { label: "Flour from", sub: "Lonesome Stone Mill, Lone Rock WI" },
      { label: "Coffee from", sub: "Kickapoo Coffee Roasters" },
      { label: "Eggs from", sub: "Voss Farm, 7 miles east" },
    ],
  },

  reviews: [
    {
      name: "Anne L.",
      note: "regular since 1994",
      text: "I've been stopping in on the way to work for thirty years. Rosie remembers my order, my dog, and that my husband takes his coffee black. You can't buy that.",
    },
    {
      name: "Marcus T.",
      note: "drove in from Madison",
      text: "Made the trip to Stoughton just for the cardamom buns after my sister raved. She was right. Now I'm the one raving. Worth the drive twice a month.",
    },
    {
      name: "The Hedstrom family",
      note: "Friday morning regulars",
      text: "Our kids have had their birthday cake from Rosie's for twelve years running. Anders always finds a way to put their favorite flower on top. These are the small things that make a town.",
    },
  ],

  seo: {
    title: "Rosie's Corner Bakery — Stoughton, WI — breads, pastry, coffee since 1987",
    description:
      "A small corner bakery in downtown Stoughton, Wisconsin. Real sourdough, cardamom buns, sticky buns, and strong coffee. Family-run for three generations.",
  },
};
