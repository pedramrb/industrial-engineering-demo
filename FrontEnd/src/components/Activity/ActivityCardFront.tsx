import type { ActivityType } from "../../types/activity";

type ActivityProps = Pick<ActivityType, "title" | "image_src">;

export default function ActivityCardFront({ title, image_src }: ActivityProps) {
  return (
    <div className="activity-surface activity-front">
      <div className="activity-bg" style={{ backgroundImage: `url(${image_src})` }} />
      <div className="activity-gradients" />

      <div className="activity-topbar">
        <p className="activity-card-title">{title}</p>
      </div>
    </div>
  );
}
