import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Palette,
  Moon,
  Sun,
  Gem,
  Shirt,
  Heart,
  ArrowRight,
  Filter,
  Mail,
  Menu,
  X,
  Wand2,
  Crown,
  Droplets,
  Scissors,
  ShoppingBag,
  CircleDot,
} from "lucide-react";

const undertones = [
  {
    name: "Warm",
    tag: "Golden, peachy, sun-kissed",
    blush: "from-amber-100 to-rose-100",
    text: "Warm undertones look radiant in earthy, golden, and spicy shades. Think camel coats, terracotta dresses, olive blazers, ivory knits, and muted gold accessories.",
    vein: "Veins look more green or olive.",
    jewelry: "Gold jewelry brightens the face more than silver.",
    sun: "Skin tans easily and may turn golden brown.",
    best: ["Camel", "Olive", "Terracotta", "Cream", "Mustard", "Chocolate"],
    worst: ["Icy Blue", "Pure White", "Neon Pink", "Cool Grey"],
    palette: ["#C59A5B", "#C97C5D", "#8B7B4A", "#F3E7D3", "#9A6735"],
  },
  {
    name: "Cool",
    tag: "Rosy, blue-based, crisp",
    blush: "from-pink-100 to-slate-100",
    text: "Cool undertones shine in elegant, blue-based shades. Soft rose, lavender, pearl white, navy, charcoal, and silver details create a polished magazine look.",
    vein: "Veins look more blue or purple.",
    jewelry: "Silver jewelry looks cleaner and more luminous.",
    sun: "Skin burns first or turns pink before tanning.",
    best: ["Rose", "Lavender", "Navy", "Pearl", "Charcoal", "Berry"],
    worst: ["Orange", "Mustard", "Camel", "Rust"],
    palette: ["#C88DA8", "#9B8FCB", "#394867", "#F8F4F1", "#6B3F5F"],
  },
  {
    name: "Neutral",
    tag: "Balanced, soft, flexible",
    blush: "from-stone-100 to-pink-50",
    text: "Neutral undertones can wear both warm and cool tones, especially softened versions. Taupe, blush beige, muted mauve, espresso, soft navy, and champagne are effortless choices.",
    vein: "Veins look blue-green or are difficult to identify clearly.",
    jewelry: "Both gold and silver look good, but soft champagne may look best.",
    sun: "Skin may tan gradually with mild redness.",
    best: ["Taupe", "Blush", "Mauve", "Espresso", "Champagne", "Soft Navy"],
    worst: ["Harsh Neon", "Flat Black", "Overly Bright Yellow"],
    palette: ["#B8A08D", "#E6B7B7", "#A17882", "#4A332D", "#D9C7A7"],
  },
];

const shadeHex = {
  Camel: "#C19A6B", Olive: "#7A8450", Terracotta: "#C66B4E", Cream: "#F3E7D3", Mustard: "#D6A935",
  Chocolate: "#5A3428", "Icy Blue": "#BFD7EA", "Pure White": "#FFFFFF", "Neon Pink": "#FF4FB8",
  "Cool Grey": "#9CA3AF", Rose: "#D98CA8", Lavender: "#B8A7D9", Navy: "#253858", Pearl: "#F8F4F1",
  Charcoal: "#3D3D3D", Berry: "#8A315A", Orange: "#D97745", Rust: "#A94F32", Taupe: "#B8A08D",
  Blush: "#E6B7B7", Mauve: "#A17882", Espresso: "#4A332D", Champagne: "#D9C7A7", "Soft Navy": "#394867",
  "Harsh Neon": "#B6FF00", "Flat Black": "#111111", "Overly Bright Yellow": "#FFE600", Emerald: "#0F7B5F",
  Teal: "#157A7E", Coral: "#E97863", Ivory: "#FFF4E2", Cobalt: "#2454C6", Gold: "#C8A45D",
  Plum: "#6E3A68", Sage: "#A9B68F", Denim: "#557A95", Burgundy: "#7B2638", Cocoa: "#3B2924",
  Mint: "#B8DCC0", "Dusty Blue": "#8EA7BD", "Soft Black": "#2A2728", "Powder Pink": "#E7B9C5",
};

const faceJewelryGuide = [
  { face: "Round Face", earrings: "Long drop earrings, thin vertical earrings, angular hoops", avoid: "Very small round studs or heavy circular earrings", reason: "Vertical jewellery visually lengthens the face and balances softness." },
  { face: "Oval Face", earrings: "Studs, hoops, drops, pearls, statement earrings", avoid: "Overly long earrings that stretch the face too much", reason: "Oval faces are balanced, so most jewellery styles work well." },
  { face: "Square Face", earrings: "Round hoops, soft pearls, curved drop earrings", avoid: "Sharp square earrings or very angular pieces", reason: "Rounded jewellery softens strong jawlines and adds elegance." },
  { face: "Heart Face", earrings: "Teardrop earrings, chandelier earrings, bottom-heavy designs", avoid: "Very wide earrings near the forehead area", reason: "Wider lower jewellery balances a narrower chin." },
  { face: "Long Face", earrings: "Studs, hoops, clustered earrings, medium chandeliers", avoid: "Very long thin earrings", reason: "Width around the ears helps balance facial length." },
  { face: "Diamond Face", earrings: "Soft drops, curved hoops, delicate chandeliers", avoid: "Very sharp geometric earrings", reason: "Soft curves balance sharper cheekbones." },
];

const necklineJewelryGuide = [
  { neckline: "V-Neck", necklace: "Pendant chain, V-shaped necklace, slim layered chain", styling: "Follow the V shape so the neck looks longer and cleaner." },
  { neckline: "Off Shoulder", necklace: "Choker, short pearl necklace, statement collar necklace", styling: "Keep jewellery close to the neck because shoulders are already open." },
  { neckline: "Turtleneck", necklace: "Long chain, layered necklace, bold pendant over the fabric", styling: "Long jewellery adds vertical lines and prevents the look from feeling heavy." },
  { neckline: "Round Neck", necklace: "Short chain, small pendant, curved necklace", styling: "Choose jewellery that follows the round neckline smoothly." },
  { neckline: "Shirt Collar", necklace: "Thin chain, pearl studs, small pendant inside open collar", styling: "Keep it minimal for a polished formal or old-money look." },
];

const hairstyleNeckGuide = [
  { hair: "High Bun / Sleek Bun", bestWith: "Off-shoulder, boat neck, halter neck", effect: "Shows the neck and shoulders clearly, giving an elegant formal look." },
  { hair: "Open Wavy Hair", bestWith: "V-neck, sweetheart neck, square neck", effect: "Soft waves balance structured necklines and create a romantic look." },
  { hair: "Ponytail", bestWith: "Shirt collar, high neck, blazer outfits", effect: "Looks clean, smart, and suitable for formal or streetwear styling." },
  { hair: "Short Hair / Bob Cut", bestWith: "Round neck, square neck, statement earrings", effect: "Keeps the face visible and makes jewellery stand out more." },
];

const colorTheoryCombos = [
  { base: "Orange", opposite: "Blue", baseHex: "#D97745", oppositeHex: "#315C9A", mood: "Energetic + polished", styling: "Burnt orange with denim blue, navy trousers, or a blue handbag gives a balanced high-fashion contrast." },
  { base: "Red", opposite: "Green", baseHex: "#B64040", oppositeHex: "#4F7A58", mood: "Bold + elegant", styling: "Wine red with olive green looks richer and more wearable than very bright red and green." },
  { base: "Yellow", opposite: "Purple", baseHex: "#D6A935", oppositeHex: "#7356A5", mood: "Creative + royal", styling: "Mustard yellow pairs beautifully with plum, lavender, or muted purple accessories." },
  { base: "Pink", opposite: "Sage Green", baseHex: "#D98CA8", oppositeHex: "#6F8F72", mood: "Soft + fresh", styling: "Blush pink with sage green creates a gentle romantic look, perfect for Korean-inspired outfits." },
  { base: "Brown", opposite: "Soft Blue", baseHex: "#7A4F3D", oppositeHex: "#8DB6C7", mood: "Old money + calm", styling: "Chocolate brown with powder blue or muted denim gives a clean luxury aesthetic." },
  { base: "Cream", opposite: "Deep Cocoa", baseHex: "#F3E7D3", oppositeHex: "#3B2924", mood: "Minimal + premium", styling: "Cream and deep cocoa create a soft neutral contrast that works for formal, casual, and old-money looks." },
];

const colorMatchGuide = [
  { color: "Orange", hex: "#D97745", bestMatch: "Blue", matchHex: "#315C9A", alsoWorks: ["Cream", "Chocolate", "Denim", "Muted Gold"], outfit: "Orange top + blue denim jeans + cream bag", reason: "Blue is opposite orange on the color wheel, so it balances the warmth and creates a stylish contrast." },
  { color: "Blue", hex: "#315C9A", bestMatch: "Orange", matchHex: "#D97745", alsoWorks: ["White", "Camel", "Silver", "Soft Grey"], outfit: "Blue shirt + camel trousers + orange scarf", reason: "Orange adds warmth to blue and makes the outfit look more energetic and fashionable." },
  { color: "Red", hex: "#B64040", bestMatch: "Green", matchHex: "#4F7A58", alsoWorks: ["Ivory", "Black Brown", "Gold", "Beige"], outfit: "Wine red dress + olive green heels or bag", reason: "Green softens red and gives a bold but elegant complementary combination." },
  { color: "Green", hex: "#4F7A58", bestMatch: "Red / Pink", matchHex: "#D98CA8", alsoWorks: ["Cream", "Tan", "Brown", "Champagne"], outfit: "Sage green top + blush pink dupatta or bag", reason: "Pink and red-based shades sit opposite green, giving a fresh and balanced look." },
  { color: "Yellow", hex: "#D6A935", bestMatch: "Purple", matchHex: "#7356A5", alsoWorks: ["White", "Navy", "Olive", "Chocolate"], outfit: "Mustard yellow top + plum skirt or purple accessories", reason: "Purple gives yellow a royal contrast and prevents the outfit from looking too plain." },
  { color: "Purple", hex: "#7356A5", bestMatch: "Yellow", matchHex: "#D6A935", alsoWorks: ["Pearl", "Silver", "Dusty Pink", "Charcoal"], outfit: "Lavender blouse + mustard sling bag or gold jewelry", reason: "Yellow brightens purple and makes the look creative, soft, and eye-catching." },
  { color: "Pink", hex: "#D98CA8", bestMatch: "Sage Green", matchHex: "#6F8F72", alsoWorks: ["Cream", "Pearl", "Mauve", "Soft Brown"], outfit: "Blush pink dress + sage green cardigan or handbag", reason: "Soft green balances pink beautifully and gives a romantic Korean-fashion feel." },
  { color: "Brown", hex: "#7A4F3D", bestMatch: "Soft Blue", matchHex: "#8DB6C7", alsoWorks: ["Cream", "Gold", "Olive", "Beige"], outfit: "Chocolate blazer + powder blue shirt + cream trousers", reason: "Soft blue cools down brown and creates an old-money, expensive-looking contrast." },
];

const gallery = [
  { title: "Soft Casual Linen", style: "Casual", tone: "Warm", height: "h-80", img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80" },
  { title: "Blush Korean Minimal", style: "Korean fashion", tone: "Neutral", height: "h-96", img: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80" },
  { title: "Muted Gold Evening", style: "Party wear", tone: "Warm", height: "h-72", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80" },
  { title: "Old Money Tailoring", style: "Old money aesthetic", tone: "Neutral", height: "h-96", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80" },
  { title: "Streetwear Coffee Run", style: "Streetwear", tone: "Cool", height: "h-80", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80" },
  { title: "Pearl Satin Moment", style: "Party wear", tone: "Cool", height: "h-72", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80" },
];

const dressStyles = [
  { title: "A-line Dresses", icon: Sparkles, tip: "Creates a balanced silhouette and works beautifully for brunch, college events, and semi-formal occasions.", colors: "Blush, cream, sage, dusty rose" },
  { title: "Bodycon Dresses", icon: Heart, tip: "Choose structured fabric for a clean fit. Add an oversized blazer for a premium editorial look.", colors: "Mocha, berry, black-brown, soft navy" },
  { title: "Wrap Dresses", icon: Gem, tip: "Universally flattering because it defines the waist and creates an elegant neckline.", colors: "Mauve, terracotta, champagne, olive" },
  { title: "Casual Outfits", icon: Shirt, tip: "Use relaxed basics with one statement piece: a belt, bag, sunglasses, or textured knitwear.", colors: "Beige, denim blue, ivory, taupe" },
  { title: "Formal Outfits", icon: Palette, tip: "Keep the palette minimal and polished. Pair tailored pieces with delicate metal accessories.", colors: "Espresso, pearl white, charcoal, muted gold" },
];

const faceShapeStyles = {
  Round: { earrings: "Long drops, slim vertical earrings", neckline: "V-neck, sweetheart neck", hair: "Long layers, side part, high ponytail", blush: "High and outward toward temples", brows: "Soft angled brows", reason: "Adds lift and length." },
  Oval: { earrings: "Studs, hoops, pearls, statement earrings", neckline: "Square, off-shoulder, V-neck", hair: "Almost all styles", blush: "Natural cheekbone placement", brows: "Soft arch or natural brows", reason: "Keeps balanced symmetry." },
  Square: { earrings: "Hoops, pearls, curved drops", neckline: "Scoop, round, sweetheart", hair: "Soft waves, curtain bangs", blush: "Soft diagonal blend", brows: "Soft rounded arch", reason: "Softens strong angles." },
  Heart: { earrings: "Teardrops, bottom-heavy earrings", neckline: "V-neck, scoop, sweetheart", hair: "Chin-length layers, side-swept bangs", blush: "Outer cheekbones", brows: "Soft curved brows", reason: "Balances forehead and chin." },
  Long: { earrings: "Studs, hoops, clustered earrings", neckline: "Boat, round, high neck", hair: "Curtain bangs, side volume", blush: "Horizontal across cheeks", brows: "Straighter brows", reason: "Adds width instead of height." },
  Diamond: { earrings: "Soft drops, curved hoops", neckline: "Boat, scoop, off-shoulder", hair: "Side part, chin-length layers", blush: "Softly below cheekbones", brows: "Soft angled brows", reason: "Softens sharp cheekbones." },
};

const styleVibes = {
  Minimal: { outfit: "Ivory top, tailored trousers, small gold/silver jewellery", note: "Clean lines, fewer colors, premium fabrics." },
  Korean: { outfit: "Blush cardigan, straight skirt, soft handbag, delicate jewellery", note: "Soft shades, gentle silhouettes, polished cuteness." },
  "Old Money": { outfit: "Cream shirt, brown blazer, pearl studs, loafers", note: "Neutrals, tailoring, quiet luxury accessories." },
  Streetwear: { outfit: "Oversized jacket, denim, sneakers, statement bag", note: "Contrast, layering, confident casual styling." },
  Party: { outfit: "Satin dress, metallic jewellery, sleek hair, glossy lips", note: "Shine, structure, and one statement detail." },
};

const seasons = {
  Spring: { label: "Light + Warm", colors: ["Cream", "Coral", "Mint", "Gold", "Camel"], makeup: "Peach blush, coral lip, soft gold highlight" },
  Summer: { label: "Light + Cool", colors: ["Rose", "Lavender", "Pearl", "Dusty Blue", "Mauve"], makeup: "Rose blush, pink lip, pearl shimmer" },
  Autumn: { label: "Deep + Warm", colors: ["Olive", "Terracotta", "Mustard", "Chocolate", "Gold"], makeup: "Terracotta blush, brown liner, warm nude lip" },
  Winter: { label: "Deep + Cool", colors: ["Navy", "Berry", "Charcoal", "Cobalt", "Pure White"], makeup: "Berry lip, cool contour, defined liner" },
  Neutral: { label: "Balanced", colors: ["Taupe", "Blush", "Champagne", "Espresso", "Soft Navy"], makeup: "Mauve blush, rose-brown lip, champagne highlight" },
};

const capsuleWardrobe = {
  Warm: ["Cream knit top", "Olive shirt", "Camel trousers", "Chocolate blazer", "Terracotta dress", "Gold hoops", "Brown sandals"],
  Cool: ["Pearl blouse", "Navy jeans", "Lavender cardigan", "Charcoal blazer", "Berry dress", "Silver hoops", "Black loafers"],
  Neutral: ["Taupe top", "Blush shirt", "Espresso trousers", "Soft navy blazer", "Mauve dress", "Champagne chain", "Beige flats"],
};

const styles = ["All", "Casual", "Streetwear", "Korean fashion", "Old money aesthetic", "Party wear"];
const tones = ["All", "Warm", "Cool", "Neutral"];
const skinDepths = ["Light", "Medium / Wheatish", "Dusky / Deep"];
const styleOptions = ["Minimal", "Korean", "Old Money", "Streetwear", "Party"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function getSeason(depth, undertone) {
  if (undertone === "Neutral") return "Neutral";
  if (undertone === "Warm" && depth === "Light") return "Spring";
  if (undertone === "Warm") return "Autumn";
  if (undertone === "Cool" && depth === "Light") return "Summer";
  return "Winter";
}

function ColorChip({ name }) {
  const color = shadeHex[name] || "#D9C7A7";
  const darkText = ["Cream", "Pearl", "Pure White", "Icy Blue", "Champagne", "Yellow", "Overly Bright Yellow", "Harsh Neon", "Ivory", "Mint", "Dusty Blue", "Powder Pink"].includes(name);
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/35 px-3 py-2 text-sm font-medium shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10">
      <span className="h-7 w-7 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: color }} />
      <span className={darkText ? "text-[#4A332D] dark:text-[#F8F0E7]" : ""}>{name}</span>
    </span>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9A6735] dark:text-[#E6C982]">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl font-semibold md:text-6xl">{title}</h2>
      {desc && <p className="mt-5 text-[#6B5149] dark:text-[#E3D1C0]">{desc}</p>}
    </motion.div>
  );
}

function InfoCard({ icon: Icon = Sparkles, title, children }) {
  return (
    <div className="rounded-[2rem] border border-white/40 bg-white/45 p-6 shadow-xl backdrop-blur transition hover:-translate-y-1 hover:bg-white/65 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-[#C8A45D]/20 text-[#9A6735] dark:bg-[#E6C982]/20 dark:text-[#E6C982]">
        <Icon size={21} />
      </div>
      <h3 className="font-serif text-2xl font-semibold">{title}</h3>
      <div className="mt-3 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]">{children}</div>
    </div>
  );
}

export default function FashionColorAnalysisSite() {
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedTone, setSelectedTone] = useState("Warm");
  const [styleFilter, setStyleFilter] = useState("All");
  const [toneFilter, setToneFilter] = useState("All");
  const [selectedTheoryColor, setSelectedTheoryColor] = useState("Orange");

  const [quizDepth, setQuizDepth] = useState("Medium / Wheatish");
  const [quizUndertone, setQuizUndertone] = useState("Warm");
  const [quizFace, setQuizFace] = useState("Round");
  const [quizVibe, setQuizVibe] = useState("Old Money");

  const activeTone = undertones.find((u) => u.name === selectedTone) || undertones[0];
  const activeTheoryColor = colorMatchGuide.find((item) => item.color === selectedTheoryColor) || colorMatchGuide[0];
  const quizSeasonName = getSeason(quizDepth, quizUndertone);
  const quizSeason = seasons[quizSeasonName];
  const quizFaceGuide = faceShapeStyles[quizFace];
  const quizStyle = styleVibes[quizVibe];
  const quizCapsule = capsuleWardrobe[quizUndertone];

  const filteredGallery = useMemo(() => {
    return gallery.filter((item) => {
      const styleMatch = styleFilter === "All" || item.style === styleFilter;
      const toneMatch = toneFilter === "All" || item.tone === toneFilter;
      return styleMatch && toneMatch;
    });
  }, [styleFilter, toneFilter]);

  const navItems = ["Home", "Color Analysis", "Style Quiz", "Gallery", "Color Theory", "Dress Styles"];

  return (
    <div className={dark ? "dark" : ""}>
      <main className="min-h-screen overflow-hidden bg-[#F8F0E7] text-[#4A332D] transition-colors duration-700 dark:bg-[#1E1715] dark:text-[#F8F0E7]">
        <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
          <div className="absolute left-[-12%] top-[-10%] h-96 w-96 rounded-full bg-pink-200 blur-3xl dark:bg-pink-900/30" />
          <div className="absolute right-[-10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-amber-200 blur-3xl dark:bg-amber-900/20" />
          <div className="absolute bottom-[-10%] left-[20%] h-80 w-80 rounded-full bg-stone-200 blur-3xl dark:bg-stone-700/40" />
        </div>

        <nav className="fixed left-1/2 top-5 z-50 w-[92%] max-w-6xl -translate-x-1/2 rounded-full border border-white/40 bg-white/35 px-5 py-3 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-white/10">
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="flex items-center gap-2 font-serif text-xl font-semibold tracking-wide">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#C8A45D]/20 text-[#9A6735] dark:bg-[#C8A45D]/30 dark:text-[#E6C982]">
                <Sparkles size={18} />
              </span>
              AuraMode
            </a>

            <div className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="text-sm font-medium text-[#6B5149] transition hover:text-[#9A6735] dark:text-[#E8D8C8] dark:hover:text-[#E6C982]">
                  {item}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setDark((v) => !v)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-white/40 transition hover:scale-105 dark:border-white/10 dark:bg-white/10" aria-label="Toggle dark mode">
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button onClick={() => setMobileOpen((v) => !v)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-white/40 md:hidden dark:border-white/10 dark:bg-white/10" aria-label="Open menu">
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden md:hidden">
                <div className="mt-4 grid gap-2 rounded-3xl bg-white/40 p-3 dark:bg-white/10">
                  {navItems.map((item) => (
                    <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setMobileOpen(false)} className="rounded-full px-4 py-2 text-sm font-medium hover:bg-white/50 dark:hover:bg-white/10">
                      {item}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <section id="home" className="relative z-10 flex min-h-screen items-center px-6 pb-16 pt-32 md:px-10">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8B67A]/50 bg-white/35 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur dark:border-[#D8B67A]/20 dark:bg-white/10">
                <Sparkles size={16} /> Luxury pastel fashion guide
              </div>
              <h1 className="font-serif text-5xl font-semibold leading-[0.95] tracking-tight text-[#3B2924] dark:text-[#FFF7EF] md:text-7xl lg:text-8xl">
                Discover your
                <span className="block bg-gradient-to-r from-[#9A6735] via-[#C88DA8] to-[#C8A45D] bg-clip-text text-transparent">signature aura.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#6B5149] dark:text-[#E3D1C0]">
                A premium fashion and personal color analysis experience that helps you choose flattering shades, jewellery, hairstyles, necklines, and aesthetic outfits.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="#style-quiz" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4A332D] px-7 py-4 text-sm font-semibold text-white shadow-2xl transition hover:-translate-y-1 hover:bg-[#9A6735] dark:bg-[#F8F0E7] dark:text-[#2A211F] dark:hover:bg-[#E6C982]">
                  Find My Style <ArrowRight className="transition group-hover:translate-x-1" size={18} />
                </a>
                <a href="#color-theory" className="inline-flex items-center justify-center rounded-full border border-[#B8A08D]/60 bg-white/30 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/60 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15">
                  Explore Color Theory
                </a>
              </div>
            </motion.div>

            <div className="relative min-h-[560px]">
              <motion.img initial={{ opacity: 0, y: 40, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -6 }} transition={{ duration: 0.9, ease: "easeOut" }} src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80" alt="Fashion editorial" className="absolute left-0 top-5 h-[26rem] w-[64%] rounded-[2.5rem] object-cover shadow-2xl shadow-[#4A332D]/20" />
              <motion.img initial={{ opacity: 0, y: 50, rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 5 }} transition={{ delay: 0.18, duration: 0.9, ease: "easeOut" }} src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80" alt="Luxury outfit" className="absolute bottom-2 right-0 h-[27rem] w-[62%] rounded-[2.5rem] object-cover shadow-2xl shadow-[#4A332D]/20" />
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45, duration: 0.7 }} className="absolute left-8 top-[26rem] rounded-[2rem] border border-white/50 bg-white/55 p-5 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#2A211F]/70">
                <p className="font-serif text-3xl font-semibold">360°</p>
                <p className="mt-1 text-sm text-[#6B5149] dark:text-[#E8D8C8]">style analysis</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="color-analysis" className="relative z-10 px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Personal Color Analysis" title="Find the colors that make you glow" desc="Use simple tests to identify whether your skin undertone is warm, cool, or neutral, then style your wardrobe around shades that naturally enhance your face." />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {undertones.map((tone) => (
                <button key={tone.name} onClick={() => setSelectedTone(tone.name)} className={classNames("rounded-[2rem] border p-5 text-left transition-all duration-300", selectedTone === tone.name ? "border-[#C8A45D] bg-white/70 shadow-2xl shadow-[#4A332D]/10 dark:bg-white/15" : "border-white/40 bg-white/30 hover:-translate-y-1 hover:bg-white/55 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10")}>
                  <div className={`mb-5 h-32 rounded-[1.5rem] bg-gradient-to-br ${tone.blush}`} />
                  <h3 className="font-serif text-2xl font-semibold">{tone.name}</h3>
                  <p className="mt-1 text-sm text-[#7B625A] dark:text-[#E3D1C0]">{tone.tag}</p>
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.div layout className="rounded-[2.5rem] border border-white/40 bg-white/45 p-7 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/10">
                <h3 className="font-serif text-3xl font-semibold">{activeTone.name} Undertone Guide</h3>
                <p className="mt-4 leading-7 text-[#6B5149] dark:text-[#E3D1C0]">{activeTone.text}</p>
                <div className="mt-7 grid gap-4">
                  {[["Vein color test", activeTone.vein], ["Jewelry test", activeTone.jewelry], ["Sunlight reaction", activeTone.sun]].map(([title, desc]) => (
                    <div key={title} className="rounded-3xl bg-[#F8F0E7]/70 p-4 dark:bg-black/20">
                      <p className="font-semibold">{title}</p>
                      <p className="mt-1 text-sm text-[#6B5149] dark:text-[#E3D1C0]">{desc}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {activeTone.palette.map((color) => (
                    <motion.div key={color} whileHover={{ y: -6, scale: 1.05 }} className="h-16 w-16 rounded-2xl border border-white/70 shadow-lg" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[2.5rem] bg-[#4A332D] p-6 text-white shadow-xl dark:bg-[#332621]">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#E6C982]">Best colors</p>
                  <div className="mt-5 flex flex-wrap gap-3">{activeTone.best.map((c) => <ColorChip key={c} name={c} />)}</div>
                </div>
                <div className="rounded-[2.5rem] border border-white/40 bg-white/45 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/10">
                  <p className="text-sm uppercase tracking-[0.25em] text-[#9A6735] dark:text-[#E6C982]">Avoid / soften</p>
                  <div className="mt-5 flex flex-wrap gap-3">{activeTone.worst.map((c) => <ColorChip key={c} name={c} />)}</div>
                </div>

                <div className="rounded-[2.5rem] border border-white/40 bg-white/45 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/10 md:col-span-2">
                  <div className="mb-6 flex items-center gap-3"><Gem className="text-[#9A6735] dark:text-[#E6C982]" /><h3 className="font-serif text-3xl font-semibold">Personal styling beyond colors</h3></div>
                  <div className="grid gap-5 lg:grid-cols-3">
                    <GuideCard title="Jewellery by face shape" data={faceJewelryGuide} type="face" />
                    <GuideCard title="Neckline + necklace" data={necklineJewelryGuide} type="neckline" />
                    <GuideCard title="Hairstyle + neckline" data={hairstyleNeckGuide} type="hair" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="style-quiz" className="relative z-10 px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Find My Style Quiz" title="Get a full personalized style result" desc="Choose your skin depth, undertone, face shape, and fashion vibe. The website generates colors, jewellery, hairstyle, neckline, season, capsule wardrobe, and glow-up tips." />

            <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-[2.5rem] border border-white/40 bg-white/45 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/10">
                <h3 className="font-serif text-3xl font-semibold">Your inputs</h3>
                <div className="mt-6 grid gap-5">
                  <SelectBox label="Skin depth" value={quizDepth} setValue={setQuizDepth} options={skinDepths} />
                  <SelectBox label="Undertone" value={quizUndertone} setValue={setQuizUndertone} options={["Warm", "Cool", "Neutral"]} />
                  <SelectBox label="Face shape" value={quizFace} setValue={setQuizFace} options={Object.keys(faceShapeStyles)} />
                  <SelectBox label="Style vibe" value={quizVibe} setValue={setQuizVibe} options={styleOptions} />
                </div>
              </div>

              <motion.div key={`${quizDepth}-${quizUndertone}-${quizFace}-${quizVibe}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-[2.5rem] border border-white/40 bg-white/50 p-6 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-white/10 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9A6735] dark:text-[#E6C982]">Your Style Profile</p>
                <h3 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">{quizSeasonName} palette · {quizVibe} vibe</h3>

                <div className="mt-7 grid gap-4 md:grid-cols-2">
                  <InfoCard icon={Palette} title={`Color season: ${quizSeasonName}`}>
                    <p>{quizSeason.label}</p>
                    <div className="mt-3 flex flex-wrap gap-2">{quizSeason.colors.map((c) => <ColorChip key={c} name={c} />)}</div>
                    <p className="mt-3"><b>Makeup:</b> {quizSeason.makeup}</p>
                  </InfoCard>

                  <InfoCard icon={Crown} title="Face shape styling">
                    <p><b>Brows:</b> {quizFaceGuide.brows}</p>
                    <p><b>Earrings:</b> {quizFaceGuide.earrings}</p>
                    <p><b>Why:</b> {quizFaceGuide.reason}</p>
                  </InfoCard>

                  <InfoCard icon={Scissors} title="Hair + neckline">
                    <p><b>Hair:</b> {quizFaceGuide.hair}</p>
                    <p><b>Neckline:</b> {quizFaceGuide.neckline}</p>
                    <p><b>Blush:</b> {quizFaceGuide.blush}</p>
                  </InfoCard>

                  <InfoCard icon={Shirt} title={`${quizVibe} outfit formula`}>
                    <p><b>Try:</b> {quizStyle.outfit}</p>
                    <p><b>Direction:</b> {quizStyle.note}</p>
                  </InfoCard>
                </div>

                <div className="mt-6 rounded-[2rem] bg-[#4A332D] p-6 text-white shadow-xl dark:bg-black/30">
                  <h4 className="font-serif text-2xl font-semibold">Mini capsule wardrobe</h4>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {quizCapsule.map((item) => <span key={item} className="rounded-full bg-white/10 px-4 py-2 text-sm">{item}</span>)}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="gallery" className="relative z-10 px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9A6735] dark:text-[#E6C982]">Outfit Gallery</p>
                <h2 className="mt-4 font-serif text-4xl font-semibold md:text-6xl">Pinterest-style moodboard</h2>
              </div>
              <div className="rounded-[2rem] border border-white/40 bg-white/35 p-3 backdrop-blur dark:border-white/10 dark:bg-white/10">
                <div className="mb-2 flex items-center gap-2 px-2 text-sm font-semibold"><Filter size={16} /> Filters</div>
                <div className="flex flex-wrap gap-2">
                  <select value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)} className="rounded-full border-0 bg-white/70 px-4 py-2 text-sm text-[#4A332D] outline-none dark:bg-black/20 dark:text-white">{styles.map((s) => <option key={s}>{s}</option>)}</select>
                  <select value={toneFilter} onChange={(e) => setToneFilter(e.target.value)} className="rounded-full border-0 bg-white/70 px-4 py-2 text-sm text-[#4A332D] outline-none dark:bg-black/20 dark:text-white">{tones.map((t) => <option key={t}>{t}</option>)}</select>
                </div>
              </div>
            </div>

            <motion.div layout className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
              <AnimatePresence>
                {filteredGallery.map((item) => (
                  <motion.article layout key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -8 }} className="group mb-6 break-inside-avoid overflow-hidden rounded-[2rem] border border-white/50 bg-white/45 shadow-xl shadow-[#4A332D]/10 backdrop-blur dark:border-white/10 dark:bg-white/10">
                    <div className={`relative ${item.height} overflow-hidden`}>
                      <img src={item.img} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <p className="font-serif text-2xl font-semibold">{item.title}</p>
                        <p className="mt-2 text-sm opacity-90">{item.style} · {item.tone} undertone</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section id="color-theory" className="relative z-10 px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Color Theory" title="Click a color to find its perfect match" desc="Opposite colors on the color wheel are complementary colors. They create contrast, balance, and stylish outfit combinations." />

            <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative mx-auto grid h-80 w-80 place-items-center rounded-full border-[18px] border-white/50 shadow-2xl shadow-[#4A332D]/15 dark:border-white/10 md:h-[28rem] md:w-[28rem]" style={{ background: "conic-gradient(#D94A38, #D97745, #D6A935, #8AA35B, #3F8F6B, #315C9A, #7356A5, #C05283, #D94A38)" }}>
                <div className="grid h-40 w-40 place-items-center rounded-full border border-white/50 bg-[#F8F0E7]/90 p-6 text-center shadow-xl backdrop-blur dark:bg-[#1E1715]/90 md:h-52 md:w-52">
                  <Palette className="mx-auto mb-3 text-[#9A6735] dark:text-[#E6C982]" size={34} />
                  <p className="font-serif text-2xl font-semibold">Color Wheel</p>
                  <p className="mt-2 text-xs text-[#6B5149] dark:text-[#E3D1C0]">Click any shade</p>
                </div>
                <div className="absolute inset-0">
                  {colorMatchGuide.map((item, index) => {
                    const positions = ["left-1/2 top-0 -translate-x-1/2 -translate-y-1/2", "right-6 top-10", "right-0 top-1/2 -translate-y-1/2 translate-x-1/2", "bottom-10 right-6", "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", "bottom-10 left-6", "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", "left-6 top-10"];
                    return (
                      <button key={item.color} onClick={() => setSelectedTheoryColor(item.color)} className={`absolute ${positions[index]} grid h-14 w-14 place-items-center rounded-full border-4 text-xs font-bold shadow-xl transition hover:scale-110 ${selectedTheoryColor === item.color ? "border-[#3B2924] dark:border-white" : "border-white"}`} style={{ backgroundColor: item.hex, color: item.color === "Yellow" ? "#3B2924" : "white" }} title={`Click to match ${item.color}`}>
                        {item.color.slice(0, 2)}
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div key={activeTheoryColor.color} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="rounded-[2.5rem] border border-white/40 bg-white/50 p-6 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-white/10 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9A6735] dark:text-[#E6C982]">Selected color match</p>
                <h3 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">{activeTheoryColor.color} matches best with {activeTheoryColor.bestMatch}</h3>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[2rem] p-5 text-white shadow-xl" style={{ backgroundColor: activeTheoryColor.hex }}><p className="text-sm opacity-90">Selected color</p><p className="mt-2 font-serif text-3xl font-semibold">{activeTheoryColor.color}</p></div>
                  <div className="rounded-[2rem] p-5 text-white shadow-xl" style={{ backgroundColor: activeTheoryColor.matchHex }}><p className="text-sm opacity-90">Best match</p><p className="mt-2 font-serif text-3xl font-semibold">{activeTheoryColor.bestMatch}</p></div>
                </div>
                <p className="mt-6 rounded-[2rem] bg-[#F8F0E7]/80 p-5 text-sm leading-7 text-[#6B5149] dark:bg-black/20 dark:text-[#E3D1C0]"><span className="font-semibold">Why it works:</span> {activeTheoryColor.reason}</p>
                <div className="mt-6 rounded-[2rem] border border-[#D8B67A]/40 bg-white/55 p-5 text-[#4A332D] shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-[#F8F0E7]"><p className="font-semibold">Outfit idea</p><p className="mt-2">{activeTheoryColor.outfit}</p></div>
                <div className="mt-6"><p className="mb-3 font-semibold">Also works with</p><div className="flex flex-wrap gap-3">{activeTheoryColor.alsoWorks.map((shade) => <span key={shade} className="rounded-full bg-[#4A332D]/10 px-4 py-2 text-sm font-medium dark:bg-white/10">{shade}</span>)}</div></div>
              </motion.div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colorTheoryCombos.map((combo, index) => (
                <motion.button key={`${combo.base}-${combo.opposite}`} onClick={() => setSelectedTheoryColor(combo.base)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: 0.5 }} className="rounded-[2rem] border border-white/40 bg-white/35 p-5 text-left shadow-xl backdrop-blur transition hover:-translate-y-2 hover:bg-white/65 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15">
                  <div className="mb-4 flex items-center gap-3"><span className="h-10 w-10 rounded-2xl shadow-md" style={{ backgroundColor: combo.baseHex }} /><span className="font-semibold">+</span><span className="h-10 w-10 rounded-2xl shadow-md" style={{ backgroundColor: combo.oppositeHex }} /></div>
                  <h4 className="font-serif text-2xl font-semibold">{combo.base} + {combo.opposite}</h4>
                  <p className="mt-2 text-sm text-[#6B5149] dark:text-[#E3D1C0]">{combo.mood}</p>
                  <p className="mt-2 text-sm text-[#6B5149] dark:text-[#E3D1C0]">{combo.styling}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section id="dress-styles" className="relative z-10 px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#9A6735] dark:text-[#E6C982]">Dress Styles</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold md:text-6xl">Choose the silhouette, then choose the shade</h2>
            </motion.div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              {dressStyles.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.6 }} className="rounded-[2rem] border border-white/40 bg-white/45 p-6 shadow-xl backdrop-blur transition hover:-translate-y-2 hover:bg-white/65 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15">
                    <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-[#C8A45D]/20 text-[#9A6735] dark:bg-[#E6C982]/20 dark:text-[#E6C982]"><Icon size={22} /></div>
                    <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-4 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]">{item.tip}</p>
                    <p className="mt-5 rounded-2xl bg-[#F8F0E7]/80 p-3 text-xs font-semibold uppercase tracking-wide text-[#7B625A] dark:bg-black/20 dark:text-[#E8D8C8]">Colors: {item.colors}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="relative z-10 px-6 pb-10 pt-20 md:px-10">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/40 bg-[#4A332D] p-8 text-white shadow-2xl dark:border-white/10 dark:bg-black/30 md:p-12">
            <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
              <div>
                <p className="font-serif text-4xl font-semibold md:text-5xl">Dress like your best light.</p>
                <p className="mt-4 max-w-xl text-[#E8D8C8]">AuraMode combines personal color analysis, color theory, jewellery guidance, hairstyle matching, and outfit styling.</p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white/20" href="#home"><Sparkles size={17} /> Back to Top</a>
                <a className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white/20" href="mailto:hello@auramode.com"><Mail size={17} /> Contact</a>
              </div>
            </div>
            <div className="mt-10 border-t border-white/10 pt-6 text-sm text-[#D8C6B8]">© 2026 AuraMode. Luxury pastel fashion and color analysis concept.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function SelectBox({ label, value, setValue, options }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <select value={value} onChange={(e) => setValue(e.target.value)} className="rounded-2xl border border-white/40 bg-white/70 px-4 py-3 text-[#4A332D] outline-none dark:border-white/10 dark:bg-black/20 dark:text-white">
        {options.map((item) => <option key={item}>{item}</option>)}
      </select>
    </label>
  );
}

function GuideCard({ title, data, type }) {
  return (
    <div className="rounded-[2rem] bg-[#F8F0E7]/75 p-5 dark:bg-black/20">
      <h4 className="font-serif text-2xl font-semibold">{title}</h4>
      <div className="mt-4 grid gap-3">
        {data.map((item) => (
          <details key={item.face || item.neckline || item.hair} className="rounded-2xl bg-white/55 p-4 dark:bg-white/10">
            <summary className="cursor-pointer font-semibold">{item.face || item.neckline || item.hair}</summary>
            {type === "face" && (
              <>
                <p className="mt-2 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]"><span className="font-semibold">Choose:</span> {item.earrings}</p>
                <p className="mt-1 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]"><span className="font-semibold">Avoid:</span> {item.avoid}</p>
                <p className="mt-1 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]">{item.reason}</p>
              </>
            )}
            {type === "neckline" && (
              <>
                <p className="mt-2 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]"><span className="font-semibold">Best necklace:</span> {item.necklace}</p>
                <p className="mt-1 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]">{item.styling}</p>
              </>
            )}
            {type === "hair" && (
              <>
                <p className="mt-2 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]"><span className="font-semibold">Best with:</span> {item.bestWith}</p>
                <p className="mt-1 text-sm leading-6 text-[#6B5149] dark:text-[#E3D1C0]">{item.effect}</p>
              </>
            )}
          </details>
        ))}
      </div>
    </div>
  );
}
