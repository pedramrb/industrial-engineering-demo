import type { QuestionArgs } from "../../types/question"

type QuestionProps = Pick<QuestionArgs, "sender_name" | "title" | "date" | "question_text">;

export default function QuestionCardFront({sender_name, title, date, question_text}: QuestionProps){
    return <div className="inner">
        <span className="header">
            <h3 className="title">{title}</h3>
            <p className="datetime">{date}</p>
        </span>
        <span className="main">
            <p className="text">{question_text}</p>
        </span>
        <span className="footer">
            <p className="author">{sender_name}</p>
        </span>
    </div>
}