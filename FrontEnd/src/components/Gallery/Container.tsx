import { useMemo, useState } from "react";
import type { GalleryType } from "../../types/gallery";

import GalleryCarousel from "./GalleryCarousel";
import GalleryCard from "./GalleryCard";
import GalleryBigCard from "./GalleryBigCard";

import { galleryData } from "../../data/galleryData";

export default function Container() {
  const items = galleryData as GalleryType[];
  const [selected, setSelected] = useState<GalleryType>(items[0]);

  const leftItems = useMemo(() => [...items].reverse(), [items]); // از آخر به اول
  const rightItems = useMemo(() => items, [items]);              // از اول به آخر

  const onDropSelect = (id: number) => {
    const found = items.find((x) => x.id === id);
    if (found) setSelected(found);
  };

  return (
    <div className="galleryShell">
      <div className="galleryHeader">
        <h2 className="galleryTitle">گالری تصاویر</h2>
      </div>

      <div className="galleryLayout">
        {/* چپ: از آخر به اول */}
        <GalleryCarousel
          items={leftItems}
          direction={+1}
          speedPxPerSec={35}
          onSelect={setSelected}
          renderItem={(it) => (
            <div className="carouselItem" key={it.id}>
              <GalleryCard
                image_src={it.image_src}
                image_alt={it.image_alt}
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/plain", String(it.id))}
              />
            </div>
          )}
        />

        {/* وسط */}
        <div className="centerPreview">
          <GalleryBigCard
            image_src={selected.image_src}
            image_alt={selected.image_alt}
            title={selected.title}
            description={selected.description}
            onDropSelect={onDropSelect}
          />
        </div>

        {/* راست: از اول به آخر */}
        <GalleryCarousel
          items={rightItems}
          direction={-1}
          speedPxPerSec={35}
          onSelect={setSelected}
          renderItem={(it) => (
            <div className="carouselItem" key={it.id}>
              <GalleryCard
                image_src={it.image_src}
                image_alt={it.image_alt}
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/plain", String(it.id))}
              />
            </div>
          )}
        />
      </div>
    </div>
  );
}