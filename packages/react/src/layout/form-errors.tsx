"use client";

export function FormErrors({
  title = "Fix the errors below",
  messages,
}: {
  title?: string;
  messages?: string[];
}) {
  if (!title && !messages?.length) return null;
  return (
    <div className="agency-form-errors" role="alert">
      {title ? <p className="agency-form-errors-title">{title}</p> : null}
      {messages?.length ? (
        <ul className="agency-form-errors-list">
          {messages.map((message, index) => (
            <li key={`${index}-${message}`}>{message}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
