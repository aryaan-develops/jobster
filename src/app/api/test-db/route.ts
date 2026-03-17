import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const userCount = await prisma.user.count();
        return NextResponse.json({
            success: true,
            message: "Successfully connected to MongoDB!",
            count: userCount
        });
    } catch (error: any) {
        console.error("DB Connection Error:", error);
        return NextResponse.json({
            success: false,
            message: "Database connection failed",
            error: error.message
        }, { status: 500 });
    }
}
