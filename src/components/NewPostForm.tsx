import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
}

export function NewPostForm({ onCreate }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error !== null) {
      setError(null);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-post-content" className="sr-only">
        Nouveau post
      </label>
      <textarea
        id="new-post-content"
        className="post-form__textarea"
        rows={3}
        placeholder="Quoi de neuf ?"
        value={content}
        onChange={handleChange}
        aria-invalid={error !== null}
      />
      {error !== null && (
        <p className="post-form__error" role="alert">
          {error}
        </p>
      )}
      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button
          type="submit"
          className="post-form__submit"
          disabled={content.trim().length === 0}
        >
          Poster
        </button>
      </div>
    </form>
  );
}
