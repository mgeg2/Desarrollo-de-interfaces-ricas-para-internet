import { useEffect, useState } from 'react';

const STORAGE_KEY = 'reloj-instantes';

type SavedInstantsState = {
  times: string[];
  error: string | null;
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

const loadSavedInstants = (): SavedInstantsState => {
  try {
    const storedTimes = localStorage.getItem(STORAGE_KEY);
    if (storedTimes === null) {
      return { times: [], error: null };
    }

    const parsedTimes: unknown = JSON.parse(storedTimes);
    if (
      !Array.isArray(parsedTimes) ||
      !parsedTimes.every((time): time is string => typeof time === 'string')
    ) {
      return {
        times: [],
        error: 'Los instantes guardados tienen un formato no válido.',
      };
    }

    return { times: parsedTimes, error: null };
  } catch {
    return {
      times: [],
      error: 'No se pudieron cargar los instantes guardados.',
    };
  }
};

const persistInstants = (times: string[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(times));
    return null;
  } catch {
    return 'No se pudieron guardar los instantes en este navegador.';
  }
};

const Reloj = () => {
  const [now, setNow] = useState(() => new Date());
  const [savedInstants, setSavedInstants] = useState(loadSavedInstants);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const saveInstant = () => {
    const times = [formatTime(now), ...savedInstants.times];
    setSavedInstants({ times, error: persistInstants(times) });
  };

  const clearInstants = () => {
    const times: string[] = [];
    setSavedInstants({ times, error: persistInstants(times) });
  };

  const deleteInstant = (indexToDelete: number) => {
    const times = savedInstants.times.filter(
      (_, index) => index !== indexToDelete,
    );
    setSavedInstants({ times, error: persistInstants(times) });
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
        {savedInstants.error && (
          <p className="storageError" role="alert">
            {savedInstants.error}
          </p>
        )}
        <button
          type="button"
          className="clearButton"
          onClick={clearInstants}
          disabled={savedInstants.times.length === 0 && !savedInstants.error}
        >
          Borrar instantes guardados
        </button>
        {savedInstants.times.length === 0 ? (
          <p className="emptyState">Todavia no hay instantes guardados.</p>
        ) : (
          <ol className="savedList">
            {savedInstants.times.map((time, index) => (
              <li key={`${time}-${index}`}>
                <span>{time}</span>
                <button
                  type="button"
                  className="deleteButton"
                  onClick={() => deleteInstant(index)}
                  aria-label={`Borrar instante ${time}`}
                >
                  Borrar
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
};

export default Reloj;
