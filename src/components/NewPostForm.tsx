import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  /** Rejette si le serveur refuse : le texte saisi est alors conservé. */
  onCreate: (content: string) => Promise<void>;
  isPending?: boolean;
  serverError?: string | null;
}

export function NewPostForm({
  onCreate,
  isPending = false,
  serverError = null,
}: NewPostFormProps) {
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

  async function submitPost() {
    if (isPending) return;
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    try {
      await onCreate(res.data.content);
      setContent("");
      setError(null);
    } catch {
      // L'erreur du serveur est affichée via serverError.
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submitPost();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      submitPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        label="Votre message"
        htmlFor="new-post-content"
        labelHidden
        hint="280 caractères maximum · Ctrl + Entrée pour publier"
        error={error ?? serverError}
      >
        <textarea
          id="new-post-content"
          className="post-form__textarea"
          rows={3}
          placeholder="Quoi de neuf ?"
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null || serverError !== null}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button
          type="submit"
          className="post-form__submit"
          disabled={content.trim().length === 0 || isPending}
        >
          {isPending ? "Publication…" : "Poster"}
        </button>
      </div>
    </form>
  );
}
