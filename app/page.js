import Navbar         from "../components/Navbar";
import HeroSlider     from "../components/HeroSlider";
import NewArrivals    from "../components/NewArrivals";
import Collections    from "../components/Collections";
import Paintings      from "../components/Paintings";
import TopPicks       from "../components/TopPicks";
import ColorPicker    from "../components/ColorPicker";
import StoryOfTheDay  from "../components/StoryOfTheDay";
import AboutArtist    from "../components/AboutArtist";
import Newsletter     from "../components/Newsletter";
import Footer         from "../components/Footer";

const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://www.kalasamputah.com/#website", "url": "https://www.kalasamputah.com/", "name": "Kala Samputah", "inLanguage": ["en", "hi"] },
    { "@type": "Person", "@id": "https://www.kalasamputah.com/#artist", "name": "Nancy Sikri", "jobTitle": "Artist", "url": "https://www.kalasamputah.com/artists", "image": "https://www.kalasamputah.com/avatar.webp", "sameAs": ["https://www.instagram.com/kala_samputah"], "worksFor": { "@id": "https://www.kalasamputah.com/#business" } },
    { "@type": "ArtGallery", "@id": "https://www.kalasamputah.com/#business", "name": "Kala Samputah - The Art Experience", "url": "https://www.kalasamputah.com/", "description": "Original art, commission work, kids art classes, wall art and portraits by Nancy Sikri.", "areaServed": [{ "@type": "City", "name": "New Delhi" }, { "@type": "City", "name": "Ghaziabad" }], "sameAs": ["https://www.instagram.com/kala_samputah"], "founder": { "@id": "https://www.kalasamputah.com/#artist" }, "hasOfferCatalog": { "@type": "OfferCatalog", "name": "Art and creative services", "itemListElement": ["Original paintings", "Commissioned artwork", "Portraits", "Wall art", "Kids art classes"].map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", name } })) } }
  ]
};

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_SCHEMA).replace(/</g, "\\u003c") }} />
      <Navbar />
      <HeroSlider />
      <NewArrivals />
      <Collections />
      <Paintings />
      <TopPicks />
      <ColorPicker />
      <StoryOfTheDay />
      <AboutArtist />
      <Newsletter />
      <Footer />
    </main>
  );
}
