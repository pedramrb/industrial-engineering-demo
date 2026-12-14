import type { ActivityType } from "../../types/activity";
import ActivityCardFront from "./ActivityCardFront";
import ActivityCardBack from "./ActivityCardBack";

export default function ActivityCard({
  activity,
  index,
  onOpen,
}: {
  activity: ActivityType;
  index: number;
  onOpen: () => void;
}) {
  const variant = index % 2 === 0 ? "a" : "b";

  return (
    <button
      type="button"
      className={`activity-card variant-${variant}`}
      onClick={onOpen}
      title={activity.title}
    >
      <div className="activity-card-perspective">
        <div className="activity-card-border" />

        <div className="activity-card-flip">
          <div className="activity-face activity-face-front">
            <ActivityCardFront title={activity.title} image_src={activity.image_src} />
          </div>

          <div className="activity-face activity-face-back">
            <ActivityCardBack image_src={activity.image_src} description={activity.description} />
          </div>
        </div>
      </div>
    </button>
  );
}
