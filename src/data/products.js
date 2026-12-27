export const categories = [
  {
    slug: "necklaces",
    name: "Necklaces",
    description:
      "Fine chains and sculptural pendants, composed for everyday ease and evening emphasis.",
    image: "/images/necklace-main.jpeg",
    imageAlt: "Fine gold chain with a teardrop pendant on a stone pedestal in warm sunlight",
  },
  {
    slug: "rings",
    name: "Rings",
    description:
      "Sculptural bands and quiet stacking pieces, made to be worn your way.",
    image: "/images/ring-main.webp",
    imageAlt: "Two gold rings styled on a tan cushion beside travertine blocks",
  },
  {
    slug: "earrings",
    name: "Earrings",
    description:
      "Light-catching drops and hoops with an effortless sense of drama.",
    image: "/images/earrings-main.webp",
    imageAlt: "Gold hoop and teardrop drop earrings in a ceramic bowl beside travertine stones",
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    description:
      "Fluid cuffs and delicate chains that frame the wrist and finish the look.",
    image: "/images/bracelet-main.jpeg",
    imageAlt: "Gold cuffs and chains styled on travertine blocks and silk",
  },
];

// Demo catalog: names, prices, and specifications are illustrative.
// Each category follows the supplied image set order: 01, 02, 03, 04.
export const products = [
  {
    slug: "serein-bar-necklace",
    name: "Serein Bar Necklace",
    category: "necklaces",
    price: 890,
    image: "/images/products/necklace-01.webp",
    imageAlt:
      "Gold bar pendant necklace with a row of pale rectangular stones on a cream jewelry stand",
    shortDescription: "A slender bar pendant with a rhythm of pale stone accents.",
    description:
      "Serein pairs a delicate gold chain with a clean bar silhouette. A row of pale rectangular stones gives the pendant its quiet, light-catching detail.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "42 cm chain · 18 mm bar pendant",
    stones: "Lab-grown white stone accents",
  },
  {
    slug: "verdant-oval-pendant",
    name: "Verdant Oval Pendant",
    category: "necklaces",
    price: 1180,
    image: "/images/products/necklace-02.webp",
    imageAlt:
      "Gold necklace with an oval green center stone and pale halo on a jewelry stand",
    shortDescription: "An oval green stone framed by a soft pale halo.",
    description:
      "Verdant centers a vivid oval stone within a delicate pale halo. The fine gold chain keeps the silhouette light and easy to wear.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "42 cm chain · 16 mm oval pendant",
    stones: "Green lab-grown center stone · Lab-grown white accents",
  },
  {
    slug: "orbit-link-necklace",
    name: "Orbit Link Necklace",
    category: "necklaces",
    price: 1090,
    image: "/images/products/necklace-03.webp",
    imageAlt:
      "Gold necklace with interlocking circular pendants, one plain and one stone-set",
    shortDescription: "Interlocking circles in a polished and stone-set finish.",
    description:
      "Orbit brings two circular forms together in one fluid pendant. A polished gold circle meets a stone-set companion for a modern, layered look.",
    material: "18k yellow gold",
    finish: "Mixed high polish",
    dimensions: "42 cm chain · 22 mm linked pendant",
    stones: "Lab-grown white stone accents",
  },
  {
    slug: "fleuria-star-pendant",
    name: "Fleuria Star Pendant",
    category: "necklaces",
    price: 1040,
    image: "/images/products/necklace-04.webp",
    imageAlt:
      "Gold necklace with an ornate flower-shaped pendant and pale center stone",
    shortDescription: "An ornate floral silhouette with a pale center stone.",
    description:
      "Fleuria shapes an intricate flower around a pale center stone. Its detailed petals bring a romantic finish to an everyday chain.",
    material: "18k yellow gold",
    finish: "High polish with textured petals",
    dimensions: "42 cm chain · 20 mm floral pendant",
    stones: "Lab-grown white stones",
  },
  {
    slug: "emeraude-square-ring",
    name: "Émeraude Square Ring",
    category: "rings",
    price: 1320,
    image: "/images/products/ring-01.webp",
    imageAlt:
      "Gold ring with a square green center stone flanked by two pale stones",
    shortDescription: "A square green center stone with two pale side stones.",
    description:
      "Émeraude frames a square green stone between two pale accents. The polished band gives the design a balanced, architectural profile.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Sizes 5–9 · 2.4 mm band",
    stones: "Green lab-grown center stone · Lab-grown white side stones",
  },
  {
    slug: "botanica-leaf-ring",
    name: "Botanica Leaf Ring",
    category: "rings",
    price: 1180,
    image: "/images/products/ring-02.webp",
    imageAlt:
      "Gold ring with a raised botanical leaf design and pale stone accents",
    shortDescription: "A raised botanical silhouette with pale stone details.",
    description:
      "Botanica draws inspiration from a delicate leaf, with raised gold details and pale accents. The organic shape sits lightly on the finger.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Sizes 5–9 · 2.2 mm band",
    stones: "Lab-grown white stone accents",
  },
  {
    slug: "coeur-heart-ring",
    name: "Cœur Heart Ring",
    category: "rings",
    price: 1260,
    image: "/images/products/ring-03.webp",
    imageAlt: "Gold ring with a heart-shaped pale center stone",
    shortDescription: "A soft heart silhouette in a pale center stone.",
    description:
      "Cœur centers a heart-shaped pale stone in a slender gold setting. Its simple profile makes the romantic shape the focus.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Sizes 5–9 · 2.2 mm band",
    stones: "Heart-shaped lab-grown white stone",
  },
  {
    slug: "rubis-halo-ring",
    name: "Rubis Halo Ring",
    category: "rings",
    price: 1390,
    image: "/images/products/ring-04.webp",
    imageAlt:
      "Gold ring with a round red center stone surrounded by a floral halo",
    shortDescription: "A round red stone surrounded by a floral pale-stone halo.",
    description:
      "Rubis surrounds a round red center stone with a floral halo of pale accents. The detailed setting brings depth and a classic sense of sparkle.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Sizes 5–9 · 2.4 mm band",
    stones: "Red lab-grown center stone · Lab-grown white accents",
  },
  {
    slug: "noeud-knot-earrings",
    name: "Nœud Knot Earrings",
    category: "earrings",
    price: 620,
    image: "/images/products/earrings-01.webp",
    imageAlt: "Pair of sculpted gold knot earrings on a cream display stand",
    shortDescription: "Sculpted gold knots with a softly twisted profile.",
    description:
      "Nœud twists gold into a compact knot shape. The lightweight studs are designed for easy everyday wear.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "18 mm knot · Secure stud backs",
    stones: "No stones",
  },
  {
    slug: "perle-drop-earrings",
    name: "Perle Drop Earrings",
    category: "earrings",
    price: 840,
    image: "/images/products/earrings-02.webp",
    imageAlt:
      "Gold drop earrings with pearl-like drops and pale flower accents",
    shortDescription: "Pearl-look drops beneath delicate pale flower accents.",
    description:
      "Perle combines soft pearl-look drops with delicate pale floral details. The fine gold frame gives the pair a graceful finish.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "30 mm drop · Secure post backs",
    stones: "Lab-grown white stones and pearl-look drops",
  },
  {
    slug: "fleuria-bloom-earrings",
    name: "Fleuria Bloom Earrings",
    category: "earrings",
    price: 760,
    image: "/images/products/earrings-03.webp",
    imageAlt:
      "Pair of gold flower-shaped stud earrings with pale stone details",
    shortDescription: "Flower-shaped studs with a pale, light-catching center.",
    description:
      "Fleuria Bloom turns a flower silhouette into an easy stud earring. Pale stone details trace each petal for a soft, bright finish.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "20 mm bloom · Secure stud backs",
    stones: "Lab-grown white stone accents",
  },
  {
    slug: "trefle-clover-earrings",
    name: "Trèfle Clover Earrings",
    category: "earrings",
    price: 890,
    image: "/images/products/earrings-04.webp",
    imageAlt:
      "Gold clover-shaped drop earrings with pale enamel centers",
    shortDescription: "Clover-shaped drops with pale enamel-look centers.",
    description:
      "Trèfle frames a pale clover-shaped center in polished gold. A small gold accent above each drop adds movement.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "28 mm drop · Secure post backs",
    stones: "Pale enamel-look centers",
  },
  {
    slug: "torse-rope-bracelet",
    name: "Torse Rope Bracelet",
    category: "bracelets",
    price: 680,
    image: "/images/products/bracelet-01.webp",
    imageAlt: "Gold twisted rope bracelet displayed on a cylindrical jewelry stand",
    shortDescription: "A twisted gold rope with a soft, continuous texture.",
    description:
      "Torse twists a fine gold chain into a rope-like texture. Its flexible form sits comfortably around the wrist.",
    material: "18k yellow gold",
    finish: "Satin polish",
    dimensions: "Adjustable 16–19 cm · 4 mm width",
    stones: "No stones",
  },
  {
    slug: "lattice-link-bracelet",
    name: "Lattice Link Bracelet",
    category: "bracelets",
    price: 1150,
    image: "/images/products/bracelet-02.webp",
    imageAlt:
      "Gold geometric lattice bracelet with pale diamond-shaped accents",
    shortDescription: "A geometric lattice with pale diamond-shaped accents.",
    description:
      "Lattice combines intersecting gold lines with pale diamond-shaped details. The structured pattern gives the bracelet a precise, modern presence.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Adjustable 16–19 cm · 6 mm width",
    stones: "Lab-grown white stone accents",
  },
  {
    slug: "trefle-charm-bracelet",
    name: "Trèfle Charm Bracelet",
    category: "bracelets",
    price: 920,
    image: "/images/products/bracelet-03.webp",
    imageAlt: "Gold chain bracelet with three clover-shaped charms",
    shortDescription: "A fine chain finished with three clover-shaped charms.",
    description:
      "Trèfle moves three clover-shaped charms along a fine gold chain. Pale centers bring a gentle contrast to the polished metal.",
    material: "18k yellow gold",
    finish: "Mixed high polish",
    dimensions: "Adjustable 16–19 cm · 18 mm charms",
    stones: "Pale enamel-look charm centers",
  },
  {
    slug: "saphir-line-bracelet",
    name: "Saphir Line Bracelet",
    category: "bracelets",
    price: 1240,
    image: "/images/products/bracelet-04.webp",
    imageAlt:
      "Gold bracelet with blue oval stones alternating with pale accents",
    shortDescription: "A line of blue oval stones with pale alternating accents.",
    description:
      "Saphir alternates blue oval stones with pale accents along a fine gold line. The repeated rhythm creates a polished, continuous silhouette.",
    material: "18k yellow gold",
    finish: "High polish",
    dimensions: "Adjustable 16–19 cm · 5 mm width",
    stones: "Blue lab-grown oval stones · Lab-grown white accents",
  },
];

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug) {
  return products.filter((product) => product.category === slug);
}
