const stats = [
  ['0 ₽', 'Диагностика при ремонте'],
  ['1–3 дня', 'Обычный срок ремонта'],
  ['30 дней', 'Гарантия на работу'],
  ['3 услуги', 'Основные направления']
];

export default function Stats() {
  return (
    <section className="stats" aria-label="Преимущества">
      {stats.map(([value, text]) => (
        <div className="stat" key={value}>
          <strong>{value}</strong><p>{text}</p>
        </div>
      ))}
    </section>
  );
}
