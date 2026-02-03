// ========================================
// CONFIGURATION FILE
// Edit these values to customize your store
// ========================================

const CONFIG = {
    // Razorpay Configuration
    // Get your keys from https://dashboard.razorpay.com/app/keys
    razorpay: {
        keyId: "rzp_test_XXXXXXXXXXXXXXXX", // REPLACE with your Razorpay Key ID
        keySecret: "YOUR_KEY_SECRET_HERE", // Not needed in frontend, only for backend
        currency: "INR",
        companyName: "Love Haven",
        companyLogo: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=200&h=200&fit=crop" // Replace with your logo URL
    },

    // Order Webhook Configuration
    // This is where order details will be sent after successful payment
    webhook: {
        url: "https://webhook.site/your-unique-url-here", // REPLACE with your actual webhook URL
        method: "POST"
    },

    // Shipping Configuration
    shipping: {
        freeShippingThreshold: 5000, // Free shipping above this amount
        standardShippingCost: 99, // Standard shipping cost in INR
        expressShippingCost: 199 // Express shipping cost in INR (if you want to add this feature)
    },

    // Store Information
    store: {
        name: "Love Haven",
        email: "contact@lovehaven.com",
        phone: "+91 9876543210",
        address: "123 Love Street, Romance City, India"
    },

    // Tax Configuration (if applicable)
    tax: {
        enabled: false, // Set to true if you want to add tax
        rate: 0.18 // 18% GST (or your applicable tax rate)
    }
};

// ========================================
// DO NOT EDIT BELOW THIS LINE
// ========================================

// Validate configuration on load
(function validateConfig() {
    if (CONFIG.razorpay.keyId === "rzp_test_XXXXXXXXXXXXXXXX") {
        console.warn("⚠️ WARNING: Please update your Razorpay Key ID in config.js");
    }
    if (CONFIG.webhook.url === "https://webhook.site/your-unique-url-here") {
        console.warn("⚠️ WARNING: Please update your webhook URL in config.js");
    }
})();