export default function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <p className="tag">Компьютерная мастерская</p>
        <h1>Ремонт компьютеров и ноутбуков</h1>
        <p>Поможем, если компьютер тормозит, перегревается или не включается. Найдём причину и предложим решение.</p>
        <div className="actions">
          <a className="button" href="#contact">Записаться на ремонт</a>
          <a className="button secondary" href="#calculator">Узнать цену</a>
        </div>
      </div>
      <img src="/images/hero.svg" alt="Компьютер и ноутбук на рабочем столе" />
    </section>
  );
}
