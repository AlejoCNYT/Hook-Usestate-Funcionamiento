import { useEffect, useState } from "react";

export default function CountDownTimer({
  duration = 5,
  onFinish = () => {},
  onUnmount = () => {},
}) {
  const [seconds, setSeconds] = useState(duration);

  // Al montar: confirmar
  useEffect(() => {
    const ok = window.confirm("¿Estás segur@ de iniciar el Quiz?");
    if (!ok) onFinish();
  }, [onFinish]);

  // Contador regresivo
  useEffect(() => {
    if (seconds <= 0) {
      onFinish();
      return;
    }
    const timerId = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timerId);
  }, [seconds, onFinish]);

  // Al desmontar: enviar mensaje
  useEffect(() => {
    return () => onUnmount({ message: "Tarea realizada!" });
  }, [onUnmount]);

  return <h2>Tiempo restante: {seconds}</h2>;
}
