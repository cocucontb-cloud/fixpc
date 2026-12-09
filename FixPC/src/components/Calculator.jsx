import { useState } from 'react';
import { services } from './Services.jsx';

export default function Calculator() {
  const [service, setService] = useState('clean');
  const [urgent, setUrgent] = useState(false);
  const [result, setResult] = useState(null);

  function calculate(event) {
    event.preventDefault();
    const price = services.find(item => item.id === service).price;
    setResult(price + (urgent ? 500 : 0));
  }

  return (
    <section id="calculator" className="panel calculator">
      <div>
        <h2>Калькулятор стоимости</h2>
        <p>Выберите услугу, чтобы узнать примерную цену ремонта. Запчасти в расчёт не входят.</p>
      </div>
      <form onSubmit={calculate}>
        <label htmlFor="service">Услуга</label>
        <select id="service" value={service} onChange={event => { setService(event.target.value); setResult(null); }}>
          {services.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <label className="check"><input type="checkbox" checked={urgent} onChange={event => { setUrgent(event.target.checked); setResult(null); }} /> Срочный ремонт (+500 ₽)</label>
        <button type="submit">Рассчитать</button>
        {result !== null && <p className="result" role="status">Примерная стоимость: {result.toLocaleString('ru-RU')} ₽</p>}
      </form>
    </section>
  );
}
