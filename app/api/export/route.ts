import { NextResponse } from "next/server";
import Papa from "papaparse";

export async function POST(req: Request) {
    try {
        const { data } = await req.json();

        if (!data || !Array.isArray(data)) {
            return NextResponse.json({ error: "Invalid data format" }, { status: 400 });
        }

        const csv = Papa.unparse(data);

        return new NextResponse(csv, {
            headers: {
                "Content-Type": "text/csv",
                "Content-Disposition": `attachment; filename="scrapex-data-${new Date().toISOString().split('T')[0]}.csv"`,
            },
        });
    } catch (error) {
        console.error("Export API error:", error);
        return NextResponse.json({ error: "Failed to export data" }, { status: 500 });
    }
}
