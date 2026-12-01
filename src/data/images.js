/**
 * CENTRAL IMAGE CONFIGURATION
 * ---------------------------------------------------------------
 * Every photograph on the website is defined here, and only here.
 * All photographs are Dianna Coumont's own (public/images).
 *
 *   w, h      intrinsic size of the original file (prevents layout shift)
 *   position  CSS object-position - keeps the subject in frame
 *   zoom      optional extra crop (e.g. 1.08) to hide Instagram badges or
 *             dark edges baked into some photos; `origin` sets the anchor
 *
 * Responsive WebP copies live in public/images/optimized and are created
 * with `npm run images` (originals are never modified). After adding a new
 * photo, run that command and add an entry below.
 */

const BASE = import.meta.env.BASE_URL; // "/" or "/valiente-couture/"

const slugOf = (file) => file.replace(/\.[^.]+$/, "").toLowerCase().replace(/\s+/g, "-");

const img = (file, alt, w, h, opts = {}) => ({
  src: `${BASE}images/${encodeURI(file)}`,
  webp: `${BASE}images/optimized/${slugOf(file)}`,
  alt,
  w,
  h,
  position: "center",
  need: alt,
  ...opts,
});

/* ---- Photograph library ---- */
const photos = {
  owner: img("owner.jpeg", "Dianna Coumont smiling beside a dress form in her atelier", 1170, 656,
    { position: "28% 30%" }),
  ownerFitting: img("owner-square.jpeg", "Dianna Coumont fitting a tailored jacket on a dress form", 1170, 1189,
    { position: "35% top", zoom: 1.05, origin: "50% 0%" }), // hides dark strip at the bottom
  diannaFitting: img("dianna-fitting-black-jacket.jpeg", "Dianna fitting a black tailored jacket on a dress form beside a gilded mirror", 1600, 1022,
    { position: "45% 40%" }),
  jacketFront: img("herringbone-jacket-front.jpeg", "Front of a herringbone wool jacket with metal buttons and welt pockets on a dress form", 1200, 1600,
    { position: "50% 40%" }),
  redCoat: img("red-wool-coat-printed-lining.jpeg", "Red wool coat with a stand collar and a bold printed lining on a dress form", 480, 853,
    { position: "50% 15%" }),
  diannaHorse: img("dianna-grey-horse-portrait.jpeg", "Dianna resting her head against her grey horse at the paddock fence", 540, 593,
    { position: "40% 50%" }),
  showJacket: img("coat img-1.jpeg", "Custom equestrian show jacket with snaffle-bit buttons on a dress form", 894, 1600,
    { position: "50% 35%" }),
  showJacketDetail: img("coat img-2.jpeg", "Close-up of the show jacket's shaped seams, hand-finished pocket and snaffle-bit buttons", 900, 1600,
    { position: "60% 40%" }),
  floralDress: img("dianna-floral-dress.jpeg", "Dianna fitting a floral sleeveless dress on a dress form beside an antique mirror", 624, 417,
    { position: "55% 40%" }),
  riosValiente: img("dianna-rios-valiente.jpeg", "Dianna with her grey horse Rio's Valiente outside the stable", 894, 903,
    { position: "50% 8%" }),
  jacketLining: img("tweed-jacket-lining.jpeg", "Dianna's hands finishing the silk lining of a Chanel-style tweed jacket", 624, 417,
    { position: "50% 45%" }),
  floralTrousers: img("floral-trousers-fitting.jpeg", "Dianna pinning the hem of floral trousers on a dress form in her atelier", 1066, 1544,
    { position: "50% 55%" }), // supplied with a trial-watermark overlay; replace with the clean original
  redButtons: img("red-tweed-buttons.jpeg", "Red buttons with twisted silver rings on a pink and orange tweed jacket", 480, 600),
  pinkCollar: img("pink-tweed-collar-button.jpeg", "Collar of a pink tweed jacket fastened with a red and silver button", 1080, 1080),
  pinkLining: img("pink-tweed-printed-lining.jpeg", "Pink tweed jacket with a colourful printed silk lining", 1080, 1080),
  ungaroLining: img("ungaro-lining-red-button.jpeg", "Emanuel Ungaro printed silk lining and a red button on a pink tweed jacket", 612, 612),
  greenBlouse: img("green-blouse-glass-buttons.jpeg", "Sheer green printed blouse with square glass buttons and beading on a dress form", 576, 768,
    { position: "50% 30%" }),
  buttonCollection: img("button-collection.jpeg", "A collection of glass, crystal and jet buttons", 576, 768),
  clientJumpsuit: img("client-black-jumpsuit-smile.jpeg", "A smiling client in a comfortable black jumpsuit made by Dianna", 511, 768,
    { position: "50% 20%" }),
  strawberryPocket: img("embroidered-pocket-strawberry-print.jpeg", "Embroidered turquoise pocket on a strawberry-print fabric", 576, 768),
  coatLabel: img("herringbone-coat-label.jpeg", "Valiente Couture label inside a herringbone wool coat with a paisley silk lining", 1200, 1600),
  coatLining: img("herringbone-coat-paisley-lining.jpeg", "Hand-worked buttonholes on a herringbone coat beside its paisley silk lining", 1200, 1600),
  jacketCollar: img("herringbone-jacket-collar-buttons.jpeg", "Collar and metal buttons of a herringbone wool jacket on a dress form", 1200, 1600,
    { position: "50% 35%" }),
  jacketSide: img("herringbone-jacket-side.jpeg", "Side view of a herringbone wool jacket with gold buttons and a welt pocket", 1200, 1600),
  jacketBack: img("herringbone-jacket-back.jpeg", "Back of a herringbone wool jacket with a centre pleat, on a dress form in the atelier", 1200, 1600),
  jeansPocket: img("turquoise-jeans-embroidered-pocket.jpeg", "Turquoise jeans in progress with an embroidered back pocket on the cutting table", 576, 768),
  heroTweed: img("hero-tweed-jacket.jpeg", "A smiling client wearing a Chanel-style tweed jacket made by Dianna", 288, 432,
    { position: "50% 25%" }), // low-resolution copy - replace with the full-size original when available
  showJacketAtelier: img("coat img-3.jpeg", "Tailored show jacket and silk stock on a wooden dress form in the atelier", 922, 1600,
    { position: "35% 45%" }),
  tweedJacket: img("portfolio-img-1.jpeg", "Dianna's hand resting on a Chanel-style tweed jacket with braided trim", 1170, 1172,
    { position: "55% 50%", zoom: 1.02, origin: "50% 100%" }),
  waffleKnit: img("portfolio-img-2.jpeg", "A relaxed waffle-weave garment made by Dianna, worn by a client", 1156, 1174,
    { position: "55% 40%", zoom: 1.02, origin: "50% 100%" }),
  inProgress: img("portfolio-img-3.jpeg", "A garment in progress on the cutting table with pins, tape measure and the Valiente Couture label", 1170, 1163,
    { position: "0% 60%", lightbox: { zoom: 1.18, origin: "0% 100%" } }), // left-anchored crop hides the Instagram badge
  houndstooth: img("portfolio-img-4.jpeg", "Houndstooth wool with a silk lining and the Valiente Couture label", 1170, 1162,
    { position: "30% 50%" }),
  blackJumpsuit: img("portfolio-img-5.jpeg", "A client laughing in an elegant black outfit made by Dianna", 1170, 1452,
    { position: "40% 30%", zoom: 1.12, origin: "0% 100%", lightbox: { zoom: 1.18, origin: "0% 100%" } }), // hides the Instagram badge
  plaidDress: img("portfolio-img-6.jpeg", "A fitted plaid dress with a lace-trimmed petticoat", 1170, 1458,
    { position: "50% 45%" }),
  linedCoat: img("portfolio-img-7.jpeg", "A soft wool coat with a printed silk lining", 1170, 1148,
    { position: "55% 45%" }),
  linenTrousers: img("portfolio-img-8.jpeg", "Custom linen trousers in olive and rose", 1170, 654,
    { position: "72% 50%" }),
  laceHem: img("portfolio-img-9.jpeg", "Lace trim on the hem of a plaid dress", 1170, 1165,
    { position: "50% 45%" }),
  camelCoat: img("portfolio-img-10.jpeg", "A long camel wool coat designed by Dianna", 1170, 1345,
    { position: "50% 30%" }),
};

export const images = {
  /* Hero composition (crossfades if several). A transparent PNG cut-out
     would sit even more naturally on the fabric. */
  heroSlides: [photos.heroTweed],

  /* Story */
  diannaPortrait: photos.ownerFitting,
  storyFabric: photos.floralDress,
  storyEquestrian: photos.riosValiente,
  storyCouture: photos.jacketLining,
  fabricSelection: photos.laceHem,

  /* Process (personal style cards) */
  fabricsButtons: photos.floralTrousers,
  fabricSources: photos.redButtons,
  fabricSourcesGallery: [photos.redButtons, photos.pinkCollar, photos.pinkLining],
  parisButtons: photos.ungaroLining,
  parisButtonsGallery: [photos.ungaroLining, photos.greenBlouse, photos.buttonCollection],
  tailoringProcess: { ...photos.inProgress, note: "Inside finished with silk" }, // label shown on the photo
  tailoringProcessGallery: [{ ...photos.inProgress, note: "Inside finished with silk" },
    photos.coatLabel, photos.coatLining, photos.jacketCollar, photos.jacketSide, photos.jacketBack],
  fitting: photos.clientJumpsuit,
  fittingGallery: [photos.clientJumpsuit, photos.strawberryPocket, photos.jeansPocket,
    { ...photos.greenBlouse, note: "These are real crystals" }], // `note` shows as a label on the photo in the slider

  /* Services */
  serviceBespoke: photos.waffleKnit,
  serviceTailoring: photos.linenTrousers,
  serviceEvening: photos.blackJumpsuit,
  serviceOuterwear: photos.linedCoat,

  /* Selected creations */
  jackets: photos.tweedJacket,
  dresses: photos.plaidDress,
  coats: photos.camelCoat,
  coutureDetails: photos.jacketFront,
  equestrian: photos.redCoat,

  /* Contact */
  tailoringDetail: photos.diannaHorse,
};

/** Client logo (transparent versions extracted from "logo 2.png" by scripts/extract-logo.mjs). */
export const logo = {
  rose: `${BASE}images/logo-rose`, // #E19999, used on the site
  burgundy: `${BASE}images/logo-burgundy`,
  ivory: `${BASE}images/logo-ivory`,
  w: 1200,
  h: 311,
};

/**
 * Process-section galleries. Each of the four co-creation photos opens a
 * pop-up gallery: the main picture first, then the pictures related to it.
 * To add more related photos, append entries to the matching list.
 */
export const galleries = {
  evening: [photos.blackJumpsuit, photos.plaidDress, photos.laceHem],
  outerwear: [photos.linedCoat, photos.camelCoat, photos.houndstooth],
  tailoring: [photos.inProgress, photos.jacketCollar, photos.coatLabel],
  bespoke: [photos.waffleKnit, photos.tweedJacket, photos.diannaFitting, photos.redCoat],
};
