import { useState } from "react";
import {
  BookOpen,
  Search,
  Filter,
  GraduationCap,
  MessageCircle,
  Send,
  FileText,
  Paperclip,
  ClipboardList,
  Video,
} from "lucide-react";
import { sanitizeUrl } from "../utils/security";
import { AssignmentDetail } from "./AssignmentDetail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

// Mock data for classes
const classesData = [
  {
    id: 1,
    code: "MLR501.22",
    name: "Phương pháp học tập và nghiên cứu khoa học",
    faculty: "gv.vuongnl",
    room: "Mazda #204",
    schedule: "Chủ nhật, 09:00-12:00",
    semester: "Học kỳ Fall 2025",
    students: 45,
    status: "Đang học",
    isOnline: false,
    meetingUrl: "",
  },
  {
    id: 2,
    code: "SWM501.21",
    name: "Quản trị dự án phần mềm nâng cao",
    faculty: "gv.tructt",
    room: "Mazda #204",
    schedule: "Thứ 7, 13:30-16:30",
    semester: "Học kỳ Fall 2025",
    students: 42,
    status: "Đang học",
    isOnline: true,
    meetingUrl: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: 3,
    code: "DBM201.12",
    name: "Xử lý ảnh và video",
    faculty: "gv.hoangnm",
    room: "Nissan #301",
    schedule: "Thứ 3, 15:00-18:00",
    semester: "Học kỳ Fall 2025",
    students: 38,
    status: "Chưa mở",
    isOnline: false,
    meetingUrl: "",
  },
];

// Mock data for materials
const materialsData = [
  {
    id: 1,
    classId: 2,
    name: "Bài giảng tuần 1 - Giới thiệu môn học.pdf",
    uploadDate: "15/10/2025",
    size: "2.4 MB",
  },
  {
    id: 2,
    classId: 2,
    name: "Tài liệu tham khảo - Scrum Guide.pdf",
    uploadDate: "18/10/2025",
    size: "1.8 MB",
  },

];

// Mock data for assignments
const assignmentsData = [
  {
    id: 1,
    classId: 2,
    title: "Bài tập 1: Lập kế hoạch dự án",
    description:
      "Thực hiện lập kế hoạch cho một dự án phần mềm theo phương pháp Agile. Bao gồm: Product Backlog, Sprint Planning, và ước lượng thời gian cho từng Sprint.",
    dueDate: "30/10/2025",
    points: 100,
    submitted: false,
    status: "not_started" as const,
    score: null,
  },
  {
    id: 2,
    classId: 2,
    title: "Bài tập 2: Phân tích rủi ro dự án",
    description:
      "Xác định và phân tích các rủi ro có thể xảy ra trong quá trình thực hiện dự án phần mềm. Đề xuất các biện pháp phòng tránh và giải quyết rủi ro.",
    dueDate: "10/11/2025",
    points: 100,
    submitted: true,
    status: "submitted" as const,
    score: 85,
  },

];

// Mock chat messages
const initialChatMessages = [
  {
    id: 1,
    sender: "Phạm Mạnh Dũng",
    message: "Thầy ơi, em có thể hỏi về phần Product Backlog được không ạ?",
    time: "13:38",
    isTeacher: false,
  },
  {
    id: 2,
    sender: "gv.tructt",
    message:
      "Được em, em cứ hỏi đi. Product Backlog là danh sách các yêu cầu được sắp xếp theo độ ưu tiên",
    time: "13:40",
    isTeacher: true,
  },
  {
    id: 3,
    sender: "Sỹ Hùng",
    message:
      "Thú vị thật",
    time: "13:50",
    isTeacher: false,
  },
  {
    id: 4,
    sender: "Quan San",
    message:
      "Thầy và các bạn trao đổi hay quá",
    time: "13:55",
    isTeacher: false,
  },
];

// Component for active classes with chat, materials, and assignments
function ActiveClassCard({
  classItem,
  onSelectAssignment,
}: {
  classItem: (typeof classesData)[0];
  onSelectAssignment: (assignment: (typeof assignmentsData)[0]) => void;
}) {
  const [chatMessages, setChatMessages] = useState(initialChatMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const classMaterials = materialsData.filter(
    (m) => m.classId === classItem.id
  );
  const classAssignments = assignmentsData.filter(
    (a) => a.classId === classItem.id
  );

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          sender: "Bạn",
          message: newMessage,
          time: new Date().toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          isTeacher: false,
        },
      ]);
      setNewMessage("");
    }
  };

  return (
    <div className="bg-white rounded-[14px] border border-gray-200 overflow-hidden transition-shadow hover:shadow-md">
      {/* Header - Always Visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg">
                {classItem.code}
              </div>
              <div
                className={`px-3 py-1 rounded-lg ${
                  classItem.status === "Đang học"
                    ? "bg-green-100 text-green-700"
                    : classItem.status === "Đang mở"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {classItem.status}
              </div>
              {classItem.status !== "Chưa mở" && ( // Conditional rendering for online/in-person badge
                <div className={`px-3 py-1 rounded-lg ${
                  classItem.isOnline 
                    ? "bg-purple-100 text-purple-700" 
                    : "bg-green-100 text-green-700"
                }`}>
                  {classItem.isOnline ? "Trực tuyến" : "Trực tiếp"}
                </div>
              )}
            </div>
            <h3 className="text-[#101828] mb-1">{classItem.name}</h3>
            <p className="text-[#6a7282]">{classItem.semester}</p>
          </div>
          <div className="ml-4">
            <svg
              className={`w-5 h-5 text-gray-400 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-6 pb-6">
          {/* Class Info */}
          <div className="mb-6 pb-6 border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-4 text-[#364153] mb-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-black" />
                <span className="text-[14px]">Giảng viên: {classItem.faculty}</span>
              </div>
              {!classItem.isOnline && (
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-black" />
                  <span className="text-[14px]">Phòng: {classItem.room}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-[14px]">Lịch học: {classItem.schedule}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="text-[14px]">Số sinh viên: {classItem.students}</span>
              </div>
            </div>
            
            {/* Join Meeting Button for Online Classes */}
            {classItem.isOnline && classItem.meetingUrl && (
              <a
                href={sanitizeUrl(classItem.meetingUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#155dfc] text-white px-6 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Tham gia lớp học trực tuyến</span>
              </a>
            )}
          </div>

          {/* Materials and Assignments */}
          <Tabs defaultValue="materials" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="materials">
                <Paperclip className="w-4 h-4 mr-2" />
                Tài liệu
              </TabsTrigger>
              <TabsTrigger value="assignments">
                <ClipboardList className="w-4 h-4 mr-2" />
                Bài tập
              </TabsTrigger>
            </TabsList>
            <TabsContent value="materials">
              <div className="mt-4 space-y-2">
                {classMaterials.length > 0 ? (
                  classMaterials.map((material) => (
                    <a
                      key={material.id}
                      href="#"
                      className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[#101828] text-[14px] truncate">
                            {material.name}
                          </p>
                          <div className="flex items-center gap-2 text-[#6a7282] text-[12px] mt-1">
                            <span>{material.uploadDate}</span>
                            <span>•</span>
                            <span>{material.size}</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Không có tài liệu nào.</p>
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="assignments">
              <div className="mt-4 space-y-2">
                {classAssignments.length > 0 ? (
                  classAssignments.map((assignment) => (
                    <button
                      key={assignment.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAssignment(assignment);
                      }}
                      className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <p className="text-[#101828] text-[14px] mb-1">
                        {assignment.title}
                      </p>
                      <div className="flex items-center justify-between text-[12px]">
                        <span className="text-[#6a7282]">Hạn: {assignment.dueDate}</span>
                        <div className="flex items-center gap-2">
                          {assignment.score !== null && assignment.score !== undefined ? (
                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                              {assignment.score}/{assignment.points}
                            </span>
                          ) : (
                            <span
                              className={`px-2 py-1 rounded ${
                                assignment.status === "completed"
                                  ? "bg-green-100 text-green-700"
                                  : assignment.status === "submitted"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {assignment.status === "completed"
                                ? "Hoàn thành"
                                : assignment.status === "submitted"
                                ? "Đã nộp"
                                : "Chưa nộp"}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Không có bài tập nào.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}

// Component for other classes (simplified card)
function ClassCard({
  classItem,
}: {
  classItem: (typeof classesData)[0];
}) {
  return (
    <div className="bg-white rounded-[14px] p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg">
              {classItem.code}
            </div>
            <div
              className={`px-3 py-1 rounded-lg ${
                classItem.status === "Đang học"
                  ? "bg-green-100 text-green-700"
                  : classItem.status === "Đang mở"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {classItem.status}
            </div>
          </div>
          <h3 className="text-[#101828] mb-1">{classItem.name}</h3>
          <p className="text-[#6a7282]">{classItem.semester}</p>
        </div>
      </div>

      <div className="space-y-3 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2 text-[#364153]">
          <GraduationCap className="w-4 h-4 text-black" />
          <span className="text-[14px]">Giảng viên: {classItem.faculty}</span>
        </div>
        <div className="flex items-center gap-2 text-[#364153]">
          <BookOpen className="w-4 h-4 text-black" />
          <span className="text-[14px]">Phòng: {classItem.room}</span>
        </div>
        <div className="flex items-center gap-2 text-[#364153]">
          <svg
            className="w-4 h-4 text-black"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-[14px]">Lịch học: {classItem.schedule}</span>
        </div>
        <div className="flex items-center gap-2 text-[#364153]">
          <svg
            className="w-4 h-4 text-black"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span className="text-[14px]">Số sinh viên: {classItem.students}</span>
        </div>
      </div>
    </div>
  );
}

export function ClassesPage() {
  const [selectedAssignment, setSelectedAssignment] = useState<
    (typeof assignmentsData)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilters, setStatusFilters] = useState<string[]>([
    "Đang học",
    "Chưa mở",
  ]);

  const handleStatusFilterChange = (status: string) => {
    setStatusFilters((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const filteredClasses = classesData
    .filter((classItem) => {
      // Status filter
      return statusFilters.includes(classItem.status);
    })
    .filter((classItem) => {
      // Search term filter
      const searchTermLower = searchTerm.toLowerCase();
      const nameLower = classItem.name.toLowerCase();
      const codeLower = classItem.code.toLowerCase();
      return (
        nameLower.includes(searchTermLower) ||
        codeLower.includes(searchTermLower)
      );
    });

  // If viewing an assignment, show assignment detail page
  if (selectedAssignment) {
    return (
      <AssignmentDetail
        assignment={selectedAssignment}
        onBack={() => setSelectedAssignment(null)}
      />
    );
  }

  return (
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Lớp học của bạn</h1>
          </div>
          <p className="text-[#6a7282] mb-6">
            Chia sẻ thông tin, trao đổi, tương tác giữa giảng viên và học viên
            trên lớp
          </p>

          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Tìm kiếm lớp học theo tên hoặc mã môn..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-4 h-4 text-black" />
                  <span>Lọc</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Lọc theo trạng thái</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={statusFilters.includes("Đang học")}
                  onCheckedChange={() => handleStatusFilterChange("Đang học")}
                >
                  Đang học
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={statusFilters.includes("Chưa mở")}
                  onCheckedChange={() => handleStatusFilterChange("Chưa mở")}
                >
                  Chưa mở
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Classes List */}
        {filteredClasses.length > 0 ? (
          <div className="flex flex-col gap-6 mb-6">
            {filteredClasses.map((classItem) => (
              <ActiveClassCard
                key={classItem.id}
                classItem={classItem}
                onSelectAssignment={setSelectedAssignment}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p>Không tìm thấy lớp học nào phù hợp.</p>
          </div>
        )}
      </div>
    </div>
  );
}