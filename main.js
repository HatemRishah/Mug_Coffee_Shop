//Made With Love By: Hatem Rishah 🤍.
const translations = {
  en: {
    brand: "Mug",
    home: "Home",
    categories: "Categories",
    products: "Products",
    about: "About",
    "hero-title": "Experience Premium Coffee",
    "hero-subtitle":
      "Discover our carefully curated selection of the world's finest coffee beans",
    "shop-now": "Shop Now",
    "categories-title": "Our Categories",
    "featured-products": "Featured Products",
    "coffee-beans-title": "Coffee Beans & Nescafé",
    "mugs-title": "Premium Mugs Collection",
    "quick-links": "Quick Links",
    contact: "Contact",
    address: "Syria, Tartous",
    newsletter: "Newsletter",
    "newsletter-description":
      "Subscribe to our newsletter for updates and exclusive offers.",
    "email-placeholder": "Your email",
    subscribe: "Subscribe",
    rights: "All rights reserved.",
    "add-to-cart": "Add to Cart",
    price: "Price",
    "history-title": "The Story of Coffee",
    "history-text":
      "The journey of coffee began in the ancient coffee forests of Ethiopia. Legend has it that a goat herder named Kaldi first discovered the potential of these beloved beans when he noticed that after eating the berries from a certain tree, his goats became so energetic that they didn't want to sleep at night.",
    "history-text-2":
      "From Ethiopia, coffee spread to the Middle East, Europe, and eventually across the globe, becoming one of the world's most traded commodities and beloved beverages.",
    "benefits-title": "Benefits of Coffee",
    "benefit-1": "Rich in antioxidants and essential nutrients",
    "benefit-2": "Boosts energy levels and mental alertness",
    "benefit-3": "May lower risk of type 2 diabetes",
    "benefit-4": "Can improve physical performance",
    "benefit-5": "Supports brain health and cognitive function",
    "benefit-6": "May protect against certain diseases",
  },
  ar: {
    brand: "مَج",
    home: "الرئيسية",
    categories: "التصنيفات",
    products: "المنتجات",
    about: "عن المتجر",
    "hero-title": "استمتع بتجربة القهوة الفاخرة",
    "hero-subtitle":
      "اكتشف مجموعتنا المختارة بعناية من أفخر حبوب القهوة في العالم",
    "shop-now": "تسوق الآن",
    "categories-title": "تصنيفاتنا",
    "featured-products": "منتجات مميزة",
    "coffee-beans-title": "حبوب القهوة والنسكافيه",
    "mugs-title": "تشكيلة الأكواب المميزة",
    "quick-links": "روابط سريعة",
    contact: "اتصل بنا",
    address: "سوريا، طرطوس",
    newsletter: "النشرة البريدية",
    "newsletter-description":
      "اشترك في نشرتنا البريدية للحصول على التحديثات والعروض الحصرية",
    "email-placeholder": "بريدك الإلكتروني",
    subscribe: "اشترك",
    rights: "جميع الحقوق محفوظة.",
    "add-to-cart": "أضف إلى السلة",
    price: "السعر",
    "history-title": "قصة القهوة",
    "history-text":
      "بدأت رحلة القهوة في غابات إثيوبيا القديمة. تحكي الأسطورة أن راعي ماعز يدعى كالدي اكتشف لأول مرة إمكانات هذه الحبوب المحبوبة عندما لاحظ أن ماعزه أصبح نشيطاً جداً بعد تناول ثمار من شجرة معينة لدرجة أنه لم يرغب في النوم ليلاً.",
    "history-text-2":
      "من إثيوبيا، انتشرت القهوة إلى الشرق الأوسط وأوروبا وفي النهاية في جميع أنحاء العالم، لتصبح واحدة من أكثر السلع تداولاً والمشروبات المحبوبة.",
    "benefits-title": "فوائد القهوة",
    "benefit-1": "غنية بمضادات الأكسدة والعناصر الغذائية الأساسية",
    "benefit-2": "تعزز مستويات الطاقة واليقظة الذهنية",
    "benefit-3": "قد تقلل من خطر الإصابة بمرض السكري من النوع 2",
    "benefit-4": "يمكن أن تحسن الأداء البدني",
    "benefit-5": "تدعم صحة الدماغ والوظائف المعرفية",
    "benefit-6": "قد تحمي من بعض الأمراض",
  },
};
const categories = [
  {
    id: 1,
    name: { en: "Coffee Beans", ar: "حبوب القهوة" },
    image:
      "https://unsplash.com/photos/brown-coffee-beans-on-black-surface-fmc-tFMMiBs",
  },
  {
    id: 2,
    name: { en: "Brewing Equipment", ar: "معدات التحضير" },
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: { en: "Accessories", ar: "الإكسسوارات" },
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: { en: "Gift Sets", ar: "أطقم الهدايا" },
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
];
const featuredProducts = [
  {
    id: 1,
    name: { en: "Premium Coffee Maker", ar: "صانعة قهوة فاخرة" },
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: { en: "Espresso Machine", ar: "ماكينة اسبريسو" },
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1516224498413-5f1c5b0df2b4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: { en: "Coffee Grinder", ar: "مطحنة قهوة" },
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1517705185975-b3301eaa9c8e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: { en: "Pour Over Set", ar: "طقم تقطير" },
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1516224498413-5f1c5b0df2b4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: { en: "French Press", ar: "مكبس فرنسي" },
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: { en: "Coffee Scale", ar: "ميزان قهوة" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1517705185975-b3301eaa9c8e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: { en: "Milk Frother", ar: "خفاق حليب" },
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1516224498413-5f1c5b0df2b4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: { en: "Coffee Server", ar: "إبريق تقديم" },
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    name: { en: "Coffee Filter", ar: "فلتر قهوة" },
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1517705185975-b3301eaa9c8e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: { en: "Coffee Canister", ar: "حافظة قهوة" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1516224498413-5f1c5b0df2b4?auto=format&fit=crop&w=800&q=80",
  },
];
const coffeeBeans = [
  {
    id: 101,
    name: { en: "Ethiopian Yirgacheffe", ar: "يرغاشيفي إثيوبي" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1587734005433-8a2fb686a4a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 102,
    name: { en: "Colombian Supremo", ar: "سوبريمو كولومبي" },
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1514432324-22f340bd3f7b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 103,
    name: { en: "Nescafe Gold Blend", ar: "نسكافيه جولد" },
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 104,
    name: { en: "Brazilian Santos", ar: "سانتوس برازيلي" },
    price: 17.99,
    image:
      "https://images.unsplash.com/photo-1587734005433-8a2fb686a4a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 105,
    name: { en: "Espresso Blend", ar: "خلطة اسبريسو" },
    price: 21.99,
    image:
      "https://images.unsplash.com/photo-1514432324-22f340bd3f7b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 106,
    name: { en: "Nescafe Classic", ar: "نسكافيه كلاسيك" },
    price: 9.99,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 107,
    name: { en: "Kenya AA", ar: "كينيا AA" },
    price: 22.99,
    image:
      "https://images.unsplash.com/photo-1587734005433-8a2fb686a4a3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 108,
    name: { en: "Guatemala Antigua", ar: "انتيغوا غواتيمالا" },
    price: 20.99,
    image:
      "https://images.unsplash.com/photo-1514432324-22f340bd3f7b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 109,
    name: { en: "Nescafe Cappuccino", ar: "نسكافيه كابتشينو" },
    price: 11.99,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 110,
    name: { en: "Costa Rica Tarrazu", ar: "تارازو كوستاريكا" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1587734005433-8a2fb686a4a3?auto=format&fit=crop&w=800&q=80",
  },
];
const mugs = [
  {
    id: 201,
    name: { en: "Classic Ceramic Mug", ar: "كوب سيراميك كلاسيكي" },
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 202,
    name: { en: "Double-Wall Glass", ar: "كوب زجاجي مزدوج" },
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 203,
    name: { en: "Stainless Steel Tumbler", ar: "كوب ستانلس ستيل" },
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 204,
    name: { en: "Porcelain Tea Cup", ar: "فنجان شاي بورسلين" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 205,
    name: { en: "Travel Mug", ar: "كوب سفر" },
    price: 27.99,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 206,
    name: { en: "Espresso Cup Set", ar: "طقم فناجين اسبريسو" },
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 207,
    name: { en: "Vintage Mug", ar: "كوب عتيق" },
    price: 16.99,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 208,
    name: { en: "Modern Minimalist Mug", ar: "كوب بسيط عصري" },
    price: 21.99,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 209,
    name: { en: "Cappuccino Cup Set", ar: "طقم فناجين كابتشينو" },
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 210,
    name: { en: "Artistic Coffee Mug", ar: "كوب قهوة فني" },
    price: 23.99,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
];
$(document).ready(function () {
  let currentLang = "en";
  let cart = [];
  function updateTranslations() {
    $("[data-translate]").each(function () {
      const key = $(this).data("translate");
      if (translations[currentLang][key]) {
        $(this).text(translations[currentLang][key]);
      }
    });
  }
  function updateCategories() {
    const categoriesContainer = $("#categories .row");
    categoriesContainer.empty();

    categories.forEach((category) => {
      const categoryCard = `
                        <div class="col-md-3">
                            <div class="category-card card">
                                <img src="${category.image}" class="card-img-top" alt="${category.name[currentLang]}">
                                <div class="card-body">
                                    <h5 class="card-title">${category.name[currentLang]}</h5>
                                    <a href="#products" class="btn btn-primary" data-category="${category.id}">${translations[currentLang]["shop-now"]}</a>
                                </div>
                            </div>
                        </div>
                    `;
      categoriesContainer.append(categoryCard);
    });
  }
  function updateProducts() {
    const productsContainer = $("#productsContainer");
    productsContainer.empty();
    featuredProducts.forEach((product) =>
      addProductCard(product, productsContainer),
    );
    const coffeeBeansContainer = $("#coffeeBeansContainer");
    coffeeBeansContainer.empty();
    coffeeBeans.forEach((product) =>
      addProductCard(product, coffeeBeansContainer),
    );
    const mugsContainer = $("#mugsContainer");
    mugsContainer.empty();
    mugs.forEach((product) => addProductCard(product, mugsContainer));
  }
  function addProductCard(product, container) {
    const productCard = `
                    <div class="col-md-3">
                        <div class="product-card card">
                            <img src="${product.image}" class="card-img-top" alt="${product.name[currentLang]}">
                            <div class="card-body">
                                <h5 class="card-title">${product.name[currentLang]}</h5>
                                <p class="price">$${product.price}</p>
                                <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                                    ${translations[currentLang]["add-to-cart"]}
                                </button>
                            </div>
                        </div>
                    </div>
                `;
    container.append(productCard);
  }
  $("#languageToggle").click(function () {
    currentLang = currentLang === "en" ? "ar" : "en";
    $("html").attr("lang", currentLang);
    $("html").attr("dir", currentLang === "ar" ? "rtl" : "ltr");
    updateTranslations();
    updateCategories();
    updateProducts();
  });
  $(document).on("click", ".add-to-cart", function () {
    const productId = $(this).data("id");
    cart.push(productId);
    $(".cart-badge").text(cart.length);
  });
  $('a[href^="#"]').click(function (e) {
    e.preventDefault();
    const target = $($(this).attr("href"));
    if (target.length) {
      $("html, body").animate(
        {
          scrollTop: target.offset().top - 70,
        },
        1000,
      );
    }
  });
  updateCategories();
  updateProducts();
  updateTranslations();
});
