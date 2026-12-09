export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="logo" href="#home">Fix<span>PC</span></a>
        <nav>
          <a href="#services">Услуги</a>
          <a href="#calculator">Цены</a>
          <a href="#portfolio">Работы</a>
          <a href="#contact">Контакты</a>
        </nav>
        <a className="button small" href="#contact">Оставить заявку</a>
      </div>
    </header>
  );
}
