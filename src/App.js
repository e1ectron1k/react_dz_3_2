import React, { useState } from 'react';
import './App.css';

function App() {
  const [date, setDate] = useState('');
  const [distance, setDistance] = useState('');
  const [entries, setEntries] = useState([]);
  const [editingDate, setEditingDate] = useState(null);

  // Парсинг даты из формата ДД.ММ.ГГ в объект с числовыми значениями
  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split('.').map(Number);
    return { year: year + 2000, month, day };
  };

  // Сравнение для сортировки по убыванию даты
  const compareDesc = (a, b) => {
    const da = parseDate(a.date);
    const db = parseDate(b.date);
    if (da.year !== db.year) return db.year - da.year;
    if (da.month !== db.month) return db.month - da.month;
    return db.day - da.day;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !distance) return;
    const numDistance = parseFloat(distance);
    if (isNaN(numDistance) || numDistance <= 0) return;

    setEntries(prev => {
      let newEntries;
      if (editingDate) {
        // Режим редактирования – заменяем значение для этой даты
        newEntries = prev.map(entry =>
          entry.date === editingDate ? { ...entry, distance: numDistance } : entry
        );
        setEditingDate(null);
      } else {
        const existing = prev.find(entry => entry.date === date);
        if (existing) {
          // Если дата уже есть – суммируем километры
          newEntries = prev.map(entry =>
            entry.date === date ? { ...entry, distance: entry.distance + numDistance } : entry
          );
        } else {
          // Иначе добавляем новую запись
          newEntries = [...prev, { date, distance: numDistance }];
        }
      }
      // Сортируем по убыванию даты
      return newEntries.sort(compareDesc);
    });

    // Очистка формы
    setDate('');
    setDistance('');
  };

  const handleDelete = (dateToDelete) => {
    setEntries(prev => prev.filter(entry => entry.date !== dateToDelete));
  };

  const handleEdit = (entry) => {
    setDate(entry.date);
    setDistance(entry.distance.toString());
    setEditingDate(entry.date);
  };

  return (
    <div className="App">
      <h1>Учёт тренировок</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Дата (ДД.ММ.ГГ)</label>
          <input
            type="text"
            value={date}
            onChange={e => setDate(e.target.value)}
            placeholder="ДД.ММ.ГГ"
            pattern="\d{2}\.\d{2}\.\d{2}"
            title="Введите дату в формате ДД.ММ.ГГ"
            required
          />
        </div>
        <div>
          <label>Пройдено км</label>
          <input
            type="number"
            value={distance}
            onChange={e => setDistance(e.target.value)}
            placeholder="0.0"
            step="0.1"
            min="0"
            required
          />
        </div>
        <button type="submit">{editingDate ? 'Сохранить' : 'Ok'}</button>
        {editingDate && (
          <button type="button" onClick={() => { setEditingDate(null); setDate(''); setDistance(''); }}>
            Отмена
          </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Пройдено км</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(entry => (
            <tr key={entry.date}>
              <td>{entry.date}</td>
              <td>{entry.distance.toFixed(1)}</td>
              <td>
                <button onClick={() => handleEdit(entry)}>✎</button>
                <button onClick={() => handleDelete(entry.date)}>✘</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;