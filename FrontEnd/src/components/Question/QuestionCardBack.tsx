import type { QuestionArgs } from "../../types/question"

type QuestionProps = Pick<QuestionArgs, "date" | "answer_text" | "sender_name">;

export default function QuestionCardBack({date, answer_text, sender_name}: QuestionProps){
    return <div className="inner">
        <span className="header">
            <p className="datetime">{date}</p>
        </span>
        <span className="main">
            <p className="answer">{answer_text}</p>
        </span>
        <span className="footer">
            <p className="author">{sender_name}</p>
        </span>
    </div>
}