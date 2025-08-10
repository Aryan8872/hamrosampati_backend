import dotenv from 'dotenv';
import fs from 'fs';
dotenv.config();

import bcrypt from 'bcrypt';
import loadModels from './models/index.js';
import { FURNISHING_TYPES, LISTING_TYPES, PROPERTY_TYPES, STATUS_TYPES } from './utils/propertyTypes.js';

const districtCityMap = {
    "Kathmandu": ["Baneshwor", "Thamel", "Kalanki", "Boudha", "Kirtipur", "Maharajgunj", "Baluwatar", "Chabahil", "Gaushala", "Dillibazar", "Teku", "Putalisadak", "Samakhusi", "New Road", "Sundhara", "Swayambhu", "Naxal", "Gongabu", "Koteshwor", "Sankhamul", "Dhumbarahi", "Satdobato"],
    "Lalitpur": ["Jawalakhel", "Patan", "Satdobato", "Pulchowk", "Ekantakuna", "Lagankhel", "Bhaisepati", "Bungamati", "Chapagaun", "Lubhu", "Sunakothi", "Khokana", "Godawari", "Tikabhairab", "Thaiba", "Nakhipot", "Dhapakhel", "Harisiddhi"],
    "Bhaktapur": ["Suryabinayak", "Kamalbinayak", "Dattatreya", "Taumadhi", "Thimi", "Changunarayan", "Balkot", "Jagati", "Sipadol", "Madhyapur Thimi", "Nagadesh", "Katunje", "Bode", "Sallaghari", "Lokanthali", "Suryabinayak Temple Area", "Byasi", "Tathali"],
    "Jhapa": ["Birtamode", "Damak", "Mechinagar", "Kakarvitta"],
    "Morang": ["Biratnagar", "Urlabari", "Rangeli", "Letang"],
    "Chitwan": ["Bharatpur", "Ratnanagar", "Narayangarh"],
    "Pokhara": ["Lakeside", "Bagar", "New Road", "Mahendrapul"],
    "Kaski": ["Pokhara", "Lekhnath", "Batulechaur"],
    "Dhanusha": ["Janakpur", "Bateshwar", "Mukhiyapatti"],
    "Sunsari": ["Itahari", "Inaruwa", "Duhabi", "Dharan"]
};

const cityLatLng = {
    "Baneshwor": [27.6939, 85.3420], "Thamel": [27.7156, 85.3123], "Kalanki": [27.6931, 85.2845], "Boudha": [27.7215, 85.3616], "Kirtipur": [27.6677, 85.2776], "Maharajgunj": [27.7392, 85.3367], "Baluwatar": [27.7264, 85.3332], "Chabahil": [27.7212, 85.3497], "Gaushala": [27.7104, 85.3492], "Dillibazar": [27.7076, 85.3272], "Teku": [27.6952, 85.3087], "Putalisadak": [27.7052, 85.3192], "Samakhusi": [27.7282, 85.3127], "New Road": [27.7058, 85.3121], "Sundhara": [27.6992, 85.3127], "Swayambhu": [27.7149, 85.2906], "Naxal": [27.7172, 85.3277], "Gongabu": [27.7342, 85.3122], "Koteshwor": [27.6782, 85.3537], "Sankhamul": [27.6787, 85.3322], "Dhumbarahi": [27.7302, 85.3402], "Satdobato": [27.6587, 85.3242],
    "Jawalakhel": [27.6727, 85.3172], "Patan": [27.6675, 85.3247], "Pulchowk": [27.6762, 85.3177], "Ekantakuna": [27.6642, 85.3122], "Lagankhel": [27.6647, 85.3252], "Bhaisepati": [27.6352, 85.3192], "Bungamati": [27.6142, 85.3082], "Chapagaun": [27.5912, 85.3122], "Lubhu": [27.6342, 85.3722], "Sunakothi": [27.6202, 85.3252], "Khokana": [27.6202, 85.3082], "Godawari": [27.5912, 85.3902], "Tikabhairab": [27.5732, 85.3902], "Thaiba": [27.6012, 85.3252], "Nakhipot": [27.6342, 85.3252], "Dhapakhel": [27.6172, 85.3502], "Harisiddhi": [27.6172, 85.3402],
    "Suryabinayak": [27.6712, 85.4272], "Kamalbinayak": [27.6712, 85.4172], "Dattatreya": [27.6712, 85.4172], "Taumadhi": [27.6712, 85.4172], "Thimi": [27.6842, 85.3872], "Changunarayan": [27.7212, 85.4272], "Balkot": [27.6712, 85.3972], "Jagati": [27.6712, 85.4072], "Sipadol": [27.6712, 85.4372], "Madhyapur Thimi": [27.6842, 85.3872], "Nagadesh": [27.6842, 85.3972], "Katunje": [27.6712, 85.4172], "Bode": [27.6842, 85.4072], "Sallaghari": [27.6712, 85.4272], "Lokanthali": [27.6842, 85.4172], "Suryabinayak Temple Area": [27.6712, 85.4272], "Byasi": [27.6712, 85.4172], "Tathali": [27.6842, 85.4272],
    "Birtamode": [26.6586, 87.9722], "Damak": [26.6637, 87.7026], "Mechinagar": [26.6458, 88.0708], "Kakarvitta": [26.6500, 88.1433],
    "Biratnagar": [26.4525, 87.2718], "Urlabari": [26.6667, 87.4333], "Rangeli": [26.4833, 87.8167], "Letang": [26.6333, 87.5667],
    "Bharatpur": [27.6833, 84.4333], "Ratnanagar": [27.6833, 84.5167], "Narayangarh": [27.6833, 84.4333],
    "Lakeside": [28.2096, 83.9647], "Bagar": [28.2333, 83.9833], "New Road": [28.2167, 83.9833], "Mahendrapul": [28.2167, 83.9833],
    "Pokhara": [28.2096, 83.9647], "Lekhnath": [28.1833, 84.0667], "Batulechaur": [28.2667, 83.9833],
    "Janakpur": [26.7280, 85.9250], "Bateshwar": [26.8167, 85.9500], "Mukhiyapatti": [26.8000, 85.9500],
    "Itahari": [26.6667, 87.2833], "Inaruwa": [26.6167, 87.1500], "Duhabi": [26.6500, 87.2667], "Dharan": [26.8120, 87.2832]
};

// Use absolute path for Docker compatibility
const uploadsDir = '/app/uploads';

function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomImages(imageFiles, count = 3) {
    const shuffled = imageFiles.slice().sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function getLatLng(city) {
    const base = cityLatLng[city];
    if (!base) return [27.7 + Math.random() * 0.2, 85.3 + Math.random() * 0.2];
    return [base[0] + (Math.random() - 0.5) * 0.01, base[1] + (Math.random() - 0.5) * 0.01];
}

function getPropertyTitle(type, district, city) {
    // e.g. "Apartment on sale in Kathmandu, Dhumbarahi"
    return `${type.charAt(0) + type.slice(1).toLowerCase()} on sale in ${district}, ${city}`;
}

function getLongDescription(i, type, city, district) {
    return `This ${type.toLowerCase()} is a unique opportunity in ${city}, ${district}. Featuring modern amenities, spacious rooms, and a prime location, this property is perfect for families or investors. Enjoy the vibrant neighborhood, easy access to local markets, schools, and public transport. The property boasts high-quality construction, beautiful views, and a peaceful environment. Whether you're looking for a new home or a smart investment, this property offers everything you need and more. Don't miss out on this exceptional offer!\n\nKey Features:\n- Spacious living area\n- Modern kitchen\n- Secure parking\n- Close to amenities\n- Great neighborhood\n- Excellent value for money\n\nContact us today to schedule a viewing or for more information about this outstanding property.`;
}

async function seedProperties(models) {
    const Property = models.Properties;
    // Always clear the table before seeding
    await Property.destroy({ where: {}, truncate: true, cascade: true });
    const imageFiles = fs.readdirSync(uploadsDir).filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i));
    if (imageFiles.length === 0) {
        throw new Error('No images found in /uploads. Please add images before seeding.');
    }
    let properties = [];
    let propIndex = 1;
    for (const type of PROPERTY_TYPES) {
        for (let i = 0; i < 24; i++) {
            const districts = Object.keys(districtCityMap);
            const district = getRandomElement(districts);
            const city = getRandomElement(districtCityMap[district]);
            const [latitude, longitude] = getLatLng(city);
            let images = getRandomImages(imageFiles, Math.min(getRandomInt(3, 5), imageFiles.length));
            if (images.length === 0) {
                images = [imageFiles[0]]; // fallback to at least one real image
            }
            properties.push({
                propertyName: getPropertyTitle(type, district, city),
                propertyType: type,
                listingType: getRandomElement(LISTING_TYPES),
                propertyPrice: getRandomInt(50000, 500000),
                areaTotal: getRandomInt(500, 5000),
                bedrooms: getRandomInt(1, 5),
                bathrooms: getRandomInt(1, 4),
                kitchens: getRandomInt(1, 2),
                floorCount: getRandomInt(1, 4),
                furnishingStatus: getRandomElement(FURNISHING_TYPES),
                yearBuilt: `${getRandomInt(2000, 2023)}`,
                address: `${getRandomInt(1, 100)} ${city}, ${district}`,
                city,
                district,
                latitude,
                longitude,
                status: getRandomElement(STATUS_TYPES),
                images: images.map(img => `/uploads/${img}`),
                isDeleted: false,
                isFeatured: Math.random() > 0.7,
                description: getLongDescription(propIndex, type, city, district),
                amneties: ['Parking', 'Garden', 'Balcony', 'Pool', 'Gym', 'Laundry', 'AC', 'Heating', 'Furnished', 'Elevator'].filter(() => Math.random() > 0.5),
                createdAt: new Date(),
                updatedAt: new Date(),
            });
            propIndex++;
        }
    }
    await Property.bulkCreate(properties);
    console.log('Seeded Properties table with detailed data.');
}

async function seedUser(models) {
    const User = models.User;
    let user = await User.findOne({ where: { email: 'admin@example.com' } });
    if (!user) {
        user = await User.create({
            fullName: 'Admin User',
            email: 'admin@example.com',
            passwordHash: await bcrypt.hash('password123', 10),
            role: 'ADMIN',
            phoneNumber: '9800000000',
            createdAt: new Date(),
        });
        console.log('Created default admin user for blog seeding.');
    }
    return user;
}

function getBlogTitle(i) {
    const topics = [
        'Buying Your First Home in Nepal',
        'Top Investment Locations in Kathmandu',
        'How to Sell Property Fast',
        'Understanding Nepal Real Estate Laws',
        'Tips for Renting Apartments',
        'Modern Home Design Trends',
        'Guide to Commercial Properties',
        'Neighborhoods to Watch',
        'Financing Your Property',
        'Real Estate Market Outlook'
    ];
    return topics[(i - 1) % topics.length];
}

function getLongBlogContent(i) {
    return `This is a detailed blog post about real estate in Nepal. In this article, we explore the latest trends, investment opportunities, and tips for buyers and sellers.\n\nNepal's property market has seen significant growth in recent years, with new developments in both urban and rural areas. Whether you're looking to buy your first home or invest in commercial property, it's important to understand the local market dynamics.\n\nKey Topics Covered:\n- Market trends\n- Legal considerations\n- Financing options\n- Neighborhood highlights\n- Expert advice\n\nStay tuned for more insights and updates on the real estate sector in Nepal. This blog aims to provide valuable information to help you make informed decisions and succeed in your property journey.\n\nThank you for reading!`;
}

async function seedBlogs(models, userId) {
    const Blog = models.Blog;
    await Blog.destroy({ where: {}, truncate: true, cascade: true });
    const imageFiles =
        ["https://thumbs.dreamstime.com/b/residential-real-estate-buying-selling-renting-homes-apartments-condos-townhouses-investment-shelter-expert-guidance-318813833.jpg",
            "https://media.istockphoto.com/id/1409298953/photo/real-estate-agents-shake-hands-after-the-signing-of-the-contract-agreement-is-complete.jpg?s=612x612&w=0&k=20&c=SFybbpGMB0wIoI0tJotFqptzAYK_mICVITNdQIXqnyc=",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyzlc3e0WzvI5gy5uJlRR4-qyW5bynt_JdEdvAmDTdYfMQUu6WUoobYEL5naRfAQiE7bA&usqp=CAU",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhi_AEqPRTa8QlsECmUMCq8OdAyfglYvMaVf9PedwNn3jQgNuYS3ydDXY9rus_UA-2Tdc&usqp=CAU",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSowmXAe-9UfMLOLIsT225pzyyZYhc7eXtAZXCrSB0qFvwmWT-a4ncK1-Ym-NJ61DH_q8c&usqp=CAU",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiOd_zAcqgzcUrUCgw_yxv9Aqv46angLtoEayunb9THlV375PRzHlkldXfo_58EwaHdDI&usqp=CAU",
            "https://media.istockphoto.com/id/1934343220/photo/real-estate-business-concept-profitable-real-estate-investment-strategies-residential.jpg?s=612x612&w=0&k=20&c=pJuq-sQhHGjfNkQ9UtbGUJd-W6ikGISM71BppAVtqGU=",
            "https://t4.ftcdn.net/jpg/05/91/33/81/360_F_591338184_Eoh0qxascdcTS4hAMMq63hKP35UIURnf.jpg",
            "https://st2.depositphotos.com/39672126/47367/i/450/depositphotos_473672106-stock-photo-real-estate-agent-advising-clients.jpg",
            "https://media.istockphoto.com/id/1437086785/photo/multi-color-leaves-in-neighbourhood-park-at-weston-road-and-major-mackenzie-dr-woodbridge.jpg?s=612x612&w=0&k=20&c=1t0OVT0dmjCVZQgnBBD6qLXpN9vBlhC92hL-dHKZTFQ=",
            "https://www.shutterstock.com/image-photo/property-investment-concept-real-estate-260nw-2490191957.jpg"

        ]
    let blogs = [];
    for (let i = 1; i <= 10; i++) {
        blogs.push({
            title: getBlogTitle(i),
            excerpt: `A quick look at real estate trends and tips in Nepal. Blog #${i}.`,
            authorName: 'Admin User',
            content: getLongBlogContent(i),
            featuredImage: `${imageFiles[i]}`,
            publishDate: new Date(),
            tags: ['real estate', 'Nepal', 'property', 'investment'].filter(() => Math.random() > 0.3),
            creatorId: userId,
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
    }
    await Blog.bulkCreate(blogs);
    console.log('Seeded Blog table with detailed blog posts.');
}

export default async function seedDatabase() {
    const models = await loadModels;
    await seedProperties(models);
    const user = await seedUser(models);
    await seedBlogs(models, user.id);
} 