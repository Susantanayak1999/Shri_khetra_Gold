export const SITE = {
  brand: "Shrikhetra Gold Masala",
  tagline: "Har Chutki Mein Swarnim Mehek",
  gstName: "Shrikhetra Enterprises",
  address: "Gualsingh, Kendrapara, Odisha 754250",
  fssai: "Reg. No. ___ (to be updated)",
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
  // --- ROOTS & RHIZOMES (Haldi) ---
  {
    id: "haldi-200g",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 200g",
    category: "Roots & Rhizomes", // ADDED CATEGORY
    accent: "#E5A813",
    status: "live",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    description: "100% pure turmeric powder. No added colour, no preservatives. Sourced directly from Kandhamal, Odisha. Ground in small batches.",
    price: "₹140 / 200g",
  },
  {
    id: "haldi-500g",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 500g",
    category: "Roots & Rhizomes", // ADDED CATEGORY
    accent: "#E5A813",
    status: "live",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    description: "Family-size pack of our premium pure turmeric powder. Lab tested for FSSAI quality parameters with zero adulteration.",
    price: "₹320 / 500g",
  },
  {
    id: "haldi-1kg",
    name: "Kandhamal Haldi",
    subtitle: "Turmeric Powder · 1kg",
    category: "Roots & Rhizomes", // ADDED CATEGORY
    accent: "#E5A813",
    status: "live",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80",
    description: "Bulk pack for true turmeric lovers and large families. Sourced from the GI-tagged region of Kandhamal.",
    price: "₹600 / 1kg",
  },
  // Coming soon placeholder for Roots category
  {
    id: "ginger-powder",
    name: "Dry Ginger Powder (Sonth)",
    subtitle: "Sun-Dried Ginger",
    category: "Roots & Rhizomes", 
    accent: "#C59B27",
    status: "soon",
    image: "",
    description: "Warming and aromatic dry ginger powder. Launching soon for the winter season.",
    price: "Coming Soon",
  },

  // --- SUN-DRIED PODS ---
  {
    id: "mirchi",
    name: "Mirchi Powder",
    subtitle: "Red Chilli Powder",
    category: "Sun-Dried Pods", // ADDED CATEGORY
    accent: "#A61E1E",
    status: "soon",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    description: "Vibrant red chilli powder — planned for our next batch. Sourced from local farmers for a perfect medium heat.",
    price: "Coming Soon",
  },
  {
    id: "dhania",
    name: "Dhania Powder",
    subtitle: "Coriander Powder",
    category: "Sun-Dried Pods", // ADDED CATEGORY
    accent: "#4A7C59",
    status: "soon",
    image: "https://images.unsplash.com/photo-1620708070843-71360fb21c55?auto=format&fit=crop&w=800&q=80",
    description: "Freshly ground coriander seeds. Earthy, citrusy, and essential for everyday Indian cooking. Launching soon.",
    price: "Coming Soon",
  },

  // --- RESERVE MASALAS ---
  {
    id: "garam",
    name: "Garam Masala",
    subtitle: "Signature Blend",
    category: "Reserve Masalas", // ADDED CATEGORY
    accent: "#8B4513",
    status: "soon",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    description: "A traditional blend of 13 whole spices crafted for rich, aromatic curries. Launching soon.",
    price: "Coming Soon",
  },
  {
    id: "jeera",
    name: "Jeera Powder",
    subtitle: "Cumin Powder",
    category: "Reserve Masalas", // ADDED CATEGORY
    accent: "#6B4226",
    status: "soon",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80",
    description: "Roasted cumin seeds ground to perfection. Adds a warm, earthy depth to raitas and snacks. Launching soon.",
    price: "Coming Soon",
  }
];

export const TRUST_ITEMS = [
  { icon: "lab", label: "Lab Tested Batch" },
  { icon: "fssai", label: "FSSAI Registered" },
  { icon: "leaf", label: "Kandhamal Sourced" },
  { icon: "shield", label: "No Added Colour" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Sourcing", text: "Haldi sourced from Kandhamal, Odisha (GI-tagged region)." },
  { step: "02", title: "Cleaning", text: "Sorted and cleaned by hand in small batches." },
  { step: "03", title: "Grinding", text: "Ground at a local mill in small batches." },
  { step: "04", title: "Packing", text: "Packed fresh from Kendrapara, Odisha." },
];

export const LAB_REPORT = {
  lab: "Kalyani Laboratories, Bhubaneswar",
  batch: "SGM-HAL-001",
  sampleId: "KL/2026/8472",
  date: "12 Dec 2026",
  curcuminoid: "2.20% (minimum required: 2.0%)",
  leadChromate: "Not Detected",
  moisture: "8.4% (Max 10%)",
  ash: "5.2% (Max 7%)",
  tests: ["Moisture", "Ash", "Heavy Metals", "Aflatoxin", "Lead Chromate", "Microbiology"],
  notTested: ["Chalk", "Starch", "Sudan Red"],
  result: "FSSAI quality parameters pass",
  pdf: "/lab-report/SGM-HAL-001.pdf",
};

export const LAB_GALLERY = [
  {
    id: 1,
    title: "Curcuminoid HPLC Assay",
    subtitle: "High-Performance Liquid Chromatography",
    tag: "Active Compound",
    badge: "2.20% Pass",
    desc: "Precise chemical quantification ensuring our natural curcuminoid levels exceed the FSSAI statutory minimum of 2.0% without any artificial boosters.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Lead Chromate Screening",
    subtitle: "Heavy Metal Toxicity Test",
    tag: "Adulteration Check",
    badge: "Not Detected",
    desc: "Acid digestion and spectroscopic analysis confirming absolutely zero presence of toxic industrial yellow dyes or lead chromate.",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Microbiological Plating",
    subtitle: "Yeast, Mould & Pathogen Screen",
    tag: "Hygiene",
    badge: "FSSAI Compliant",
    desc: "Culture plating to verify that our small-batch milling and Kendrapara packaging maintain absolute hygienic safety.",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Moisture & Ash Content",
    subtitle: "Physical Composition Analysis",
    tag: "Quality Grade",
    badge: "Standard Met",
    desc: "Ensuring the turmeric powder has the correct moisture levels for long shelf life and contains no extraneous mineral ash.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
  }
];

export const FAQS = [
  {
    q: "Is your turmeric organic?",
    a: "We do not claim 'organic'. The only information in front of you is verified: turmeric comes from Kandhamal, and the lab test passes FSSAI quality parameters.",
  },
  {
    q: "Has colour been added to the turmeric?",
    a: "No. The only ingredient is turmeric. The lead chromate test result is 'Not Detected' — you can view the report on the Quality page.",
  },
  {
    q: "Where do you deliver?",
    a: "We are based in Gualsingh, Kendrapara, Odisha. We take orders via WhatsApp. Delivery details are confirmed on WhatsApp.",
  },
  {
    q: "What is the curcumin percentage?",
    a: "According to the lab report, curcuminoid is 2.20% (FSSAI minimum is 2.0%). We do not claim 'high curcumin'.",
  },
  {
    q: "Do you have FSSAI registration?",
    a: "Yes. FSSAI registration is under the name Shrikhetra Enterprises. The registration number is provided in the footer.",
  },
  {
    q: "What is the batch number?",
    a: "Current batch: SGM-HAL-001. This was tested by Kalyani Laboratories, Bhubaneswar.",
  },
];

export const FEEDBACK = []; // Only real feedback