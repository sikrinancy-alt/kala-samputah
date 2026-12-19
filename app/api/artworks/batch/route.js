import { NextResponse } from "next/server";
import mongoose           from "mongoose";
import { connectDB }       from "../../../../lib/mongodb";
import Artwork             from "../../../../models/Artwork";
import { getAdminSession } from "../../../../lib/auth";

// Always render on demand — this route reads request.url and queries the DB.
export const dynamic = "force-dynamic";

// PATCH /api/artworks/batch — admin only, update sold status for selected works.
export async function PATCH(req) {
  if (!getAdminSession()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { ids, sold } = await req.json();
    const validIds = Array.isArray(ids)
      ? [...new Set(ids.filter((id) => mongoose.Types.ObjectId.isValid(id)))].slice(0, 100)
      : [];
    if (!validIds.length || typeof sold !== "boolean") {
      return NextResponse.json({ error: "Select artworks and provide a sold status." }, { status: 400 });
    }
    await connectDB();
    const result = await Artwork.updateMany({ _id: { $in: validIds } }, { $set: { sold } });
    return NextResponse.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    console.error("[PATCH /api/artworks/batch]", err);
    return NextResponse.json({ error: "Could not update artwork status." }, { status: 500 });
  }
}

// GET /api/artworks/batch?ids=1,2,3 — public, card fields only.
// Lets wishlist grids resolve many artworks in a single request.
// (Static segment "batch" takes precedence over dynamic [id] in App Router.)
export async function GET(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const ids = (searchParams.get("ids") || "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => mongoose.Types.ObjectId.isValid(s))
      .slice(0, 50);

    if (!ids.length) return NextResponse.json({ artworks: [] });

    const artworks = await Artwork.find({ _id: { $in: ids } })
      .select("title artist medium category year size price color desc src featured sold images order")
      .lean();

    return NextResponse.json({ artworks });
  } catch (err) {
    console.error("[GET /api/artworks/batch]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
