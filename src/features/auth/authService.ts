// Login de verdad contra mi API: POST /auth/login con { email, password }.
// La API responde { accessToken } (un JWT). Solo devuelve el token: el usuario se pide después a /auth/me
export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (response.status === 401) {
    throw new Error("Correo o contraseña incorrectos.");
  }
  if (response.status === 429) {
    // La API solo deja 5 intentos de login por minuto
    throw new Error("Demasiados intentos. Espera un minuto y vuelve a probar.");
  }
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  const data: { accessToken: string } = await response.json();
  return data.accessToken;
}
