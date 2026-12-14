import { useEffect, useMemo, useState } from "react";
import type { QuestionArgs } from "../../types/question";

type Props = {
  questions: QuestionArgs[];
  activeIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function QuestionModal({
  questions,
  activeIndex,
  onClose,
  onNext,
  onPrev,
}: Props) {
  const q = useMemo(() => questions[activeIndex], [questions, activeIndex]);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  if (!q) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="modal-wrap" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose}>
          ✕
        </button>

        <button className="modal-nav modal-prev" type="button" onClick={onPrev}>
          ‹
        </button>
        <button className="modal-nav modal-next" type="button" onClick={onNext}>
          ›
        </button>

        <div className="modal-card">
          <div
            className="modal-img"
            style={{ backgroundImage: `url(${q.background_image})` }}
          />

          <div className="modal-content">
            <div className="modal-date">{q.date}</div>

            {!showAnswer ? (
              <>
                <div className="modal-title">{q.title}</div>
                <div className="modal-text">{q.question_text}</div>

                <button
                  className="modal-btn"
                  type="button"
                  onClick={() => setShowAnswer(true)}
                >
                  مشاهده جواب
                </button>
              </>
            ) : (
              <>
                <div className="modal-title">پاسخ</div>
                <div className="modal-text modal-answer">{q.answer_text}</div>

                <button
                  className="modal-btn modal-btn-ghost"
                  type="button"
                  onClick={() => setShowAnswer(false)}
                >
                  بازگشت به سوال
                </button>
              </>
            )}

            <div className="modal-footer">{q.sender_name}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
