// Cómo llegan los datos de mi API de NestJS

export type Plan = {
  id: number; // mi API devuelve los id como números (json-server los daba como texto)
  name: string;
  monthlyPrice: number;
};

export type GymClass = {
  id: number;
  activity: string;
  room: string;
  startsAt: string; // fecha en texto ISO: "2026-11-02T09:00:00.000Z"
  spots: number;
  trainerName: string; // lo pone la API con el JOIN
};

// Lo que se envía para crear una clase (lo que acepta el CreateClassDto de la API)
export type NewGymClass = {
  activity: string;
  room: string;
  startsAt: string;
  spots: number;
  trainerId: number;
};

export type User = {
  id: number;
  email: string;
  role: "member" | "staff";
};
