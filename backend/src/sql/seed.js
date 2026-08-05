import { pool } from "../db.js";

const products = [
  ["Royal California Almonds", "royal-california-almonds", "Crunchy whole almonds, selected for their naturally sweet finish.", "almonds", 399, 449, 72, "250g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Almonds.jpg?width=900"],
  ["Kashmiri Mamra Almonds", "kashmiri-mamra-almonds", "A small-batch premium almond with rich flavour and a delicate bite.", "almonds", 649, 699, 34, "250g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Almonds.png?width=900"],
  ["Roasted & Salted Pistachios", "roasted-salted-pistachios", "Bright green pistachios, gently roasted and lightly salted.", "pistachios", 549, 599, 48, "250g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Pistachio_Nuts_(Unsplash).jpg?width=900"],
  ["Irani Pistachio Kernels", "irani-pistachio-kernels", "Shelled pistachio kernels for baking, desserts and snacking.", "pistachios", 799, null, 25, "200g", false, "https://commons.wikimedia.org/wiki/Special:FilePath/Pistachio_(PSF).png?width=900"],
  ["Premium Walnut Halves", "premium-walnut-halves", "Fresh, buttery walnut halves for breakfast bowls and baking.", "walnuts", 469, 525, 40, "250g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Walnuts.jpg?width=900"],
  ["Medjool Dates", "medjool-dates", "Large, soft Medjool dates with a caramel-like sweetness.", "dates", 429, null, 56, "400g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Medjool-Date.jpg?width=900"],
  ["Ajwa Dates", "ajwa-dates", "Naturally soft, richly flavoured Ajwa dates from Saudi Arabia.", "dates", 699, 749, 31, "400g", false, "https://commons.wikimedia.org/wiki/Special:FilePath/Ajwa_dates.JPG?width=900"],
  ["Jumbo Cashews", "jumbo-cashews", "Whole, creamy cashews with an indulgent crunch.", "cashews", 449, 499, 62, "250g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Cashew_nuts.JPG?width=900"],
  ["Pepper Cashews", "pepper-cashews", "Roasted cashews with a warm black-pepper finish.", "cashews", 479, null, 38, "250g", false, "https://commons.wikimedia.org/wiki/Special:FilePath/Raw_Cashew_nuts.jpg?width=900"],
  ["The Celebration Box", "the-celebration-box", "A gift-ready selection of almonds, cashews, pistachios and dates.", "gift-boxes", 1199, 1399, 18, "800g", true, "https://commons.wikimedia.org/wiki/Special:FilePath/Gift_box.jpg?width=900"],
  ["Everyday Essentials Box", "everyday-essentials-box", "Four pantry favourites packed for everyday nourishment.", "gift-boxes", 899, null, 22, "600g", false, "https://commons.wikimedia.org/wiki/Special:FilePath/Gift_box_(8065614326).jpg?width=900"],
  ["Trail Mix", "trail-mix", "Almonds, cashews, raisins and cranberries in a balanced snack mix.", "gift-boxes", 359, null, 65, "250g", false, "https://commons.wikimedia.org/wiki/Special:FilePath/Planters-Trail-Mix.jpg?width=900"],
];

async function seed() {
  for (const [name, slug, description, categorySlug, price, comparePrice, stock, unit, featured, imageUrl] of products) {
    await pool.query(
      `INSERT INTO products (name, slug, description, category_id, price, compare_price, stock, unit, is_featured, is_active, image_url)
       VALUES ($1, $2, $3, (SELECT id FROM categories WHERE slug = $4), $5, $6, $7, $8, $9, true,
               $10)
       ON CONFLICT (slug) DO UPDATE SET
         name = EXCLUDED.name, description = EXCLUDED.description, category_id = EXCLUDED.category_id,
         price = EXCLUDED.price, compare_price = EXCLUDED.compare_price, stock = EXCLUDED.stock,
         unit = EXCLUDED.unit, image_url = EXCLUDED.image_url, is_featured = EXCLUDED.is_featured, is_active = true`,
      [name, slug, description, categorySlug, price, comparePrice, stock, unit, featured, imageUrl]
    );
  }
  console.log(`Seeded ${products.length} editable products.`);
  await pool.end();
}

seed().catch((error) => { console.error("Could not seed products:", error); process.exitCode = 1; });
