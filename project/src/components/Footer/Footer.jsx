import MainSection from '../Main/MainSection/MainSection';
import './Footer.css';

const Footer = () => {
    const currentDate = new Date()
    const formattedDate = currentDate.toLocaleDateString ('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'

    })
    return(
        <footer className="footer">
            <div className="footer__section">
                <h4>▷ Южный Федеральный Университет </h4>
                <p>(+7 863) 218-40-00</p>
                <p>г. Ростов-на-Дону, ул.Большая Садовая,105/42</p>
            </div>

            <div className="footer__section">
                <h4>Поступление</h4>
                <button className="footer__button">Правила приема</button>
                <button className="footer__button">Довузовская подготовка</button>
                <button className="footer__button">Олимпиады</button>
                <button className="footer__button">Статистика приема </button>
                <button className="footer__button">Калькулятор ЕГЭ</button>
            </div>

            <div className="footer__section">
                <h4>Обучение</h4>
                <button className="footer__button">Образовательные программы</button>
                <button className="footer__button">Образовательные стандарты</button>
                <button className="footer__button">Расписание занятий</button>
                <button className="footer__button">Стипендии</button>
                <button className="footer__button">Дополнительное образование</button>
            </div>

            <div className="footer__section">
                <h4>Наука</h4>
                <button className="footer__button">Организация научных исследований</button>
                <button className="footer__button">Центры коллективного пользования</button>
                <button className="footer__button">Уникальная научная установка</button>
                <button className="footer__button">Научно-исследовательская работа обучающихся</button>
                <button className="footer__button">Инновационная деятельность</button>
                <button className="footer__button">Научное оборудование</button>
            </div>

            <div className="footer__section">
                <h4>Государственная научная аттестация</h4>
                <button className="footer__button">Диссертационные советы</button>
                <button className="footer__button">Объявления о защитах</button>
                <button className="footer__button">Нормативные документы</button>
                <button className="footer__button">Информационные материалы</button>
            </div>

            <div className="footer__bottom">
                <p>Дата: {formattedDate}</p>
            </div>
        </footer>
    );
};

    export default Footer;