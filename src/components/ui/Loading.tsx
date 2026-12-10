import { useEffect, useState } from "react";

type LoadingProps = {
  text: string;
};

// "Cargando...". Si pasan 5 segundos, avisa de que el servidor se está despertando
export function Loading({ text }: LoadingProps) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(timer); // si el componente se va antes, se cancela
  }, []);

  return (
    <p className="loading">
      {text}
      {slow && " El servidor se está despertando: puede tardar hasta un minuto."}
    </p>
  );
}
