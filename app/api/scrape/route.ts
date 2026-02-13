import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { source, location, range, categories, fields } = body;

        // TODO: Implement actual scraping logic here (e.g. using Puppeteer or Playwright)
        // For now, we simulate a delay and return mock data that would be stored in MongoDB

        console.log("Scraping request received:", { source, location, range, categories, fields });

        // Simulate scraping process
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const mockData = [
            {
                name: "Central School",
                address: location + " Main St",
                website: "centralschool.edu",
                phone: "+91 9876543210",
                lat: "17.385",
                lng: "78.486",
                category: categories[0] || "School",
                timestamp: new Date()
            },
            {
                name: "Metro University",
                address: location + " Academic Block",
                website: "metrouni.ac.in",
                phone: "+91 8765432109",
                lat: "17.400",
                lng: "78.500",
                category: categories[1] || "University",
                timestamp: new Date()
            }
        ];

        // Store in MongoDB if URI is provided (handled by lib/mongodb)
        try {
            const client = await clientPromise;
            const db = client.db("scrapex");
            await db.collection("extractions").replaceOne(
                { extractionId: "latest" },
                { extractionId: "latest", data: mockData, createdAt: new Date() },
                { upsert: true }
            );
        } catch (e) {
            console.warn("MongoDB storage failed, continuing with mock response:", e);
        }

        return NextResponse.json({ success: true, data: mockData });
    } catch (error) {
        console.error("Scrape API error:", error);
        return NextResponse.json({ success: false, error: "Failed to process extraction" }, { status: 500 });
    }
}
