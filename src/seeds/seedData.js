import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../models/user.model.js";
import Listing from "../models/listing.model.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/rent-sathi-nepal",
    );
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Listing.deleteMany({});
    console.log("🗑️ Cleared existing data");

    // Create users
    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = await User.create([
      {
        name: "Admin User",
        email: "admin@rentsathi.com",
        password: hashedPassword,
        phone: "9801000001",
        role: "ADMIN",
        is_verified_owner: true,
        trust_score: 100,
      },
      {
        name: "John Owner",
        email: "john@rentsathi.com",
        password: hashedPassword,
        phone: "9801000002",
        role: "OWNER",
        is_verified_owner: true,
        trust_score: 85,
      },
      {
        name: "Jane Owner",
        email: "jane@rentsathi.com",
        password: hashedPassword,
        phone: "9801000003",
        role: "OWNER",
        is_verified_owner: true,
        trust_score: 90,
      },
      {
        name: "Customer User",
        email: "customer@rentsathi.com",
        password: hashedPassword,
        phone: "9801000004",
        role: "CUSTOMER",
      },
    ]);

    console.log(`✅ Created ${users.length} users`);

    // Create listings
    const listings = await Listing.create([
      {
        owner_id: users[1]._id,
        title: "Cozy 2BHK Room in Kathmandu",
        description:
          "Beautiful room in central Kathmandu with WiFi and modern amenities",
        category: "room",
        price: 15000,
        images: [
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNfP1r1Ck7b16JdwZnxX-G6xP_bTOYHE3DcA&s",
          "https://hips.hearstapps.com/hmg-prod/images/natashalyon-margate-living-room-681ce9cf8130d.jpeg",
          "https://img.magnific.com/free-photo/armchair-green-living-room-with-copy-space_43614-910.jpg?semt=ais_hybrid&w=740&q=80",
        ],
        price_unit: "per_month",
        city: "Kathmandu",
        area: "Thamel",
        status: "active",
        roomDetails: {
          bedrooms: 2,
          bathrooms: 1,
          wifi: true,
        },
      },
      {
        owner_id: users[1]._id,
        title: "Honda City Car Rent",
        description:
          "Well-maintained Honda City car available for rent. Perfect for city travel.",
        category: "vehicle",
        price: 2500,
        images: [
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-qLroaBcHXwxQ2yRWUpH62QOA5tpYd-bUTg&s",
          "https://media.istockphoto.com/id/501820009/photo/front-view-of-newly-constructed-beautiful-home.jpg?s=612x612&w=0&k=20&c=lE9J68asM_taLaVh6CY9iRMXFMM_OngCFntPTWKEdtw=",
          
        ],
        price_unit: "per_day",
        city: "Kathmandu",
        area: "Chakrapath",
        status: "active",
        vehicleDetails: {
          brand: "Honda",
          model: "City",
          fuelType: "Petrol",
          seats: 5,
        },
      },
      {
        owner_id: users[2]._id,
        title: "1BHK Apartment in Bhaktapur",
        description:
          "Quiet and peaceful apartment near Bhaktapur Durbar Square",
        category: "room",
        price: 12000,
        price_unit: "per_month",
        city: "Bhaktapur",
        area: "Durbar Square",
        status: "active",
        roomDetails: {
          bedrooms: 1,
          bathrooms: 1,
          wifi: true,
        },
      },
      {
        owner_id: users[2]._id,
        title: "House Cleaning Service",
        description:
          "Professional house cleaning service available for residential and commercial spaces",
        category: "service",
        price: 5000,
        price_unit: "per_day",
        city: "Kathmandu",
        area: "City-wide",
        status: "active",
      },
      {
        owner_id: users[1]._id,
        title: "Land Available in Pokhara",
        description: "2 Aana land with road access near Lakeside",
        category: "room",
        price: 800000,
        price_unit: "per_year",
        city: "Pokhara",
        area: "Lakeside",
        status: "active",
        landDetails: {
          landArea: "2 Aana",
          roadAccess: true,
        },
      },
    ]);

    console.log(`✅ Created ${listings.length} listings`);

    console.log("\n🎉 Database seeding completed successfully!");
    console.log("\n📝 Sample Login Credentials:");
    console.log("================================");
    console.log("Admin:    admin@rentsathi.com / password123");
    console.log("Owner 1:  john@rentsathi.com / password123");
    console.log("Owner 2:  jane@rentsathi.com / password123");
    console.log("Customer: customer@rentsathi.com / password123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
