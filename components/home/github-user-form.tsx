"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getWrappedPath } from "@/lib/routes";

export function GithubUserForm() {
  const [username, setUsername] = useState("");
  const [feedback, setFeedback] = useState("");
  const [hasError, setHasError] = useState(false);
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setHasError(true);
      setFeedback("Digite seu usuário do GitHub para continuar.");
      return;
    }

    setHasError(false);
    setFeedback("");
    router.push(getWrappedPath(trimmedUsername));
  }

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      <label className="field-label" htmlFor="github-username">
        Usuário do GitHub
      </label>
      <div className={`input-row${hasError ? " input-row--error" : ""}`}>
        <span aria-hidden="true" className="input-prefix">
          @
        </span>
        <input
          aria-describedby={feedback ? "form-feedback" : undefined}
          aria-invalid={hasError}
          autoComplete="off"
          id="github-username"
          name="username"
          onChange={(event) => {
            setUsername(event.target.value);
            setHasError(false);
            setFeedback("");
          }}
          placeholder="seu-usuario"
          type="text"
          value={username}
        />
        <button className="generate-button" type="submit">
          <span>Gerar Wrapped</span>
          <span aria-hidden="true" className="button-arrow">
            ↗
          </span>
        </button>
      </div>
      <p
        aria-live="polite"
        className={`form-feedback${hasError ? " form-feedback--error" : ""}`}
        id="form-feedback"
      >
        {feedback || (
          <>
            <span aria-hidden="true">⌁</span> Sem senha, sem complicação.
          </>
        )}
      </p>
    </form>
  );
}
