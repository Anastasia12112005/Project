import { CONTENT_TYPE } from '../../../constants';
import StudentContent from '../../Page/StudentContent/StudentContent'
import ApplicantContent from '../../Page/ApplicantContent/ApplicantContent'
import GraduateContent from '../../Page/GraduateContent/GraduateContent'
import SchoolContent from '../../Page/SchoolContent/SchoolContent'

import './MainArticle.css';

const MainArticle = ({type }) => {
    return(
        <main>
           {type === CONTENT_TYPE.STUDENT &&(
                <StudentContent />
            )}
            {type === CONTENT_TYPE.APPLICANT &&(
                <ApplicantContent />
            )}
            {type === CONTENT_TYPE.SCHOOL &&(
                <SchoolContent/>
            )}
            {type === CONTENT_TYPE.GRADUATE &&(
                <GraduateContent/>
            )}
        </main>
    );
};

    export default MainArticle;