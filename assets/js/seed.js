/* Sample restaurant data for the demo. Everything here is editable from /admin. */
const SEED_MENU = {
  version: 1,
  restaurant: {
    name_ar: "حوش القهوة",
    name_en: "Hosh Coffee",
    tagline_ar: "قهوة مختصة وحلويات بيتي",
    tagline_en: "Specialty coffee & homemade desserts",
    emoji: "☕",
    phone: "+20 100 123 4567",
    instagram: "hosh.coffee",
    address_ar: "٧ شارع البطل أحمد عبد العزيز، المهندسين، الجيزة",
    address_en: "7 El Batal Ahmed Abdel Aziz St, Mohandessin, Giza",
    hours_ar: "يوميًا ٨ ص – ١٢ م",
    hours_en: "Daily 8 AM – 12 AM",
    currency_ar: "ج.م",
    currency_en: "EGP",
    wifi_ar: "الواي فاي: hosh-guest",
    wifi_en: "Wi-Fi: hosh-guest"
  },
  categories: [
    { id: "hot", name_ar: "قهوة ساخنة", name_en: "Hot Coffee", emoji: "☕" },
    { id: "cold", name_ar: "مشروبات باردة", name_en: "Cold Drinks", emoji: "🧊" },
    { id: "breakfast", name_ar: "فطار", name_en: "Breakfast", emoji: "🍳" },
    { id: "desserts", name_ar: "حلويات", name_en: "Desserts", emoji: "🍰" }
  ],
  items: [
    {
      id: "i1", category: "hot", price: 45, available: true,
      name_ar: "قهوة تركي", name_en: "Turkish Coffee",
      desc_ar: "محوّجة على الرملة، سادة أو سكر خفيف", desc_en: "Slow-brewed on hot sand, plain or lightly sweetened",
      image: "/assets/img/turkish-coffee.jpg", emoji: "☕",
      tags: ["popular"], allergens: []
    },
    {
      id: "i2", category: "hot", price: 55, available: true,
      name_ar: "إسبريسو دوبل", name_en: "Double Espresso",
      desc_ar: "شوتين من بن التولومبي المحمّص عندنا", desc_en: "Two shots of our house-roasted Colombian",
      image: "", emoji: "☕", tags: [], allergens: []
    },
    {
      id: "i3", category: "hot", price: 65, available: true,
      name_ar: "كابتشينو", name_en: "Cappuccino",
      desc_ar: "إسبريسو مع رغوة لبن مخملية", desc_en: "Espresso with velvety steamed milk foam",
      image: "/assets/img/cappuccino.jpg", emoji: "☕", tags: [], allergens: ["dairy"]
    },
    {
      id: "i4", category: "hot", price: 70, available: true,
      name_ar: "لاتيه", name_en: "Latte",
      desc_ar: "قهوة ناعمة مع لبن مبخّر", desc_en: "Smooth espresso with steamed milk",
      image: "", emoji: "🥛", tags: [], allergens: ["dairy"]
    },
    {
      id: "i5", category: "hot", price: 60, available: false,
      name_ar: "قهوة فرنساوي", name_en: "French Coffee",
      desc_ar: "بن فرنساوي باللبن، حلو زي ما بتحب", desc_en: "French roast with milk, sweetened to taste",
      image: "", emoji: "☕", tags: [], allergens: ["dairy"]
    },
    {
      id: "i6", category: "cold", price: 80, available: true,
      name_ar: "آيس لاتيه", name_en: "Iced Latte",
      desc_ar: "إسبريسو مثلج مع لبن وثلج مجروش", desc_en: "Iced espresso with milk over crushed ice",
      image: "/assets/img/iced-latte.jpg", emoji: "🧊", tags: ["popular"], allergens: ["dairy"]
    },
    {
      id: "i7", category: "cold", price: 90, available: true,
      name_ar: "فرابتشينو", name_en: "Frappuccino",
      desc_ar: "قهوة مخفوقة مع كريمة وشوكولاتة", desc_en: "Blended coffee with cream and chocolate",
      image: "", emoji: "🥤", tags: [], allergens: ["dairy"]
    },
    {
      id: "i8", category: "cold", price: 75, available: true,
      name_ar: "عصير مانجو", name_en: "Mango Juice",
      desc_ar: "مانجو طازة مضروبة في الخلاط", desc_en: "Fresh mango blended to order",
      image: "/assets/img/mango.jpg", emoji: "🥭", tags: ["new"], allergens: []
    },
    {
      id: "i9", category: "cold", price: 55, available: true,
      name_ar: "ليمون بالنعناع", name_en: "Mint Lemonade",
      desc_ar: "ليمون بلدي مع نعناع وثلج", desc_en: "Fresh lemon with mint and ice",
      image: "", emoji: "🍋", tags: [], allergens: []
    },
    {
      id: "i10", category: "breakfast", price: 120, available: true,
      name_ar: "فطار شرقي", name_en: "Oriental Breakfast",
      desc_ar: "فول، طعمية، جبنة بيضاء، سلطة وعيش بلدي", desc_en: "Foul, falafel, white cheese, salad and baladi bread",
      image: "/assets/img/breakfast.jpg", emoji: "🍳", tags: ["popular"], allergens: ["gluten", "sesame"]
    },
    {
      id: "i11", category: "breakfast", price: 85, available: true,
      name_ar: "أومليت جبنة", name_en: "Cheese Omelette",
      desc_ar: "بيض بلدي مع جبنة رومي وعيش توست", desc_en: "Farm eggs with aged cheese and toast",
      image: "", emoji: "🍳", tags: [], allergens: ["eggs", "dairy", "gluten"]
    },
    {
      id: "i12", category: "breakfast", price: 95, available: true,
      name_ar: "ساندويتش حلوم مشوي", name_en: "Grilled Halloumi Sandwich",
      desc_ar: "حلوم مشوي مع طماطم وزعتر في عيش صاج", desc_en: "Grilled halloumi with tomato and zaatar in saj bread",
      image: "", emoji: "🥪", tags: [], allergens: ["dairy", "gluten", "sesame"]
    },
    {
      id: "i13", category: "desserts", price: 80, available: true,
      name_ar: "تشيز كيك", name_en: "Cheesecake",
      desc_ar: "تشيز كيك بكريمة الجبنة وصوص التوت", desc_en: "Cream cheese cake with berry sauce",
      image: "/assets/img/cheesecake.jpg", emoji: "🍰", tags: ["popular"], allergens: ["dairy", "gluten", "eggs"]
    },
    {
      id: "i14", category: "desserts", price: 95, available: true,
      name_ar: "مولتن كيك", name_en: "Molten Cake",
      desc_ar: "كيك شوكولاتة سايح مع آيس كريم فانيليا", desc_en: "Warm chocolate cake with vanilla ice cream",
      image: "/assets/img/lava-cake.jpg", emoji: "🍫", tags: [], allergens: ["dairy", "gluten", "eggs"]
    },
    {
      id: "i15", category: "desserts", price: 50, available: true,
      name_ar: "بسبوسة بالقشطة", name_en: "Basbousa with Cream",
      desc_ar: "بسبوسة بالقشطة والقطر والمكسرات", desc_en: "Semolina cake with cream, syrup and nuts",
      image: "", emoji: "🍯", tags: [], allergens: ["dairy", "gluten", "nuts"]
    },
    {
      id: "i16", category: "desserts", price: 45, available: true,
      name_ar: "كرواسون زبدة", name_en: "Butter Croissant",
      desc_ar: "كرواسون زبدة طازة كل يوم الصبح", desc_en: "Fresh butter croissant baked every morning",
      image: "/assets/img/croissant.jpg", emoji: "🥐", tags: ["new"], allergens: ["gluten", "dairy"]
    }
  ]
};

const ALLERGENS = {
  dairy: { ar: "ألبان", en: "Dairy" },
  gluten: { ar: "جلوتين", en: "Gluten" },
  eggs: { ar: "بيض", en: "Eggs" },
  nuts: { ar: "مكسرات", en: "Nuts" },
  sesame: { ar: "سمسم", en: "Sesame" }
};

const TAGS = {
  popular: { ar: "الأكثر طلبًا", en: "Popular" },
  new: { ar: "جديد", en: "New" },
  veg: { ar: "نباتي", en: "Veg" },
  spicy: { ar: "حار", en: "Spicy" }
};
