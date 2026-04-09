const { MongoClient } = require('mongodb');
const uri = "mongodb://shop:shop123@ac-yfvvlz4-shard-00-00.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-01.xzgsoug.mongodb.net:27017,ac-yfvvlz4-shard-00-02.xzgsoug.mongodb.net:27017/?ssl=true&replicaSet=atlas-132pnd-shard-0&authSource=admin&appName=Cluster0";

const allProducts = [
    // CAKES
    { title: "Chocolate Truffle Cake", price: "599", img: "WhatsApp Image 2026-01-02 at 4.36.02 PM (1).jpeg", category: "cakes", quantity: 1, des: "Rich chocolate truffle cake." },
    { title: "Rainbow Birthday Cake", price: "799", img: "WhatsApp Image 2026-01-02 at 4.36.05 PM (2).jpeg", category: "cakes", quantity: 1, des: "Colorful rainbow cake for celebrations." },
    { title: "Dry Fruit Cake", price: "999", img: "WhatsApp Image 2026-01-02 at 4.36.05 PM.jpeg", category: "cakes", quantity: 1, des: "Delicious fruit cake with dry fruits." },
    { title: "Eggless Cake", price: "499", img: "WhatsApp Image 2026-01-02 at 4.36.06 PM (1).jpeg", category: "cakes", quantity: 1, des: "Pure veg eggless cake." },
    { title: "Butterscotch", price: "549", img: "WhatsApp Image 2026-01-02 at 4.36.07 PM (1).jpeg", category: "cakes", quantity: 1, des: "Crunchy butterscotch flavor." },
    { title: "Black Forest", price: "579", img: "WhatsApp Image 2026-01-02 at 4.36.06 PM.jpeg", category: "cakes", quantity: 1, des: "Classic black forest cake." },
    { title: "Color Burst Cake", price: "749", img: "WhatsApp Image 2026-01-02 at 4.36.07 PM (2).jpeg", category: "cakes", quantity: 1, des: "Vibrant color burst design." },
    { title: "Red Velvet", price: "799", img: "WhatsApp Image 2026-01-02 at 4.36.07 PM.jpeg", category: "cakes", quantity: 1, des: "Elegant red velvet cake." },
    { title: "Pineapple Cake", price: "649", img: "WhatsApp Image 2026-01-02 at 4.36.08 PM (1).jpeg", category: "cakes", quantity: 1, des: "Tropical pineapple flavor." },
    { title: "Truffle Red Velvet", price: "1999", img: "WhatsApp Image 2026-01-02 at 4.36.09 PM (1).jpeg", category: "cakes", quantity: 1, des: "Premium truffle red velvet." },

    // FLOWERS
    { title: "exotic blue orchid arrangement", price: "799", img: "WhatsApp Image 2026-01-02 at 4.39.18 PM (1).jpeg", category: "flowers", quantity: 1, des: "Beautiful blue orchids for any occasion." },
    { title: "vivid love 6 red roses bouquet", price: "549", img: "WhatsApp Image 2026-01-02 at 4.39.18 PM (2).jpeg", category: "flowers", quantity: 1, des: "Red roses to express your love." },
    { title: "bedazzled orchids", price: "1299", img: "WhatsApp Image 2026-01-02 at 4.39.18 PM.jpeg", category: "flowers", quantity: 1, des: "Elegant orchid arrangement." },
    { title: "delicate love pink rose", price: "569", img: "WhatsApp Image 2026-01-02 at 4.39.19 PM (1).jpeg", category: "flowers", quantity: 1, des: "Soft pink roses for a romantic gesture." },
    { title: "the golden hour", price: "2999", img: "WhatsApp Image 2026-01-02 at 4.39.19 PM (2).jpeg", category: "flowers", quantity: 1, des: "Luxury flower arrangement." },
    { title: "mesmerising blue orchids", price: "1999", img: "WhatsApp Image 2026-01-02 at 4.39.19 PM.jpeg", category: "flowers", quantity: 1, des: "Captivating blue orchids." },
    { title: "heavenly white roses", price: "549", img: "WhatsApp Image 2026-01-02 at 4.39.20 PM (1).jpeg", category: "flowers", quantity: 1, des: "Pure white roses bouquet." },
    { title: "leafy luxuries", price: "3699", img: "WhatsApp Image 2026-01-02 at 4.39.20 PM.jpeg", category: "flowers", quantity: 1, des: "Grand floral and leaf arrangement." },
    { title: "royal bloom arrangement", price: "599", img: "WhatsApp Image 2026-01-02 at 4.39.21 PM (1).jpeg", category: "flowers", quantity: 1, des: "Regal floral design." },
    { title: "royal orchid", price: "1999", img: "WhatsApp Image 2026-01-02 at 4.39.34 PM (2).jpeg", category: "flowers", quantity: 1, des: "Stunning royal orchids." },
    { title: "rose bouquet", price: "1399", img: "WhatsApp Image 2026-01-02 at 4.39.22 PM (1).jpeg", category: "flowers", quantity: 1, des: "Classic red rose bouquet." },
    { title: "love rose arrangement", price: "2999", img: "WhatsApp Image 2026-01-02 at 4.40.51 PM.jpeg", category: "flowers", quantity: 1, des: "Luxury rose arrangement for gifting." },

    // HAMPERS
    { title: "Nutrisnacks Box Birthday Gift", price: "2599", img: "WhatsApp Image 2026-01-06 at 5.02.06 PM (1).jpeg", category: "hampers", quantity: 1, des: "Snack box for birthday celebration." },
    { title: "Netflix Special Birthday Gift", price: "1799", img: "WhatsApp Image 2026-01-06 at 5.02.05 PM.jpeg", category: "hampers", quantity: 1, des: "Perfect movie night hamper." },
    { title: "Botanical Birthday Arrangement", price: "1999", img: "WhatsApp Image 2026-01-06 at 5.02.06 PM (2).jpeg", category: "hampers", quantity: 1, des: "Elegant botanical gift hamper." },
    { title: "Personalized Delight Birthday", price: "919", img: "WhatsApp Image 2026-01-06 at 5.02.06 PM.jpeg", category: "hampers", quantity: 1, des: "Custom gift box for birthday." },
    { title: "Sumptuous Indulgence", price: "3499", img: "WhatsApp Image 2026-01-06 at 5.02.07 PM (1).jpeg", category: "hampers", quantity: 1, des: "Premium food and wine hamper." },
    { title: "Bouquet Gift Hamper", price: "2899", img: "WhatsApp Image 2026-01-06 at 5.02.07 PM.jpeg", category: "hampers", quantity: 1, des: "Flowers and treats combined." },
    { title: "Personalised Wine Glass Box", price: "1399", img: "WhatsApp Image 2026-01-06 at 5.02.08 PM (1).jpeg", category: "hampers", quantity: 1, des: "Custom wine glass gift set." },
    { title: "Opulent Feast", price: "5499", img: "WhatsApp Image 2026-01-06 at 5.02.08 PM (2).jpeg", category: "hampers", quantity: 1, des: "Grand celebration hamper." },

    // JEWELLERY
    { title: "Manash Lovable Heart Jewellery Set", price: "3029", img: "WhatsApp Image 2026-01-02 at 4.29.44 PM (2).jpeg", category: "jewels", quantity: 1, des: "Heart shaped jewellery set for gifts." },
    { title: "Jeweled Jade Affair Lumba", price: "399", img: "WhatsApp Image 2026-01-02 at 4.20.08 PM.jpeg", category: "jewels", quantity: 1, des: "Traditional jade jewellery." },
    { title: "Nuyug Beads Jewel", price: "399", img: "WhatsApp Image 2026-01-02 at 4.29.46 PM (1).jpeg", category: "jewels", quantity: 1, des: "Stylish beaded jewellery." },
    { title: "Golden Personalised Initial Necklace", price: "899", img: "WhatsApp Image 2026-01-02 at 4.20.12 PM.jpeg", category: "jewels", quantity: 1, des: "Custom initial necklace in gold." },
    { title: "Silver Pearly Pendant Set", price: "3099", img: "WhatsApp Image 2026-01-02 at 4.20.10 PM (2).jpeg", category: "jewels", quantity: 1, des: "Classic silver and pearl pendant." },
    { title: "Amethyst Pendant", price: "899", img: "WhatsApp Image 2026-01-02 at 4.20.12 PM (2).jpeg", category: "jewels", quantity: 1, des: "Elegant amethyst stone pendant." },
    { title: "Timeless Jewellery Box", price: "749", img: "WhatsApp Image 2026-01-02 at 4.29.42 PM (1).jpeg", category: "jewels", quantity: 1, des: "Storage box for your jewellery." },
    { title: "Yellow Tear Drop Jewel", price: "2999", img: "WhatsApp Image 2026-01-02 at 4.29.44 PM.jpeg", category: "jewels", quantity: 1, des: "Stunning yellow stone set." },
    { title: "Elegant Charm Name Necklace", price: "499", img: "WhatsApp Image 2026-01-02 at 4.31.47 PM (2).jpeg", category: "jewels", quantity: 1, des: "Personalised charm necklace." },
    { title: "Zircon Heart Magnetic Clover", price: "599", img: "WhatsApp Image 2026-01-02 at 4.29.45 PM.jpeg", category: "jewels", quantity: 1, des: "Creative magnetic clover necklace." },

    // PERFUMES
    { title: "Aura Euphoria Perfume", price: "1599", img: "WhatsApp Image 2026-01-02 at 4.33.51 PM (1).jpeg", category: "perfumes", quantity: 1, des: "Long-lasting premium fragrance." },
    { title: "Luxe Vibes Aura Perfume Set", price: "799", img: "WhatsApp Image 2026-01-02 at 4.35.05 PM (2).jpeg", category: "perfumes", quantity: 1, des: "Sophisticated aura perfume set." },
    { title: "Refreshing Perfume", price: "1199", img: "WhatsApp Image 2026-01-02 at 4.33.51 PM.jpeg", category: "perfumes", quantity: 1, des: "Daily wear refreshing scent." },
    { title: "Carlton London Luxury Oud", price: "2093", img: "WhatsApp Image 2026-01-02 at 4.33.52 PM (1).jpeg", category: "perfumes", quantity: 1, des: "Premium oud fragrance set." },
    { title: "Elysian Essence of Orchids", price: "1349", img: "WhatsApp Image 2026-01-02 at 4.33.52 PM (2).jpeg", category: "perfumes", quantity: 1, des: "Floral essence of orchids." },
    { title: "Euphoria Perfume", price: "1099", img: "WhatsApp Image 2026-01-02 at 4.33.52 PM.jpeg", category: "perfumes", quantity: 1, des: "Elegant euphoric scent." },
    { title: "Jaguar Classic Gold EDT", price: "2579", img: "WhatsApp Image 2026-01-02 at 4.33.53 PM (1).jpeg", category: "perfumes", quantity: 1, des: "Classic luxury gold jaguar perfume." },
    { title: "The Love Co. Perfume", price: "699", img: "WhatsApp Image 2026-01-02 at 4.33.53 PM (2).jpeg", category: "perfumes", quantity: 1, des: "Romantic fragrance for daily use." },
];

async function migrate() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db("flower").collection("flowers");
        
        console.log(`Starting migration of ${allProducts.length} items...`);
        
        const result = await db.insertMany(allProducts);
        console.log(`Successfully migrated ${result.insertedCount} products!`);
        
    } catch (error) {
        console.error("Migration failed:", error);
    } finally {
        await client.close();
    }
}

migrate();
