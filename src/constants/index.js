import { Share2, Heart, ShieldCheck, Truck, Star } from 'lucide-react'; // Placeholder icons, we'll install lucide-react

export const NAV_LINKS = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "Our Story" },
    { href: "#product", label: "Makhana" },
    { href: "#benefits", label: "Benefits" },
    { href: "#contact", label: "Contact" },
];

export const BENEFITS = [
    {
        title: "Heart Healthy",
        description: "Low in cholesterol, sodium and saturated fats, making it ideal for your heart.",
        icon: "Heart"
    },
    {
        title: "Weight Management",
        description: "Low calorie snack that keeps you full for longer, helping in weight loss.",
        icon: "Scale"
    },
    {
        title: "Rich in Antioxidants",
        description: "Packed with specific antioxidants that help in anti-aging and chronic inflammation.",
        icon: "Leaf"
    },
    {
        title: "Gluten Free",
        description: "Naturally gluten-free and protein-rich, perfect for dietary restrictions.",
        icon: "WheatOff"
    }
];

export const TESTIMONIALS = [
    {
        name: "Priya Sharma",
        role: "Nutritionist",
        content: "ADIOR Bites's makhana is the freshest I've tasted. The crunch is perfect and it's my go-to healthy snack recommendation.",
        rating: 5
    },
    {
        name: "Rahul Verma",
        role: "Fitness Enthusiast",
        content: "Finally a snack that fits my macros! High protein, clean packaging, and amazing taste. Highly recommended.",
        rating: 5
    },
    {
        name: "Anjali Gupta",
        role: "Mother",
        content: "My kids love it! It's better than giving them chips. Healthy, tasty, and pure. Thank you ADIOR Bites.",
        rating: 4
    }
];

export const USAGE_STEPS = [
    {
        title: "Roast",
        description: "Dry roast or add a drop of ghee for extra crunch."
    },
    {
        title: "Season",
        description: "Sprinkle your favorite spices like peri-peri or just salt & pepper."
    },
    {
        title: "Enjoy",
        description: "Guilt-free snacking anytime, anywhere."
    }
];
