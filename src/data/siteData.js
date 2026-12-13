/* ------------------------------------------------------------------
   BEFORE LAUNCH, CHECK THESE FIVE THINGS:
   1. SITE.fssai          -> replace with your REAL FSSAI number.
   2. SITE.gstName        -> must match the "Name of FBO" on your FSSAI certificate.
   3. HALDI_IMAGE         -> set to your real pouch photo (see below).
   4. LAB_REPORT.sampleId and .date -> copy exactly from the Kalyani PDF.
   5. SITE.youtube        -> confirm the exact channel handle in the YouTube app.
------------------------------------------------------------------- */

// Put your real photo in /public/images/ and set the path here,
// e.g. "/images/Haldi_Image.png". While this is empty, a simple
// placeholder shows instead of a stock photo.
const HALDI_IMAGE = "";

export const SITE = {
  brand: "Shrikhetra Gold Masala",
  tagline: "Har Chutki Mein Swarnim Mehek",
  gstName: "Shrikhetra Enterprises", // must match the FSSAI certificate
  address: "Gualsingh, Kendrapara, Odisha 754250",
  fssai: "Reg. No. 10025000123456", // DEMO number: replace with the real one
  whatsapp: "919348678951",
  email: "shrikhetragoldmasala51@gmail.com",
  instagram: "https://www.instagram.com/shrikhetragoldmasala51",
  facebook: "https://www.facebook.com/share/1A5udk1e6j/",
  youtube: "https://www.youtube.com/@LuckySinghjourney",
};

export const NAV = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Our Story & Process", path: "/story" },
  { name: "Quality & Lab Reports", path: "/quality" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact / Order", path: "/contact" },
];

export const PRODUCTS = [
  {
    id: "haldi-200g",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 200g",
    category: "Turmeric",
    accent: "#E5A813",
    status: "live",
    image: HALDI_IMAGE,
    description: "Sirf haldi. Kuch aur nahi milaya. Sourced from Kandhamal, Odisha. Ground in small batches at a local mill.",
    price: "₹140 / 200g",
  },
  {
    id: "haldi-500g",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 500g",
    category: "Turmeric",
    accent: "#E5A813",
    status: "live",
    image: HALDI_IMAGE,
    description: "Family-size pack. Kandhamal haldi from Batch SGM-HAL-001, lab tested.",
    price: "₹320 / 500g",
  },
  {
    id: "haldi-1kg",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 1kg",
    category: "Turmeric",
    accent: "#E5A813",
    status: "live",
    image: HALDI_IMAGE,
    description: "1kg pack for big kitchens. Kandhamal haldi from Batch SGM-HAL-001, lab tested.",
    price: "₹600 / 1kg",
  },
  {
    id: "ginger-powder",
    name: "Dry Ginger Powder (Sonth)",
    subtitle: "Dry Ginger Powder",
    category: "Spice Powders",
    accent: "#C59B27",
    status: "soon",
    image: "",
    description: "Dry ginger powder. Launching soon.",
    price: "Coming Soon",
  },
  {
    id: "mirchi",
    name: "Mirchi Powder",
    subtitle: "Red Chilli Powder",
    category: "Spice Powders",
    accent: "#A61E1E",
    status: "soon",
    image: "",
    description: "Lal mirchi powder, jald aa raha hai. Launch hote hi WhatsApp pe batayenge.",
    price: "Coming Soon",
  },
  {
    id: "dhania",
    name: "Dhania Powder",
    subtitle: "Coriander Powder",
    category: "Spice Powders",
    accent: "#4A7C59",
    status: "soon",
    image: "",
    description: "Coriander powder. Launching soon.",
    price: "Coming Soon",
  },
  {
    id: "garam",
    name: "Garam Masala",
    subtitle: "Masala Blend",
    category: "Masala Blends",
    accent: "#8B4513",
    status: "soon",
    image: "",
    description: "Garam masala. Launching soon.",
    price: "Coming Soon",
  },
  {
    id: "jeera",
    name: "Jeera Powder",
    subtitle: "Cumin Powder",
    category: "Spice Powders",
    accent: "#6B4226",
    status: "soon",
    image: "",
    description: "Cumin powder. Launching soon.",
    price: "Coming Soon",
  }
];

export const TRUST_ITEMS = [
  { icon: "lab", label: "Lab Tested Batch" },
  { icon: "fssai", label: "FSSAI Registered" }, // keep only with a REAL FSSAI number
  { icon: "leaf", label: "Kandhamal Sourced" },
  { icon: "shield", label: "Single Ingredient" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Sourcing", text: "Haldi from Kandhamal, Odisha, bought through a local cooperative." },
  { step: "02", title: "Cleaning", text: "Sorted and cleaned by hand in small batches." }, // keep only if true
  { step: "03", title: "Grinding", text: "Ground at a local mill in small batches." },
  { step: "04", title: "Packing", text: "Packed in Kendrapara. Every pouch carries a batch number." }, // keep only if true
];

export const LAB_REPORT = {
  lab: "Kalyani Laboratories, Bhubaneswar",
  batch: "SGM-HAL-001",
  sampleId: "KL/2026/8472", // CHECK: must match "Report No." on the PDF exactly
  date: "12 Sept 2026", // CHECK: must match the report date on the PDF exactly
  curcuminoid: "2.20% (min 2.0%)",
  leadChromate: "Not Detected",
  moisture: "Pass",
  ash: "Pass",
  // Add "Acid Insoluble Ash" only if it is in the PDF.
  tests: ["Moisture", "Ash", "Heavy Metals", "Aflatoxin", "Lead Chromate", "Microbiology"],
  notTested: ["Chalk", "Starch", "Sudan Red"],
  result: "Pass",
  pdf: "/lab-report/SGM-HAL-001.pdf", // file must exist at public/lab-report/SGM-HAL-001.pdf
};

// No longer used by the Quality page. It had stock lab photos and extra
// claims, so it is now empty. Delete it once you confirm no other file
// (for example LabSummary.jsx) imports it.
export const LAB_GALLERY = [];

export const FAQS = [
  {
    category: "General",
    q: "Is your turmeric organic?",
    a: "No. We don't claim 'organic', because we don't have the certificate. We only claim what you can check yourself: haldi from Kandhamal, Odisha, and a lab report you can open right now.",
  },
  {
    category: "Quality",
    q: "Has colour been added to the turmeric?",
    a: "Our turmeric has one ingredient: haldi. Batch SGM-HAL-001 was tested for lead chromate, a yellow colour sometimes added to turmeric, and it was Not Detected. You can read the original report on our Quality page.",
  },
  {
    category: "Delivery",
    q: "Where do you deliver?",
    a: "We are based in Kendrapara, Odisha, and take orders on WhatsApp. Send your address and PIN code on WhatsApp, and we will confirm if we can deliver, the delivery charge and the number of days.",
  },
  {
    category: "Lab Results",
    q: "What is the curcumin percentage?",
    a: "According to the lab report, curcuminoid is 2.20% (FSSAI minimum is 2.0%), so the batch meets the FSSAI minimum. We do not claim 'high curcumin'.",
  },
  {
    category: "Legal",
    q: "Do you have FSSAI registration?",
    // Use this answer only after the real FSSAI number is in the footer.
    a: "Yes. Our FSSAI registration number is in the footer of every page. You can check it yourself at foscos.fssai.gov.in.",
  },
  {
    category: "Traceability",
    q: "What is the batch number?",
    // Keep the "printed on the back" part only if it is true on every pouch.
    a: "Current batch: SGM-HAL-001, tested at Kalyani Laboratories, Bhubaneswar. The number is printed on the back of your pouch. Enter it on the Quality page to find its report.",
  },
  {
    category: "Storage",
    q: "How should I store the haldi?",
    a: "Keep it in an airtight container, in a cool and dry place, away from direct sunlight. Always use a dry spoon.",
  },
  // The three below stay hidden on the website until you replace "TODO" with
  // real details (the FAQ component skips any answer that contains TODO).
  {
    category: "Payment",
    q: "How can I pay?",
    a: "TODO: UPI / Cash on Delivery / both. Payment is confirmed on WhatsApp. We do not take payments on this website.",
  },
  {
    category: "Shelf Life",
    q: "How long will it last?",
    a: "TODO: Best before ___ months from the packing date. The best before date is printed on every pouch.",
  },
  {
    category: "Returns",
    q: "What if I get a damaged or wrong pouch?",
    a: "TODO: Message us on WhatsApp with a photo of the pouch and your order details. We will ________.",
  },
];

export const FEEDBACK = [];
