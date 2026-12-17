import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";
import { Link, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

const registerSchema = z.object({
  username: z
    .string()
    .regex(/^[A-Za-z0-9_]+$/, "L'identifiant ne peut contenir que des lettres, chiffres et _")
    .min(3, "Au moins 3 caractères")
    .max(20, "Maximum 20 caractères"),
  displayName: z.string().min(1, "Le nom affiché est requis").max(40, "Maximum 40 caractères"),
  password: z.string().min(6, "Au moins 6 caractères"),
});

type RegisterErrors = Partial<Record<keyof z.infer<typeof registerSchema>, string>>;

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (status === "authed") navigate("/feed", { replace: true });
  }, [status, navigate]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const result = registerSchema.safeParse({ username, displayName, password });
    if (!result.success) {
      const nextErrors: RegisterErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof RegisterErrors;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await register(result.data.username, result.data.password, result.data.displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h2>Créer un compte</h2>
        <form onSubmit={handleSubmit} noValidate>
          <Field label="Identifiant" htmlFor="register-username" error={errors.username}>
            <input
              id="register-username"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={Boolean(errors.username)}
            />
          </Field>
          <Field label="Nom affiché" htmlFor="register-display-name" error={errors.displayName}>
            <input
              id="register-display-name"
              name="displayName"
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              aria-invalid={Boolean(errors.displayName)}
            />
          </Field>
          <Field label="Mot de passe" htmlFor="register-password" error={errors.password ?? serverError}>
            <input
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(errors.password || serverError)}
            />
          </Field>
          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
        <p>
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
