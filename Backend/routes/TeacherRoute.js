import express from "express";
import { 
    deleteTeacher, editTeacherProfile, 
    getAllTeachers, getTeacherPayment, 
    loginUser, logoutUser, MyProfile, 
    registerUser, teacherPayment, 
    TeacherProfile, StudentTestQuestion, 
    getTestQuestions, getStudentTestSubmissions, 
    getSchoolPhotos, schoolPhotoUpload, 
    deleteSchoolPhoto, getstudentAttendence, 
    studentAttendence, teacherAttendance, 
    scanTeacherAttendance, getTeacherAttendance, 
    TeacherAttendenceUpdate
} from "../controllars/TeacherControllar.js";
import { isAuth } from "../middlewares/isAuth.js";
import { 
    FeesSubmit, getAllFeesSubmit, 
    getAllSpend, totalSpend, 
    markSpendReceived, deleteFeeSubmit, 
    editStudentFeeRecord, editStudentProfile, 
    SpendHistoryEdit,
    deleteSpendRecord} from "../controllars/FeesSubmitControllars.js";

import uploadFile, { uploadQuestionPaperPdf } from "../middlewares/multer.js";
import { loginLimiter } from "../middlewares/loginRateLimit.js";
import {
    createQuestionPaper, deleteQuestionPaper, getQuestionPaperPdf, getQuestionPapers
} from "../controllars/QuestionPaperController.js";
import {
    getMyTeacherProfileUpdateRequests,
    getTeacherProfileUpdateRequests,
    reviewTeacherProfileUpdateRequest,
    submitTeacherProfileUpdateRequest
} from "../controllars/TeacherProfileUpdateController.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginLimiter, loginUser);
router.get("/logout", isAuth, logoutUser);
router.get("/me", isAuth, MyProfile);
router.post("/teacher-profile-update-requests", isAuth, submitTeacherProfileUpdateRequest);
router.get("/teacher-profile-update-requests/mine", isAuth, getMyTeacherProfileUpdateRequests);
router.get("/teacher-profile-update-requests", isAuth, requireAdmin, getTeacherProfileUpdateRequests);
router.patch("/teacher-profile-update-requests/:id", isAuth, requireAdmin, reviewTeacherProfileUpdateRequest);
router.get("/all-teachers", isAuth, getAllTeachers);
router.post("/fee-submit", isAuth, uploadFile, FeesSubmit);
router.get("/get-all-fees-submits", isAuth, getAllFeesSubmit);
router.post("/spend-record", isAuth, totalSpend);
router.get("/get-all-spend", isAuth, getAllSpend);
router.put('/spend/:id/receive', isAuth, markSpendReceived);
router.delete('/fee-submit/:id', isAuth, deleteFeeSubmit);
router.post('/student-profile-edit/:ledgerId', isAuth, editStudentProfile);
router.post('/student-fee-edit/:id', isAuth, editStudentFeeRecord);
router.post('/edit-spend-record/:id', isAuth, SpendHistoryEdit);
router.delete('/delete-spend-record/:id', isAuth, deleteSpendRecord); 
router.delete('/delete-teacher-data/:id', isAuth, deleteTeacher);
router.post('/edit-teacher-profile/:id', isAuth, editTeacherProfile);
router.post('/teacher-profile-pic-upload/:id', isAuth, uploadFile, TeacherProfile);
router.post('/teacher-payment', isAuth, teacherPayment);
router.get('/get-all-teacher-payment', isAuth, getTeacherPayment);
router.post('/test-question-upload', isAuth, StudentTestQuestion);
router.post('/question-paper-upload', isAuth, uploadQuestionPaperPdf, createQuestionPaper);
router.post('/get-all-test-questions', isAuth, getTestQuestions);
router.post('/test-submissions', isAuth, getStudentTestSubmissions);
router.post('/school-photo-upload', isAuth, uploadFile, schoolPhotoUpload); 
router.get('/get-school-photos', getSchoolPhotos);
router.delete('/delete-school-photo/:id', isAuth, deleteSchoolPhoto);
router.get('/get-student-attendance', isAuth, getstudentAttendence);
router.post('/student-attendance', isAuth, studentAttendence);
router.get('/teacher-attendance', isAuth, getTeacherAttendance);
router.post('/teacher-attendance', isAuth, teacherAttendance);
router.post('/teacher-attendance/scan', isAuth, uploadFile, scanTeacherAttendance);
router.delete('/question-paper/:id', isAuth, deleteQuestionPaper);
router.get('/question-paper/:id/pdf', isAuth, getQuestionPaperPdf);
router.get('/get-question-papers', isAuth, getQuestionPapers);
router.post('/teacher-attendance-update/:teacherId', isAuth, TeacherAttendenceUpdate);

export default router; 