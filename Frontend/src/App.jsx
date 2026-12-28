import HomePage from './Pages/HomePage'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './Pages/LoginPage'
import StudentHome from './StudentPage/StudentHome'
import TakeStudentAttendence from './Pages/TakeStudentAttendence'
import { FeeSubmitPage } from './AccountentPages/FeeSubmitPage'
import StudentFeeHistory from './AccountentPages/StudentFeeHistory'
import TeacherHomePage from './TeacherPages/TeacherHomePage'
import TeacherRegistrationPage from './TeacherPages/TeacherRegistrationPage'
import TeacherLoginPage from './Pages/TeacherLoginPage'
import { ToastContainer } from 'react-toastify'
import { UserData } from './context/User'
import { RingLoader } from "react-spinners";
import TeacherProfile from './TeacherPages/TeacherProfile'
import TeacherData from './TeacherPages/TeacherData'
import Spend from './Pages/Spend'
import SpendHistory from './Pages/SpendHistory'
import StudentDataInput from './Pages/StudentDataInput' 
import StudentDataSearch from './Pages/StudentDataSearch'
import TeacherPayment from './TeacherPages/TeacherPayment'
import { StudentData } from './context/Student'
// import StudentRegister from './TeacherPages/StudentRegister'
import StudentProfile from './StudentPage/StudentProfile'
import { BookSaleSubmit } from './TeacherPages/BookSaleSubmit'
import BookSaleHistory from './TeacherPages/BookSaleHistory'
import StudentAttendence from './StudentPage/StudentAttendence'
import StudentResult from './StudentPage/StudentResult'
import StudentFees from './StudentPage/StudentFees'
import StudentTimetable from './StudentPage/StudentTimetable'
import BookForm from './TeacherPages/BookForm'
import BookPriceHistory from './TeacherPages/BookPriceHistory'
import { SetStudentTimetable } from './TeacherPages/SetStudentTimetable'
import TeacherAttendence from './TeacherPages/TeacherAttendence'
import TeacherAttendanceHistory from './TeacherPages/TeacherAttendanceHistory'
import StudentFeeReceipt from './StudentPage/StudentFeereciept'
import StuResultSub from './TeacherPages/StuResultSub'
import StudentQuesPaper from './TeacherPages/StudentQuesPaper'
import SetStudentTest from './TeacherPages/SetStudentTest'
import StudentQuesHistory from './TeacherPages/StuQuesHistory'
import QuestionPaper from './TeacherPages/QuestionPaper'
import TeacherPaymentHistory from './TeacherPages/TeacherPaymentHistory'
import StudentTestResults from './TeacherPages/StudentTestResults'
import StudentTest from './StudentPage/StudentTest'
import SchoolPhotoUpload from './Pages/SchoolPhotoUpload'
import DemoPage from './Pages/DemoPage'
import TeacherProfileUpdateRequests from './TeacherPages/TeacherProfileUpdateRequests'
const App = () => {
  const { isAuth, loading, user } = UserData();
  const { StudentAuth, studentLoading } = StudentData();
  const staffRoute = (element, allowedRoles) => {
    if (!isAuth) return <TeacherLoginPage />;
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
      return <Navigate to="/teacher-home" replace />;
    }
    return element;
  };

  return (
    <>
      <ToastContainer />
      {loading || studentLoading ? (
        <div className="min-h-screen flex items-center justify-center">
          <RingLoader
            color="#0e12f9"
            size={70}
            speedMultiplier={2}
          />
        </div>
      ) :
        <BrowserRouter>
          <Routes>
            <Route path= "/demo" element={<DemoPage />} />
            <Route path="/" element={<HomePage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/teacher-login' element={<TeacherLoginPage />} />
            <Route path='/student-fee-submit' element={staffRoute(<FeeSubmitPage />, ['admin', 'accountent'])} />
            <Route path='/student-fee-history' element={staffRoute(<StudentFeeHistory />, ['admin', 'accountent'])} />
            <Route path='/teacher-home' element={isAuth ? <TeacherHomePage /> : <TeacherLoginPage />} />
            <Route path='/teacher-registration' element={staffRoute(<TeacherRegistrationPage />, ['admin'])} />
            <Route path='/teacher-profile' element={isAuth ? <TeacherProfile /> : <TeacherLoginPage />}/>
            <Route path='/teacher-profile-update-requests' element={staffRoute(<TeacherProfileUpdateRequests />, ['admin'])}/>
            <Route path='/teacher-data' element={staffRoute(<TeacherData />, ['admin'])}/>
            <Route path='/total-spend' element={staffRoute(<Spend/>, ['admin', 'accountent'])}/>
            <Route path='/spend-history' element={staffRoute(<SpendHistory/>, ['admin', 'accountent'])}/>
            <Route path='/student-data-input' element={staffRoute(<StudentDataInput/>, ['admin', 'accountent'])}/>
            <Route path='/student-data' element={staffRoute(<StudentDataSearch/>, ['admin', 'accountent'])}/>
            <Route path='/take-student-attendence' element={isAuth ? <TakeStudentAttendence/> : <TeacherLoginPage/>}/>
            <Route path='/teacher-payment' element={isAuth ? <TeacherPayment/> : <TeacherLoginPage/>}/>
            <Route path='/teacher-payment-history' element={isAuth ? <TeacherPaymentHistory/> : <TeacherLoginPage/>}/>
            {/* <Route path='/student-register' element={ isAuth ? <StudentRegister/> : <TeacherLoginPage/> }/> */}
            <Route path='/book-sale-data' element={staffRoute(<BookSaleSubmit/>, ['admin', 'accountent'])}/>
            <Route path='/book-sale-history' element={staffRoute(<BookSaleHistory/>, ['admin', 'accountent'])} />
            <Route path='/book-form' element={staffRoute(<BookForm/>, ['admin'])}/>
            <Route path='/book-price' element={isAuth ? <BookPriceHistory/> : <TeacherLoginPage/>}/>
            <Route path='/set-timetable' element={staffRoute(<SetStudentTimetable/>, ['admin', 'accountent'])}/>
            <Route path='/teacher-attendance' element={isAuth ? <TeacherAttendence/> : <TeacherLoginPage/>}/>
            <Route path='/teacher-attendance-history' element={isAuth ? <TeacherAttendanceHistory/> : <TeacherLoginPage/>}/>
            <Route path='/student-result-submission' element={isAuth ? <StuResultSub/> : <TeacherLoginPage/>}/>
            <Route path='/set-student-question-paper' element={isAuth ? <StudentQuesPaper/> : <TeacherLoginPage/>}/>
            <Route path='/set-student-test' element={isAuth ? <SetStudentTest/> : <TeacherLoginPage/>}/>
            <Route path='/question-history' element={isAuth ? <StudentQuesHistory/> : <TeacherLoginPage/>}/>
            <Route path='/question-paper-history' element={isAuth ? <QuestionPaper/> : <TeacherLoginPage/>}/>
            <Route path='/student-test-results' element={isAuth ? <StudentTestResults/> : <TeacherLoginPage/>}/>
            <Route path='/school-photo-upload' element={staffRoute(<SchoolPhotoUpload/>, ['admin', 'accountent'])}/>
            {/* student routes */}
            <Route path='/student-home' element={StudentAuth ? <StudentHome/> : <LoginPage/>}/>
            <Route path='/student-profile' element={StudentAuth ? <StudentProfile/> : <LoginPage/>}/>
            <Route path='/student-attendance' element={StudentAuth ? <StudentAttendence/> : <LoginPage/>}/>
            <Route path='/student-result' element={StudentAuth ? <StudentResult/> : <LoginPage/>}/>
            <Route path='/fee-submit' element={StudentAuth ? <StudentFees/> : <LoginPage/>}/>
            <Route path='/student-time-table' element={StudentAuth ? <StudentTimetable/> : <LoginPage/>}/>
            <Route path='/student-fee-receipt' element={StudentAuth ? <StudentFeeReceipt/> : <LoginPage/>}/>
            <Route path= '/student-test' element={StudentAuth ? <StudentTest/> : <LoginPage/>}/>
          </Routes>
        </BrowserRouter> 
      } 
    </>
  )
}

export default App
