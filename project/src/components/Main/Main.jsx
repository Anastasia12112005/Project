import { Route,Routes } from 'react-router-dom';
import { CONTENT_TYPE } from '../../constants';
import MainSection from './MainSection/MainSection';
import MainArticle from './MainArticle/MainArticle';
import MainAside from './MainAside/MainAside';
import NotFound from '../NotFound/NotFound';


import './Main.css';

const Main = () => {
    return(
        <main className='main'>
            <div className='main__content'>
            <MainSection />
            <Routes>
                <Route path='/student' element={<MainArticle type={CONTENT_TYPE.STUDENT} />} />
                <Route path='/applicant' element={<MainArticle type={CONTENT_TYPE.APPLICANT} />} />
                <Route path='/school' element={<MainArticle type={CONTENT_TYPE.SCHOOL} />} />
                <Route path='/graduate' element={<MainArticle type={CONTENT_TYPE.GRADUATE} />} />
                <Route path='*' element={<NotFound />} />
                
            </Routes>
            <MainAside/>
            </div>
        </main>
    );
};

    export default Main;