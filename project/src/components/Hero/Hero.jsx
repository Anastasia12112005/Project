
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
                <button className='hero__button'>Присоединиться</button>
                <img src={Image2} alt='иконка' className='hero__image2' />
            </div>    
                
            </div>
            
        </div>
    );
};

export default Hero;