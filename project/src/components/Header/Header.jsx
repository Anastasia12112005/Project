import {Link } from 'react-router-dom';

import './Header.css'
const Header = () => {
    return(
        <header className="header">
            <nav className="header__nav">
                <ul className="header__nav-list">
                    <li className="header__nav-link">
                         <Link
                           to='/student'   
                           className="header__nav-link-item"                     
                        >
                            Студенту
                        </Link>
                    </li>
                    <li className="header__nav-link">
                         <Link
                           to='/applicant'   
                           className="header__nav-link-item"                     
                        >
                            Абитуриенту
                        </Link>
                    </li>
                    <li className="header__nav-link">
                         <Link
                           to='/School'   
                           className="header__nav-link-item"                     
                        >
                            Школьнику
                        </Link>
                    </li>
                    <li className="header__nav-link">
                         <Link
                           to='/graduate'   
                           className="header__nav-link-item"                     
                        >
                            Выпускнику
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
   
};

export default Header;