import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "skin-creeper-king",
    slug: "creeper-king",
    category: "skin",
    name: { ru: "Крипер-Король", en: "Creeper King" },
    shortDescription: {
      ru: "Эксклюзивный скин с короной и плащом",
      en: "Exclusive skin with crown and cape",
    },
    description: {
      ru: "Кастомный скин крипера-короля. Идеально подходит для RPG-серверов. Включает плащ и корону, прорисованные вручную в стиле ванильного Minecraft. Формат: PNG 64x64 (Java) и .mcpack (Bedrock).",
      en: "Custom Creeper King skin. Perfect for RPG servers. Includes a cape and crown hand-drawn in vanilla Minecraft style. Formats: PNG 64x64 (Java) and .mcpack (Bedrock).",
    },
    priceRub: 299,
    image: "/products/creeper-king.svg",
    tags: ["skin", "rpg", "exclusive"],
    featured: true,
  },
  {
    id: "skin-enderknight",
    slug: "ender-knight",
    category: "skin",
    name: { ru: "Эндер-Рыцарь", en: "Ender Knight" },
    shortDescription: {
      ru: "Мрачный рыцарь из Края",
      en: "A dark knight from the End",
    },
    description: {
      ru: "Кастомный скин рыцаря с доспехами цвета обсидиана и фиолетовыми частицами. PNG 64x64, поддержка второго слоя.",
      en: "Custom knight skin with obsidian armor and purple particle accents. PNG 64x64 with full second-layer support.",
    },
    priceRub: 349,
    image: "/products/ender-knight.svg",
    tags: ["skin", "fantasy"],
    featured: true,
  },
  {
    id: "skin-pixel-ninja",
    slug: "pixel-ninja",
    category: "skin",
    name: { ru: "Пиксель-Ниндзя", en: "Pixel Ninja" },
    shortDescription: {
      ru: "Скин ниндзя с катаной",
      en: "Ninja skin with a katana",
    },
    description: {
      ru: "Стильный скин ниндзя в чёрно-красных тонах, идеально подходит для PvP-серверов.",
      en: "Stylish black-and-red ninja skin, perfect for PvP servers.",
    },
    priceRub: 249,
    image: "/products/pixel-ninja.svg",
    tags: ["skin", "pvp"],
  },
  {
    id: "skin-forest-druid",
    slug: "forest-druid",
    category: "skin",
    name: { ru: "Лесной Друид", en: "Forest Druid" },
    shortDescription: {
      ru: "Друид с листвой и венком",
      en: "Druid with foliage and wreath",
    },
    description: {
      ru: "Уникальный скин друида для любителей природы и survival-серверов.",
      en: "Unique druid skin for nature lovers and survival servers.",
    },
    priceRub: 279,
    image: "/products/forest-druid.svg",
    tags: ["skin", "survival"],
  },
  {
    id: "skin-astro-miner",
    slug: "astro-miner",
    category: "skin",
    name: { ru: "Космо-Шахтёр", en: "Astro Miner" },
    shortDescription: {
      ru: "Шахтёр в скафандре",
      en: "Miner in a spacesuit",
    },
    description: {
      ru: "Космический шахтёр в скафандре с шлемом-забралом. Отлично смотрится на модах типа Galacticraft.",
      en: "Space miner in a full visor suit. Looks great with mods like Galacticraft.",
    },
    priceRub: 319,
    image: "/products/astro-miner.svg",
    tags: ["skin", "tech"],
  },
  {
    id: "skin-lava-demon",
    slug: "lava-demon",
    category: "skin",
    name: { ru: "Лавовый Демон", en: "Lava Demon" },
    shortDescription: {
      ru: "Демон из Нижнего мира",
      en: "Demon from the Nether",
    },
    description: {
      ru: "Огненный демон с рогами. PNG 64x64, идеален для Nether-серверов.",
      en: "Horned fire demon skin. PNG 64x64, perfect for Nether servers.",
    },
    priceRub: 329,
    image: "/products/lava-demon.svg",
    tags: ["skin", "nether"],
  },
  {
    id: "merch-sticker-pack-mobs",
    slug: "sticker-pack-mobs",
    category: "merch",
    name: { ru: "Набор наклеек «Мобы»", en: "Mobs Sticker Pack" },
    shortDescription: {
      ru: "12 виниловых наклеек",
      en: "12 vinyl stickers",
    },
    description: {
      ru: "Набор из 12 виниловых наклеек размером 5-8 см с изображениями мобов: крипер, скелет, зомби, эндермен и другие. Матовое покрытие, стойкость к влаге.",
      en: "Set of 12 vinyl stickers (5-8 cm) featuring mobs: creeper, skeleton, zombie, enderman and more. Matte finish, water-resistant.",
    },
    priceRub: 499,
    image: "/products/sticker-pack-mobs.svg",
    tags: ["merch", "stickers"],
    featured: true,
  },
  {
    id: "merch-poster-map",
    slug: "poster-map",
    category: "merch",
    name: { ru: "Постер «Карта миров»", en: "Worlds Map Poster" },
    shortDescription: {
      ru: "Постер A2 с тремя измерениями",
      en: "A2 poster with all three dimensions",
    },
    description: {
      ru: "Постер формата A2 (420×594 мм) с художественной картой Верхнего мира, Нижнего мира и Края. Плотная бумага 200 г/м².",
      en: "A2 poster (420×594 mm) with an artistic map of the Overworld, Nether and End. Thick 200 gsm paper.",
    },
    priceRub: 890,
    image: "/products/poster-map.svg",
    tags: ["merch", "poster"],
  },
  {
    id: "merch-print-diamond",
    slug: "print-diamond-sword",
    category: "merch",
    name: { ru: "Принт «Алмазный меч»", en: "Diamond Sword Print" },
    shortDescription: {
      ru: "Принт для футболки A4",
      en: "T-shirt print A4",
    },
    description: {
      ru: "Готовый принт для термопечати на футболке формата A4. Яркие цвета, высокое разрешение.",
      en: "Ready-to-press heat transfer print, A4 format. Vivid colors, high resolution.",
    },
    priceRub: 299,
    image: "/products/print-diamond.svg",
    tags: ["merch", "print"],
  },
  {
    id: "merch-keychain-creeper",
    slug: "keychain-creeper",
    category: "merch",
    name: { ru: "Брелок «Крипер»", en: "Creeper Keychain" },
    shortDescription: {
      ru: "Акриловый брелок 5 см",
      en: "Acrylic keychain 5 cm",
    },
    description: {
      ru: "Акриловый 2D-брелок с изображением крипера. Двусторонняя печать, 5 см.",
      en: "Acrylic 2D keychain featuring a creeper. Double-sided print, 5 cm.",
    },
    priceRub: 349,
    image: "/products/keychain-creeper.svg",
    tags: ["merch", "keychain"],
  },
  {
    id: "merch-sticker-diamond",
    slug: "sticker-diamond",
    category: "merch",
    name: { ru: "Наклейка «Алмаз»", en: "Diamond Sticker" },
    shortDescription: {
      ru: "Голографическая наклейка 8 см",
      en: "Holographic sticker 8 cm",
    },
    description: {
      ru: "Голографическая виниловая наклейка с алмазным блоком, 8×8 см. Переливается на свету.",
      en: "Holographic vinyl sticker featuring a diamond block, 8×8 cm. Iridescent finish.",
    },
    priceRub: 199,
    image: "/products/sticker-diamond.svg",
    tags: ["merch", "stickers"],
  },
  {
    id: "merch-print-skins-set",
    slug: "print-skins-set",
    category: "merch",
    name: { ru: "Набор артов «Скины»", en: "Skins Art Pack" },
    shortDescription: {
      ru: "5 артов формата A5",
      en: "5 art prints A5",
    },
    description: {
      ru: "Набор из 5 принтов формата A5 с авторскими иллюстрациями скинов. Плотная бумага, матовое покрытие.",
      en: "Set of 5 A5 prints featuring original skin artwork. Thick matte paper.",
    },
    priceRub: 699,
    image: "/products/print-skins-set.svg",
    tags: ["merch", "art"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
