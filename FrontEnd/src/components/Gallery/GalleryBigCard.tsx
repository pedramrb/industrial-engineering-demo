import type { GalleryType } from "../../types/gallery";

type GalleryProps = Pick<GalleryType, "image_src" | "image_alt" | "title" | "description"> & {
  onDropSelect?: (id: number) => void;
};

export default function GalleryBigCard({
  image_src,
  image_alt,
  title,
  description,
  onDropSelect,
}: GalleryProps) {
  return (
    <div
      className="container bigCardDrop"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const raw = e.dataTransfer.getData("text/plain");
        const id = Number(raw);
        if (Number.isFinite(id)) onDropSelect?.(id);
      }}
    >
      <div className="img-container">
        <img src={image_src} alt={image_alt} className="img" />
      </div>

      <div className="description-container">
        <div className="title">
          <h2>{title}</h2>
        </div>
        <div className="description">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}