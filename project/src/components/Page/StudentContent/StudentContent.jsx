import { useState } from 'react';
import { useNavigate } from 'react-router-dom';  
import inquiry from '../../../images/inquiry.png'
import dorm from '../../../images/dorm.png'
import advice from '../../../images/advice.png'
import scholarship from '../../../images/scholarship.png'
import vacation from '../../../images/vacation.png'
import committe from '../../../images/committe.png'

import college from '../../../images/college.png'
import CY from '../../../images/CY.png'
import educlast from '../../../images/educlast.png'
import join from '../../../images/join.png'
import licey from '../../../images/licey.png'
import olymp from '../../../images/olymp.png'
import onlineweb from '../../../images/onlineweb.png'
import widedoors from '../../../images/widedoors.png'

import './StudentContent.css';

const StudentContent = () => {
    const navigate = useNavigate();  
    const [isRegistered, setIsRegistered] = useState(false);
    const cards = [
        { id: 1, title: "Расписание занятий", image: inquiry },
        { id: 2, title: "Общежитие", image: dorm},
        { id: 3, title: "Стипендии", image: advice },
        { id: 4, title: "Совет обучающихся", image: scholarship },
        { id: 5, title: "Зимний и летний отдых", image: vacation },
        { id: 6, title: "Студпрофком", image: committe },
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

    return (
        <div className="student-content">
            <div className="cards-grid">
                {cards.map((card) => (
                    <div 
                        key={card.id} 
                        className="card-button"
                        onClick={handleCardClick}
                    >
                        <div className="card-image-wrapper">
                            <img 
                                src={card.image} 
                                alt={card.title}
                                className="card-image"
                            />
                        </div>
                        <div className="card-title">
                            <h3>{card.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentContent;