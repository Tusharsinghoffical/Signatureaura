'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SHIMMER_BLUR_DATA_URL } from '@/lib/utils';

interface SmartPropertyImageProps {
  src: string;
  alt: string;
  sizes: string;
  /** Expected container width / height ratio (e.g. 4/3 = 1.33, 16/9 = 1.78, 1 = square). */
  containerRatio?: number;
  priority?: boolean;
  quality?: number;
  loading?: 'lazy' | 'eager';
  hoverZoom?: boolean;
  /** Tolerance in natural-log ratio difference before switching from cover to ambient contain. */
  tolerance?: number;
  backdropClassName?: string;
}

/**
 * Displays architectural/property photos in their natural proportions without cropping
 * tall portrait towers or wide panoramic elevations inside uniform card containers.
 * Matches edge-to-edge with object-cover when proportions are close; otherwise renders
 * a subtle blurred matching backdrop behind the crisp, uncropped object-contain photo.
 */
export default function SmartPropertyImage({
  src,
  alt,
  sizes,
  containerRatio = 4 / 3,
  priority = false,
  quality = 80,
  loading,
  hoverZoom = false,
  tolerance = 0.24,
  backdropClassName = 'bg-[#292719]',
}: SmartPropertyImageProps) {
  const [naturalRatio, setNaturalRatio] = useState<number | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0 && el.naturalHeight > 0) {
      setNaturalRatio(el.naturalWidth / el.naturalHeight);
    } else {
      setNaturalRatio(null);
    }
  }, [src]);

  // Default to uncropped ambient contain while measuring to avoid any brief flash of cropped content.
  const useContain =
    naturalRatio === null ||
    Math.abs(Math.log(naturalRatio / containerRatio)) > tolerance;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNaturalRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden ${backdropClassName}`}>
      {useContain && (
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          quality={75}
          loading={priority ? undefined : loading}
          priority={priority}
          className="object-cover object-center scale-110 blur-xl brightness-[0.55] saturate-90 pointer-events-none select-none"
          referrerPolicy="no-referrer"
        />
      )}

      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? undefined : loading}
        placeholder="blur"
        blurDataURL={SHIMMER_BLUR_DATA_URL}
        onLoad={handleLoad}
        className={`${
          useContain ? 'object-contain object-center' : 'object-cover object-center'
        } transition-transform duration-500 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.03]' : ''
        }`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
