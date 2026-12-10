import { useEffect } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useGetMeQuery } from "../../app/api";
import { loggedOut } from "./authSlice";

// El usuario que ha entrado, o undefined si no hay sesión
export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const dispatch = useAppDispatch();
  // skipToken: sin token no hay nadie a quien preguntar, no se hace la petición
  const { data, isLoading, error } = useGetMeQuery(token ?? skipToken);

  // Si la API dice 401 (token caducado o el falso de json-server), cerramos la sesión
  const unauthorized = !!error && "status" in error && error.status === 401;
  useEffect(() => {
    if (unauthorized) {
      dispatch(loggedOut());
    }
  }, [unauthorized, dispatch]);

  // Al cerrar sesión, RTK Query aún recuerda el último usuario: sin token, no hay usuario
  const user = token ? data : undefined;
  return { token, user, isLoading };
}
