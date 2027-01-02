import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useContext } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";

const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isAuth, setisAuth] = useState(false);
    const [teacherList, setTeacherList] = useState([]);
    const [FeesSubmitList, setFeeSubmitList] = useState([]);
    const [selected, setSelected] = useState(null);
    const [editing, setEditing] = useState([]);
    const [results, setResults] = useState([]);
    const [spendlist, setSpendList] = useState([]);
    const [bookSale, setBookSale] = useState([]);
    const [bookPrice, setBookPrice] = useState([]);
    const [teacherPaymentList, setTeacherPaymentList] = useState([]);
    const [questionList, setQuestionList] = useState([]);
    const [schoolPhotos, setSchoolPhotos] = useState([]);
    const [students, setStudents] = useState([]);
    const [teacherAttendanceRecords, setTeacherAttendanceRecords] = useState([]);
    const [teacherAttendanceLoading, setTeacherAttendanceLoading] = useState(false);
    const [submissions, setSubmissions] = useState([]);
    
    // axios.defaults.withCredentials = true;
    async function registerTeacher(name, email, password, mobileNo, role, setForm) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/register", { name, email, password, mobileNo, role });
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                setForm([])
            } else {
                toast.error(data.message);
                setLoading(false);
                // setisAuth(false);
            }
        } catch (error) {
            // console.log(error);
            setLoading(false);
        }
    }

    async function loginTeacher(emailOrMobile, password, navigate) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/login", { emailOrMobile, password });
            if (data.success) {
                toast.success(data.message);
                setUser(data.user);
                setisAuth(true);
                setLoading(false);
                navigate('/teacher-home');
            } else {
                toast.error(data.message);
                setLoading(false);
                setisAuth(false);
            }
        } catch (error) {
            // console.log(error);
            //  toast.error(error.response?.data?.message || 'Unable to sign in. Please try again.');
            const data = error.response?.data;
           if (data?.retryAfterSeconds) {
         const minutes = data.retryAfterMinutes;
          toast.error(`Try again after ${minutes} minutes.`);
           }
            setisAuth(false);
            setLoading(false);
        }
    }

    async function fetchUser() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/me");
            setUser(data);
            setisAuth(true);
            setLoading(false)
        } catch (error) {
            // console.log(error);
            setisAuth(false);
            setLoading(false);
        }
    }

    async function logoutTeacher(navigate) {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/logout");
            toast.success(data.message);
            setisAuth(false);
            setLoading(false);
            setUser([]);
            navigate('/teacher-login');
        } catch (error) {
            // console.log(error);
            setLoading(false);
            setisAuth(false);
        }
    }

    async function getAllTeachers() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/all-teachers");
            setTeacherList(data);
            setLoading(false);
            // setisAuth(true);
        } catch (error) {
            // console.log(error);
            // setisAuth(false);
            setLoading(false);
        }
    }

    async function FeesSubmit(formData, setImagePreview) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/fee-submit", formData);
            if (data.success) {
                toast.success(data.message);
                await getAllFeesSubmit();
                setImagePreview(null);
                setLoading(false)
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    async function getAllFeesSubmit() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/get-all-fees-submits");
            setFeeSubmitList(data);
            setLoading(false);
        } catch (error) {
            // console.log(error);
            setLoading(false);
        }
    }

    async function spendForm(name, date, totalReceived, paymentMethod, setName, setTotal, setDate) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/spend-record", { name, date, totalReceived, paymentMethod });
            if (data.success) {
                toast.success(data.message);
                await spendRecord();
                setName('');
                setTotal();
                setDate(new Date().toISOString().slice(0, 10));
                setLoading(false);
            } else {
                toast.success(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error);
            setLoading(false);
        }
    }

    async function StudentDataInput(admissionNumber, admissionYear, studentName, studentClass, dateofBirth, mobileNo, additionalMobileNo, fatherName, motherName, aadhar, aapar, address, transport, monthDetails) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/student-data/create-student-account", { admissionNumber, admissionYear, studentName, studentClass, ...(dateofBirth ? { dateofBirth } : {}), mobileNo, additionalMobileNo, fatherName, motherName, aadhar, aapar, address, transport, monthDetails });
            if (!data.success) {
                toast.error(data.message || "Failed to save student");
                return false;
            }
            toast.success(`${data.message}. Ledger ID: ${data.student.ledgerId}. Admission number: ${data.student.admissionNumber}`);
            await getAllStudents();
            return data.student;
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to save student");
            return false;
        } finally {
            setLoading(false);
        }
    }

    async function SaveEdit(ledgerId, year, month, backDues, paid) {
        setLoading(true);
        try {
            const payload = { year, month, backdues: Number(backDues || 0), paid: Number(paid || 0) };
            const { data } = await axios.post(`/api/student/fee/fees-update/${encodeURIComponent(ledgerId)}`, payload);
            if (data?.success) {
                toast.success(data.message || 'Saved');
                setLoading(false);
                setSelected(data.student || null)
                return data;
            } else {
                toast.error(data?.message || 'Save failed');
                setLoading(false);
                return data;
            }
        } catch (error) {
            // console.log(error?.message || error);
            toast.error('Failed to save');
            setLoading(false);
            // throw error;
        }
    }

    async function getStudentCount() {
        try {
            const { data } = await axios.get('/api/student/fee/get-total-students');
            return data?.count || 0;
        } catch (err) {
            // console.error('Failed to fetch student count', err);
            return 0;
        }
    }

    async function getAllStudents() {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/student/fee/get-all-student-accounts');
            setResults(data.students);
            setLoading(false);
        } catch (err) {
            // console.error('Failed to fetch all students', err);
            setLoading(false);
        }
    }

    async function searchStudents(ledgerId, name) {
        const params = {};
        if (ledgerId) params.ledgerId = ledgerId;
        if (name) params.name = name;

        try {
            const { data } = await axios.get('/api/student/fee/search-student-account', { params });
            if (!Array.isArray(data?.students)) {
                throw new Error('Invalid student search response');
            }
            setResults(data.students);
            return data.students;
        } catch (error) {
            // toast.error(error.response?.data?.message || 'Failed to search students');
            console.error('Failed to search students', error);
            throw error;
        }
    }

    async function loadStudentByLedger(ledgerId) {
        try {
            const { data } = await axios.get(
                `/api/student/fee/student/${encodeURIComponent(ledgerId)}`
            );
            const student = data?.student || null;
            setSelected(student);
            setEditing([]);
            return student;
        } catch (error) {
            // toast.error(error.response?.data?.message || 'Failed to load student');
            console.error('Failed to load student', error);
            throw error;
        }
    }

    async function deleteStudentFee(ledgerId) {
        setLoading(true);
        try {
            const { data } = await axios.delete(`/api/user/fee-submit/${ledgerId}`);
            if (data.success) {
                await getAllFeesSubmit();
                toast.success(data.message);
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    async function studentEditDetail(ledgerId, studentName, studentClass, mobileNo, fatherName, motherName, aadhar, address, transport) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/student/fee/student-profile-edit/${ledgerId}`, { studentName, studentClass, mobileNo, fatherName, motherName, aadhar, address, transport });
            if (data?.success) {
                toast.success(data.message);
                setSelected((current) => current?.ledgerId === ledgerId
                    ? { ...current, studentName, studentClass, mobileNo, fatherName, motherName, aadhar, address, transport }
                    : current);
                await getAllStudents();
                return true;
            } else {
                toast.error(data?.message || 'Failed to update student details');
                return false;
            }
        } catch (error) {
            // toast.error(error.response?.data?.message || 'Failed to update student details');
            console.error('Failed to update student details', error);
            return false;
        } finally {
            setLoading(false);
        }
    }

    async function editFeeDetails(id, studentName, studentClass, date) {
        setLoading(true);

        try {
            const { data } = await axios.post(`/api/user/student-fee-edit/${id}`, { studentName, studentClass, date });
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                getAllFeesSubmit();
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error);
            setLoading(false);
        }
    }

    async function spendRecord() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/get-all-spend");
            setSpendList(data.reverse());
            setLoading(false)
        } catch (error) {
            // console.log(error);
            setLoading(false);
        }
    }

    async function editSpendRecord(id, name, date, totalReceived, paymentMethod) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/user/edit-spend-record/${id}`, { name, date, totalReceived, paymentMethod });
            if (data.success) {
                await spendRecord();
                toast.success(data.message);
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false)
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    async function deleteSpendRecord(id) {
        setLoading(true);
        try {
            const { data } = await axios.delete(`/api/user/delete-spend-record/${id}`);
            if (data.success) {
                await spendRecord();
                toast.success(data.message);
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    async function deleteTeacher(id) {
        setLoading(true);
        try {
            const { data } = await axios.delete(`/api/user/delete-teacher-data/${id}`);
            if (data.success) {
                toast.success(data.message);
                await getAllTeachers();
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            // console.log(error);
        }
    }

    async function editTeacherProfile(id, name, email, mobileNo, role, password) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/user/edit-teacher-profile/${id}`, { name, email, mobileNo, role, password });
            if (data.success) {
                toast.success(data.message);
                await getAllTeachers();
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    async function TeacherImage(id, formData) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/user/teacher-profile-pic-upload/${id}`, formData);
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                await fetchUser();
            } else {
                setLoading(false);
                toast.error(data.message);
            }
        } catch (error) {
            // console.log(error.message);
            setLoading(false);
        }
    }

    const submitTeacherProfileUpdateRequest = useCallback(async (updates) => {
        try {
            const { data } = await axios.post("/api/user/teacher-profile-update-requests", updates);
            toast.success(data.message);
            return data.request;
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to send profile update request");
            return null;
        }
    }, []);

    const getMyTeacherProfileUpdateRequests = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/user/teacher-profile-update-requests/mine");
            return data;
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load your profile update requests");
            return [];
        }
    }, []);

    const refreshUser = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/user/me");
            setUser(data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to refresh your profile");
        }
    }, []);

    const getTeacherProfileUpdateRequests = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/user/teacher-profile-update-requests");
            return data;
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load profile update requests");
            return [];
        }
    }, []);

    const reviewTeacherProfileUpdateRequest = useCallback(async (id, decision) => {
        try {
            const { data } = await axios.patch(`/api/user/teacher-profile-update-requests/${id}`, { decision });
            toast.success(data.message);
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to review profile update request");
            return false;
        }
    }, []);

    async function StudentAccountDelete(id) {
        setLoading(true);
        try {
            const { data } = await axios.delete(`/api/student/fee/delete-student/${id}`);
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                await getAllStudents();
                setSelected(null);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            toast.error(error.message);
        }
    }

    async function BookSaleData(ledgerId, studentName, studentClass, totalamount, submitAmount, dues, date, paymentMethod) {
        console.log(ledgerId, studentName, studentClass, totalamount, submitAmount, dues, date, paymentMethod);
        setLoading(true);
        try {
            const { data } = await axios.post("/api/student/fee/book-sale-data", { ledgerId, studentName, studentClass, totalamount, submitAmount, dues, date, paymentMethod });
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                setBookSale(data);
                // await allbookdata();
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
            console.log(error.message);
        }
    }

    async function allbookdata() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/student/fee/all-book-sale-data");
            setBookSale(data);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    }

    async function editBookData(id, ledgerId, studentName, studentClass, paymentMethod, totalamount, submitAmount, dues) {
        setLoading(true);
        console.log(id, ledgerId, studentName, studentClass, paymentMethod, totalamount, submitAmount, dues);
        try {
            const { data } = await axios.post(`/api/student/fee/book/data/update/${id}`, { ledgerId, studentName, studentClass, paymentMethod, totalamount, submitAmount, dues });
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                await allbookdata();
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    }

    async function Deletebookdata(id) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/student/fee/book/data/delete/${id}`);
            if (data.success) {
                toast.success(data.message);
                setLoading(false);
                await allbookdata();
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    }

    async function BookPriceForm(studentClass, Totalbooks, totalprice, diary, discount, BookQuantity) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/student-data/student/book-sale-form", { studentClass, Totalbooks, totalprice, diary, discount, BookQuantity });
            if (data.success) {
                toast.success(data.message);
                await getallbookprice();
                setLoading(false);
            } else {
                toast.error(data.message);
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    }

    async function getallbookprice() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/student-data/student/get-all-book-price");
            setBookPrice(data.bookPrice)
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    }

    async function editBookPrice(id, studentClass, totalprice, diary, discount, BookQuantity) {
        setLoading(true);
        try {
            const { data } = await axios.post(`/api/student-data/student/book-price-edit/${id}`, { studentClass, totalprice, diary, discount, BookQuantity });
            if (data.success) {
                toast.success(data.message);
                setLoading(false)
                await getallbookprice();
            } else {
                setLoading(false);
            }
        } catch (error) {
            setLoading(false);
        }
    }

    async function deleteBookPrice(id) {
        setLoading(true);
        try {
            const { data } = await axios.delete(`/api/student-data/student/delete-book-price/${id}`);
            if (data.success) {
                await getallbookprice();
                setLoading(false);
                toast.success(data.message);
            }
        } catch (error) {
            setLoading(false);
        }
    }

    async function getTeacherPaymentList() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/get-all-teacher-payment");
            if (!Array.isArray(data)) {
                throw new Error("Unexpected teacher payment response");
            }
            setTeacherPaymentList(data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load teacher payments");
        } finally {
            setLoading(false);
        }
    }

    async function TeacherPayment(paymentDetails) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/teacher-payment", paymentDetails);
            if (data.success) {
                toast.success(data.message);
                await getTeacherPaymentList();
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Error occurred while processing payment");
            return false;
        } finally {
            setLoading(false);
        }
    }

    async function studentTestQuestion(className, subject, questions) {
        setLoading(true);
        try {
            const { data } = await axios.post("/api/user/test-question-upload", { className, subject, questions });
            if (data.success) {
                toast.success(data.message);
                setQuestionList(data.question); // fixed: "question" not "questions"
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Error occurred while submitting test questions");
        } finally {
            setLoading(false);
        }
    }

    async function getallquestions(className, subject) {
        setLoading(true);
        console.log(className, subject);
        
        try {
            const { data } = await axios.post("/api/user/get-all-test-questions", {className,  subject});
            if (data.success) {
                setQuestionList(data.testQuestion);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
        } finally{
            setLoading(false);
        }
    }

    async function getStudentTestSubmissions(studentClass, subject) {
        setLoading(true);
        try {
            const { data } = await axios.post('/api/user/test-submissions', { studentClass, subject });
            setSubmissions(data.submissions);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to load test submissions');
        } finally {
            setLoading(false);
        }
    } 

    async function PhotoUpload(formData){
        setLoading(true);
        console.log("Uploading photos with formData:", formData);
        try{
            const { data } = await axios.post("/api/user/school-photo-upload", formData);
            if(data.success){
                toast.success(data.message);
                setSchoolPhotos(data.photos);
                await getSchoolPhotos();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Error occurred while uploading photos");
        } finally {
            setLoading(false);
        }
    }

    async function getSchoolPhotos() {
        setLoading(true);
        try {
            const { data } = await axios.get("/api/user/get-school-photos");
            if (data.success) {
                setSchoolPhotos(data.photos);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            // toast.error("Error occurred while fetching school photos");
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    async function deleteSchoolPhoto(id) {
        setLoading(true);
        console.log(id);
        try{
            const { data } = await axios.delete(`/api/user/delete-school-photo/${id}`);
            if(data.success){
                toast.success(data.message);
                await getSchoolPhotos();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    async function getStudentAttendence(className){
        
        setLoading(true);
        try {
            const { data } = await axios.get('/api/user/get-student-attendance', { params: { className } });
            setStudents(data.students || []);
        } catch (error) {
            toast.error(error.response?.data?.message);
        } finally {
            setLoading(false);
        }
    }

    async function submitTeacherAttendance(attendanceData) {
        setLoading(true);
        try {
            const requests = attendanceData.map(async (item) => {
                try {
                    return await axios.post('/api/user/teacher-attendance', {
                        teacherId: item.teacherId,
                        date: item.date,
                        status: item.status,
                    });
                } catch (error) {
                    const message = error.response?.data?.message || error.message || 'Request failed';
                    throw new Error(`${item.teacherName || item.teacherId}: ${message}`);
                }
            });

            const responses = await Promise.all(requests);
            const firstResponse = responses[0]?.data;
            toast.success(firstResponse?.message || 'Teacher attendance submitted successfully');
            return responses;
        } catch (error) {
            const message = error.message || 'Failed to submit teacher attendance';
            toast.error(message);
            return null;
        } finally {
            setLoading(false);
        }
    }

    async function getTeacherAttendance(date = "") {
        setTeacherAttendanceLoading(true);
        try {
            const { data } = await axios.get('/api/user/teacher-attendance', {
                params: date ? { date } : {},
            });
            const records = data.teacherAttendance || [];
            setTeacherAttendanceRecords(records);
            return records;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to load teacher attendance');
            setTeacherAttendanceRecords([]);
            return [];
        } finally {
            setTeacherAttendanceLoading(false);
        }
    }

    async function scanTeacherAttendance(date, selfieFile) {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('date', date);
            if (selfieFile) formData.append('file', selfieFile);
            const { data } = await axios.post('/api/user/teacher-attendance/scan', formData);
            return data;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Unable to mark attendance');
            throw error;
        } finally {
            setLoading(false);
        }
    }

    async function QuestionPaperSubmit(formData){
        setLoading(true);
        try{
            const { data } = await axios.post("/api/user/question-paper-upload", formData);
            if(data.success){
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error){
            toast.error("Error occurred while uploading question paper");
        } finally {
            setLoading(false);
        }
    }

    async function getQuestionPapers(academicYear, examTerm) {
        const { data } = await axios.get("/api/user/get-question-papers", {
            params: { academicYear, examTerm },
        });
        return data;
    }

    async function deleteQuestionPaper(paperId) {
        const { data } = await axios.delete(`/api/user/question-paper/${paperId}`);
        return data;
    }

    function getQuestionPaperPdfUrl(paperId) {
        return `/api/user/question-paper/${paperId}/pdf`;
    }

    async function TeacherAttendenceUpdate(teacherId, date, status) {
        setLoading(true);
       try {
        const { data } = await axios.post(`/api/user/teacher-attendance-update/${teacherId}`, {date, status});
        if(data.success){
            toast.success(data.message);
            await getTeacherAttendance(date);
        } else {
            toast.error(data.message);
        }
       } catch (error) {
        console.log(error);
       } finally {
        setLoading(false);
       }
    }
    // console.log("schoolPhotos", schoolPhotos);
    useEffect(() => {
        fetchUser();
        getAllTeachers();
        getAllFeesSubmit();
        getAllStudents();
        spendRecord();
        allbookdata();
        getallbookprice();
        getSchoolPhotos();
        getTeacherPaymentList();
    }, []);

    return <UserContext.Provider value={{
        loginTeacher,
        user,
        isAuth,
        logoutTeacher,
        loading,
        registerTeacher,
        teacherList,
        getAllTeachers,
        TeacherPayment,
        teacherPaymentList,
        // getTeacherPaymentList,
        FeesSubmit,
        FeesSubmitList,
        getAllFeesSubmit,
        spendForm,
        StudentDataInput,
        selected,
        setSelected,
        setEditing,
        editing,
        SaveEdit,
        getStudentCount,
        searchStudents,
        loadStudentByLedger,
        results,
        setResults,
        deleteStudentFee,
        editFeeDetails,
        studentEditDetail,
        spendlist,
        editSpendRecord,
        setSpendList,
        spendRecord,
        deleteSpendRecord,
        deleteTeacher,
        editTeacherProfile,
        TeacherImage,
        submitTeacherProfileUpdateRequest,
        getMyTeacherProfileUpdateRequests,
        refreshUser,
        getTeacherProfileUpdateRequests,
        reviewTeacherProfileUpdateRequest,
        StudentAccountDelete,
        bookSale,
        BookSaleData,
        editBookData,
        Deletebookdata,
        BookPriceForm,
        editBookPrice,
        deleteBookPrice,
        bookPrice,
        studentTestQuestion,
        QuestionPaperSubmit,
        getQuestionPapers,
        deleteQuestionPaper,
        getQuestionPaperPdfUrl,
        getallquestions,
        getStudentTestSubmissions,
        questionList,
        schoolPhotos,
        PhotoUpload,
        deleteSchoolPhoto,
        getStudentAttendence,
        students,
        setStudents,
        submitTeacherAttendance,
        scanTeacherAttendance,
        getTeacherAttendance,
        teacherAttendanceRecords,
        teacherAttendanceLoading,
        submissions,
        TeacherAttendenceUpdate
    }}>{children}</UserContext.Provider>;
}

export const UserData = () => useContext(UserContext);