export default function SendQuestionForm() {
  return (
    <form className="neo-form" onSubmit={(e) => {
      // Local demonstration: no API, storage or transmission.
      e.preventDefault();
      window.alert("نسخه نمایشی: هیچ داده‌ای ارسال نشد.");
    }}>
      <div className="neo-head">
        <h2>ارسال سوال</h2>
        <p>فرم نمونه؛ اطلاعات واقعی وارد نکنید</p>
      </div>

      <label className="neo-label">
        <span>نام</span>
        <input className="neo-input" type="text" placeholder="نام شما" />
      </label>

      <label className="neo-label">
        <span>عنوان سوال</span>
        <input className="neo-input" type="text" placeholder="عنوان سوال" />
      </label>

      <label className="neo-label">
        <span>متن سوال</span>
        <textarea className="neo-input neo-textarea" placeholder="متن سوال" />
      </label>

      <button className="neo-btn neo-btn-primary" type="submit">
        آزمایش فرم
      </button>
    </form>
  );
}
