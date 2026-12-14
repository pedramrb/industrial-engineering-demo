import type { ActivityType } from "../../types/activity";

type ActivityProps = Pick<ActivityType, "image_src" | "description">;

export default function ActivityCardBack({ image_src, description }: ActivityProps) {
  return (
    <div className="activity-surface activity-back">
      <div className="activity-bg" style={{ backgroundImage: `url(${image_src})` }} />
      <div className="activity-gradients back-gradients" />

      <div className="activity-back-glass">
        <div className="activity-back-title">خلاصه</div>
        <div className="activity-back-text">{description}</div>
      </div>
    </div>
  );
}
