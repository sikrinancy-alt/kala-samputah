"use client";

import Image from "next/image";
import { FaSearchPlus } from "react-icons/fa";
import { useArtModal } from "./ArtModalContext";
import { formatArtworkPrice } from "../lib/formatArtworkPrice";
import { optimizeImageUrl } from "../lib/artworkViews";

export default function ArtCard(props) {
  const { src, artist, title, medium, size, year, price, sold } = props;
  const { openArtwork, openInquiry } = useArtModal();
  const formattedPrice = formatArtworkPrice(price);
  const imageSrc = optimizeImageUrl(src);

  const handleCardClick = () => {
    openArtwork(props);
  };

  const handleInquireClick = (e) => {
    e.stopPropagation();
    openInquiry(props);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group hover-lift cursor-pointer flex flex-col transition-all duration-300"
    >
      {/* Image Container */}
      <div className="art-card-img relative aspect-[3/4] overflow-hidden mb-0 bg-[#EFECE6] rounded-sm">
        <Image 
          src={imageSrc || src} 
          alt={title} 
          fill 
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
          className={`object-cover img-zoom transition-all duration-300 ${sold ? "grayscale opacity-60" : ""}`}
        />
        {sold && <span className="absolute left-3 top-3 z-10 rounded-sm bg-[#666]/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white">Sold</span>}
        
        {/* Interactive Hover Zoom Pill */}
        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 text-brand-dark text-[0.65rem] tracking-wider uppercase font-sans font-medium shadow backdrop-blur-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <FaSearchPlus className="text-brand-accent text-xs" />
            Inspect & Zoom
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="px-3 pt-3.5 pb-4 flex-1 flex flex-col justify-between">
        <div>
          <p
            className="text-brand-dark text-xs font-semibold tracking-widest uppercase mb-0.5 truncate"
            style={{ fontFamily: '"SF Pro Display", "SF Pro", "SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            {artist}
          </p>
          <p
            className="text-brand-charcoal text-sm italic mb-1 line-clamp-1"
            style={{ fontFamily: '"SF Pro Display", "SF Pro", "SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 400 }}
          >
            {title}
          </p>
          <p
            className="text-[0.73rem] text-[#63574D] font-normal leading-snug mt-1 line-clamp-2"
            style={{
              fontFamily: '"SF Pro Display", "SF Pro", -apple-system, BlinkMacSystemFont, sans-serif',
              letterSpacing: "0.01em",
            }}
          >
            <span>{medium}</span>
            {size && (
              <>
                <span className="mx-1.5 text-neutral-400 font-light">·</span>
                <span className="text-[#8B7355] font-medium whitespace-nowrap">{size}</span>
              </>
            )}
          </p>
          {sold ? (
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#777]">This artwork has been sold</p>
          ) : formattedPrice && (
            <p className="mt-1.5 text-sm font-semibold text-brand-dark">{formattedPrice}</p>
          )}
        </div>

        {/* Action Button */}
        {!sold && <div>
          <button
            type="button"
            onClick={handleInquireClick}
            className="mt-3 text-[#78551E] hover:text-brand-dark transition-colors text-[0.68rem] tracking-widest uppercase border-b border-[#78551E]/40 hover:border-brand-dark pb-0.5 font-medium"
            style={{ fontFamily: '"SF Pro Display", "SF Pro", "SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif' }}
          >
            {formattedPrice ? "Ask About This Artwork →" : "Inquire for Quote →"}
          </button>
        </div>}
      </div>
    </div>
  );
}
