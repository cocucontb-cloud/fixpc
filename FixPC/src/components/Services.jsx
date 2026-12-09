export const services = [
  { id: 'clean', name: 'Чистка компьютера', price: 1500, image: 'clean.svg', text: 'Удаление пыли и замена термопасты.' },
  { id: 'windows', name: 'Установка Windows', price: 1200, image: 'windows.svg', text: 'Установка системы и необходимых драйверов.' },
  { id: 'repair', name: 'Ремонт компьютера', price: 2500, image: 'repair.svg', text: 'Поиск неисправности и ремонт устройства.' }
];

export default function Services() {
  return (
    <section id="services">
      <h2>Наши услуги</h2>
      <div className="cards">
        {services.map(service => (
          <article className="card" key={service.id}>
            <img src={'/images/' + service.image} alt={service.name} />
            <div className="card-content">
              <h3>{service.name}</h3>
              <p>{service.text}</p>
              <strong>от {service.price} ₽</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
