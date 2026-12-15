import type { FormEvent } from "react";

export function UncontrolledForm() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const content = String(data.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ex-content" className="sr-only">
        Contenu
      </label>
      <input id="ex-content" name="content" />
      <button type="submit">OK</button>
    </form>
  );
}
