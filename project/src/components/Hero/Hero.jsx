
import Image1 from '../../images/1.jpg'; 
import Image2 from '../../images/icon.png'; 

import './Hero.css';
const Hero = () => {
    return (
        <div className='hero'>
            <img src={Image1} alt='студенты' className='hero__image' />
            <div className='hero__content'>
                <h1 className='hero__content1'>ЮЖНЫЙ ФЕДЕРАЛЬНЫЙ</h1>
                <h1 className='hero__content2'> УНИВЕРСИТЕТ</h1>
            <div className='hero__button__image'>
                <button className='hero__button' onClick={handleCardClick}>Присоединиться</button>
                <img src={Image2} alt='иконка' className='hero__image2' />
            </div>    
                
            </div>
            
        </div>
    );
};
const handleCardClick = () => {
        openRegistrationModal();
    };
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
export default Hero;