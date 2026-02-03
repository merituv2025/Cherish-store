// ========================================
// PRODUCTS DATA - EDIT THIS TO ADD/REMOVE/UPDATE PRODUCTS
// ========================================

const productsData = [
    {
        id: 1,
        name: "Eternal Love Necklace",
        price: 2499,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=800&fit=crop",
        description: "A stunning heart-shaped pendant necklace crafted in sterling silver with rose gold plating. Perfect symbol of eternal love.",
        badge: "Bestseller",
        inStock: true
    },
    {
        id: 2,
        name: "Red Roses Bouquet",
        price: 1499,
        category: "flowers",
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&h=800&fit=crop",
        description: "Premium arrangement of 24 fresh red roses beautifully wrapped with baby's breath and greenery. Includes a personalized card.",
        badge: "Fresh Daily",
        inStock: true
    },
    {
        id: 3,
        name: "Luxury Chocolate Box",
        price: 1999,
        category: "chocolates",
        image: "https://images.unsplash.com/photo-1606312619070-d48b4cff5e4c?w=800&h=800&fit=crop",
        description: "Handcrafted Belgian chocolates in a heart-shaped box. Assorted flavors including dark, milk, and white chocolate truffles.",
        badge: "Premium",
        inStock: true
    },
    {
        id: 4,
        name: "Personalized Photo Frame",
        price: 899,
        category: "personalized",
        image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=800&h=800&fit=crop",
        description: "Custom engraved wooden photo frame with your names and special date. Holds a 5x7 inch photo. Perfect keepsake gift.",
        badge: "Customizable",
        inStock: true
    },
    {
        id: 5,
        name: "Diamond Heart Ring",
        price: 8999,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=800&fit=crop",
        description: "Elegant 14K white gold ring featuring a heart-shaped diamond. Certification included. Express your commitment in style.",
        badge: "Luxury",
        inStock: true
    },
    {
        id: 6,
        name: "Love Letter Bouquet",
        price: 2299,
        category: "flowers",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=800&fit=crop",
        description: "Mixed bouquet of roses, lilies, and seasonal flowers arranged in a vintage-style presentation with love letter cards.",
        badge: "Romantic",
        inStock: true
    },
    {
        id: 7,
        name: "Champagne & Chocolates",
        price: 3499,
        category: "chocolates",
        image: "https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?w=800&h=800&fit=crop",
        description: "Premium gift set with champagne bottle and artisan chocolate collection. Beautifully packaged in a gift hamper.",
        badge: "Gift Set",
        inStock: true
    },
    {
        id: 8,
        name: "Couple's Matching Bracelets",
        price: 1799,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop",
        description: "Set of two coordinating bracelets with magnetic closure. His and hers design symbolizing your unbreakable bond.",
        badge: "Bestseller",
        inStock: true
    },
    {
        id: 9,
        name: "Personalized Love Book",
        price: 1299,
        category: "personalized",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=800&fit=crop",
        description: "Custom storybook featuring you and your loved one as the main characters. Professionally printed and bound.",
        badge: "Unique",
        inStock: true
    },
    {
        id: 10,
        name: "Heart Chocolate Truffles",
        price: 699,
        category: "chocolates",
        image: "https://images.unsplash.com/photo-1548848979-47519fe73c44?w=800&h=800&fit=crop",
        description: "Box of 12 heart-shaped chocolate truffles with various fillings. Made fresh daily with premium ingredients.",
        badge: "Fresh",
        inStock: true
    },
    {
        id: 11,
        name: "Orchid Plant with Vase",
        price: 1899,
        category: "flowers",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=800&fit=crop",
        description: "Beautiful purple orchid plant in a decorative ceramic vase. Long-lasting and elegant, perfect for home or office.",
        badge: "Long-Lasting",
        inStock: true
    },
    {
        id: 12,
        name: "Custom Name Necklace",
        price: 1999,
        category: "personalized",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=800&fit=crop",
        description: "Personalized name necklace in gold or silver. Choose any name or word up to 10 characters. Dainty and elegant design.",
        badge: "Customizable",
        inStock: true
    }
];

// ========================================
// VIDEOS DATA - EDIT THIS TO ADD/REMOVE/UPDATE VIDEOS
// ========================================

const videosData = [
    {
        id: 1,
        title: "How to Choose the Perfect Valentine's Gift",
        description: "Expert tips on selecting a meaningful gift that shows how much you care. Watch to make the right choice!",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual video URL
    },
    {
        id: 2,
        title: "Unboxing Our Premium Gift Sets",
        description: "Take a peek inside our luxurious Valentine's gift sets and see what makes them special.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual video URL
    },
    {
        id: 3,
        title: "DIY: Adding Personal Touches to Your Gift",
        description: "Learn creative ways to personalize your Valentine's gift and make it extra special.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual video URL
    },
    {
        id: 4,
        title: "Customer Love Stories",
        description: "Heartwarming testimonials from couples who found the perfect gift with Love Haven.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Replace with your actual video URL
    }
];

// ========================================
// HELPER FUNCTIONS (DO NOT EDIT)
// ========================================

function getProductById(id) {
    return productsData.find(product => product.id === id);
}

function getProductsByCategory(category) {
    if (category === 'all') return productsData;
    return productsData.filter(product => product.category === category);
}

function getAllCategories() {
    const categories = new Set(productsData.map(product => product.category));
    return ['all', ...Array.from(categories)];
}