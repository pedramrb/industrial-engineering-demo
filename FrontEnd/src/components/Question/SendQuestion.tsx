import SendQuestionForm from "./SendQuestionForm";

export default function SendQuestion() {
  return (
    <div className="send-question-shell">
      <div className="orbit" aria-hidden="true">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
      </div>

      <SendQuestionForm />
    </div>
  );
}
