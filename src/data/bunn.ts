export interface JourneyChapter {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  detailNote: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  progressRange: [number, number];
}

export type MenuCategory = "All" | "Espresso" | "Milk" | "Cold Brew" | "Desserts";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  price: string;
  shortNote: string;
  description: string;
  origin: string;
  elevation: string;
  recipe: string;
  pairing: string;
  tastingNotes: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface OriginLot {
  id: string;
  region: string;
  country: string;
  farm: string;
  altitude: string;
  process: string;
  varietal: string;
  roastLevel: string;
  harvestWindow: string;
  notes: string[];
  story: string;
  sensory: {
    acidity: number;
    sweetness: number;
    body: number;
    clarity: number;
    aroma: number;
  };
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "branch",
    number: "01",
    eyebrow: "Chapter One · Origin",
    title: "The Branch",
    subtitle: "Highland shade, morning mist & patience.",
    description:
      "At 2,050 meters, cool alpine nights slow each cherry's maturation. Beneath native acacia canopies, Arabica fruit deepens into glossy crimson spheres rich in natural sugars and floral precursors.",
    metricLabel: "Elevation",
    metricValue: "2,050 m",
    detailNote: "Shade-grown Heirloom & Bourbon varietals",
    image: "/images/journey-branch.jpg",
    imageAlt: "Ripe crimson coffee cherries clinging to a dewy olive-green branch",
    accentColor: "#627051",
    progressRange: [0.0, 0.165],
  },
  {
    id: "harvest",
    number: "02",
    eyebrow: "Chapter Two · Selection",
    title: "The Harvest",
    subtitle: "Picked strictly at peak crimson ripeness.",
    description:
      "Every lot is hand-sorted on the branch over multiple passes. Harvesters lift only deep ruby cherries, passing over unripe greens so every basket carries clean sweetness and zero astringency.",
    metricLabel: "Brix Sugar",
    metricValue: "22.4° Bx",
    detailNote: "Triple-pass selective hand picking",
    image: "/images/journey-harvest.jpg",
    imageAlt: "Farmer hands selectively harvesting ripe red coffee cherries into a woven basket",
    accentColor: "#9c5242",
    progressRange: [0.165, 0.33],
  },
  {
    id: "green",
    number: "03",
    eyebrow: "Chapter Three · Preparation",
    title: "Green Origin",
    subtitle: "Washed in mountain spring water, rested in linen.",
    description:
      "After wet fermentation strips away the fruit mucilage, raw seeds dry slowly on raised bamboo beds. At precisely 10.8% moisture, dense jade-green beans are sealed in breathable jute for sea voyage.",
    metricLabel: "Moisture",
    metricValue: "10.8%",
    detailNote: "14-day raised bed sun drying",
    image: "/images/journey-green.jpg",
    imageAlt: "Raw washed green coffee beans inside a jute sack on warm cream linen",
    accentColor: "#5e7153",
    progressRange: [0.33, 0.5],
  },
  {
    id: "roast",
    number: "04",
    eyebrow: "Chapter Four · Alchemy",
    title: "The Roast",
    subtitle: "Cast-iron warmth, first crack & rising smoke.",
    description:
      "Inside our restored drum roaster, radiant heat transforms herbaceous green seeds through golden cinnamon into satin espresso brown. Aromatic ribbons of caramel smoke signal peak sweetness.",
    metricLabel: "Drop Temp",
    metricValue: "204 °C",
    detailNote: "11m 40s small-batch profile · 15% development",
    image: "/images/journey-roast.jpg",
    imageAlt: "Dark roasted coffee beans tumbling in a cast-iron drum roaster with billowing smoke",
    accentColor: "#b47b49",
    progressRange: [0.5, 0.67],
  },
  {
    id: "grind",
    number: "05",
    eyebrow: "Chapter Five · Precision",
    title: "The Grind",
    subtitle: "Micron geometry tuned to morning humidity.",
    description:
      "Moments before brewing, rested beans meet 83mm flat steel burrs aligned to single-micron tolerances. The result is a velvet, unimodal cascade engineered to resist channeling under nine bars.",
    metricLabel: "Particle Size",
    metricValue: "240 µm",
    detailNote: "Calibrated twice daily before service",
    image: "/images/journey-grind.jpg",
    imageAlt: "Velvety freshly ground espresso powder falling from brass burrs into a ceramic dosing cup",
    accentColor: "#cf9c6d",
    progressRange: [0.67, 0.84],
  },
  {
    id: "extraction",
    number: "06",
    eyebrow: "Chapter Six · Ritual",
    title: "Extraction",
    subtitle: "Twenty-eight seconds to molten amber crema.",
    description:
      "At 93 °C and nine bars of pressure, water draws out toasted hazelnut, bergamot blossom, and dark cacao syrup. The final pour crowns warm stoneware with a shimmering caramel crema.",
    metricLabel: "Brew Ratio",
    metricValue: "1 : 2.1",
    detailNote: "19g dose · 40g yield · 28 seconds",
    image: "/images/journey-extraction.jpg",
    imageAlt: "Rich espresso extracting from a portafilter into a ceramic cup with golden crema",
    accentColor: "#b47b49",
    progressRange: [0.84, 1.0],
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Espresso",
  "Milk",
  "Cold Brew",
  "Desserts",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "single-origin-espresso",
    name: "Signature Espresso",
    category: "Espresso",
    price: "$4.80",
    shortNote: "Bergamot · Dark Cacao · Toasted Fig",
    description:
      "Pulled from our rotating seasonal single-origin lot. Dense, syrupy body finished with a luminous hazelnut crema ring.",
    origin: "Yirgacheffe, Ethiopia",
    elevation: "2,050 m",
    recipe: "19g in / 40g out · 28 sec · 93°C",
    pairing: "Dark Espresso Tart",
    tastingNotes: ["Bergamot", "70% Cacao", "Toasted Fig"],
    image: "/images/menu-espresso.jpg",
    imageAlt: "Steaming single-origin espresso with thick crema in a dark ceramic cup",
    featured: true,
  },
  {
    id: "cardamom-cortado",
    name: "Cardamom Cortado",
    category: "Espresso",
    price: "$5.40",
    shortNote: "Green Cardamom · Demerara · Velvet",
    description:
      "Equal parts ristretto and gently steamed organic whole milk infused with crushed green cardamom pods and warm brown sugar.",
    origin: "Antigua, Guatemala",
    elevation: "1,720 m",
    recipe: "18g ristretto · 60ml microfoam · 58°C",
    pairing: "Almond Butter Croissant",
    tastingNotes: ["Green Cardamom", "Praline", "Sweet Cream"],
    image: "/images/menu-cortado.jpg",
    imageAlt: "Espresso cortado served in a dark stoneware cup and saucer",
  },
  {
    id: "velvet-cappuccino",
    name: "Velvet Cappuccino",
    category: "Milk",
    price: "$5.80",
    shortNote: "Roasted Hazelnut · Silk Foam · Cocoa",
    description:
      "A harmonious triad of double espresso, warm grass-fed milk, and glossy hand-poured microfoam served in pre-warmed ceramic.",
    origin: "Huila, Colombia",
    elevation: "1,850 m",
    recipe: "19g double · 110ml microfoam · 60°C",
    pairing: "House Tiramisu",
    tastingNotes: ["Hazelnut", "Milk Chocolate", "Caramel"],
    image: "/images/menu-cappuccino.jpg",
    imageAlt: "Artisan cappuccino with intricate leaf latte art in a ceramic cup",
    featured: true,
  },
  {
    id: "honey-oat-latte",
    name: "Caramelized Honey Latte",
    category: "Milk",
    price: "$6.40",
    shortNote: "Wildflower Honey · Oat Milk · Nutmeg",
    description:
      "Slow-toasted wildflower honey folded directly beneath a syrupy double shot and silky barista-grade oat milk.",
    origin: "Huila, Colombia",
    elevation: "1,850 m",
    recipe: "19g double · 180ml oat milk · raw honey",
    pairing: "Almond Butter Croissant",
    tastingNotes: ["Toasted Honey", "Sweet Oat", "Warm Spice"],
    image: "/images/menu-latte.jpg",
    imageAlt: "Ceramic cup filled with velvety specialty latte art surrounded by coffee beans",
  },
  {
    id: "slow-drip-cold-brew",
    name: "18-Hour Slow Cold Brew",
    category: "Cold Brew",
    price: "$6.00",
    shortNote: "Black Cherry · Molasses · Crisp Finish",
    description:
      "Immersed overnight in chilled filtered mountain water for remarkable sweetness and zero bitterness. Poured over crystal ice.",
    origin: "Yirgacheffe, Ethiopia",
    elevation: "2,050 m",
    recipe: "1:9 immersion · 18 hrs · 4°C double-filtered",
    pairing: "Dark Espresso Tart",
    tastingNotes: ["Black Cherry", "Molasses", "Cocoa Nib"],
    image: "/images/menu-coldbrew.jpg",
    imageAlt: "Clear glass of amber cold brew coffee over glistening ice cubes",
    featured: true,
  },
  {
    id: "layered-iced-latte",
    name: "Iced Amber Latte",
    category: "Cold Brew",
    price: "$6.20",
    shortNote: "Brown Butter · Cold Milk · Espresso Ribbon",
    description:
      "Chilled organic milk layered over crystal cubes, crowned slowly with a fresh double espresso shot and whisper of vanilla bean.",
    origin: "Antigua, Guatemala",
    elevation: "1,720 m",
    recipe: "Double shot · 160ml chilled milk · crystal ice",
    pairing: "House Tiramisu",
    tastingNotes: ["Brown Butter", "Vanilla Pod", "Toffee"],
    image: "/images/menu-iced-latte.jpg",
    imageAlt: "Layered iced latte in a tall clear glass with swirling milk and espresso",
  },
  {
    id: "house-tiramisu",
    name: "House Espresso Tiramisu",
    category: "Desserts",
    price: "$8.90",
    shortNote: "Savoiardi · Mascarpone · Single-Origin Soak",
    description:
      "Prepared fresh each dawn with espresso-soaked ladyfingers, whipped mascarpone cream, and a fine veil of Dutch-process cacao.",
    origin: "House Pastry Studio",
    elevation: "Baked Daily",
    recipe: "Chilled 24 hrs · dusted to order",
    pairing: "Signature Espresso",
    tastingNotes: ["Mascarpone", "Roasted Espresso", "Dark Cacao"],
    image: "/images/menu-tiramisu.jpg",
    imageAlt: "Classic layered espresso tiramisu dusted with dark cocoa powder",
    featured: true,
  },
  {
    id: "dark-espresso-tart",
    name: "Dark Ganache Espresso Tart",
    category: "Desserts",
    price: "$9.20",
    shortNote: "72% Valrhona · Sea Salt · Cocoa Crust",
    description:
      "Crisp almond-cocoa pâte sucrée cradling silky 72% dark chocolate ganache infused with freshly ground espresso and flaky sea salt.",
    origin: "House Pastry Studio",
    elevation: "Small Batch",
    recipe: "Tempered dark chocolate · espresso infusion",
    pairing: "18-Hour Slow Cold Brew",
    tastingNotes: ["Bitter Chocolate", "Maldon Salt", "Espresso"],
    image: "/images/menu-tart.jpg",
    imageAlt: "Glossy dark chocolate espresso ganache tart plated on matte black ceramic",
  },
  {
    id: "almond-croissant",
    name: "Twice-Baked Almond Croissant",
    category: "Desserts",
    price: "$6.80",
    shortNote: "Cultured Butter · Frangipane · Toasted Almond",
    description:
      "Slow-laminated sourdough pastry dipped in light coffee-rum syrup, filled with roasted almond frangipane and baked until golden.",
    origin: "House Pastry Studio",
    elevation: "48h Ferment",
    recipe: "27 laminated layers · toasted almond flakes",
    pairing: "Velvet Cappuccino",
    tastingNotes: ["Browned Butter", "Marzipan", "Caramelized Sugar"],
    image: "/images/menu-croissant.jpg",
    imageAlt: "Golden twice-baked almond croissant served beside latte art on warm wood",
  },
];

export const ORIGIN_LOTS: OriginLot[] = [
  {
    id: "ethiopia",
    region: "Yirgacheffe",
    country: "Ethiopia",
    farm: "Worka Sakaro Cooperative",
    altitude: "2,050 – 2,180 m",
    process: "Washed · Raised Beds",
    varietal: "Indigenous Heirloom",
    roastLevel: "Light–Medium",
    harvestWindow: "November – January",
    notes: ["Bergamot", "White Peach", "Jasmine Honey"],
    story:
      "Cultivated by 320 smallholder families across misty forest gardens, Worka Sakaro delivers crystalline florals balanced by tea-like elegance and lingering citrus sweetness.",
    sensory: {
      acidity: 92,
      sweetness: 84,
      body: 66,
      clarity: 96,
      aroma: 95,
    },
  },
  {
    id: "colombia",
    region: "Huila",
    country: "Colombia",
    farm: "Finca El Mirador",
    altitude: "1,850 m",
    process: "Honey · Shade Dried",
    varietal: "Pink Bourbon",
    roastLevel: "Medium",
    harvestWindow: "May – August",
    notes: ["Caramelized Fig", "Hazelnut", "Blood Orange"],
    story:
      "Resting on volcanic clay slopes facing the Magdalena Valley, El Mirador balances velvety round body with vibrant stone-fruit lift—the backbone of our espresso bar.",
    sensory: {
      acidity: 78,
      sweetness: 93,
      body: 86,
      clarity: 84,
      aroma: 89,
    },
  },
  {
    id: "guatemala",
    region: "Antigua",
    country: "Guatemala",
    farm: "La Esperanza Estate",
    altitude: "1,720 m",
    process: "Washed · Spring Water",
    varietal: "Red Bourbon",
    roastLevel: "Medium–Dark",
    harvestWindow: "January – March",
    notes: ["Dark Cacao", "Cardamom", "Toasted Almond"],
    story:
      "Sheltered between three volcanic peaks, mineral-rich soil imparts unmistakable cocoa depth and warm spice structure suited for milk pairings and slow afternoon pours.",
    sensory: {
      acidity: 68,
      sweetness: 87,
      body: 92,
      clarity: 79,
      aroma: 85,
    },
  },
];

export const BRAND_INFO = {
  name: "BUNN",
  tagline: "Specialty Coffee & Small-Batch Roastery",
  address: "14 Cedar Courtyard, Moda District",
  city: "Istanbul, Türkiye (Fictional Studio)",
  email: "hello@bunnroastery.example",
  phone: "+90 216 555 0148",
  hours: [
    { days: "Mon – Fri", time: "07:30 – 19:30" },
    { days: "Sat – Sun", time: "08:30 – 20:30" },
    { days: "Cupping Bar", time: "Fridays · 16:00" },
  ],
  note: "Portfolio demonstration — brand details, menu pricing, and reservations are fictional.",
};
