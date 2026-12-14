import type { QuestionArgs } from "../../types/question";
import QuestionCard from "./QuestionCard";

type Props = {
  questions: QuestionArgs[];
  onOpen: (index: number) => void;
};

export default function QuestionBox({ questions, onOpen }: Props) {
  return (
    <section className="questions-panel">
      <div className="questions-tag">سوالات دیگران</div>

      <div className="questions-glass">
        <div className="questions-grid">
          {questions.map((q, idx) => (
            <QuestionCard key={q.id} question={q} onOpen={() => onOpen(idx)} />
          ))}
        </div>
      </div>
    </section>
  );
}
