import { useState } from 'react';
import { useNavigate } from 'react-router-dom';  
import './SchoolContent.css';

const SchoolContent = () => {
    const navigate = useNavigate();  
    const [isRegistered, setIsRegistered] = useState(false);
    const cards = [
        { id: 1, title: "Лицей", image: inquiry },
        { id: 2, title: "Колледж", image: dorm},
        { id: 3, title: "Образовательный кластер", image: advice },
        { id: 4, title: "СУНЦ ЮФО", image: scholarship },
        { id: 5, title: "Поступление", image: vacation },
        { id: 6, title: "Online вебинары", image: committe },
        { id: 7, title: "День открытых дверей", image: committe },
        { id: 8, title: "Олимпиады", image: committe },
    ];

    const openRegistrationModal = () => {
        const modal = document.createElement('div');
        modal.className = 'registration-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h2>Регистрация</h2>
                <form id="registration-form">
                    <input type="text" placeholder="Имя" required />
                    <input type="email" placeholder="Email" required />
                    <input type="password" placeholder="Пароль" required />
                    <button type="submit">Зарегистрироваться</button>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.close-btn').onclick = () => modal.remove();
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
        
        modal.querySelector('#registration-form').onsubmit = (e) => {
            e.preventDefault();
            setIsRegistered(true);           
            localStorage.setItem('registered', 'true');
            alert('Регистрация прошла успешно!');
            modal.remove();
        };
    };

    
    const handleCardClick = () => {
        if (isRegistered) {
            navigate('/404'); 
        } else {
            openRegistrationModal();
        }
    };
    return(
        <aside>
            jkbjk
        </aside>
    );
};

    export default SchoolContent;