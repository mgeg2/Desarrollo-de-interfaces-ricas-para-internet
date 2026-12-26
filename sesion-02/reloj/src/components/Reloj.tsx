import { useEffect, useState } from 'react';

const formatTime = (date: Date) =>
  date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

const Reloj = () => {
  const [now, setNow] = useState(() => new Date());
  const [savedTimes, setSavedTimes] = useState<string[]>([]);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const saveInstant = () => {
    setSavedTimes((times) => [formatTime(now), ...times]);
  };

  return (
    <main className="clockCard">
      <p className="clockLabel">Hora actual</p>
      <time className="clock" dateTime={now.toISOString()}>
        {formatTime(now)}
      </time>
      <button type="button" className="saveButton" onClick={saveInstant}>
        Guardar instante
      </button>

      <section className="savedSection" aria-labelledby="saved-title">
        <h2 id="saved-title">Instantes guardados</h2>
        {savedTimes.length === 0 ? (
          <p className="emptyState">Todavia no hay instantes guardados.</p>
        ) : (
          <ol className="savedList">
            {savedTimes.map((time, index) => (
              <li key={`${time}-${index}`}>{time}</li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
};

export default Reloj;
