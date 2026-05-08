import React from 'react';

import './ApplicantContent.css';

const ContactsPage = () => {
  const navButtons = [
    "Подать документы онлайн",
    "День открытых дверей",
    "Бакалавриат, специалитет",
    "Магистратура",
    "Правила приема",
    "Иностранным абитуриентам",
    "Калькулятор ЕГЭ",
    "Общественная приемная"
  ];

  const branches = [
    {
      city: "Ростов-на-Дону",
      address: "г. Ростов-на-Дону, ул. Пушкинская, д.148 (Зональная научная библиотека им. Ю.А. Жданова) к. 11",
      phones: ["8-800-700-33-98", "+7 (863) 2-370-370"],
      telegram: "@priem_sfedu, @spk_sfedu",
      email: "priem@sfedu.ru"
    },
    {
      city: "Таганрог",
      address: "г. Таганрог, пер. Некрасовский, 44, корпус \"Д\" (Инженерно-технологическая Академия ЮФУ) кабинет Д112.",
      phones: ["+7 (8634) 39-34-22", "+7 (8634) 361-613"],
      email: "priem-tgn@sfedu.ru"
    },
    {
      city: "Геленджик (филиал)",
      address: "г. Геленджик, ул. Заставная, 10а",
      phones: ["+7 (861)419-50-25"],
      email: "gel_f@sfedu.ru"
    },
    {
      city: "Новошахтинск (филиал)",
      address: "г. Новошахтинск, ул. 40 лет Октября, 2",
      phones: ["+7 (886) 369-23-24", "8-905-487-57-60"],
      email: "novoshahtinsk@sfedu.ru"
    }
  ];

  return (
    <div className="contacts-page-wrapper">
      <div className="container">
        <div className="nav-section">
          <div className="nav-buttons-grid">
            {navButtons.map((button, index) => (
              <button key={index} className="nav-button">
                {button}
              </button>
            ))}
          </div>
        </div>

        <div className="branches-section">
          <h2 className="section-title">Наши филиалы</h2>
          <div className="branches-grid">
            {branches.map((branch, index) => (
              <div key={index} className="branch-card">
                <h3 className="branch-title">📍 {branch.city}</h3>
                <p className="branch-address">{branch.address}</p>
                <p className="branch-phones">
                  📞 тел.: {branch.phones.join(', ')}
                </p>
                {branch.telegram && (
                  <p className="branch-telegram">
                    Telegram: {branch.telegram}
                  </p>
                )}
                <p className="branch-email">
                  📧 e-mail: {branch.email}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="schedule-section">
          <h2 className="section-title">График работы</h2>
          <div className="schedule-grid">
            <div className="schedule-card">
              <h3>📅 Рабочие дни</h3>
              <p>Понедельник - Пятница</p>
              <p className="time">с 09:00 до 16:00</p>
            </div>
            <div className="schedule-card">
              <h3>🥪 Перерыв</h3>
              <p>с 12:30 до 13:00</p>
            </div>
            <div className="schedule-card">
              <h3>🚫 Выходные</h3>
              <p>Суббота, воскресенье</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactsPage;