import { useState } from "react";
import {
  BookOpen,
  Users,
  FileText,
  Calendar,
  Video,
  Upload,
  Check,
  X,
  Eye,
  Edit,
  ChevronDown,
  GraduationCap,
  ClipboardList,
  Plus,
  Download,
  UserCheck,
  Save,
} from "lucide-react";
import { sanitizeUrl } from "../utils/security";

// Mock data for teacher's classes
const teacherClassesData = [
  {
    id: 2,
    code: "SWM501.21",
    name: "Quản trị dự án phần mềm nâng cao",
    room: "Mazda #204",
    schedule: "Thứ 7, 13:30-16:30",
    semester: "Học kỳ Fall 2025",
    students: 42,
    isOnline: true,
    meetingUrl: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: 1,
    code: "MLR501.22",
    name: "Phương pháp học tập và nghiên cứu khoa học",
    room: "Mazda #204",
    schedule: "Chủ nhật, 09:00-12:00",
    semester: "Học kỳ Fall 2025",
    students: 45,
    isOnline: false,
    meetingUrl: "",
  },
];

// Mock student data
const studentsData = [
  {
    id: 1,
    studentId: "SE160001",
    name: "Phạm Mạnh Dũng",
    email: "dungpm@fpt.edu.vn",
    classId: 2,
  },
  {
    id: 2,
    studentId: "SE160002",
    name: "Nguyễn Văn An",
    email: "annv@fpt.edu.vn",
    classId: 2,
  },
  {
    id: 3,
    studentId: "SE160003",
    name: "Trần Thị Bình",
    email: "binhtt@fpt.edu.vn",
    classId: 2,
  },
  {
    id: 4,
    studentId: "SE160004",
    name: "Lê Hoàng Cường",
    email: "cuonglh@fpt.edu.vn",
    classId: 2,
  },
];

// Mock assignments data for teacher
const teacherAssignmentsData = [
  {
    id: 1,
    classId: 2,
    title: "Bài tập 1: Lập kế hoạch dự án",
    description:
      "Thực hiện lập kế hoạch cho một dự án phần mềm theo phương pháp Agile. Bao gồm: Product Backlog, Sprint Planning, và ước lượng thời gian cho từng Sprint.",
    dueDate: "30/10/2025",
    points: 100,
    submissions: 28,
    totalStudents: 42,
  },
  {
    id: 2,
    classId: 2,
    title: "Bài tập 2: Phân tích rủi ro dự án",
    description:
      "Xác định và phân tích các rủi ro có thể xảy ra trong quá trình thực hiện dự án phần mềm. Đề xuất các biện pháp phòng tránh và giải quyết rủi ro.",
    dueDate: "10/11/2025",
    points: 100,
    submissions: 35,
    totalStudents: 42,
  },
];

// Mock submissions data
const submissionsData = [
  {
    id: 1,
    assignmentId: 2,
    studentId: 1,
    studentName: "Phạm Mạnh Dũng",
    studentCode: "SE160001",
    submittedDate: "09/11/2025",
    fileName: "BT2_PhamManhDung.pdf",
    score: 85,
    graded: true,
    feedback: "Bài làm tốt, phân tích rủi ro đầy đủ và chi tiết.",
  },
  {
    id: 2,
    assignmentId: 2,
    studentId: 2,
    studentName: "Nguyễn Văn An",
    studentCode: "SE160002",
    submittedDate: "10/11/2025",
    fileName: "BT2_NguyenVanAn.pdf",
    score: null,
    graded: false,
    feedback: "",
  },
  {
    id: 3,
    assignmentId: 2,
    studentId: 3,
    studentName: "Trần Thị Bình",
    studentCode: "SE160003",
    submittedDate: "08/11/2025",
    fileName: "BT2_TranThiBinh.pdf",
    score: 92,
    graded: true,
    feedback: "Xuất sắc! Phân tích sâu và đề xuất giải pháp hợp lý.",
  },
];

// Mock class sessions data
const classSessionsData = [
  {
    id: 1,
    classId: 2,
    date: "02/11/2025",
    sessionNumber: 1,
  },
  {
    id: 2,
    classId: 2,
    date: "09/11/2025",
    sessionNumber: 2,
  },
  {
    id: 3,
    classId: 2,
    date: "16/11/2025",
    sessionNumber: 3,
  },
];

// Mock attendance data
const attendanceData = [
  {
    id: 1,
    sessionId: 1,
    studentId: 1,
    status: "present" as const,
    reason: "",
  },
  {
    id: 2,
    sessionId: 1,
    studentId: 2,
    status: "present" as const,
    reason: "",
  },
  {
    id: 3,
    sessionId: 1,
    studentId: 3,
    status: "absent" as const,
    reason: "Ốm",
  },
  {
    id: 4,
    sessionId: 1,
    studentId: 4,
    status: "present" as const,
    reason: "",
  },
  {
    id: 5,
    sessionId: 2,
    studentId: 1,
    status: "present" as const,
    reason: "",
  },
  {
    id: 6,
    sessionId: 2,
    studentId: 2,
    status: "present" as const,
    reason: "",
  },
  {
    id: 7,
    sessionId: 2,
    studentId: 3,
    status: "present" as const,
    reason: "",
  },
  {
    id: 8,
    sessionId: 2,
    studentId: 4,
    status: "present" as const,
    reason: "",
  },
];

type Tab = "overview" | "students" | "assignments" | "materials" | "attendance";

type AttendanceStatus = "present" | "absent" | null;

interface GradeModalProps {
  submission: typeof submissionsData[0];
  onClose: () => void;
  onSave: (submissionId: number, score: number, feedback: string) => void;
}

function GradeModal({ submission, onClose, onSave }: GradeModalProps) {
  const [score, setScore] = useState(submission.score?.toString() || "");
  const [feedback, setFeedback] = useState(submission.feedback || "");

  const handleSave = () => {
    const numScore = parseInt(score);
    if (numScore >= 0 && numScore <= 100) {
      onSave(submission.id, numScore, feedback);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#101828]">Chấm điểm bài nộp</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[14px] text-[#6a7282] mb-1">Sinh viên</p>
            <p className="text-[#101828]">
              {submission.studentName} ({submission.studentCode})
            </p>
          </div>

          <div>
            <p className="text-[14px] text-[#6a7282] mb-1">Tệp nộp</p>
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <FileText className="w-4 h-4 text-gray-600" />
              <span className="text-[14px]">{submission.fileName}</span>
              <button className="ml-auto text-[#155dfc] hover:underline text-[14px]">
                Tải xuống
              </button>
            </div>
          </div>

          <div>
            <p className="text-[14px] text-[#6a7282] mb-1">Ngày nộp</p>
            <p className="text-[#101828]">{submission.submittedDate}</p>
          </div>

          <div>
            <label className="text-[14px] text-[#6a7282] mb-1 block">
              Điểm (0-100)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155dfc]"
              placeholder="Nhập điểm"
            />
          </div>

          <div>
            <label className="text-[14px] text-[#6a7282] mb-1 block">
              Nhận xét
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155dfc] min-h-[100px]"
              placeholder="Nhập nhận xét cho sinh viên..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              className="flex-1 bg-[#155dfc] text-white px-4 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors"
            >
              Lưu điểm
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Hủy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeacherPage() {
  const [selectedClass, setSelectedClass] = useState(teacherClassesData[0]);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [expandedAssignment, setExpandedAssignment] = useState<number | null>(
    null
  );
  const [gradingSubmission, setGradingSubmission] = useState<
    typeof submissionsData[0] | null
  >(null);
  const [submissions, setSubmissions] = useState(submissionsData);
  const [attendance, setAttendance] = useState(attendanceData);
  const [selectedSession, setSelectedSession] = useState<number | null>(null);
  const [attendanceChanges, setAttendanceChanges] = useState<
    Record<number, AttendanceStatus>
  >({});
  const [reasonChanges, setReasonChanges] = useState<Record<number, string>>(
    {}
  );

  const classStudents = studentsData.filter(
    (s) => s.classId === selectedClass.id
  );
  const classAssignments = teacherAssignmentsData.filter(
    (a) => a.classId === selectedClass.id
  );
  const classSessions = classSessionsData.filter(
    (s) => s.classId === selectedClass.id
  );

  const handleSaveGrade = (
    submissionId: number,
    score: number,
    feedback: string
  ) => {
    setSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === submissionId
          ? { ...sub, score, feedback, graded: true }
          : sub
      )
    );
  };

  const handleAttendanceChange = (
    studentId: number,
    status: AttendanceStatus
  ) => {
    setAttendanceChanges((prev) => ({
      ...prev,
      [studentId]: status,
    }));
    // Clear reason if marking as present
    if (status === "present") {
      setReasonChanges((prev) => ({
        ...prev,
        [studentId]: "",
      }));
    }
  };

  const handleReasonChange = (studentId: number, reason: string) => {
    setReasonChanges((prev) => ({
      ...prev,
      [studentId]: reason,
    }));
  };

  const handleSaveAttendance = () => {
    if (!selectedSession) return;

    setAttendance((prev) => {
      const updated = [...prev];
      Object.entries(attendanceChanges).forEach(([studentId, status]) => {
        const existingIndex = updated.findIndex(
          (a) =>
            a.sessionId === selectedSession &&
            a.studentId === parseInt(studentId)
        );

        const reason = reasonChanges[parseInt(studentId)] || "";

        if (existingIndex !== -1) {
          if (status === null) {
            updated.splice(existingIndex, 1);
          } else {
            updated[existingIndex] = { 
              ...updated[existingIndex], 
              status,
              reason: status === "absent" ? reason : ""
            };
          }
        } else if (status !== null) {
          updated.push({
            id: Math.max(...updated.map((a) => a.id)) + 1,
            sessionId: selectedSession,
            studentId: parseInt(studentId),
            status,
            reason: status === "absent" ? reason : ""
          });
        }
      });
      return updated;
    });

    setAttendanceChanges({});
    setReasonChanges({});
    alert("Điểm danh đã được lưu thành công!");
  };

  const getStudentAttendance = (studentId: number, sessionId: number) => {
    if (attendanceChanges[studentId] !== undefined) {
      return attendanceChanges[studentId];
    }
    const record = attendance.find(
      (a) => a.studentId === studentId && a.sessionId === sessionId
    );
    return record ? record.status : null;
  };

  const getStudentReason = (studentId: number, sessionId: number) => {
    if (reasonChanges[studentId] !== undefined) {
      return reasonChanges[studentId];
    }
    const record = attendance.find(
      (a) => a.studentId === studentId && a.sessionId === sessionId
    );
    return record?.reason || "";
  };

  const getStudentAttendanceRate = (studentId: number) => {
    const studentAttendance = attendance.filter(
      (a) => a.studentId === studentId && a.status === "present"
    );
    const totalSessions = classSessions.length;
    if (totalSessions === 0) return 0;
    return Math.round((studentAttendance.length / totalSessions) * 100);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-[#101828] mb-1">Cổng Giảng Viên</h1>
              <p className="text-[#6a7282]">Giảng viên: gv.tructt</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-[#155dfc] text-white px-4 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors">
                <Plus className="w-4 h-4" />
                Tạo bài tập mới
              </button>
            </div>
          </div>

          {/* Class Selector */}
          <div className="flex gap-2 overflow-x-auto">
            {teacherClassesData.map((classItem) => (
              <button
                key={classItem.id}
                onClick={() => setSelectedClass(classItem)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedClass.id === classItem.id
                    ? "bg-[#155dfc] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {classItem.code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Class Info Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg">
                  {selectedClass.code}
                </div>
                <div
                  className={`px-3 py-1 rounded-lg ${
                    selectedClass.isOnline
                      ? "bg-purple-100 text-purple-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {selectedClass.isOnline ? "Trực tuyến" : "Trực tiếp"}
                </div>
              </div>
              <h2 className="text-[#101828] mb-2">{selectedClass.name}</h2>
              <div className="flex flex-wrap gap-4 text-[14px] text-[#6a7282]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedClass.schedule}</span>
                </div>
                {!selectedClass.isOnline && (
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Phòng: {selectedClass.room}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{selectedClass.students} sinh viên</span>
                </div>
              </div>
            </div>
            {selectedClass.isOnline && selectedClass.meetingUrl && (
              <a
                href={sanitizeUrl(selectedClass.meetingUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#155dfc] text-white px-4 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Vào lớp học</span>
              </a>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === "overview"
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Tổng quan
              </button>
              <button
                onClick={() => setActiveTab("students")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === "students"
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Danh sách sinh viên
              </button>
              <button
                onClick={() => setActiveTab("assignments")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === "assignments"
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Bài tập
              </button>
              <button
                onClick={() => setActiveTab("materials")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === "materials"
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Tài liệu
              </button>
              <button
                onClick={() => setActiveTab("attendance")}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === "attendance"
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                Điểm danh
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-[14px] text-[#6a7282]">
                          Tổng sinh viên
                        </p>
                        <p className="text-[24px] text-[#101828]">
                          {selectedClass.students}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-3 rounded-lg">
                        <ClipboardList className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-[14px] text-[#6a7282]">
                          Bài tập đã giao
                        </p>
                        <p className="text-[24px] text-[#101828]">
                          {classAssignments.length}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-100 p-3 rounded-lg">
                        <FileText className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-[14px] text-[#6a7282]">
                          Chờ chấm điểm
                        </p>
                        <p className="text-[24px] text-[#101828]">
                          {submissions.filter((s) => !s.graded).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-[#101828] mb-4">Bài tập gần đây</h3>
                  <div className="space-y-3">
                    {classAssignments.map((assignment) => (
                      <div
                        key={assignment.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-[#101828] mb-1">
                              {assignment.title}
                            </h4>
                            <p className="text-[14px] text-[#6a7282] mb-2">
                              Hạn nộp: {assignment.dueDate}
                            </p>
                            <div className="flex items-center gap-4 text-[14px]">
                              <span className="text-[#6a7282]">
                                Đã nộp: {assignment.submissions}/
                                {assignment.totalStudents}
                              </span>
                              <div className="flex-1 max-w-xs">
                                <div className="bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-[#155dfc] h-2 rounded-full"
                                    style={{
                                      width: `${
                                        (assignment.submissions /
                                          assignment.totalStudents) *
                                        100
                                      }%`,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveTab("assignments")}
                            className="text-[#155dfc] hover:underline text-[14px]"
                          >
                            Xem chi tiết
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Students Tab */}
            {activeTab === "students" && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#101828]">
                    Danh sách sinh viên ({classStudents.length})
                  </h3>
                  <button className="text-[#155dfc] hover:underline text-[14px] flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Xuất danh sách
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                          Mã SV
                        </th>
                        <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                          Họ và tên
                        </th>
                        <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                          Email
                        </th>
                        <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                          Thao tác
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {classStudents.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-[14px]">
                            {student.studentId}
                          </td>
                          <td className="px-4 py-3 text-[14px]">
                            {student.name}
                          </td>
                          <td className="px-4 py-3 text-[14px]">
                            {student.email}
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-[#155dfc] hover:underline text-[14px]">
                              Xem chi tiết
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Assignments Tab */}
            {activeTab === "assignments" && (
              <div className="space-y-4">
                {classAssignments.map((assignment) => {
                  const assignmentSubmissions = submissions.filter(
                    (s) => s.assignmentId === assignment.id
                  );
                  const isExpanded = expandedAssignment === assignment.id;

                  return (
                    <div
                      key={assignment.id}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() =>
                          setExpandedAssignment(
                            isExpanded ? null : assignment.id
                          )
                        }
                        className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-[#101828] mb-2">
                              {assignment.title}
                            </h4>
                            <div className="flex items-center gap-4 text-[14px] text-[#6a7282]">
                              <span>Hạn nộp: {assignment.dueDate}</span>
                              <span>
                                Điểm tối đa: {assignment.points} điểm
                              </span>
                              <span>
                                Đã nộp: {assignment.submissions}/
                                {assignment.totalStudents}
                              </span>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-gray-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-gray-200 p-4 bg-gray-50">
                          <h5 className="text-[#101828] mb-3">
                            Danh sách bài nộp
                          </h5>
                          <div className="space-y-2">
                            {assignmentSubmissions.map((submission) => (
                              <div
                                key={submission.id}
                                className="bg-white border border-gray-200 rounded-lg p-3"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <p className="text-[14px] text-[#101828] mb-1">
                                      {submission.studentName} (
                                      {submission.studentCode})
                                    </p>
                                    <div className="flex items-center gap-4 text-[12px] text-[#6a7282]">
                                      <span>
                                        Nộp ngày: {submission.submittedDate}
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <FileText className="w-3 h-3" />
                                        {submission.fileName}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {submission.graded ? (
                                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-[14px]">
                                        {submission.score}/{assignment.points}
                                      </span>
                                    ) : (
                                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-[14px]">
                                        Chưa chấm
                                      </span>
                                    )}
                                    <button
                                      onClick={() =>
                                        setGradingSubmission(submission)
                                      }
                                      className="flex items-center gap-1 text-[#155dfc] hover:underline text-[14px] px-3 py-1"
                                    >
                                      <Edit className="w-4 h-4" />
                                      {submission.graded ? "Sửa điểm" : "Chấm điểm"}
                                    </button>
                                  </div>
                                </div>
                                {submission.graded && submission.feedback && (
                                  <div className="mt-2 pt-2 border-t border-gray-100">
                                    <p className="text-[12px] text-[#6a7282]">
                                      Nhận xét: {submission.feedback}
                                    </p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Materials Tab */}
            {activeTab === "materials" && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#101828]">Tài liệu học tập</h3>
                  <button className="flex items-center gap-2 bg-[#155dfc] text-white px-4 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors">
                    <Upload className="w-4 h-4" />
                    Tải lên tài liệu
                  </button>
                </div>
                <div className="text-center py-12 text-[#6a7282]">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Chưa có tài liệu nào được tải lên</p>
                </div>
              </div>
            )}

            {/* Attendance Tab */}
            {activeTab === "attendance" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#101828]">Điểm danh sinh viên</h3>
                  {selectedSession && (Object.keys(attendanceChanges).length > 0 || Object.keys(reasonChanges).length > 0) && (
                    <button
                      onClick={handleSaveAttendance}
                      className="flex items-center gap-2 bg-[#155dfc] text-white px-4 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Lưu điểm danh
                    </button>
                  )}
                </div>

                {/* Session Selector */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <label className="text-[14px] text-[#6a7282] mb-2 block">
                    Chọn buổi học
                  </label>
                  <select
                    value={selectedSession || ""}
                    onChange={(e) => {
                      setSelectedSession(
                        e.target.value ? parseInt(e.target.value) : null
                      );
                      setAttendanceChanges({});
                      setReasonChanges({});
                    }}
                    className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155dfc]"
                  >
                    <option value="">-- Chọn buổi học --</option>
                    {classSessions.map((session) => (
                      <option key={session.id} value={session.id}>
                        Buổi {session.sessionNumber} - {session.date}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedSession ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                            Mã SV
                          </th>
                          <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                            Họ và tên
                          </th>
                          <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                            Tỷ lệ có mặt
                          </th>
                          <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                            Trạng thái
                          </th>
                          <th className="px-4 py-3 text-left text-[14px] text-[#6a7282]">
                            Lý do vắng
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {classStudents.map((student) => {
                          const currentStatus = getStudentAttendance(
                            student.id,
                            selectedSession
                          );
                          const attendanceRate = getStudentAttendanceRate(
                            student.id
                          );
                          const currentReason = getStudentReason(
                            student.id,
                            selectedSession
                          );

                          return (
                            <tr key={student.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-[14px]">
                                {student.studentId}
                              </td>
                              <td className="px-4 py-3 text-[14px]">
                                {student.name}
                              </td>
                              <td className="px-4 py-3 text-[14px]">
                                <div className="flex items-center gap-2">
                                  <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div
                                      className={`h-2 rounded-full ${
                                        attendanceRate >= 80
                                          ? "bg-green-500"
                                          : attendanceRate >= 60
                                          ? "bg-yellow-500"
                                          : "bg-red-500"
                                      }`}
                                      style={{ width: `${attendanceRate}%` }}
                                    />
                                  </div>
                                  <span className="text-[12px] text-[#6a7282]">
                                    {attendanceRate}%
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() =>
                                      handleAttendanceChange(
                                        student.id,
                                        currentStatus === "present"
                                          ? null
                                          : "present"
                                      )
                                    }
                                    className={`px-3 py-1 rounded-lg text-[14px] transition-colors ${
                                      currentStatus === "present"
                                        ? "bg-green-100 text-green-700 border-2 border-green-500"
                                        : "bg-gray-100 text-gray-700 hover:bg-green-50"
                                    }`}
                                  >
                                    <Check className="w-4 h-4 inline mr-1" />
                                    Có mặt
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleAttendanceChange(
                                        student.id,
                                        currentStatus === "absent"
                                          ? null
                                          : "absent"
                                      )
                                    }
                                    className={`px-3 py-1 rounded-lg text-[14px] transition-colors ${
                                      currentStatus === "absent"
                                        ? "bg-red-100 text-red-700 border-2 border-red-500"
                                        : "bg-gray-100 text-gray-700 hover:bg-red-50"
                                    }`}
                                  >
                                    <X className="w-4 h-4 inline mr-1" />
                                    Vắng
                                  </button>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                {currentStatus === "absent" ? (
                                  <input
                                    type="text"
                                    value={currentReason}
                                    onChange={(e) =>
                                      handleReasonChange(
                                        student.id,
                                        e.target.value
                                      )
                                    }
                                    placeholder="Nhập lý do vắng..."
                                    className="w-full px-3 py-1 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[#155dfc]"
                                  />
                                ) : (
                                  <span className="text-[14px] text-[#6a7282]">
                                    --
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {/* Attendance Summary */}
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-green-100 p-3 rounded-lg">
                            <UserCheck className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-[14px] text-[#6a7282]">
                              Có mặt
                            </p>
                            <p className="text-[24px] text-[#101828]">
                              {
                                classStudents.filter(
                                  (s) =>
                                    getStudentAttendance(s.id, selectedSession) ===
                                    "present"
                                ).length
                              }
                              /{classStudents.length}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-red-50 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-red-100 p-3 rounded-lg">
                            <X className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <p className="text-[14px] text-[#6a7282]">Vắng</p>
                            <p className="text-[24px] text-[#101828]">
                              {
                                classStudents.filter(
                                  (s) =>
                                    getStudentAttendance(s.id, selectedSession) ===
                                    "absent"
                                ).length
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-[#6a7282]">
                    <UserCheck className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Vui lòng chọn buổi học để điểm danh</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grade Modal */}
      {gradingSubmission && (
        <GradeModal
          submission={gradingSubmission}
          onClose={() => setGradingSubmission(null)}
          onSave={handleSaveGrade}
        />
      )}
    </div>
  );
}
