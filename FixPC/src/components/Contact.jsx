import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
    event.target.reset();
  }

  return (
    <section id="contact" className="panel contact">
      <div>
        <h2>Оставить заявку</h2>
        <p>Расскажите, что случилось с вашим компьютером.</p>
        <p className="note">Учебная форма. Данные не отправляются на сервер.</p>
      </div>
      <form onSubmit={submit} onChange={() => setSent(false)}>
        <label htmlFor="name">Имя</label>
        <input id="name" name="name" required placeholder="Ваше имя" />
        <label htmlFor="phone">Телефон</label>
        <input id="phone" name="phone" type="tel" required placeholder="+7 900 000-00-00" minLength={7} maxLength={20} />
        <label htmlFor="problem">Проблема</label>
        <textarea id="problem" name="problem" required rows="3" placeholder="Опишите неисправность" />
        <button type="submit">Отправить заявку</button>
        {sent && <p className="result" role="status">Заявка заполнена. Это демонстрация формы.</p>}
      </form>
    </section>
  );
}
