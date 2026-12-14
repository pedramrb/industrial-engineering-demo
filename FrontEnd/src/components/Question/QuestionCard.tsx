import type { QuestionArgs } from "../../types/question";

type Props = {
  question: QuestionArgs;
  onOpen: () => void;
};

export default function QuestionCard({ question, onOpen }: Props) {
  const open = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpen();
  };

  return (
    <button type="button" className="qcard" onClick={open}>
      <span
        className="qcard-inner"
        style={{ backgroundImage: `url(${question.background_image})` }}
      >
        <span className="qcard-normal">
          <span className="qcard-top">
            <span className="qcard-title">{question.title}</span>
          </span>

          <span className="qcard-bottom">
            <span className="qcard-chip">{question.date}</span>
            <span className="qcard-chip">{question.sender_name}</span>
          </span>
        </span>

        <span className="qcard-hover">
          <span className="qcard-hover-text">{question.question_text}</span>

          {/* دکمه واقعی برای اینکه روی همه مرورگرها قطعی کار کند */}
          <span className="qcard-hover-actions">
            <span
              className="qcard-hover-btn"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onOpen();
              }}
            >
              مشاهده جواب
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
