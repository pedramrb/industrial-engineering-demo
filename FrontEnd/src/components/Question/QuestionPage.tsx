import { useState } from "react";
import SendQuestion from "./SendQuestion";
import QuestionBox from "./QuestionsBox";
import QuestionModal from "./QuestionModal";
import { questions } from "../../data/questionData";

import "./questions.css";

export default function QuestionPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openAt = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const next = () => setActiveIndex((i) => (i + 1) % questions.length);
  const prev = () => setActiveIndex((i) => (i - 1 + questions.length) % questions.length);

  return (
    <div className="qa-page">
      <div className="qa-layout">
        <aside className="qa-right">
          <SendQuestion />
        </aside>

        <main className="qa-left">
          <QuestionBox questions={questions} onOpen={openAt} />
        </main>
      </div>

      {isOpen && (
        <QuestionModal
          key={activeIndex}
          questions={questions}
          activeIndex={activeIndex}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}
    </div>
  );
}
