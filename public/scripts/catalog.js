(() => {
  const categories = [
    "Makeup", "Skin", "Hair", "Appliances", "Bath & Body", "Natural",
    "Mom & Baby", "Health & Wellness", "Men", "Fragrance", "Fashion Selects"
  ];
  const categorySlug = category => category.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const slugCategory = slug => categories.find(category => categorySlug(category) === slug);
  const categoryMenus = {
    Makeup: [
      { title: "Face", items: ["Primer", "Concealer", "Foundation", "Setting powder", "Blush", "Bronzer", "Highlighter", "Setting spray"] },
      { title: "Eyes", items: ["Kajal", "Eyeliner", "Mascara", "Eyeshadow", "Brow pencil", "False lashes"] },
      { title: "Lips & nails", items: ["Lipstick", "Liquid lipstick", "Lip liner", "Lip gloss", "Lip tint", "Lip balm", "Nail polish", "Nail care"] },
      { title: "Brushes & tools", items: ["Face brush", "Eye brush", "Brush set", "Makeup sponge", "Eyelash curler", "Makeup mirror"] }
    ],
    Skin: [
      { title: "Cleanse", items: ["Face wash", "Micellar water", "Cleansing balm", "Face wipes", "Exfoliator"] },
      { title: "Moisturize", items: ["Day cream", "Night cream", "Face oil", "Gel moisturizer", "Eye cream"] },
      { title: "Treatments", items: ["Vitamin C serum", "Hydrating serum", "Spot treatment", "Sheet mask", "Clay mask", "Eye gel"] },
      { title: "Sun & care", items: ["Face sunscreen", "Face mist", "Lip care", "After-sun gel"] }
    ],
    Hair: [
      { title: "Wash", items: ["Shampoo", "Dry shampoo", "Conditioner", "Scalp cleanser", "Anti-dandruff shampoo"] },
      { title: "Nourish", items: ["Hair oil", "Hair serum", "Hair mask", "Leave-in conditioner", "Scalp treatment"] },
      { title: "Style", items: ["Hair spray", "Curl cream", "Heat protectant", "Hair color", "Styling gel"] },
      { title: "Tools", items: ["Hair brush", "Hair comb", "Hair accessories", "Hair rollers"] }
    ],
    Appliances: [
      { title: "Hair styling", items: ["Hair dryer", "Straightener", "Curling iron", "Hot air brush", "Multi styler"] },
      { title: "Grooming", items: ["Epilator", "Body groomer", "Face trimmer", "Electric shaver"] },
      { title: "Skin tools", items: ["Facial cleansing brush", "Face massager", "Foot file", "Nail care tool"] },
      { title: "Oral care", items: ["Electric toothbrush", "Water flosser", "Oral irrigator", "Tooth flosser"] }
    ],
    "Bath & Body": [
      { title: "Bath & shower", items: ["Body wash", "Soap", "Body scrub", "Bath salts", "Bath soak", "Loofah"] },
      { title: "Body moisturizers", items: ["Body lotion", "Body butter", "Body oil", "Hand cream", "Body mist"] },
      { title: "Hands & feet", items: ["Hand wash", "Foot cream", "Foot scrub", "Hand mask", "Cuticle oil"] },
      { title: "Daily care", items: ["Deodorant", "Feminine wash", "Shaving gel", "Body sunscreen"] }
    ],
    Natural: [
      { title: "Botanical skin", items: ["Neem cleanser", "Aloe gel", "Rose water toner", "Herbal moisturizer", "Calendula balm"] },
      { title: "Plant-based hair care", items: ["Herbal shampoo", "Coconut hair oil", "Botanical conditioner", "Scalp oil"] },
      { title: "Aromatherapy", items: ["Essential oil", "Massage oil", "Scented candle", "Reed diffuser"] },
      { title: "Bath rituals", items: ["Natural soap", "Herbal bath soak", "Sugar body polish", "Herbal body mist"] }
    ],
    "Mom & Baby": [
      { title: "Baby bath", items: ["Baby wash", "Baby shampoo", "Baby lotion", "Baby oil"] },
      { title: "Diaper care", items: ["Baby wipes", "Diaper cream", "Baby powder", "Rash cream"] },
      { title: "Feeding & comfort", items: ["Feeding bottle", "Silicone teether", "Bottle brush", "Nursing balm"] },
      { title: "For moms", items: ["Maternity lotion", "Nursing pads", "Stretch mark oil", "Maternity care kit"] }
    ],
    "Health & Wellness": [
      { title: "Everyday wellness", items: ["Daily multivitamin", "Herbal tea", "Hydration powder", "Vitamin C supplement"] },
      { title: "Fitness", items: ["Plant protein", "Protein shaker", "Electrolyte mix", "Resistance band"] },
      { title: "Rest & reset", items: ["Sleep mask", "Aromatherapy diffuser", "Relaxation tea", "Massage roller"] },
      { title: "Personal care", items: ["Foot care", "Body massage oil", "Wellness journal", "Reusable water bottle"] }
    ],
    Men: [
      { title: "Shaving", items: ["Razor", "Shaving cream", "Aftershave balm", "Face trimmer"] },
      { title: "Beard care", items: ["Beard oil", "Beard wash", "Beard balm", "Beard comb", "Beard serum"] },
      { title: "Skin & body", items: ["Men's face wash", "Men's moisturizer", "Men's body wash", "Men's sunscreen"] },
      { title: "Hair & fragrance", items: ["Men's shampoo", "Hair styling cream", "Men's body mist", "Eau de toilette"] }
    ],
    Fragrance: [
      { title: "Perfumes", items: ["Eau de parfum", "Eau de toilette", "Perfume oil", "Solid perfume"] },
      { title: "Scent families", items: ["Citrus fragrance", "Floral fragrance", "Woody fragrance", "Fresh fragrance", "Warm fragrance"] },
      { title: "Discovery & gifts", items: ["Discovery set", "Travel spray", "Fragrance gift set", "Mini perfume set"] },
      { title: "Home fragrance", items: ["Scented candle", "Reed diffuser", "Room spray", "Closet sachet"] }
    ],
    "Fashion Selects": [
      { title: "Everyday accessories", items: ["Beauty pouch", "Compact mirror", "Hair accessories", "Spa headband"] },
      { title: "Sets & gifting", items: ["Beauty gift set", "Travel beauty kit", "Self-care set", "Accessory set"] }
    ]
  };
  const products = [];
  const add = (id, name, category, type, price, image, options = {}) => {
    products.push({
      id, name, category, type, price, image,
      size: options.size || "Standard size",
      shade: options.shade || "",
      shadeColor: options.shadeColor || "#c4536f",
      scent: options.scent || "",
      notes: options.notes || "",
      variantGroup: options.variantGroup || "",
      discount: options.discount || 0
    });
  };

  const lipShades = [
    ["pink", "Pink", "#d34b79"], ["nude", "Nude", "#bd886f"], ["red", "Red", "#bd1f38"],
    ["brown", "Brown", "#754a3a"], ["coral", "Coral", "#ef765d"], ["maroon", "Maroon", "#721b38"],
    ["plum", "Plum", "#803c68"]
  ];
  lipShades.forEach(([id, shade, color], index) =>
    add(`matte-${id}`, `Velvet Matte Lipstick · ${shade}`, "Makeup", "Lipstick", 599, "assets/lipstick.jpg", {
      shade, shadeColor: color, variantGroup: "matte-lipstick", size: "4 g", discount: index % 2 ? 10 : 15
    })
  );
  [
    ["liquid-pink", "Petal Pink", "#d34b79"], ["liquid-nude", "Warm Nude", "#bd886f"],
    ["liquid-red", "Classic Red", "#bd1f38"], ["liquid-brown", "Cocoa Brown", "#754a3a"]
  ].forEach(([id, shade, color], index) =>
    add(id, `Stay-Put Liquid Lipstick · ${shade}`, "Makeup", "Liquid lipstick", 649, "assets/lipstick.jpg", {
      shade, shadeColor: color, variantGroup: "liquid-lipstick", size: "5 ml", discount: index === 1 ? 15 : 0
    })
  );
  [
    ["tint-coral", "Juicy Coral", "#ef765d"], ["tint-berry", "Berry Pop", "#9d315d"],
    ["tint-pink", "Soft Pink", "#df7799"]
  ].forEach(([id, shade, color]) =>
    add(id, `Cloud Kiss Lip Tint · ${shade}`, "Makeup", "Lip tint", 449, "assets/lipstick.jpg", {
      shade, shadeColor: color, variantGroup: "lip-tint", size: "4 ml", discount: 10
    })
  );
  [
    ["oil-rose", "Rose Glaze", "#ce6684"], ["oil-clear", "Glass Clear", "#efb4c6"],
    ["oil-coral", "Coral Shine", "#ec795e"]
  ].forEach(([id, shade, color]) =>
    add(id, `Dew Drop Lip Oil · ${shade}`, "Makeup", "Lip gloss oil", 499, "assets/serum.jpg", {
      shade, shadeColor: color, variantGroup: "lip-oil", size: "5 ml", discount: 10
    })
  );
  [
    ["crayon-plum", "Mulberry", "#803c68"], ["crayon-nude", "Soft Nude", "#bd886f"],
    ["crayon-coral", "Coral Crush", "#ef765d"]
  ].forEach(([id, shade, color]) =>
    add(id, `Creamy Lip Crayon · ${shade}`, "Makeup", "Lip crayon", 529, "assets/lipstick.jpg", {
      shade, shadeColor: color, variantGroup: "lip-crayon", size: "3 g"
    })
  );
  [
    ["liner-brown", "Spiced Brown", "#754a3a"], ["liner-red", "Ruby Red", "#bd1f38"],
    ["liner-nude", "Nude Rose", "#bd886f"]
  ].forEach(([id, shade, color]) =>
    add(id, `Define & Line Lip Pencil · ${shade}`, "Makeup", "Lip liner", 299, "assets/lipstick.jpg", {
      shade, shadeColor: color, variantGroup: "lip-liner", size: "1.2 g", discount: 10
    })
  );
  add("mascara", "Everyday Volume Mascara", "Makeup", "Eye makeup", 599, "assets/mascara.jpg", { size: "8 ml", discount: 10 });
  add("face-palette", "Sunlit Face Palette", "Makeup", "Face makeup", 899, "assets/mascara.jpg", { size: "12 g", discount: 15 });
  add("facewash", "Gentle Facial Cleanser", "Skin", "Face cleanser", 499, "assets/cleanser.jpg", { size: "150 ml", discount: 10 });
  add("moisturizer", "Hydrating Glow Cream", "Skin", "Moisturizer", 699, "assets/cream.jpg", { size: "50 g", discount: 15 });
  add("serum", "Glow Boost Serum", "Skin", "Face serum", 799, "assets/serum.jpg", { size: "30 ml", discount: 10 });
  add("toner", "Rose Water Toner", "Skin", "Toner", 399, "assets/toner.jpg", { size: "100 ml", discount: 10 });
  add("sunscreen", "Daily Mineral Sunscreen SPF 50", "Skin", "Sunscreen", 799, "assets/sunscreen.jpg", { size: "50 g", discount: 15 });
  add("facecream", "Barrier Care Night Cream", "Skin", "Night cream", 749, "assets/facecream.jpg", { size: "50 g" });
  add("sheet-mask", "Soothing Sheet Mask Set", "Skin", "Face mask", 349, "assets/cream.jpg", { size: "Pack of 3", discount: 10 });
  add("eye-gel", "Cooling Eye Gel", "Skin", "Eye care", 549, "assets/serum.jpg", { size: "15 g" });
  add("shampoo", "Soft & Shine Shampoo", "Hair", "Shampoo", 499, "assets/cleanser.jpg", { size: "250 ml", discount: 10 });
  add("conditioner", "Silky Smooth Conditioner", "Hair", "Conditioner", 499, "assets/cream.jpg", { size: "200 ml" });
  add("hair-oil", "Lightweight Hair Oil", "Hair", "Hair oil", 399, "assets/serum.jpg", { size: "100 ml", discount: 10 });
  add("hair-serum", "Frizz Ease Hair Serum", "Hair", "Hair serum", 599, "assets/toner.jpg", { size: "50 ml" });
  add("hair-mask", "Deep Nourish Hair Mask", "Hair", "Hair mask", 649, "assets/facecream.jpg", { size: "200 g", discount: 15 });
  add("curl-cream", "Soft Curl Styling Cream", "Hair", "Styling", 549, "assets/cream.jpg", { size: "150 ml" });
  add("body-wash", "Citrus Bloom Body Wash", "Bath & Body", "Body wash", 349, "assets/cleanser.jpg", { size: "250 ml", discount: 10 });
  add("body-lotion", "Cloud Soft Body Lotion", "Bath & Body", "Body lotion", 449, "assets/cream.jpg", { size: "200 ml" });
  add("body-mist", "Fresh Petal Body Mist", "Bath & Body", "Body mist", 599, "assets/toner.jpg", { size: "120 ml", scent: "Fresh petals" });
  add("body-scrub", "Sugar & Rose Body Polish", "Bath & Body", "Body scrub", 499, "assets/facecream.jpg", { size: "180 g", discount: 10 });
  add("hand-cream", "Everyday Hand Cream", "Bath & Body", "Hand care", 249, "assets/cream.jpg", { size: "50 g" });
  add("natural-cleanser", "Neem & Tulsi Face Wash", "Natural", "Face cleanser", 299, "assets/cleanser.jpg", { size: "100 ml" });
  add("natural-aloe", "Aloe Comfort Gel", "Natural", "Aloe gel", 349, "assets/facecream.jpg", { size: "100 g", discount: 10 });
  add("natural-toner", "Pure Rose Water Mist", "Natural", "Face mist", 299, "assets/toner.jpg", { size: "100 ml" });
  add("natural-oil", "Sweet Almond Body Oil", "Natural", "Body oil", 499, "assets/serum.jpg", { size: "100 ml" });
  add("natural-balm", "Cocoa & Honey Lip Balm", "Natural", "Lip care", 199, "assets/lipstick.jpg", { size: "10 g" });
  add("baby-wash", "Gentle Baby Bath Wash", "Mom & Baby", "Baby wash", 349, "assets/cleanser.jpg", { size: "200 ml" });
  add("baby-lotion", "Soft Baby Daily Lotion", "Mom & Baby", "Baby lotion", 399, "assets/cream.jpg", { size: "200 ml" });
  add("baby-oil", "Baby Massage Oil", "Mom & Baby", "Baby oil", 349, "assets/serum.jpg", { size: "100 ml" });
  add("baby-balm", "Little One Comfort Balm", "Mom & Baby", "Baby care", 299, "assets/facecream.jpg", { size: "50 g" });
  add("wellness-soak", "Calm Evening Bath Soak", "Health & Wellness", "Bath ritual", 499, "assets/facecream.jpg", { size: "300 g", discount: 10 });
  add("wellness-foot", "Rest & Reset Foot Cream", "Health & Wellness", "Foot care", 349, "assets/cream.jpg", { size: "75 g" });
  add("wellness-body", "Daily Body Care Set", "Health & Wellness", "Self-care set", 899, "assets/facecream.jpg", { size: "3-piece set", discount: 15 });
  add("wellness-hand", "Comfort Hand Balm", "Health & Wellness", "Hand care", 279, "assets/cream.jpg", { size: "50 g" });
  add("men-facewash", "Fresh Start Face Wash", "Men", "Face cleanser", 399, "assets/cleanser.jpg", { size: "150 ml" });
  add("men-moisturizer", "Light Daily Moisturizer", "Men", "Moisturizer", 499, "assets/cream.jpg", { size: "75 g", discount: 10 });
  add("men-beard", "Cedar Beard & Face Oil", "Men", "Beard care", 599, "assets/serum.jpg", { size: "30 ml", scent: "Cedar & spice" });
  add("men-bodymist", "After Hours Body Mist", "Men", "Body mist", 549, "assets/toner.jpg", { size: "120 ml", scent: "Fresh woods", discount: 10 });
  [
    ["fragrance-citrus", "Sunlit Citrus Eau de Parfum", "Citrus & bergamot", 1199],
    ["fragrance-rose", "Rose Garden Eau de Parfum", "Rose & soft musk", 1299],
    ["fragrance-vanilla", "Vanilla Cloud Eau de Parfum", "Vanilla & amber", 1399],
    ["fragrance-woods", "Quiet Woods Eau de Parfum", "Cedar & sandalwood", 1499],
    ["fragrance-fresh", "Clean Linen Eau de Toilette", "Fresh linen & citrus", 999]
  ].forEach(([id, name, scent, price], index) =>
    add(id, name, "Fragrance", "Fragrance", price, index % 2 ? "assets/toner.jpg" : "assets/serum.jpg", {
      size: "50 ml", scent, notes: scent, discount: index % 2 ? 10 : 0
    })
  );
  add("fashion-pouch", "Everyday Beauty Pouch", "Fashion Selects", "Accessories", 499, "assets/mascara.jpg", { size: "One size", discount: 10 });
  add("fashion-scrunchies", "Satin Scrunchie Set", "Fashion Selects", "Hair accessories", 299, "assets/lipstick.jpg", { size: "Set of 3" });
  add("fashion-mirror", "Pocket Glow Compact Mirror", "Fashion Selects", "Accessories", 399, "assets/cream.jpg", { size: "One size" });
  add("fashion-headband", "Soft Spa Headband", "Fashion Selects", "Hair accessories", 249, "assets/facecream.jpg", { size: "One size" });

  const categoryImages = {
    Makeup: "assets/lipstick.jpg",
    Skin: "assets/cream.jpg",
    Hair: "assets/serum.jpg",
    Appliances: "assets/mascara.jpg",
    "Bath & Body": "assets/facecream.jpg",
    Natural: "assets/toner.jpg",
    "Mom & Baby": "assets/cream.jpg",
    "Health & Wellness": "assets/serum.jpg",
    Men: "assets/cleanser.jpg",
    Fragrance: "assets/toner.jpg",
    "Fashion Selects": "assets/facecream.jpg"
  };
  const categoryPrices = {
    Makeup: 399,
    Skin: 449,
    Hair: 399,
    Appliances: 799,
    "Bath & Body": 249,
    Natural: 299,
    "Mom & Baby": 249,
    "Health & Wellness": 349,
    Men: 349,
    Fragrance: 599,
    "Fashion Selects": 249
  };
  Object.entries(categoryMenus).forEach(([category, groups]) => {
    let itemIndex = 0;
    groups.forEach(group => group.items.forEach(item => {
      const alreadyListed = products.some(product =>
        product.category === category &&
        `${product.type} ${product.name}`.toLowerCase().includes(item.toLowerCase())
      );
      if (!alreadyListed) {
        const id = `menu-${categorySlug(category)}-${categorySlug(item)}`;
        const name = `${item} · ${category} Edit`;
        const price = categoryPrices[category] + (itemIndex % 8) * 55;
        add(id, name, category, item, price, categoryImages[category], {
          size: "Standard size",
          discount: itemIndex % 5 === 0 ? 10 : 0
        });
      }
      itemIndex += 1;
    }));
  });

  const xmlEscape = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  }[character]));
  const productPackshot = (product, index) => {
    const hue = (index * 137) % 360;
    const main = `hsl(${hue} 52% 72%)`;
    const accent = `hsl(${(hue + 34) % 360} 42% 42%)`;
    const soft = `hsl(${hue} 55% 93%)`;
    const typeLabel = xmlEscape(product.type.slice(0, 17).toUpperCase());
    const nameLabel = xmlEscape(
      `${product.name.split(" · ")[0]}${product.shade ? ` ${product.shade}` : ""}`
        .slice(0, 26)
        .toUpperCase()
    );
    const kind = `${product.category} ${product.type} ${product.name}`.toLowerCase();
    let packageShape;

    if (/lipstick/.test(kind)) {
      packageShape = `<rect x="148" y="111" width="64" height="112" rx="8" fill="url(#pack)" stroke="${accent}" stroke-width="2"/><path d="M155 111V83q25-21 50 0v28z" fill="${main}" stroke="${accent}" stroke-width="2"/><rect x="144" y="104" width="72" height="12" rx="4" fill="${accent}"/>`;
    } else if (/(hair dryer|straightener|curling iron|multi styler)/.test(kind)) {
      packageShape = `<path d="M99 93h118a24 24 0 0 1 24 24v27a24 24 0 0 1-24 24h-20v53h-42v-53h-56a25 25 0 0 1-25-25v-25a25 25 0 0 1 25-25z" fill="url(#pack)" stroke="${accent}" stroke-width="3"/><path d="M78 107h24v44H78z" fill="${accent}"/><path d="M157 168h40v17h-40z" fill="${accent}"/><circle cx="178" cy="139" r="7" fill="#fffaf4"/>`;
    } else if (/(brush|comb|curler|trimmer|shaver|toothbrush|flosser|massager|roller|epilator|groomer|razor|file)/.test(kind)) {
      packageShape = `<rect x="151" y="73" width="58" height="158" rx="28" fill="url(#pack)" stroke="${accent}" stroke-width="3"/><rect x="157" y="61" width="46" height="28" rx="10" fill="${accent}"/><rect x="163" y="93" width="34" height="18" rx="8" fill="#fffaf4" opacity=".8"/><circle cx="180" cy="213" r="7" fill="${accent}"/>`;
    } else if (/(palette|kit|set|pouch|gift)/.test(kind)) {
      packageShape = `<rect x="87" y="91" width="186" height="137" rx="18" fill="url(#pack)" stroke="${accent}" stroke-width="3"/><rect x="99" y="103" width="162" height="112" rx="12" fill="#fffaf4" opacity=".7"/><circle cx="123" cy="126" r="11" fill="${main}"/><circle cx="155" cy="126" r="11" fill="${accent}"/><circle cx="187" cy="126" r="11" fill="${main}"/><circle cx="219" cy="126" r="11" fill="${accent}"/>`;
    } else if (/(cream|balm|gel|mask|powder|soap|scrub|butter|moisturizer)/.test(kind)) {
      packageShape = `<rect x="112" y="117" width="136" height="103" rx="20" fill="url(#pack)" stroke="${accent}" stroke-width="3"/><rect x="105" y="99" width="150" height="28" rx="9" fill="${accent}"/><path d="M123 145h114v54H123z" fill="#fffaf4" opacity=".78"/>`;
    } else {
      packageShape = `<rect x="127" y="83" width="106" height="145" rx="24" fill="url(#pack)" stroke="${accent}" stroke-width="3"/><rect x="150" y="61" width="60" height="31" rx="8" fill="${accent}"/><rect x="162" y="45" width="36" height="20" rx="5" fill="${main}"/><rect x="136" y="139" width="88" height="59" rx="9" fill="#fffaf4" opacity=".84"/>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280">
      <defs><linearGradient id="pack" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${soft}"/><stop offset="1" stop-color="${main}"/></linearGradient></defs>
      <rect width="360" height="280" rx="18" fill="#fbf5f4"/>
      <circle cx="58" cy="54" r="34" fill="${main}" opacity=".24"/>
      <circle cx="306" cy="217" r="48" fill="${accent}" opacity=".12"/>
      <ellipse cx="180" cy="236" rx="90" ry="12" fill="${accent}" opacity=".18"/>
      ${packageShape}
      <text x="180" y="166" text-anchor="middle" fill="${accent}" font-family="Arial,sans-serif" font-size="10" font-weight="700" letter-spacing="1">GLOWLY</text>
      <text x="180" y="183" text-anchor="middle" fill="#4a343d" font-family="Arial,sans-serif" font-size="8" font-weight="600">${typeLabel}</text>
      <text x="180" y="248" text-anchor="middle" fill="#4a343d" font-family="Arial,sans-serif" font-size="8" font-weight="600">${nameLabel}</text>
      <text x="180" y="266" text-anchor="middle" fill="${accent}" font-family="Arial,sans-serif" font-size="11" font-weight="700" letter-spacing="2">GLOWLY</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };
  products.forEach((product, index) => {
    product.image = productPackshot(product, index);
  });

  const money = amount => `₹${Math.round(amount).toLocaleString("en-IN")}`;
  const discountedPrice = product => Math.round(product.price * (100 - product.discount) / 100);
  const shadeImageFilter = shade => ({
    Pink: "hue-rotate(320deg) saturate(.85)",
    Nude: "sepia(.28) saturate(.68) hue-rotate(338deg)",
    Red: "saturate(1.05)",
    Brown: "sepia(.4) saturate(.72) hue-rotate(345deg)",
    Coral: "hue-rotate(12deg) saturate(.9)",
    Maroon: "brightness(.78) saturate(.9)",
    Plum: "hue-rotate(305deg) saturate(.8)",
    "Petal Pink": "hue-rotate(320deg) saturate(.85)",
    "Warm Nude": "sepia(.28) saturate(.68) hue-rotate(338deg)",
    "Classic Red": "saturate(1.05)",
    "Cocoa Brown": "sepia(.4) saturate(.72) hue-rotate(345deg)",
    "Juicy Coral": "hue-rotate(12deg) saturate(.9)",
    "Berry Pop": "hue-rotate(305deg) saturate(.8)",
    "Soft Pink": "hue-rotate(320deg) saturate(.85)",
    "Rose Glaze": "hue-rotate(320deg) saturate(.85)",
    "Glass Clear": "saturate(.55) brightness(1.08)",
    "Coral Shine": "hue-rotate(12deg) saturate(.9)",
    Mulberry: "hue-rotate(305deg) saturate(.8)",
    "Soft Nude": "sepia(.28) saturate(.68) hue-rotate(338deg)",
    "Coral Crush": "hue-rotate(12deg) saturate(.9)",
    "Nude Rose": "sepia(.28) saturate(.68) hue-rotate(338deg)",
    "Ruby Red": "saturate(1.05)",
    "Spiced Brown": "sepia(.4) saturate(.72) hue-rotate(345deg)"
  }[shade] || "none");
  const cartKey = "glowly-cart";
  const cart = JSON.parse(localStorage.getItem(cartKey) || "{}");
  if (cart.lipstick && !cart["matte-pink"]) cart["matte-pink"] = cart.lipstick;
  delete cart.lipstick;
  Object.keys(cart).forEach(id => {
    if (!products.some(product => product.id === id)) delete cart[id];
    else if (typeof cart[id] !== "number") cart[id] = Number(cart[id]) || 0;
  });
  const categoryUrl = (category, query = "") => {
    const search = new URLSearchParams({
      page: "products",
      category: categorySlug(category)
    });
    if (query) search.set("q", query);
    return `?${search.toString()}`;
  };
  const strip = document.createElement("div");
  strip.className = "glow-strip";
  strip.innerHTML = `<span>GLOW DAYS</span><span>Find a new favourite across beauty, care &amp; more</span><a href="${categoryUrl("offers")}">Shop current offers →</a><span class="strip-promise">Free delivery over ₹999</span>`;
  document.body.insertBefore(strip, document.body.firstElementChild);
  const categoryNav = document.createElement("nav");
  categoryNav.className = "store-categories";
  categoryNav.setAttribute("aria-label", "Shop departments");
  categoryNav.innerHTML = categories.map(category => `
    <details class="store-menu">
      <summary>${category}</summary>
      <div class="mega-menu">
        <a class="mega-menu-all" href="${categoryUrl(category)}">Explore all ${category}</a>
        <div class="mega-menu-grid">
          ${categoryMenus[category].map(group => `
            <section class="mega-menu-section">
              <h3>${group.title}</h3>
              <ul>${group.items.map(item =>
                `<li><a href="${categoryUrl(category, item)}">${item}</a></li>`
              ).join("")}</ul>
            </section>
          `).join("")}
        </div>
      </div>
    </details>
  `).join("") + `<a class="offer-link" href="${categoryUrl("offers")}">Offers</a>`;
  const categoryMenusInDom = Array.from(categoryNav.querySelectorAll(".store-menu"));
  const closeOtherMenus = currentMenu => categoryMenusInDom.forEach(menu => {
    if (menu !== currentMenu) menu.open = false;
  });
  categoryMenusInDom.forEach(menu => {
    menu.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      closeOtherMenus(menu);
      menu.open = true;
    });
    menu.addEventListener("pointerleave", () => {
      if (!menu.contains(document.activeElement)) menu.open = false;
    });
    menu.addEventListener("focusin", () => {
      closeOtherMenus(menu);
      menu.open = true;
    });
    menu.addEventListener("focusout", event => {
      if (!menu.contains(event.relatedTarget) && !menu.matches(":hover")) menu.open = false;
    });
  });
  const header = document.querySelector(".header");
  if (header) header.insertAdjacentElement("afterend", categoryNav);

  document.querySelectorAll(".card .add input").forEach(input => {
    const id = input.id.replace(/^add-/, "");
    const product = products.find(item => item.id === id) ||
      (id === "lipstick" ? products.find(item => item.variantGroup === "matte-lipstick") : null);
    const image = input.closest(".card")?.querySelector(".pic img");
    if (product && image) {
      image.src = product.image;
      image.alt = product.name;
    }
  });

  if (!document.body.classList.contains("catalog-page")) return;

  const requestedCategory = new URLSearchParams(location.search).get("category") || "";
  const root = document.querySelector("main");
  root.innerHTML = `
    <section class="shop-hero">
      <div class="shop-hero-copy">
        <p class="shop-kicker">GLOWLY BEAUTY DAYS</p>
        <h1>Your daily ritual,<br><em>your kind of glow.</em></h1>
        <p>Explore makeup, skincare, hair care, fragrance and little everyday treats.</p>
        <a class="shop-hero-cta" href="#shop-products">Find your favourites <span>→</span></a>
        <div class="hero-perks"><span>Easy browsing</span><span>Thoughtful picks</span><span>Demo offers</span></div>
      </div>
      <div class="shop-hero-photo"><img src="assets/facecream.jpg" alt="Beauty and skincare products"></div>
    </section>
    <section class="offer-ribbon" aria-label="Current Glowly offers">
      <a href="${categoryUrl("offers")}"><strong>15% off</strong><span>on selected glow essentials</span><small>Prices shown on marked products</small></a>
      <a href="${categoryUrl("Makeup")}"><strong>Find your shade</strong><span>Lipstick, tint, gloss &amp; more</span><small>Pink · Nude · Red · Brown · Coral · Maroon</small></a>
      <a href="#shop-products"><strong>Free delivery</strong><span>when your bag is ₹999+</span><small>Standard delivery · demo estimate</small></a>
    </section>
    <section class="shop-category-shortcuts wrap">
      <div class="section-heading"><div><p class="shop-kicker">MAKE IT YOURS</p><h2>Explore every corner</h2></div><a href="?page=products">Browse all products →</a></div>
      <div class="category-tiles">${categories.map((category, index) =>
        `<a href="${categoryUrl(category)}" class="category-tile tile-${index + 1}"><span>${category}</span><small>Explore collection →</small></a>`
      ).join("")}</div>
    </section>
    <section id="shop-products" class="catalog-area wrap">
      <aside class="catalog-filters">
        <h2>Find your fit</h2>
        <label>Department<select id="filter-category"><option value="">All departments</option>${categories.map(category => `<option value="${categorySlug(category)}">${category}</option>`).join("")}<option value="offers">Offers</option></select></label>
        <label>Product type<select id="filter-type"><option value="">All product types</option></select></label>
        <label>Lip shade<select id="filter-shade"><option value="">All shades</option></select></label>
        <label>Fragrance notes<select id="filter-scent"><option value="">All fragrance notes</option></select></label>
        <label class="deal-filter"><input id="filter-deals" type="checkbox"> Show offers only</label>
        <p class="sample-note">Demo catalogue: photos, prices, descriptions, ingredients, reviews and dates are illustrative. Check a real product label before use.</p>
      </aside>
      <div class="catalog-results">
        <div class="results-heading"><div><p class="shop-kicker">THE GLOWLY EDIT</p><h1 id="results-title">Beauty, care &amp; more</h1><p id="results-count"></p></div>
          <label>Sort by<select id="sort-products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="discount">Biggest offer</option></select></label>
        </div>
        <form class="catalog-search" id="catalog-search"><label for="catalog-query">Search Glowly products</label><div><input id="catalog-query" type="search" placeholder="Try lipstick, rose, hair oil..." autocomplete="off"><button type="submit" aria-label="Search products">Search</button></div></form>
        <div class="catalog-grid" id="catalog-grid"></div>
        <p class="no-products" id="no-products" hidden>No matches yet. Try another category, shade or search.</p>
      </div>
    </section>`;

  const list = root.querySelector("#catalog-grid");
  const count = root.querySelector("#results-count");
  const title = root.querySelector("#results-title");
  const categoryFilter = root.querySelector("#filter-category");
  const typeFilter = root.querySelector("#filter-type");
  const shadeFilter = root.querySelector("#filter-shade");
  const scentFilter = root.querySelector("#filter-scent");
  const dealsFilter = root.querySelector("#filter-deals");
  const sortFilter = root.querySelector("#sort-products");
  const searchForm = root.querySelector("#catalog-search");
  const searchInput = root.querySelector("#catalog-query");
  const noProducts = root.querySelector("#no-products");
  let couponRate = 0;
  let giftWrap = false;

  const typeOptions = [...new Set(products.map(product => product.type))].sort();
  typeFilter.innerHTML += typeOptions.map(type => `<option>${type}</option>`).join("");
  const shadeOptions = [...new Set(products.map(product => product.shade).filter(Boolean))].sort();
  shadeFilter.innerHTML += shadeOptions.map(shade => `<option>${shade}</option>`).join("");
  const scentOptions = [...new Set(products.map(product => product.scent).filter(Boolean))].sort();
  scentFilter.innerHTML += scentOptions.map(scent => `<option>${scent}</option>`).join("");

  const filters = {
    category: requestedCategory,
    type: "",
    shade: "",
    scent: "",
    deals: requestedCategory === "offers",
    query: new URLSearchParams(location.search).get("q") || "",
    sort: "featured"
  };
  categoryFilter.value = categories.some(category => categorySlug(category) === filters.category) || filters.category === "offers" ? filters.category : "";
  dealsFilter.checked = filters.deals;
  searchInput.value = filters.query;
  const selectedCategory = slugCategory(filters.category);
  title.textContent = filters.category === "offers" ? "Offers & good finds" : selectedCategory || "Beauty, care & more";

  const escapeHtml = text => String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const cardMarkup = product => {
    const price = discountedPrice(product);
    return `<article class="catalog-card" data-product-id="${product.id}">
      <button class="catalog-image-button" type="button" data-open-product="${product.id}" aria-label="View ${escapeHtml(product.name)} details">
        <span class="image-label">${product.category}</span>${product.discount ? `<span class="sale-tag">${product.discount}% off</span>` : ""}
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" style="filter:${shadeImageFilter(product.shade)}">
      </button>
      <div class="catalog-card-info">
        <p class="catalog-brand">GLOWLY · ${escapeHtml(product.type)}</p>
        <button class="catalog-name" type="button" data-open-product="${product.id}">${escapeHtml(product.name)}</button>
        ${product.shade ? `<p class="catalog-variant"><span class="tiny-swatch" style="--swatch:${product.shadeColor}"></span>${escapeHtml(product.shade)}</p>` : ""}
        <p class="catalog-price">${money(price)} ${product.discount ? `<del>${money(product.price)}</del><span>${product.discount}% off</span>` : ""}</p>
        <div class="catalog-actions"><button type="button" class="view-product" data-open-product="${product.id}">View details</button><button type="button" class="bag-add" data-add-product="${product.id}">Add to bag</button></div>
      </div>
    </article>`;
  };
  function renderProducts() {
    let filtered = products.filter(product => {
      const matchesCategory = !filters.category || filters.category === "offers"
        ? !filters.category || product.discount > 0
        : categorySlug(product.category) === filters.category;
      const haystack = `${product.name} ${product.category} ${product.type} ${product.shade} ${product.scent}`.toLowerCase();
      return matchesCategory &&
        (!filters.type || product.type === filters.type) &&
        (!filters.shade || product.shade === filters.shade) &&
        (!filters.scent || product.scent === filters.scent) &&
        (!filters.deals || product.discount > 0) &&
        (!filters.query || haystack.includes(filters.query.toLowerCase()));
    });
    if (filters.sort === "price-low") filtered.sort((a, b) => discountedPrice(a) - discountedPrice(b));
    if (filters.sort === "price-high") filtered.sort((a, b) => discountedPrice(b) - discountedPrice(a));
    if (filters.sort === "discount") filtered.sort((a, b) => b.discount - a.discount);
    list.innerHTML = filtered.map(cardMarkup).join("");
    count.textContent = `${filtered.length} products · Demo catalogue`;
    noProducts.hidden = filtered.length !== 0;
  }

  const detailDialog = document.createElement("dialog");
  detailDialog.className = "shop-dialog catalog-detail-dialog";
  detailDialog.setAttribute("aria-labelledby", "catalog-detail-name");
  detailDialog.innerHTML = `<button class="dialog-close" type="button" aria-label="Close details">&times;</button>
    <div class="catalog-detail-layout"><img class="catalog-detail-image" alt="">
    <div class="catalog-detail-copy"><p class="catalog-brand">GLOWLY · DEMO CATALOGUE</p><h2 id="catalog-detail-name"></h2>
      <p class="catalog-detail-price"></p><p class="catalog-detail-size"></p><p class="catalog-detail-scent"></p>
      <div class="shade-chooser"><h3>Choose a shade / option</h3><div class="shade-options"></div></div>
      <h3>Ingredients / materials</h3><p class="catalog-ingredients"></p>
      <h3>Manufacture &amp; expiry</h3><p class="catalog-dates"></p>
      <h3>Customer reviews</h3><p class="sample-note">Example review snippets for the demo only; these are not verified customer reviews.</p><ul class="catalog-reviews"></ul>
      <p class="sample-note">This is a demo listing with representative photos and example prices, ingredients, reviews and dates. Verify the real manufacturer label before buying or use.</p>
      <div class="catalog-detail-actions"><button class="bag-add detail-add" type="button">Add to bag</button><button class="buy-now detail-buy" type="button">Buy now</button></div>
    </div></div>`;
  document.body.append(detailDialog);

  const checkoutDialog = document.createElement("dialog");
  checkoutDialog.className = "shop-dialog catalog-checkout-dialog";
  checkoutDialog.setAttribute("aria-labelledby", "catalog-checkout-title");
  checkoutDialog.innerHTML = `<button class="dialog-close" type="button" aria-label="Close checkout">&times;</button>
    <p class="shop-kicker">YOUR GLOWLY BAG</p><h2 id="catalog-checkout-title">Delivery &amp; payment</h2>
    <p class="sample-note">Demo checkout only. No payment is collected and no order is sent to a store.</p>
    <form class="catalog-checkout-form">
      <label>Full name<input name="name" autocomplete="name" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required></label>
      <label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label>
      <label>Delivery address<textarea name="address" autocomplete="street-address" rows="2" required></textarea></label>
      <div class="checkout-row"><label>City<input name="city" autocomplete="address-level2" required></label><label>PIN code<input name="pincode" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="postal-code" required></label></div>
      <label>State<input name="state" autocomplete="address-level1" required></label>
      <fieldset><legend>Payment method</legend>
        <label><input type="radio" name="payment" value="Cash on delivery" required> Cash on delivery</label>
        <label><input type="radio" name="payment" value="Card"> Credit or debit card <small>(demo selection)</small></label>
        <label><input type="radio" name="payment" value="UPI"> UPI <small>(demo selection)</small></label>
      </fieldset>
      <p class="checkout-summary"></p><button class="btn" type="submit">Place demo order</button>
    </form>`;
  document.body.append(checkoutDialog);

  const drawer = document.querySelector(".drawer");
  const cartToggle = document.querySelector("#cart");
  const badge = document.querySelector(".badge");
  const cartList = drawer.querySelector("ul");
  const empty = drawer.querySelector(".empty");
  const totalLabel = drawer.querySelector(".total");
  drawer.innerHTML = `<div class="drawer-top"><h2>My beauty bag</h2><button class="drawer-close" type="button" aria-label="Close bag">&times;</button></div>
    <p class="drawer-note">Your picks, all together.</p><p class="shipping-meter"></p><p class="empty" hidden>Your bag is waiting for its first glow-up.</p><ul class="catalog-cart-list"></ul>
    <div class="cart-adjustments"><label class="coupon-label">Offer code<input class="coupon-input" placeholder="Try GLOW10" autocomplete="off"></label><button class="coupon-apply" type="button">Apply offer</button><p class="coupon-message" aria-live="polite"></p>
      <fieldset class="packaging-options"><legend>Packaging</legend><label><input type="radio" name="packaging" value="standard" checked> Standard pack — included</label><label><input type="radio" name="packaging" value="gift"> Gift wrap — ₹49</label></fieldset></div>
    <p class="subtotal-line"></p><p class="offer-savings" hidden></p><p class="delivery-line"></p><p class="total"></p>
    <section class="delivery-check"><h3>Delivery check</h3><label for="delivery-pin">Enter 6-digit PIN code</label><div><input id="delivery-pin" inputmode="numeric" maxlength="6" placeholder="e.g. 560001"><button type="button" class="check-pin">Check</button></div><p class="delivery-result">Demo estimate only; courier service is not connected.</p></section>
    <p class="shipment-note">Standard shipping estimate: 3–6 working days. Products are packed in protective, recyclable outer packaging where possible. Gift wrap is optional.</p>
    <button class="btn checkout-open" type="button">Continue to delivery &amp; payment</button>`;
  const cartItems = drawer.querySelector(".catalog-cart-list");
  const cartEmpty = drawer.querySelector(".empty");
  const subtotalLine = drawer.querySelector(".subtotal-line");
  const savingsLine = drawer.querySelector(".offer-savings");
  const deliveryLine = drawer.querySelector(".delivery-line");
  const cartTotalLine = drawer.querySelector(".total");

  function subtotal() {
    return Object.entries(cart).reduce((sum, [id, quantity]) => {
      const product = products.find(item => item.id === id);
      return sum + (product ? discountedPrice(product) * quantity : 0);
    }, 0);
  }
  function cartCount() {
    return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  }
  function deliveryFee() {
    return subtotal() === 0 || subtotal() >= 999 ? 0 : 49;
  }
  function totalAmount() {
    const savings = Math.round(subtotal() * couponRate);
    return subtotal() - savings + deliveryFee() + (giftWrap && cartCount() ? 49 : 0);
  }
  function renderCart() {
    cartItems.replaceChildren();
    Object.entries(cart).forEach(([id, quantity]) => {
      const product = products.find(item => item.id === id);
      if (!product || quantity < 1) return;
      const line = document.createElement("li");
      line.className = "catalog-cart-item";
      line.innerHTML = `<img src="${product.image}" alt=""><div><strong>${escapeHtml(product.name)}</strong><small>${money(discountedPrice(product))} · ${escapeHtml(product.size)}</small></div>
        <div class="cart-quantity"><button type="button" data-cart="down" data-id="${id}" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-cart="up" data-id="${id}" aria-label="Increase quantity">+</button></div>
        <button type="button" class="cart-remove" data-cart="remove" data-id="${id}">Remove</button>`;
      cartItems.append(line);
    });
    const number = cartCount();
    badge.textContent = String(number);
    cartEmpty.hidden = number > 0;
    subtotalLine.textContent = `Items subtotal: ${money(subtotal())}`;
    const couponSavings = Math.round(subtotal() * couponRate);
    savingsLine.hidden = couponSavings === 0;
    savingsLine.textContent = `Offer savings: −${money(couponSavings)}`;
    deliveryLine.textContent = `Standard delivery: ${deliveryFee() ? money(deliveryFee()) : "FREE"}`;
    cartTotalLine.textContent = `Bag total: ${money(totalAmount())}`;
    drawer.querySelector(".shipping-meter").textContent = number
      ? subtotal() >= 999 ? "You unlocked free standard delivery." : `Add ${money(999 - subtotal())} more for free standard delivery.`
      : "Free standard delivery on bag totals of ₹999 or more.";
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }
  function addToCart(id, quantity = 1) {
    if (!products.some(product => product.id === id)) return;
    cart[id] = Math.max(0, (cart[id] || 0) + quantity);
    if (cart[id] === 0) delete cart[id];
    renderCart();
  }
  function openCheckout() {
    if (!cartCount()) return;
    checkoutDialog.querySelector(".checkout-summary").textContent =
      `Items ${money(subtotal())} · Delivery ${deliveryFee() ? money(deliveryFee()) : "FREE"} · Total ${money(totalAmount())}${giftWrap ? " · Gift wrap included" : ""}`;
    checkoutDialog.showModal();
  }
  let activeProduct = products[0];
  function openProduct(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    activeProduct = product;
    detailDialog.querySelector(".catalog-detail-image").src = product.image;
    detailDialog.querySelector(".catalog-detail-image").alt = product.name;
    detailDialog.querySelector(".catalog-detail-image").style.filter = shadeImageFilter(product.shade);
    detailDialog.querySelector("#catalog-detail-name").textContent = product.name;
    detailDialog.querySelector(".catalog-detail-price").textContent = `${money(discountedPrice(product))}${product.discount ? `  ·  ${product.discount}% offer  ·  ${money(product.price)} before offer` : ""}`;
    detailDialog.querySelector(".catalog-detail-size").textContent = `Size: ${product.size}`;
    detailDialog.querySelector(".catalog-detail-scent").textContent = product.scent
      ? `Scent / notes: ${product.scent}${product.notes ? ` (${product.notes})` : ""}`
      : product.shade ? `Shade: ${product.shade}` : `Department: ${product.category} · ${product.type}`;
    const ingredientText = product.category === "Fashion Selects"
      ? "Illustrative material details only. Please check the item packaging or supplier listing."
      : product.category === "Fragrance"
        ? `Example fragrance profile: ${product.notes}. Full formula is not supplier-verified; check the package label for ingredients and allergens.`
        : `Illustrative sample formula for ${product.type.toLowerCase()}: water, conditioning ingredients and selected cosmetic ingredients. Actual formula varies; check the product packaging.`;
    detailDialog.querySelector(".catalog-ingredients").textContent = ingredientText;
    detailDialog.querySelector(".catalog-dates").textContent =
      "Demo batch only: Manufactured 01 Nov 2026 · Expires 31 Oct 2028. These sample dates are not verified for any real item; check the batch label.";
    const reviewList = detailDialog.querySelector(".catalog-reviews");
    const reviewSamples = [
      "A lovely addition to my everyday routine.",
      "The texture and finish are easy to wear.",
      "A nice pick; would explore other shades too."
    ];
    reviewList.innerHTML = reviewSamples.map(review => `<li>★★★★★ “${review}”</li>`).join("");
    const group = product.variantGroup ? products.filter(item => item.variantGroup === product.variantGroup) : [];
    const chooser = detailDialog.querySelector(".shade-chooser");
    chooser.hidden = group.length < 2;
    detailDialog.querySelector(".shade-options").innerHTML = group.map(item =>
      `<button type="button" class="shade-option${item.id === product.id ? " selected" : ""}" data-open-product="${item.id}" aria-label="${escapeHtml(item.shade)}" title="${escapeHtml(item.shade)}" style="--swatch:${item.shadeColor}"><span>${escapeHtml(item.shade)}</span></button>`
    ).join("");
    detailDialog.showModal();
  }
  function renderDeliveryEstimate() {
    const output = drawer.querySelector(".delivery-result");
    const value = drawer.querySelector("#delivery-pin").value.trim();
    if (!/^[0-9]{6}$/.test(value)) {
      output.textContent = "Enter a valid 6-digit PIN code to see a demo delivery estimate.";
      output.classList.add("invalid");
      return;
    }
    output.textContent = `Estimated delivery in 3–6 working days to ${value}. This is a sample estimate, not a courier availability check.`;
    output.classList.remove("invalid");
  }

  renderProducts();
  renderCart();
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    filters.query = searchInput.value.trim();
    renderProducts();
    root.querySelector("#shop-products").scrollIntoView({ behavior: "smooth" });
  });
  searchInput.addEventListener("input", () => {
    filters.query = searchInput.value.trim();
    renderProducts();
  });
  categoryFilter.addEventListener("change", () => {
    filters.category = categoryFilter.value;
    filters.deals = categoryFilter.value === "offers";
    dealsFilter.checked = filters.deals;
    const active = slugCategory(filters.category);
    title.textContent = filters.category === "offers" ? "Offers & good finds" : active || "Beauty, care & more";
    renderProducts();
  });
  typeFilter.addEventListener("change", () => { filters.type = typeFilter.value; renderProducts(); });
  shadeFilter.addEventListener("change", () => { filters.shade = shadeFilter.value; renderProducts(); });
  scentFilter.addEventListener("change", () => { filters.scent = scentFilter.value; renderProducts(); });
  dealsFilter.addEventListener("change", () => {
    filters.deals = dealsFilter.checked;
    if (filters.deals) {
      filters.category = "";
      categoryFilter.value = "";
      title.textContent = "Offers & good finds";
    }
    renderProducts();
  });
  sortFilter.addEventListener("change", () => { filters.sort = sortFilter.value; renderProducts(); });
  list.addEventListener("click", event => {
    const openButton = event.target.closest("[data-open-product]");
    const addButton = event.target.closest("[data-add-product]");
    if (openButton) openProduct(openButton.dataset.openProduct);
    if (addButton) {
      addToCart(addButton.dataset.addProduct);
      cartToggle.checked = true;
    }
  });
  detailDialog.addEventListener("click", event => {
    const shadeButton = event.target.closest(".shade-option");
    if (shadeButton) openProduct(shadeButton.dataset.openProduct);
  });
  detailDialog.querySelector(".detail-add").addEventListener("click", () => {
    addToCart(activeProduct.id);
    detailDialog.close();
    cartToggle.checked = true;
  });
  detailDialog.querySelector(".detail-buy").addEventListener("click", () => {
    if (!cart[activeProduct.id]) addToCart(activeProduct.id);
    detailDialog.close();
    openCheckout();
  });
  detailDialog.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
  checkoutDialog.querySelector(".dialog-close").addEventListener("click", () => checkoutDialog.close());
  cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-cart]");
    if (!button) return;
    const id = button.dataset.id;
    if (button.dataset.cart === "up") addToCart(id);
    if (button.dataset.cart === "down") addToCart(id, -1);
    if (button.dataset.cart === "remove") {
      delete cart[id];
      renderCart();
    }
  });
  drawer.querySelector(".drawer-close").addEventListener("click", () => { cartToggle.checked = false; });
  drawer.querySelector(".coupon-apply").addEventListener("click", () => {
    const message = drawer.querySelector(".coupon-message");
    const code = drawer.querySelector(".coupon-input").value.trim().toUpperCase();
    if (code === "GLOW10" && cartCount()) {
      couponRate = 0.1;
      message.textContent = "GLOW10 applied: 10% off your item subtotal.";
      message.classList.remove("invalid");
    } else {
      couponRate = 0;
      message.textContent = code === "GLOW10" ? "Add an item before applying this offer." : "That offer code is not valid. Try GLOW10.";
      message.classList.add("invalid");
    }
    renderCart();
  });
  drawer.querySelectorAll('input[name="packaging"]').forEach(input => input.addEventListener("change", () => {
    giftWrap = input.value === "gift" && input.checked;
    renderCart();
  }));
  drawer.querySelector(".check-pin").addEventListener("click", renderDeliveryEstimate);
  drawer.querySelector("#delivery-pin").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderDeliveryEstimate();
    }
  });
  drawer.querySelector(".checkout-open").addEventListener("click", openCheckout);
  checkoutDialog.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    sessionStorage.setItem("glowly-demo-order", JSON.stringify({
      count: cartCount(),
      total: totalAmount(),
      payment: values.get("payment"),
      packaging: giftWrap ? "Gift wrap" : "Standard pack",
      pincode: values.get("pincode")
    }));
    Object.keys(cart).forEach(id => delete cart[id]);
    localStorage.setItem(cartKey, JSON.stringify(cart));
    window.location.href = "?page=thanks";
  });

  const queryProduct = new URLSearchParams(location.search).get("product");
  if (queryProduct && products.some(product => product.id === queryProduct)) openProduct(queryProduct);
})();
