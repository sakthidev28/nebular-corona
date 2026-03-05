require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
    {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and Hi-Res Audio support. Features adaptive sound control and a comfortable ergonomic design for all-day listening.',
        price: 20749,
        category: 'Electronics',
        stock: 45,
        images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80', publicId: 'headphones_1' }],
        averageRating: 4.5,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Ultra-Slim Laptop Pro 15"',
        description: 'Powerful ultrabook with 15.6" 4K OLED display, Intel i7 processor, 16GB RAM, 512GB SSD. Perfect for professionals and creatives on the go.',
        price: 107999,
        category: 'Electronics',
        stock: 20,
        images: [{ url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80', publicId: 'laptop_1' }],
        averageRating: 4.8,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Smart Watch Series X',
        description: 'Advanced fitness tracker and smartwatch with heart rate monitor, GPS, sleep tracking, and 7-day battery life. Water resistant up to 50m.',
        price: 28999,
        category: 'Electronics',
        stock: 60,
        images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', publicId: 'watch_1' }],
        averageRating: 4.3,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Premium Cotton Crew Neck T-Shirt',
        description: 'Ultra-soft 100% organic cotton t-shirt with a modern relaxed fit. Pre-shrunk fabric ensures lasting comfort wash after wash.',
        price: 2899,
        category: 'Clothing',
        stock: 150,
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', publicId: 'tshirt_1' }],
        averageRating: 4.6,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Classic Denim Jacket',
        description: 'Timeless denim jacket crafted from premium selvedge denim. Features brass hardware, chest pockets, and a tailored fit.',
        price: 7499,
        category: 'Clothing',
        stock: 35,
        images: [{ url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', publicId: 'jacket_1' }],
        averageRating: 4.7,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Minimalist Ceramic Coffee Set',
        description: 'Handcrafted ceramic coffee set includes 4 mugs, a coffee pot, and a serving tray. Elegant matte finish in neutral tones.',
        price: 5399,
        category: 'Home & Kitchen',
        stock: 25,
        images: [{ url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80', publicId: 'coffee_set_1' }],
        averageRating: 4.9,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Professional Chef Knife Set',
        description: 'German stainless steel 7-piece knife set with ergonomic handles. Includes chef, santoku, bread, utility, paring knives, kitchen shears, and wood block.',
        price: 10799,
        category: 'Home & Kitchen',
        stock: 30,
        images: [{ url: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&q=80', publicId: 'knives_1' }],
        averageRating: 4.4,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'The Art of Clean Code',
        description: 'A comprehensive guide to writing maintainable, efficient, and beautiful code. Covers design patterns, refactoring techniques, and best practices.',
        price: 2499,
        category: 'Books',
        stock: 100,
        images: [{ url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80', publicId: 'book_1' }],
        averageRating: 4.8,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Yoga Mat Premium Edition',
        description: 'Extra-thick 6mm eco-friendly yoga mat with alignment lines. Non-slip surface, moisture-wicking, and includes a carrying strap.',
        price: 3699,
        category: 'Sports',
        stock: 80,
        images: [{ url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80', publicId: 'yoga_1' }],
        averageRating: 4.6,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Luxury Skincare Gift Set',
        description: 'Complete skincare routine in a premium gift box. Includes cleanser, toner, serum, moisturizer, and eye cream. Natural ingredients for all skin types.',
        price: 6599,
        category: 'Beauty',
        stock: 40,
        images: [{ url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80', publicId: 'skincare_1' }],
        averageRating: 4.7,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Bluetooth Portable Speaker',
        description: 'Compact waterproof Bluetooth speaker with 360° surround sound, 12-hour battery, and built-in microphone. IPX7 rated for outdoors.',
        price: 4999,
        category: 'Electronics',
        stock: 70,
        images: [{ url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80', publicId: 'speaker_1' }],
        averageRating: 4.2,
        numReviews: 0,
        reviews: [],
    },
    {
        name: 'Running Shoes Ultra Boost',
        description: 'Lightweight performance running shoes with responsive cushioning and breathable mesh upper. Energy-return technology for maximum comfort.',
        price: 13299,
        category: 'Sports',
        stock: 50,
        images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', publicId: 'shoes_1' }],
        averageRating: 4.5,
        numReviews: 0,
        reviews: [],
    },
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        await Product.deleteMany({});
        console.log('Cleared existing products');

        const created = await Product.insertMany(sampleProducts);
        console.log(`\nSeeded ${created.length} products successfully!\n`);

        created.forEach(p => console.log(`  ✓ ${p.name} (₹${p.price}) [${p.category}]`));

        await mongoose.disconnect();
    } catch (err) {
        console.error('Seed failed:', err.message);
        process.exit(1);
    }
}

seed();
