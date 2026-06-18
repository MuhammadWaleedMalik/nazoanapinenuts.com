import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Please login to purchase a package" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as any;

    if (decoded.role === "admin") {
      return NextResponse.json({ error: "Admins do not need packages" }, { status: 400 });
    }

    const body = await req.json();
    const { packageType, cardNumber, expiry, cvv } = body;

    // Simple mock validation
    if (!packageType || !cardNumber || !expiry || !cvv) {
      return NextResponse.json({ error: "All payment fields are required" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Assign the package and clear any seized status
    user.package = packageType;
    user.isPackageSeized = false;
    await user.save();

    return NextResponse.json({ message: "Payment successful! Package assigned." }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: "Invalid request or token expired" }, { status: 500 });
  }
}
