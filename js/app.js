/*
========================================================================
   GLITTERZ & GRACE - Premium Custom Gifting Website JavaScript
========================================================================
*/

// --- PRODUCT DATABASE ---
const PRODUCTS = [
  {
    id: "prod-bow-sweatshirt",
    title: "Aesthetic Bow Sweatshirt",
    price: 600,
    category: "apparel",
    image: "images/apparel.png",
    tag: "New In",
    desc: "Heavyweight premium cotton crewneck sweatshirt in lavender, featuring detailed dual bow embossing on the chest.",
    baseConfigKey: "apparel-sweatshirt"
  },
  {
    id: "prod-yapper-hoodies",
    title: "The Yapper & The Listener Hoodies",
    price: 1100,
    category: "apparel",
    image: "images/hoodies.png",
    tag: "Couple Special",
    desc: "Cozy matching couple hoodies (cream white & chocolate brown) with elegant minimalist chest script embossing.",
    baseConfigKey: "apparel-hoodie-pair"
  },
  {
    id: "prod-couple-zootopia",
    title: "Zootopia Nick & Judy Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_zootopia.jpg",
    tag: "Fan Favorite",
    desc: "Matching black couple t-shirts featuring Judy Hopps and Nick Wilde character prints with custom dialogue text.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-lady-tramp",
    title: "Lady & The Tramp Spaghetti Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_lady_tramp.jpg",
    tag: "Cute Romantic",
    desc: "Matching black couple tees featuring the classic Lady and the Tramp spaghetti-eating character print.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-tom-jerry-hud1",
    title: "Tom & Jerry Playful Hoodies (Pair)",
    price: 1100,
    category: "apparel",
    image: "images/couple_tom_jerry_hud1.jpg",
    tag: "Playful Couple",
    desc: "Cozy black couple hoodies featuring Tom trying to hit Jerry with a spatula, and Jerry running away.",
    baseConfigKey: "apparel-hoodie-pair"
  },
  {
    id: "prod-couple-tom-jerry-hud2",
    title: "Tom & Jerry Blue Back-Print Hoodies (Pair)",
    price: 1100,
    category: "apparel",
    image: "images/couple_tom_jerry_hud2.jpg",
    tag: "Highly Requested",
    desc: "Sky blue couple hoodies featuring Tom ('ME TO') and Jerry ('ONLY YOU') back prints. Extra soft cotton.",
    baseConfigKey: "apparel-hoodie-pair"
  },
  {
    id: "prod-couple-tom-jerry-tee",
    title: "Tom & Jerry Angel & Devil Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_tom_jerry_tee.jpg",
    tag: "Trendy Print",
    desc: "Tom (Devil) and Jerry (Angel with halo) custom printed black & white couple t-shirt set.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-zootopia-partners",
    title: "Zootopia 'Best Partner' Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_zootopia_partners.jpg",
    tag: "Outdoor Vibes",
    desc: "Comfortable Nick & Judy matching couple t-shirts with 'HPSOM BEST PARTNER' text design.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-tom-jerry-heart",
    title: "Tom & Jerry Heart-Outline Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_tom_jerry_heart.jpg",
    tag: "Cute Romance",
    desc: "Premium cotton couple tees forming a heart-outline with Tom & Jerry pointing to each other.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-anime-punch",
    title: "Anime Playful Cheek Punch Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_anime_punch.jpg",
    tag: "Anime Style",
    desc: "Matching white couple tees showing an anime boy getting his cheek punched by his girlfriend.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-tom-jerry-sweatshirt",
    title: "Tom & Jerry Printed Sweatshirts (Pair)",
    price: 1100,
    category: "apparel",
    image: "images/couple_tom_jerry_sweatshirt.jpg",
    tag: "Warm & Cozy",
    desc: "Matching white & black couple crewneck sweatshirts with Tom holding cheese and 'Kiss me' / 'Sweetheart' text prints.",
    baseConfigKey: "apparel-hoodie-pair"
  },
  {
    id: "prod-tote-flowers-books",
    title: "Aesthetic Floral Books Tote Bag",
    price: 150,
    category: "totes",
    image: "images/tote_flowers_books.jpg",
    tag: "Booklover Special",
    desc: "Eco-friendly heavy canvas tote bag printed with a colorful watercolor flower stack and books.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-heated-rivalry",
    title: "Heated Rivalry Comic Tote Bag",
    price: 150,
    category: "totes",
    image: "images/tote_heated_rivalry.jpg",
    tag: "Anime Culture",
    desc: "Retro manga hockey rink aesthetic printed on thick white canvas tote bag. Long handles.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-mountain-sunset",
    title: "Mountain Moon Sunset Art Tote",
    price: 150,
    category: "totes",
    image: "images/tote_mountain_sunset.jpg",
    tag: "Artistic Print",
    desc: "Aesthetic starry mountain landscape with a large orange moon, printed on a black canvas tote bag.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-butterfly-phases",
    title: "Monarch Celestial Butterfly Tote",
    price: 150,
    category: "totes",
    image: "images/tote_butterfly_phases.jpg",
    tag: "Nature Vibe",
    desc: "Orange Monarch butterfly and moon phases print with text 'embrace the change' on white canvas.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-chibi-cats",
    title: "Anime Chibi Girl & Cats Tote",
    price: 150,
    category: "totes",
    image: "images/tote_chibi_cats.jpg",
    tag: "Cozy Aesthetic",
    desc: "Cozy anime chibi girl drinking tea surrounded by cute ginger cats. Printed on a black canvas bag.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-little-life",
    title: "Aesthetic 'Little Life' Doodle Tote",
    price: 150,
    category: "totes",
    image: "images/tote_little_life.jpg",
    tag: "Viral Phrase",
    desc: "Playful hand-drawn doodles (rainbow, sun, starfish, butterfly) with text 'I think I like this little life'. Black canvas.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-sunflower-girl",
    title: "Sunflower Girl Vintage Tote",
    price: 150,
    category: "totes",
    image: "images/tote_sunflower_girl.jpg",
    tag: "Vintage Print",
    desc: "Charming vintage anime illustration of a girl surrounded by bright sunflowers. Black canvas tote.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-no-rain-flowers",
    title: "No Rain No Flowers Canvas Tote",
    price: 150,
    category: "totes",
    image: "images/tote_no_rain_flowers.jpg",
    tag: "Inspirational",
    desc: "Bright colorful typography 'No Rain No Flowers' with illustrated floral stalks. Black canvas bag.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-paris-love",
    title: "Romantic Paris Eiffel Tower Tote",
    price: 150,
    category: "totes",
    image: "images/tote_paris_love.jpg",
    tag: "Travel Vibe",
    desc: "Elegant Eiffel Tower sketch print with pink flowers and love notes on a white canvas tote.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-envelope-tulips",
    title: "Envelope Tulips Aesthetic Tote",
    price: 150,
    category: "totes",
    image: "images/tote_envelope_tulips.jpg",
    tag: "Minimalist",
    desc: "Beautiful clean print of pink tulips sitting inside a mail envelope. Cream white canvas bag.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-swift-books",
    title: "Swiftie Album Bookstack Tote",
    price: 150,
    category: "totes",
    image: "images/tote_swift_books.jpg",
    tag: "Swiftie Special",
    desc: "Taylor Swift album-titled bookstack illustration with growing wildflowers. Heavy cotton black canvas tote.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-van-gogh",
    title: "Van Gogh Masterpieces Grid Tote",
    price: 150,
    category: "totes",
    image: "images/tote_van_gogh.jpg",
    tag: "Fine Art",
    desc: "Vincent Van Gogh gallery grid print including Starry Night, Sunflowers, and Bedroom. Black canvas tote bag.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-wizard-frog",
    title: "Wizard Witch Frog Canvas Tote",
    price: 150,
    category: "totes",
    image: "images/tote_wizard_frog.jpg",
    tag: "Cute Novelty",
    desc: "Adorable illustration of a wizard frog wearing a moon-witch hat with crystals and mushrooms. Black canvas.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-mountain-salmon",
    title: "Mountain Peak Sunset Art Tote",
    price: 150,
    category: "totes",
    image: "images/tote_mountain_salmon.jpg",
    tag: "Scenic Art",
    desc: "Artistic mountain range peak with a bright salmon pink setting sun print. Durable black canvas tote.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-aesthetic-floral-girl",
    title: "Aesthetic Bow Girl Floral Tote",
    price: 150,
    category: "totes",
    image: "images/tote_aesthetic_floral_girl.jpg",
    tag: "Retro Floral",
    desc: "Beautiful retro art print of a girl with a green bow in her hair, surrounded by wildflowers. Black canvas.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-tote-my-universe",
    title: "'You Are My Universe' Space Tote",
    price: 150,
    category: "totes",
    image: "images/tote_my_universe.jpg",
    tag: "Romantic Gift",
    desc: "Embossed-style planet and solar system print with text 'YOU ARE MY UNIVERSE' on black canvas.",
    baseConfigKey: "tote-canvas"
  },
  {
    id: "prod-couple-half-heart",
    title: "Half-Heart 'Hi Boy & Girl' Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_half_heart.jpg",
    tag: "Doodle Art",
    desc: "Matching white & black couple tees forming a big heart-outline, with text 'Hi Boy' and 'Hi Girl'. Cute and trendy.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-shinchan",
    title: "Shin-Chan Taiyaki Costume Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_shinchan.jpg",
    tag: "Kawaii Style",
    desc: "Matching black & white tees featuring the lovable Crayon Shin-chan wearing a yellow taiyaki fish costume.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-mickey-minnie",
    title: "Mickey & Minnie Kissing Pocket Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_mickey_minnie.jpg",
    tag: "Disney Magic",
    desc: "Matching black & white chest graphic tees featuring Minnie and Mickey facing each other. Minimalist cute style.",
    baseConfigKey: "apparel-tee-pair"
  },
  {
    id: "prod-couple-you-me-heart",
    title: "You & Me Doodle Outline Tees (Pair)",
    price: 1000,
    category: "apparel",
    image: "images/couple_you_me_heart.jpg",
    tag: "Minimalist",
    desc: "Minimal hand-drawn outlines of a boy and girl pointing with text 'You & Me = Heart'. Matching white & black pair.",
    baseConfigKey: "apparel-tee-pair"
  }
];

// --- PRICING & CONFIG CONFIGURATION ---
const BASE_GIFTS = {
  "apparel-hoodie-pair": { title: "Embossed Couple Hoodies (Pair)", desc: "Two heavyweight hoodies, front embossing custom font", price: 1100 },
  "apparel-sweatshirt": { title: "Embossed Bow/Stitch Sweatshirt", desc: "Crewneck heavy cotton, themed front embossing", price: 600 },
  "apparel-tee-pair": { title: "Custom Printed Couple Tees (Pair)", desc: "Two premium cotton T-shirts with custom graphic prints", price: 1000 },
  "tote-canvas": { title: "Custom Aesthetic Tote Bag", desc: "Premium heavy-canvas shoulder bag with color graphic print", price: 150 }
};



const SHIPPING_COST = 150;

document.addEventListener("DOMContentLoaded", () => {
  // --- ELEMENT REFERENCES ---
  const productsGrid = document.getElementById("products-grid");
  const filterTabs = document.querySelectorAll(".filter-tab");
  
  const giftBaseSelect = document.getElementById("gift-base-select");
  const giftThemeSelect = document.getElementById("gift-theme-select");
  const customerNameInput = document.getElementById("customer-name");
  const customerShippingInput = document.getElementById("customer-shipping");
  const customTextNotes = document.getElementById("custom-text-notes");
  const giftConfigForm = document.getElementById("gift-config-form");

  const summaryBaseTitle = document.getElementById("summary-base-title");
  const summaryBaseDesc = document.getElementById("summary-base-desc");
  const summaryBasePrice = document.getElementById("summary-base-price");

  const summaryShippingCost = document.getElementById("summary-shipping-cost");
  const summaryTotalPrice = document.getElementById("summary-total-price");

  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const navMenuWrapper = document.querySelector(".nav-menu-wrapper");
  const navLinks = document.querySelectorAll(".nav-link");
  const siteHeader = document.getElementById("site-header");
  const faqQuestions = document.querySelectorAll(".faq-question");

  // --- SCROLL ACTION FOR HEADER ---
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });

  // --- MOBILE NAV TOGGLE ---
  if (mobileNavToggle && navMenuWrapper) {
    mobileNavToggle.addEventListener("click", () => {
      mobileNavToggle.classList.toggle("active");
      navMenuWrapper.classList.toggle("active");
    });
  }

  // Close mobile menu when nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenuWrapper.classList.contains("active")) {
        navMenuWrapper.classList.remove("active");
        mobileNavToggle.classList.remove("active");
      }
    });
  });

  // Active link highlight on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.add("active");
      } else {
        document.querySelector(`.nav-link[href*=${sectionId}]`)?.classList.remove("active");
      }
    });
  });

  // --- FAQ ACCORDION ---
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const isExpanded = question.getAttribute("aria-expanded") === "true";
      const answer = question.nextElementSibling;
      
      // Close other FAQs
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== question) {
          otherQuestion.classList.remove("active");
          otherQuestion.setAttribute("aria-expanded", "false");
          otherQuestion.nextElementSibling.style.maxHeight = null;
        }
      });

      question.classList.toggle("active");
      question.setAttribute("aria-expanded", !isExpanded);
      
      if (!isExpanded) {
        answer.style.maxHeight = answer.scrollHeight + "px";
      } else {
        answer.style.maxHeight = null;
      }
    });
  });

  // --- RENDERING PRODUCT CATALOG ---
  function renderProducts(categoryFilter = "all") {
    if (!productsGrid) return;
    productsGrid.innerHTML = "";

    const filtered = categoryFilter === "all" 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === categoryFilter);

    if (filtered.length === 0) {
      productsGrid.innerHTML = `<div class="loading-state">No products found in this category.</div>`;
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-img-wrapper">
          <img src="${p.image}" alt="${p.title}" class="product-img" loading="lazy">
          ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span class="product-category-name">${p.category}</span>
            <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
          </div>
          <h3 class="product-title">${p.title}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-actions">
            <button class="primary-btn card-wa-btn" data-id="${p.id}">
              <span>💬</span> Order Now
            </button>
            <button class="outline-btn card-customize-btn" data-config-key="${p.baseConfigKey}">
              Customize
            </button>
          </div>
        </div>
      `;
      productsGrid.appendChild(card);
    });

    // Add event listeners for new card buttons
    document.querySelectorAll(".card-wa-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const prodId = btn.getAttribute("data-id");
        sendSingleProductWhatsApp(prodId);
      });
    });

    document.querySelectorAll(".card-customize-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const configKey = btn.getAttribute("data-config-key");
        selectProductInCustomizer(configKey);
      });
    });
  }

  // Handle Tab Filtering
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const category = tab.getAttribute("data-category");
      renderProducts(category);
    });
  });

  // Render initial catalog
  renderProducts();

  // --- DYNAMIC CUSTOMIZER LOGIC ---

  // Handle select product from catalog click
  function selectProductInCustomizer(configKey) {
    if (!giftBaseSelect) return;
    giftBaseSelect.value = configKey;
    
    // Trigger change event to load details
    const event = new Event("change");
    giftBaseSelect.dispatchEvent(event);

    // Scroll to Customizer Section
    const customizerSec = document.getElementById("customizer");
    if (customizerSec) {
      customizerSec.scrollIntoView({ behavior: "smooth" });
    }
  }



  // Calculate live costs and update preview
  function updateCostCalculation() {
    if (!giftBaseSelect) return;
    const baseVal = giftBaseSelect.value;
    if (!baseVal) return;

    const baseDetails = BASE_GIFTS[baseVal];
    if (!baseDetails) return;

    // Update Base Display
    summaryBaseTitle.textContent = baseDetails.title;
    summaryBaseDesc.textContent = baseDetails.desc;
    summaryBasePrice.textContent = `₹${baseDetails.price.toLocaleString("en-IN")}`;

    // Shipping cost display
    summaryShippingCost.textContent = `₹${SHIPPING_COST}`;

    // Compute Total
    const total = baseDetails.price + SHIPPING_COST;
    summaryTotalPrice.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  // Event listener on select category
  if (giftBaseSelect) {
    giftBaseSelect.addEventListener("change", updateCostCalculation);
    // Initial call
    updateCostCalculation();
  }

  // --- WHATSAPP SUBMISSION LOGIC ---

  // Order single catalog product on WhatsApp
  function sendSingleProductWhatsApp(prodId) {
    const product = PRODUCTS.find(p => p.id === prodId);
    if (!product) return;

    const total = product.price + SHIPPING_COST;
    const baseMessage = 
`🌸 *NEW CUSTOM GIFT ORDER* 🌸
-----------------------------------------
🎁 *Product:* ${product.title}
📂 *Category:* ${product.category.toUpperCase()}
💰 *Price:* ₹${product.price}
🚚 *Shipping:* ₹${SHIPPING_COST}
-----------------------------------------
💵 *Total:* ₹${total.toLocaleString("en-IN")} (Inc. Shipping)
-----------------------------------------
Hello Glitterz & Grace! I'm interested in ordering the *${product.title}*. Please let me know how to proceed with payment and sharing customization details. 🤍
-----------------------------------------
🌐 _Sent from glitterzandgrace.com_`;

    const encoded = encodeURIComponent(baseMessage);
    window.open(`https://wa.me/919320454889?text=${encoded}`, "_blank");
  }

  // Order custom configured gift on WhatsApp
  if (giftConfigForm) {
    giftConfigForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const baseVal = giftBaseSelect.value;
      if (!baseVal) return;

      const baseDetails = BASE_GIFTS[baseVal];
      const customerName = customerNameInput.value.trim();
      const shippingLoc = customerShippingInput.value.trim();
      const themeVal = giftThemeSelect.options[giftThemeSelect.selectedIndex].text;
      const notesVal = customTextNotes.value.trim();

      const totalCost = baseDetails.price + SHIPPING_COST;

      const whatsappMessage = 
`🌸 *NEW CUSTOM Gifting BUILDER ORDER* 🌸
-----------------------------------------
👤 *Customer Name:* ${customerName}
📍 *Shipping Location:* ${shippingLoc}
-----------------------------------------
🎁 *Base Category:* ${baseDetails.title} (₹${baseDetails.price})
🎨 *Theme / Occasion:* ${themeVal}
📝 *Notes & Custom Text:* ${notesVal ? notesVal : "None"}
-----------------------------------------
💰 *Estimated Total:* ₹${totalCost.toLocaleString("en-IN")} (Inc. Shipping)
-----------------------------------------
Hello Anmol! I have created my custom gift configuration above. Please review it and let me know how to share my sizing details and complete the order. 🤍
-----------------------------------------
🌐 _Sent from glitterzandgrace.com_`;

      const encoded = encodeURIComponent(whatsappMessage);
      window.open(`https://wa.me/919320454889?text=${encoded}`, "_blank");
    });
  }
});
