import { useEffect } from "react";
import type { ActivityType } from "../../types/activity";

type ActivityProps = Pick<ActivityType, "title" | "image_src" | "description"> & {
  onClose: () => void;
};

export default function ActivityModal({ title, image_src, description, onClose }: ActivityProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="activity-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="activity-modal" role="dialog" aria-modal="true">
        <div className="activity-modal-image" style={{ backgroundImage: `url(${image_src})` }} />
        <div className="activity-modal-body">
          <h3 className="activity-modal-title">{title}</h3>
          <p className="activity-modal-desc">{description}</p>
        </div>
      </div>
    </div>
  );
}
