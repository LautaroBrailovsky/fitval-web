import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useLazyGetMeQuery } from "../../app/api";
import { useAppDispatch } from "../../app/hooks";
import { loggedIn, loggedOut } from "./authSlice";
import { login } from "./authService";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [getMe] = useLazyGetMeQuery();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    // Sin correo o sin contraseña ni se llama a la API
    if (!email.trim() || !password) {
      setError("Escribe el correo y la contraseña.");
      return;
    }

    setSending(true);
    try {
      const token = await login(email, password);
      dispatch(loggedIn(token)); // guarda el token en el store
      // El login solo da el token: preguntamos quién es para saber a dónde mandarlo
      const user = await getMe(token).unwrap();
      navigate(user.role === "staff" ? "/staff" : "/classes", { replace: true });
    } catch (e) {
      dispatch(loggedOut()); // si falla /me, que no se quede el token guardado
      // En un catch puede llegar cualquier cosa: los errores de RTK Query no son Error,
      // y si fetch no conecta lanza un TypeError ("Failed to fetch")
      if (e instanceof Error && e.name !== "TypeError") {
        setError(e.message);
      } else {
        setError("No se ha podido conectar con la API.");
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Entrar</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="email">Correo</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="username"
      />
      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />
      <button type="submit" disabled={sending}>
        {sending ? "Entrando..." : "Entrar"}
      </button>
      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </form>
  );
}
