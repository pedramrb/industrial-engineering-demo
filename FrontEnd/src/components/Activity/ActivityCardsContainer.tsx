import { useState } from "react";
import ActivityCard from "./ActivityCard";
import ActivityModal from "./ActivityModal";
import { activities } from "../../data/activityData";

const byId = new Map(activities.map((activity) => [activity.id, activity]));

export default function ActivityCardsContainer() {
  const [openId, setOpenId] = useState<number | null>(null);
  const selected = openId != null ? byId.get(openId) : null;

  return (
    <div className="activities">
      <div className="activities-scroll">
        <div className="activities-grid">
          {activities.map((activity, idx) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              index={idx}
              onOpen={() => setOpenId(activity.id)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <ActivityModal
          title={selected.title}
          image_src={selected.image_src}
          description={selected.description}
          onClose={() => setOpenId(null)}
        />
      )}
    </div>
  );
}

