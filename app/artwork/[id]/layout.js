import { connectDB } from "../../../lib/mongodb";
import Artwork from "../../../models/Artwork";

const BASE_URL = "https://www.kalasamputah.com";

async function getArtwork(id) {
  try {
    await connectDB();
    return await Artwork.findById(id).select("title artist medium category year size color desc src images price sold").lean();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const artwork = await getArtwork(params.id);
  if (!artwork) return { title: "Original Artwork", robots: { index: false, follow: true } };
  const description = artwork.desc || `${artwork.title} — an original ${artwork.medium || "artwork"} by ${artwork.artist || "Nancy Sikri"}, based in New Delhi. Enquire with Kala Samputah.`;
  const image = artwork.images?.find((item) => item.isPrimary)?.src || artwork.src;
  return {
    title: `${artwork.title} by ${artwork.artist || "Nancy Sikri"}`,
    description: description.slice(0, 300),
    alternates: { canonical: `/artwork/${params.id}` },
    openGraph: { type: "website", url: `${BASE_URL}/artwork/${params.id}`, title: artwork.title, description: description.slice(0, 300), images: image ? [{ url: image }] : [] },
  };
}

export default function ArtworkLayout({ children }) {
  return children;
}
