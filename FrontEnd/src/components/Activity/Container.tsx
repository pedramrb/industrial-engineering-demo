import ActivityCardsContainer from "./ActivityCardsContainer";

export default function Countainer() {
  return (
    <div className="activity-shell">
      <div className="activity-glass">
        <div className="activity-title-row">
          <h2 className="activity-title">فعالیت های شرکت</h2>
        </div>

        <ActivityCardsContainer />
      </div>
    </div>
  );
}
