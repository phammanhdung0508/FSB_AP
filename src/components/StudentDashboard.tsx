import {
  TrendingUp,
  Clock,
  GraduationCap,
  User,
  Home,
} from "lucide-react";
import { Summary } from "./Summary";
import { GradesCard } from "./GradesCard";

// Copied from App.tsx: Icon7, CardTitle, CardHeader, Table...
// Simplified for Dashboard usage

function ScheduleCard() {
    // Reusing the table structure from App.tsx but cleaned up
    // Ideally this should be a proper Table component using shadcn/ui
    // For now, I will keep the structure but make it more maintainable if time allows.
    // Given the request is "What can I improve", I should focus on structure.

    // I will extract the schedule table to a separate component or just simplify it here.
    // Let's use the exact code from App.tsx for the card to ensure visual consistency for now,
    // but placed in a better file.

    // Actually, App.tsx has `Card` component which contains `CardHeader` and `AppTable`.
    // Let's rename it to `ScheduleCard` here.

    return (
        <div className="bg-white rounded-[14px] p-0 relative border border-gray-200">
             <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#eb730c]" />
                <span className="font-bold text-[#1e1e1e] text-[16px]">Lịch học (từ hôm nay {new Date().toLocaleDateString()})</span>
             </div>
             <div className="p-0 overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-700">
                        <tr>
                            <th className="p-3 whitespace-nowrap">DATE</th>
                            <th className="p-3 whitespace-nowrap">SLOT</th>
                            <th className="p-3 whitespace-nowrap">ROOM</th>
                            <th className="p-3 whitespace-nowrap">SUB.CODE</th>
                            <th className="p-3 whitespace-nowrap">SUBJECT</th>
                            <th className="p-3 whitespace-nowrap">FACULTY</th>
                            <th className="p-3 whitespace-nowrap">CSD</th>
                            <th className="p-3 whitespace-nowrap">EVALUATE</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr className="bg-blue-50/50">
                            <td className="p-3 whitespace-nowrap font-bold">
                                <span className="text-green-500 font-bold animate-pulse mr-1">ᯤ</span>
                                <span className="underline decoration-dashed">Chủ nhật, ngày 02/11/2025</span>
                            </td>
                            <td className="p-3 whitespace-nowrap font-bold">
                                <div>Theory (Lý thuyết)</div>
                                <div>Từ 09:00:00 đến 12:00:00</div>
                            </td>
                            <td className="p-3 whitespace-nowrap font-bold">
                                <div>Class</div>
                                <div>Mazda #204</div>
                            </td>
                            <td className="p-3 whitespace-nowrap font-bold">MLR501.22</td>
                            <td className="p-3 font-bold max-w-[200px] truncate" title="Phương pháp học tập và nghiên cứu khoa học">Phương pháp học tập và nghiên cứu khoa học</td>
                            <td className="p-3 whitespace-nowrap font-bold">gv.vuongnl</td>
                            <td className="p-3 whitespace-nowrap font-bold">Hồ Thị Bích Ngân - Full</td>
                            <td className="p-3"></td>
                        </tr>
                        <tr>
                            <td className="p-3 whitespace-nowrap">
                                Chủ nhật, ngày 02/11/2025
                            </td>
                            <td className="p-3 whitespace-nowrap">
                                <div>Theory (Lý thuyết)</div>
                                <div>Từ 13:30:00 đến 16:30:00</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">
                                <div>Class</div>
                                <div>Mazda #204</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">MLR501.22</td>
                            <td className="p-3 max-w-[200px] truncate" title="Phương pháp học tập và nghiên cứu khoa học">Phương pháp học tập và nghiên cứu khoa học</td>
                            <td className="p-3 whitespace-nowrap">gv.vuongnl</td>
                            <td className="p-3 whitespace-nowrap"></td>
                            <td className="p-3"></td>
                        </tr>
                         <tr>
                            <td className="p-3 whitespace-nowrap">
                                Thứ 7, ngày 08/11/2025
                            </td>
                            <td className="p-3 whitespace-nowrap">
                                <div>Theory (Lý thuyết)</div>
                                <div>Từ 13:30:00 đến 16:30:00</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">
                                <div>Class</div>
                                <div>Mazda #204</div>
                            </td>
                            <td className="p-3 whitespace-nowrap">SWM501.21</td>
                            <td className="p-3 max-w-[200px] truncate" title="Quản trị dự án phần mềm nâng cao">Quản trị dự án phần mềm nâng cao</td>
                            <td className="p-3 whitespace-nowrap">gv.tructt</td>
                            <td className="p-3 whitespace-nowrap">Session không có Mama (N/A)</td>
                            <td className="p-3"></td>
                        </tr>
                    </tbody>
                </table>
             </div>
             <div className="flex justify-end w-full p-2">
                <a
                  href="#"
                  className="font-['Arimo:Regular',sans-serif] text-[#1a1a1a] text-[14px] underline decoration-dashed underline-offset-4 cursor-pointer transition-colors duration-200 flex items-center gap-1"
                >
                  Xem thêm
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </a>
              </div>
        </div>
    );
}

function AttendanceCard() {
    const attendanceData = [
    {
      date: "08/11/2025",
      subject: "Quản Trị Dự Án",
      status: "Chưa điểm danh",
      feedback: "Form B*",
      feedbackLink: "#",
    },
    {
      date: "02/11/2025",
      subject: "P.P Nghiên Cứu Khoa Học",
      status: "Chưa điểm danh",
      feedback: "Form A",
      feedbackLink: "#",
    },
    {
      date: "26/10/2025",
      subject: "Python",
      status: "Có mặt",
      feedback: "Form B (done)",
      feedbackLink: "#",
    },
    {
      date: "19/10/2025",
      subject: "Python",
      status: "Có mặt",
      feedback: "Form A (hết hạn)",
      feedbackLink: "#",
    },
  ];

  return (
      <div className="bg-white rounded-[14px] border border-gray-200 p-0">
          <div className="p-4 border-b border-gray-100 flex items-center gap-2">
            <User className="w-5 h-5 text-[#e37210]" />
            <span className="font-bold text-[#1e1e1e] text-[16px]">Điểm danh</span>
          </div>
          <div className="p-2 overflow-x-auto">
             <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(0,0,0,0.1)]">
                    <th className="font-normal text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[120px]">
                      Buổi học
                    </th>
                    <th className="font-normal text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[200px]">
                      Môn học
                    </th>
                    <th className="font-normal text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[130px]">
                      Trạng thái
                    </th>
                    <th className="font-normal text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[150px]">
                      Feedback form (A/B)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-[rgba(0,0,0,0.1)]"
                    >
                      <td className="font-normal text-[14px] text-neutral-950 px-2 py-2">
                        {row.date}
                      </td>
                      <td className="font-normal text-[14px] text-neutral-950 px-2 py-2">
                        {row.subject}
                      </td>
                      <td className="font-normal text-[14px] text-neutral-950 px-2 py-2">
                        {row.status}
                      </td>
                      <td className="font-normal text-[14px] px-2 py-2">
                        <a
                          href={row.feedbackLink}
                          className="text-[#1a1a1a] underline decoration-dashed underline-offset-4 cursor-pointer hover:text-[#155dfc] transition-colors"
                        >
                          {row.feedback}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
          <div className="flex justify-end w-full p-2">
            <a
              href="#"
              className="font-['Arimo:Regular',sans-serif] text-[#1a1a1a] text-[14px] underline decoration-dashed underline-offset-4 cursor-pointer transition-colors duration-200 flex items-center gap-1"
            >
              Xem thêm
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </a>
          </div>
      </div>
  )
}

function NotificationsCard() {
    return (
        <div className="bg-white rounded-[14px] border border-gray-200 p-0 min-h-[240px]">
            <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                 <Clock className="w-5 h-5 text-black" />
                 <span className="text-[16px] text-neutral-950">Thông báo mới nhất</span>
            </div>
            <div className="p-4 flex flex-col gap-4">
                 <div className="flex flex-col gap-1">
                     <div className="flex items-center gap-2">
                         <span className="bg-[#030213] text-white text-xs px-2 py-1 rounded-[8px]">Quan trọng</span>
                         <span className="text-[#6a7282] text-xs">28/10/2025</span>
                     </div>
                     <a href="#" className="text-[#101828] text-[16px] underline decoration-dashed underline-offset-4">Thông báo lịch thi cuối kỳ học kỳ 1 năm 2025</a>
                 </div>

                 <div className="flex flex-col gap-1">
                     <div className="flex items-center gap-2">
                         <span className="bg-[#eceef2] text-[#030213] text-xs px-2 py-1 rounded-[8px]">Thông báo</span>
                         <span className="text-[#6a7282] text-xs">25/10/2025</span>
                     </div>
                     <a href="#" className="text-[#101828] text-[16px] underline decoration-dashed underline-offset-4">Đăng ký học phần học kỳ 2 năm học 2024-2025</a>
                 </div>

                  <div className="flex flex-col gap-1">
                     <div className="flex items-center gap-2">
                         <span className="bg-[#eceef2] text-[#030213] text-xs px-2 py-1 rounded-[8px]">Sự kiện</span>
                         <span className="text-[#6a7282] text-xs">20/10/2025</span>
                     </div>
                     <a href="#" className="text-[#101828] text-[16px] underline decoration-dashed underline-offset-4">Hội thảo khoa học sinh viên năm 2025</a>
                 </div>
            </div>
             <div className="flex justify-end w-full p-2">
                <a
                  href="#"
                  className="font-['Arimo:Regular',sans-serif] text-[#1a1a1a] text-[14px] underline decoration-dashed underline-offset-4 cursor-pointer transition-colors duration-200 flex items-center gap-1"
                >
                  Xem thêm
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </a>
              </div>
        </div>
    )
}

function TasksCard() {
    return (
        <div className="bg-white rounded-[14px] border border-gray-200 p-0 min-h-[240px]">
             <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                 <Clock className="w-5 h-5 text-black" />
                 <span className="text-[16px] text-neutral-950">Việc cần thực hiện</span>
            </div>
             <div className="p-4 flex flex-col gap-4">
                 <div className="flex flex-col gap-0.5">
                    <a href="#" className="text-[#1a1a1a] text-[16px] underline decoration-dashed underline-offset-4">Nộp bài báo cáo - Môn Quản Trị Dự Án</a>
                    <p className="text-[#cf670c] text-[16px]">Thời hạn: 16:00 03/12/2025</p>
                 </div>
                 <div className="flex flex-col gap-0.5">
                    <a href="#" className="text-[#1a1a1a] text-[16px] underline decoration-dashed underline-offset-4">Làm Form Feedback B - Môn P.P Nghiên Cứu Khoa Học</a>
                    <p className="text-[#cf670c] text-[16px]">Thời hạn: 23:59 05/12/2025</p>
                 </div>
                 <div className="flex flex-col gap-0.5">
                    <a href="#" className="text-[#1a1a1a] text-[16px] underline decoration-dashed underline-offset-4">Đóng phí học kỳ tiếp theo</a>
                    <p className="text-[#cf670c] text-[16px]">Thời hạn: 08:00 31/12/2025</p>
                 </div>
            </div>
             <div className="flex justify-end w-full p-2">
                <a
                  href="#"
                  className="font-['Arimo:Regular',sans-serif] text-[#1a1a1a] text-[14px] underline decoration-dashed underline-offset-4 cursor-pointer transition-colors duration-200 flex items-center gap-1"
                >
                  Xem thêm
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </a>
              </div>
        </div>
    )
}

function LearningProgressCard() {
    return (
        <div className="bg-white rounded-[14px] border border-gray-200 p-0 h-full">
             <div className="p-4 flex flex-col gap-6">
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-black" />
                    <span className="text-[16px] text-neutral-950">Tiến trình học tập</span>
                </div>
                <div className="flex flex-col gap-2">
                     <div className="bg-blue-50 p-4 rounded-[10px] w-[140px] mb-2 inline-block mr-2">
                        <p className="text-[#4a5565] text-[14px]">Tổng tín chỉ</p>
                        <p className="text-[#ececec] text-[16px] font-bold text-black">120/150</p>
                     </div>
                      <div className="bg-green-50 p-4 rounded-[10px] w-[140px] mb-2 inline-block">
                        <p className="text-[#4a5565] text-[14px]">Điểm TB tích lũy</p>
                        <p className="text-[#0d542b] text-[16px] font-bold">3.42/4.0</p>
                     </div>
                      <div className="bg-purple-50 p-4 rounded-[10px] w-[140px] inline-block mr-2">
                        <p className="text-[#4a5565] text-[14px]">Học kỳ hiện tại</p>
                        <p className="text-[#59168b] text-[16px] font-bold">HK1/2024-2025</p>
                     </div>
                      <div className="bg-orange-50 p-4 rounded-[10px] w-[140px] inline-block">
                        <p className="text-[#4a5565] text-[14px]">Xếp loại</p>
                        <p className="text-[#7e2a0c] text-[16px] font-bold">Khá</p>
                     </div>
                </div>
             </div>
        </div>
    )
}

function SubjectProgress() {
    return (
         <div className="bg-white rounded-[14px] border border-gray-200 p-6 flex flex-col gap-4 h-full">
             <div className="flex items-center gap-2 mb-4">
                 <TrendingUp className="w-5 h-5 text-black" />
                 <span className="text-[16px] text-neutral-950">Tiến trình học tập</span>
             </div>

             {/* Subjects */}
             <div className="flex flex-col gap-4">
                 <div>
                     <div className="flex justify-between mb-1">
                         <div>
                             <p className="text-[#101828] text-[16px]">Lập trình Web</p>
                             <p className="text-[#6a7282] text-[12px]">3 tín chỉ</p>
                         </div>
                         <span className="text-[#155dfc] text-[16px]">75%</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#155dfc] h-2 rounded-full" style={{ width: "75%" }}></div>
                     </div>
                 </div>

                 <div>
                     <div className="flex justify-between mb-1">
                         <div>
                             <p className="text-[#101828] text-[16px]">Cơ sở dữ liệu</p>
                             <p className="text-[#6a7282] text-[12px]">3 tín chỉ</p>
                         </div>
                         <span className="text-[#155dfc] text-[16px]">60%</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#155dfc] h-2 rounded-full" style={{ width: "60%" }}></div>
                     </div>
                 </div>

                 <div>
                     <div className="flex justify-between mb-1">
                         <div>
                             <p className="text-[#101828] text-[16px]">Mạng máy tính</p>
                             <p className="text-[#6a7282] text-[12px]">4 tín chỉ</p>
                         </div>
                         <span className="text-[#155dfc] text-[16px]">45%</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#155dfc] h-2 rounded-full" style={{ width: "45%" }}></div>
                     </div>
                 </div>

                 <div>
                     <div className="flex justify-between mb-1">
                         <div>
                             <p className="text-[#101828] text-[16px]">Toán rời rạc</p>
                             <p className="text-[#6a7282] text-[12px]">3 tín chỉ</p>
                         </div>
                         <span className="text-[#155dfc] text-[16px]">80%</span>
                     </div>
                     <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#155dfc] h-2 rounded-full" style={{ width: "80%" }}></div>
                     </div>
                 </div>
             </div>

             {/* Total Progress Banner */}
             <div className="mt-auto bg-gradient-to-r from-[#155dfc] to-[#1447e6] rounded-[10px] p-4 text-white">
                 <p className="text-[14px] mb-2">Tổng tiến độ học kỳ</p>
                 <div className="flex items-baseline gap-2">
                     <span className="text-[30px]">65%</span>
                     <span className="text-[14px] opacity-80">hoàn thành</span>
                 </div>
             </div>
         </div>
    )
}

export function StudentDashboard() {
  // Summary data for home page
  const completedSubjects = 24;
  const totalSubjects = 30;
  const currentCourses = 4;
  const completedSeminars = 3;
  const totalSeminars = 5;
  const currentGPA = 3.42;
  const progressPercentage = 80;

    return (
        <div className="flex flex-col gap-6 p-6">
            {/* Header / Welcome (Optional, mostly in Sidebar or Topbar now) */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                 {/* Left Column: Schedule & Attendance */}
                 <div className="flex flex-col gap-6 xl:col-span-2">
                      <ScheduleCard />
                      <AttendanceCard />
                 </div>

                 {/* Right Column: Notifications & Tasks */}
                 <div className="flex flex-col gap-6">
                      <NotificationsCard />
                      <TasksCard />
                 </div>
            </div>

            {/* Bottom Row: Summary & Grades */}
             <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                 <div className="bg-white rounded-[14px] p-6 border border-gray-200">
                    {/* Using the LearningProgressCard content but maybe nicer layout */}
                    <div className="flex flex-col md:flex-row gap-6 h-full">
                        <div className="flex-1">
                             <LearningProgressCard />
                        </div>
                        <div className="flex-1">
                             <SubjectProgress />
                        </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 gap-6">
                    {/* Summary and Grades Card from existing components */}
                     <Summary
                        completedSubjects={completedSubjects}
                        totalSubjects={totalSubjects}
                        currentCourses={currentCourses}
                        completedSeminars={completedSeminars}
                        totalSeminars={totalSeminars}
                        currentGPA={currentGPA}
                        progressPercentage={progressPercentage}
                    />
                    <GradesCard />
                 </div>
             </div>

             {/* Footer area inside content if needed */}
             <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4 hidden">
                 {/* Placeholder to match original structure just in case */}
                  <div className="flex items-center gap-3 mb-4">
                    <Home className="w-6 h-6 text-black" />
                    <h1 className="text-[#101828] font-bold">Trang chủ</h1>
                  </div>
                  <p className="text-[#6a7282] mb-2">
                    Chú thích: Đây là trang tạm thời - nằm ngoài phạm vi bài làm dự án
                  </p>
             </div>
        </div>
    );
}
