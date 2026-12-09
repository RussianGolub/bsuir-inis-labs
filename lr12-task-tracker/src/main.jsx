import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { select } from 'd3-selection';
import { scaleBand, scaleLinear } from 'd3-scale';
import { axisLeft } from 'd3-axis';
import './style.css';

async function request(path, options) {
  const response = await fetch('/api' + path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Запрос не выполнен.');
  return data;
}

function useData(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    request(path, { signal: controller.signal }).then(setData).catch(error => {
      if (!controller.signal.aborted) setError(error.message);
    });
    return () => controller.abort();
  }, [path]);
  return { data, setData, error, setError };
}

function Tasks() {
  const { data: tasks, setData, error, setError } = useData('/tasks');
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);

  async function save(event, task) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const updated = await request(task ? '/tasks/' + task._id : '/tasks', {
        method: task ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task ? { completed: !task.completed } : { title: title.trim() }),
      });
      setData(current => task ? current.map(item => item._id === updated._id ? updated : item) : [...current, updated]);
      if (!task) setTitle('');
    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1>Задачи</h1>
      {error && <p role="alert">{error}</p>}
      {tasks && (
        <>
          <form onSubmit={event => save(event)}>
            <label htmlFor="title">Новая задача</label>
            <div className="controls">
              <input id="title" value={title} onChange={event => setTitle(event.target.value)} maxLength={140} required />
              <button disabled={busy || !title.trim()}>Добавить</button>
            </div>
          </form>
          {tasks.length ? <ul className="tasks">{tasks.map(task => (
            <li key={task._id}>
              <label><input type="checkbox" checked={task.completed} disabled={busy} onChange={event => save(event, task)} /> {task.title}</label>
            </li>
          ))}</ul> : <p>Задач пока нет.</p>}
        </>
      )}
      {!tasks && !error && <p role="status">Загрузка задач…</p>}
    </>
  );
}

function Chart({ summary }) {
  const axis = useRef(null);
  const [focused, setFocused] = useState(null);
  const values = [
    { label: 'Выполнено', value: summary.completed, color: '#237560' },
    { label: 'Не выполнено', value: summary.pending, color: '#8241a0' },
  ];
  const max = Math.max(1, summary.completed, summary.pending);
  const x = scaleBand(values.map(item => item.label), [66, 600]).padding(.42);
  const y = scaleLinear([0, max], [240, 32]).nice();
  useEffect(() => {
    const maximum = Math.max(1, summary.completed, summary.pending);
    const scale = scaleLinear([0, maximum], [240, 32]).nice();
    const ticks = scale.ticks(Math.min(5, maximum)).filter(Number.isInteger);
    select(axis.current).call(axisLeft(scale).tickValues(ticks).tickFormat(String));
  }, [summary]);

  return (
    <figure>
      <svg viewBox="0 0 640 290" aria-labelledby="chart-title">
        <title id="chart-title">Количество задач по статусам</title>
        <text transform="translate(22 170) rotate(-90)">Количество задач</text>
        <g ref={axis} transform="translate(66 0)" aria-hidden="true" />
        {values.map(({ label, value, color }) => {
          const left = x(label);
          const center = left + x.bandwidth() / 2;
          const top = y(value);
          return (
            <g key={label} tabIndex={0} role="img" aria-label={label + ': ' + value}
              onMouseEnter={() => setFocused(label)} onMouseLeave={() => setFocused(null)}
              onFocus={() => setFocused(label)} onBlur={() => setFocused(null)}>
              <rect x={left} y={Math.min(top, 237)} width={x.bandwidth()} height={Math.max(3, 240 - top)} fill={color} rx={3} />
              <text x={center} y={top - 8} textAnchor="middle">{value}</text>
              <text x={center} y={264} textAnchor="middle">{label}</text>
              {focused === label && <g aria-hidden="true" pointerEvents="none">
                <rect x={center - 80} y={Math.max(top - 49, 0)} width={160} height={26} rx={5} fill="#172334" />
                <text x={center} y={Math.max(top - 49, 0) + 18} textAnchor="middle" fill="#fff">{label}: {value}</text>
              </g>}
            </g>
          );
        })}
      </svg>
      <figcaption>Количество выполненных и невыполненных задач.</figcaption>
    </figure>
  );
}

function Dashboard() {
  const { data, error } = useData('/analytics/summary');
  return (
    <>
      <h1>Статистика задач</h1>
      {error && <p role="alert">{error}</p>}
      {!data && !error && <p role="status">Загрузка статистики…</p>}
      {data && <Chart summary={data} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <header><nav aria-label="Основная навигация"><NavLink to="/" end>Задачи</NavLink><NavLink to="/dashboard">Статистика</NavLink></nav></header>
    <main>
      <Routes>
        <Route path="/" element={<Tasks />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<h1>Страница не найдена</h1>} />
      </Routes>
    </main>
  </BrowserRouter>
);
