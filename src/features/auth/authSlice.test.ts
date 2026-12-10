import { describe, expect, it } from "vitest";
import authReducer, { loggedIn, loggedOut } from "./authSlice";

// El slice solo guarda el token (el usuario se pide a /me), así que el test mira el token
describe("authSlice", () => {
  it("al entrar, guarda el token", () => {
    // estado de partida (nadie dentro) + la acción loggedIn
    const state = authReducer({ token: null }, loggedIn("abc"));

    expect(state.token).toBe("abc");
    expect(state).toEqual({ token: "abc" }); // y nada más: el usuario no va aquí
  });

  it("al salir, borra el token", () => {
    const state = authReducer({ token: "abc" }, loggedOut());

    expect(state.token).toBeNull();
  });
});
