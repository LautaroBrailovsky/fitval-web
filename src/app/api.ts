import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { GymClass, NewGymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api", // dónde se guarda la caché en el store
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // de momento, http://localhost:3001
    // Se ejecuta antes de cada petición
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token; // el token del store
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    // GET /classes o GET /classes?activity=yoga (mi API filtra con ?activity=)
    // <lo que devuelve, lo que recibe>: devuelve un array de clases, recibe el texto a buscar
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),

    // GET /classes/2. El id llega como texto de useParams
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${id}`,
      providesTags: ["Class"],
    }),

    // ¿Quién soy? GET /auth/me con la cabecera Authorization (la pone prepareHeaders).
    // Recibe el token solo para que cada sesión tenga su propia caché
    getMe: builder.query<User, string>({
      query: () => "/auth/me",
    }),

    // POST /auth/register con { email, password }. El rol lo decide la API (member):
    // si mandamos role, el RegisterDto lo rechaza con un 400
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),

    // POST /classes (solo staff)
    createClass: builder.mutation<GymClass, NewGymClass>({
      query: (newClass) => ({ url: "/classes", method: "POST", body: newClass }),
      invalidatesTags: ["Class"], // el horario está viejo: RTK Query lo vuelve a pedir
    }),

    // DELETE /classes/:id (solo staff). Devuelve la clase borrada
    deleteClass: builder.mutation<GymClass, number>({
      query: (id) => ({ url: `/classes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Class"],
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
  useCreateClassMutation,
  useDeleteClassMutation,
} = api;
