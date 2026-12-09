export default function Portfolio() {
  return (
    <section id="portfolio">
      <h2>Пример работы</h2>
      <p className="section-text">Чистка системного блока: до и после обслуживания.</p>
      <div className="portfolio-grid">
        <article className="card"><img src="/images/before.svg" alt="Системный блок с пылью" /><div className="card-content"><h3>До чистки</h3><p>Пыль мешает охлаждению деталей.</p></div></article>
        <article className="card"><img src="/images/after.svg" alt="Системный блок после чистки" /><div className="card-content"><h3>После чистки</h3><p>Вентиляторы и радиаторы очищены.</p></div></article>
      </div>
    </section>
  );
}
