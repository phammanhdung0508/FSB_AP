import { useState } from "react";
import {
  TrendingUp,
  BookOpen,
  Award,
  CheckCircle,
  Circle,
  Lock,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Route,
  X,
  CalendarIcon,
  Filter,
  Clock,
} from "lucide-react";
import { Summary } from "./Summary";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Calendar } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { Button } from "./ui/button";

// Mock data for learning path
const learningPathData = {
  currentSemester: "Fall 2025",
  totalCredits: 120,
  completedCredits: 78,
  currentGPA: 3.45,
  semesters: [
    {
      id: 1,
      name: "Học kỳ Fall 2025",
      status: "current" as const,
      gpa: 0,
      credits: 12,
      courses: [
        {
          id: 1,
          code: "MLR501.22",
          name: "Phương pháp học tập và nghiên cứu khoa học",
          credits: 3,
          status: "in-progress" as const,
          grade: null,
          faculty: "gv.vuongnl",
        },
        {
          id: 2,
          code: "SWM501.21",
          name: "Quản trị dự án phần mềm nâng cao",
          credits: 4,
          status: "in-progress" as const,
          grade: null,
          faculty: "gv.tructt",
        },
        {
          id: 3,
          code: "DBM201.12",
          name: "Xử lý ảnh và video",
          credits: 3,
          status: "in-progress" as const,
          grade: null,
          faculty: "gv.hoangnm",
        },
        {
          id: 4,
          code: "SEC301.45",
          name: "An toàn và bảo mật thông tin",
          credits: 2,
          status: "in-progress" as const,
          grade: null,
          faculty: "gv.anhnv",
        },
      ],
    },
    {
      id: 2,
      name: "Môn hoàn thành và điểm 2025",
      status: "completed" as const,
      gpa: 3.65,
      credits: 15,
      courses: [
        {
          id: 5,
          code: "PRJ401.32",
          name: "Đồ án chuyên ngành 1",
          credits: 4,
          status: "completed" as const,
          grade: 8.5,
          faculty: "gv.hungpt",
        },
        {
          id: 6,
          code: "SWE301.11",
          name: "Kiến trúc phần mềm",
          credits: 3,
          status: "completed" as const,
          grade: 9.0,
          faculty: "gv.ducnm",
        },
        {
          id: 7,
          code: "MKT201.56",
          name: "Marketing căn bản",
          credits: 3,
          status: "completed" as const,
          grade: 7.5,
          faculty: "gv.linhnt",
        },
        {
          id: 8,
          code: "ENT503.22",
          name: "Khởi nghiệp công nghệ",
          credits: 3,
          status: "completed" as const,
          grade: 8.0,
          faculty: "gv.tuanla",
        },
        {
          id: 9,
          code: "IOT301.14",
          name: "Internet vạn vật",
          credits: 2,
          status: "completed" as const,
          grade: 9.5,
          faculty: "gv.quannh",
        },
      ],
    },
    {
      id: 3,
      name: "Học kỳ Spring 2025",
      status: "completed" as const,
      gpa: 3.40,
      credits: 14,
      courses: [
        {
          id: 10,
          code: "PRN231.18",
          name: "Lập trình C# nâng cao",
          credits: 3,
          status: "completed" as const,
          grade: 8.2,
          faculty: "gv.sonnt",
        },
        {
          id: 11,
          code: "SWD392.12",
          name: "Phát triển ứng dụng web",
          credits: 3,
          status: "completed" as const,
          grade: 8.8,
          faculty: "gv.haidd",
        },
        {
          id: 12,
          code: "DBI202.45",
          name: "Cơ sở dữ liệu nâng cao",
          credits: 3,
          status: "completed" as const,
          grade: 7.8,
          faculty: "gv.thuynt",
        },
        {
          id: 13,
          code: "MLN122.11",
          name: "Tiếng Anh chuyên ngành",
          credits: 3,
          status: "completed" as const,
          grade: 8.0,
          faculty: "gv.anhtt",
        },
        {
          id: 14,
          code: "JPD123.33",
          name: "Tiếng Nhật cơ bản",
          credits: 2,
          status: "completed" as const,
          grade: 7.5,
          faculty: "gv.mai",
        },
      ],
    },
    {
      id: 4,
      name: "Học kỳ Fall 2024",
      status: "completed" as const,
      gpa: 3.35,
      credits: 16,
      courses: [
        {
          id: 15,
          code: "PRF192.11",
          name: "Lập trình cơ bản",
          credits: 3,
          status: "completed" as const,
          grade: 8.5,
          faculty: "gv.dungnt",
        },
        {
          id: 16,
          code: "MAE101.44",
          name: "Toán cao cấp",
          credits: 4,
          status: "completed" as const,
          grade: 7.2,
          faculty: "gv.hoanglt",
        },
        {
          id: 17,
          code: "CEA201.22",
          name: "Vi xử lý",
          credits: 3,
          status: "completed" as const,
          grade: 8.0,
          faculty: "gv.longpd",
        },
        {
          id: 18,
          code: "OSG202.33",
          name: "Hệ điều hành",
          credits: 3,
          status: "completed" as const,
          grade: 8.8,
          faculty: "gv.khanhpv",
        },
        {
          id: 19,
          code: "NWC203.11",
          name: "Mạng máy tính",
          credits: 3,
          status: "completed" as const,
          grade: 7.8,
          faculty: "gv.cuonglm",
        },
      ],
    },
    {
      id: 5,
      name: "Học kỳ Spring 2026",
      status: "upcoming" as const,
      gpa: 0,
      credits: 15,
      courses: [
        {
          id: 20,
          code: "PRJ402.11",
          name: "Đồ án chuyên ngành 2",
          credits: 4,
          status: "upcoming" as const,
          grade: null,
          faculty: "TBA",
        },
        {
          id: 21,
          code: "AI501.22",
          name: "Trí tuệ nhân tạo",
          credits: 4,
          status: "upcoming" as const,
          grade: null,
          faculty: "TBA",
        },
        {
          id: 22,
          code: "BLK401.11",
          name: "Công nghệ Blockchain",
          credits: 3,
          status: "upcoming" as const,
          grade: null,
          faculty: "TBA",
        },
        {
          id: 23,
          code: "MLE301.33",
          name: "Học máy",
          credits: 4,
          status: "upcoming" as const,
          grade: null,
          faculty: "TBA",
        },
      ],
    },
  ],
};

// Timeline data for visual representation - grouped by time period
const timelineData = [
  {
    period: "09/2025",
    courses: [
      {
        id: 1,
        code: "PRN231",
        shortName: "C# nâng cao",
        status: "completed" as const,
      },
    ],
  },
  {
    period: "10/2025",
    courses: [
      {
        id: 2,
        code: "SWD392",
        shortName: "Web App",
        status: "completed" as const,
      },
    ],
  },
  {
    period: "11/2025",
    courses: [
      {
        id: 3,
        code: "SWM501",
        shortName: "Quản trị dự án",
        status: "in-progress" as const,
      },
      {
        id: 4,
        code: "DBM201",
        shortName: "Xử lý ảnh",
        status: "in-progress" as const,
        span: 1.5,
      },
    ],
  },
  {
    period: "12/2025",
    courses: [
      {
        id: 6,
        code: "SEC301",
        shortName: "Bảo mật",
        status: "in-progress" as const,
      },
    ],
  },
  {
    period: "01/2026",
    courses: [
      {
        id: 7,
        code: "AI501",
        shortName: "AI cơ bản",
        status: "upcoming" as const,
      },
    ],
  },
  {
    period: "02/2026",
    courses: [
      {
        id: 8,
        code: "MLE301",
        shortName: "Machine Learning",
        status: "upcoming" as const,
      },
      {
        id: 9,
        code: "BLK401",
        shortName: "Blockchain",
        status: "upcoming" as const,
      },
    ],
  },
  {
    period: "03/2026",
    courses: [
      {
        id: 10,
        code: "PRJ402",
        shortName: "Đồ án 2",
        status: "upcoming" as const,
      },
    ],
  },
];

// Timeline Component
function TimelineView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 5;
  
  const visiblePeriods = timelineData.slice(currentIndex, currentIndex + itemsPerView);
  const canGoBack = currentIndex > 0;
  const canGoNext = currentIndex + itemsPerView < timelineData.length;

  const handleBack = () => {
    if (canGoBack) {
      setCurrentIndex(Math.max(0, currentIndex - 1));
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      setCurrentIndex(Math.min(timelineData.length - itemsPerView, currentIndex + 1));
    }
  };

  const getStatusColor = (status: "completed" | "in-progress" | "upcoming") => {
    switch (status) {
      case "completed":
        return "bg-[#B8C9DD] text-[#364153]";
      case "in-progress":
        return "bg-[#8BC34A] text-white";
      case "upcoming":
        return "bg-[#E8E8E8] text-[#9CA3AF]";
    }
  };

  // Calculate max rows needed
  const maxRows = Math.max(...visiblePeriods.map(p => p.courses.length));

  return (
    <div className="bg-white rounded-[14px] p-5 border border-gray-200">
      {/* Title */}
      <h2 className="text-[#101828] mb-4">Lộ trình dòng thời gian</h2>
      
      <div className="flex items-start gap-4">
        {/* Back Button */}
        <button
          onClick={handleBack}
          disabled={!canGoBack}
          className={`flex flex-col items-center gap-1 transition-opacity ${
            !canGoBack ? "opacity-30 cursor-not-allowed" : "hover:opacity-70"
          }`}
        >
          <ChevronLeft className="w-8 h-8 text-[#364153]" />
          <span className="text-[14px] text-[#364153]">Back</span>
        </button>

        {/* Timeline Content */}
        <div className="flex-1">
          {/* Course Boxes - Multi-row support */}
          <div className="relative" style={{ marginBottom: '32px' }}>
            {/* Render rows */}
            {Array.from({ length: maxRows }).map((_, rowIndex) => (
              <div key={rowIndex} className="flex items-center justify-between relative" style={{ marginBottom: rowIndex < maxRows - 1 ? '6px' : '0' }}>
                {visiblePeriods.map((period, periodIndex) => {
                  const course = period.courses[rowIndex];
                  const courseSpan = course?.span || 1;
                  const columnWidth = 100 / itemsPerView;
                  
                  return (
                    <div
                      key={`${period.period}-${rowIndex}`}
                      className="flex flex-col items-center"
                      style={{ width: `${columnWidth}%`, position: "relative" }}
                    >
                      {course ? (
                        <div
                          className={`px-4 py-2 rounded-[10px] text-center shadow-sm ${getStatusColor(
                            course.status
                          )}`}
                          style={{
                            minWidth: "100px",
                            width: courseSpan > 1 ? `${courseSpan * 100}%` : "auto",
                            position: courseSpan > 1 ? "absolute" : "static",
                            left: courseSpan > 1 ? "0" : "auto",
                            zIndex: courseSpan > 1 ? 10 : "auto",
                          }}
                        >
                          <p className="text-[14px] whitespace-nowrap">{course.code}</p>
                        </div>
                      ) : (
                        <div className="min-w-[100px] h-[34px]" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Timeline Line */}
          <div className="relative mb-4">
            <div className="w-full h-[2px] bg-[#364153] relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-[#364153]" />
              </div>
            </div>
            {/* Date Markers */}
            <div className="flex items-start justify-between mt-2">
              {visiblePeriods.map((period) => (
                <div
                  key={period.period}
                  className="flex flex-col items-center"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <p className="text-[14px] text-[#364153]">{period.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-12 h-[19px] bg-[#8BC34A] rounded" />
              <span className="text-[14px] text-[#364153]">On-going</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-[19px] bg-[#B8C9DD] rounded" />
              <span className="text-[14px] text-[#364153]">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-[19px] bg-[#E8E8E8] rounded" />
              <span className="text-[14px] text-[#364153]">Not yet</span>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={!canGoNext}
          className={`flex flex-col items-center gap-1 transition-opacity ${
            !canGoNext ? "opacity-30 cursor-not-allowed" : "hover:opacity-70"
          }`}
        >
          <ChevronRight className="w-8 h-8 text-[#364153]" />
          <span className="text-[14px] text-[#364153]">Next</span>
        </button>
      </div>
    </div>
  );
}

// Course status badge component
function StatusBadge({ status }: { status: "completed" | "in-progress" | "upcoming" }) {
  const styles = {
    completed: "bg-green-100 text-green-700",
    "in-progress": "bg-blue-100 text-blue-600",
    upcoming: "bg-gray-100 text-gray-600",
  };

  const labels = {
    completed: "Hoàn thành",
    "in-progress": "Đang học",
    upcoming: "Sắp học",
  };

  return (
    <span className={`px-3 py-1 rounded-lg text-[14px] ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

// Course List Section Component
function CourseListSection() {
  const [activeFilters, setActiveFilters] = useState<string[]>([
    "Toàn trường",
    "Đang mở",
    "Đã đóng",
    "Chưa mở",
  ]);
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter));
  };

  const formatDateRange = () => {
    if (!dateRange.from && !dateRange.to) return "";
    if (dateRange.from && !dateRange.to) {
      return dateRange.from.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    }
    if (dateRange.from && dateRange.to) {
      const from = dateRange.from.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      const to = dateRange.to.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      return `${from} - ${to}`;
    }
    return "";
  };

  // Mock course data
  const courses = [
    {
      id: 1,
      code: "ACC101",
      name: "Accounting",
      time: "08/10/2024 - 14/12/2024",
      status: "Đã đóng",
      info: "N/A",
    },
    {
      id: 2,
      code: "BDI301",
      name: "Big Data Introduction",
      time: "08/10/2024 - 14/12/2024",
      status: "Kết thúc",
      info: "N/A",
    },
    {
      id: 3,
      code: "CEA201",
      name: "Computer organization and architecture",
      time: "08/10/2024 - 14/12/2024",
      status: "Đang mở",
      info: "N/A",
    },
    {
      id: 4,
      code: "CSD201",
      name: "Data Structures And Algorithms",
      time: "08/10/2024 - 14/12/2024",
      status: "Đang mở",
      info: "N/A",
    },
    {
      id: 5,
      code: "DBM301",
      name: "Database Management System",
      time: "08/10/2024 - 14/12/2024",
      status: "Đang mở",
      info: "N/A",
    },
    {
      id: 6,
      code: "DBI202",
      name: "Introduction to Databases",
      time: "08/10/2024 - 14/12/2024",
      status: "Chưa mở",
      info: "N/A",
    },
    {
      id: 7,
      code: "ENT503",
      name: "Entrepreneurship",
      time: "08/10/2024 - 14/12/2024",
      status: "Chưa mở",
      info: "N/A",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Đang mở":
        return "bg-green-100";
      case "Đã đóng":
        return "bg-red-50";
      case "Kết thúc":
        return "bg-gray-50";
      case "Chưa mở":
        return "bg-yellow-50";
      default:
        return "bg-white";
    }
  };

  return (
    <div className="bg-white rounded-[14px] p-5 border border-gray-200 mb-4">
      {/* Title and Filter Dropdown */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[#101828]">Danh sách môn học</h2>

      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        
          <Select defaultValue="all">
            <SelectTrigger className="w-[80px]">
              <div className="flex items-center gap-2 text-s">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Lọc" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Lọc</SelectItem>
              <SelectItem value="open">Đang mở</SelectItem>
              <SelectItem value="closed">Đã đóng</SelectItem>
              <SelectItem value="not-open">Chưa mở</SelectItem>
              <SelectItem value="ended">Kết thúc</SelectItem>
            </SelectContent>
          </Select>

          {/* Date Range Picker */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={`justify-start text-left ${dateRange.from || dateRange.to ? 'w-auto' : 'w-[40px]'} ${!dateRange.from && !dateRange.to ? 'px-2' : ''}`}
              >
                <CalendarIcon className={`h-4 w-4 ${dateRange.from || dateRange.to ? 'mr-2' : ''}`} />
                {formatDateRange()}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="range"
                selected={dateRange}
                onSelect={(range) => setDateRange(range || { from: undefined, to: undefined })}
                initialFocus
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        
        {activeFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => removeFilter(filter)}
            className="flex items-center gap-2 px-3 py-0.5 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <span className="text-[14px] text-[#101828]">{filter}</span>
            <X className="w-4 h-4 text-[#6a7282]" />
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto overflow-y-auto max-h-[280px] border border-gray-200 rounded-lg">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-white z-10">
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">#</th>
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">Mã môn</th>
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">Tên môn</th>
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">Thời gian</th>
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">Trạng thái</th>
              <th className="text-left py-2 px-3 text-[14px] text-[#6a7282]">Thông tin thêm</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr
                key={course.id}
                className={`border-b border-gray-100 ${getStatusColor(course.status)}`}
              >
                <td className="py-2 px-3 text-[14px] text-[#101828]">{index + 1}</td>
                <td className="py-2 px-3 text-[14px]">
                  <a href="#" className="text-blue-600 underline decoration-dashed hover:text-blue-800">
                    {course.code}
                  </a>
                </td>
                <td className="py-2 px-3 text-[14px] text-[#101828]">{course.name}</td>
                <td className="py-2 px-3 text-[14px] text-[#6a7282]">{course.time}</td>
                <td className="py-2 px-3 text-[14px] text-[#101828]">{course.status}</td>
                <td className="py-2 px-3 text-[14px] text-[#6a7282]">{course.info}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Schedule Card Component - copied from home page
function ScheduleCardIcon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <Clock className="w-5 h-5 text-[#eb730c]" strokeWidth={1.66667} />
    </div>
  );
}

function ScheduleCardTitle() {
  return (
    <div className="content-stretch flex gap-[6px] h-[20px] items-start relative shrink-0" data-name="CardTitle">
      <ScheduleCardIcon />
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#1e1e1e] text-[16px] text-nowrap whitespace-pre">
        Lịch học
      </p>
    </div>
  );
}

function ScheduleCardHeader() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="CardHeader">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start justify-center px-[10px] py-px relative">
        <ScheduleCardTitle />
      </div>
    </div>
  );
}

function ScheduleTableHead() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[145px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        DATE
      </p>
    </div>
  );
}

function ScheduleTableHead1() {
  return (
    <div className="absolute h-[40px] left-[145px] top-0 w-[200px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SLOT
      </p>
    </div>
  );
}

function ScheduleTableHead2() {
  return (
    <div className="absolute h-[40px] left-[345px] top-0 w-[100px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        ROOM
      </p>
    </div>
  );
}

function ScheduleTableHead3() {
  return (
    <div className="absolute h-[40px] left-[445px] top-0 w-[100px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SUB.CODE
      </p>
    </div>
  );
}

function ScheduleTableHead4() {
  return (
    <div className="absolute h-[40px] left-[545px] top-0 w-[230px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SUBJECT
      </p>
    </div>
  );
}

function ScheduleTableHead5() {
  return (
    <div className="absolute h-[40px] left-[775px] top-0 w-[100px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        FACULTY
      </p>
    </div>
  );
}

function ScheduleTableHead6() {
  return (
    <div className="absolute h-[40px] left-[875px] top-0 w-[150px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        CSD
      </p>
    </div>
  );
}

function ScheduleTableHead7() {
  return (
    <div className="absolute h-[40px] left-[1025px] top-0 w-[120px]" data-name="TableHead">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        EVALUATE
      </p>
    </div>
  );
}

function ScheduleTableRow() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[1060.41px]" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <ScheduleTableHead />
      <ScheduleTableHead1 />
      <ScheduleTableHead2 />
      <ScheduleTableHead3 />
      <ScheduleTableHead4 />
      <ScheduleTableHead5 />
      <ScheduleTableHead6 />
      <ScheduleTableHead7 />
    </div>
  );
}

function ScheduleTableHeader() {
  return (
    <div className="absolute h-[40px] left-[0.33px] top-[-0.33px] w-[718px]" data-name="TableHeader">
      <ScheduleTableRow />
    </div>
  );
}

function ScheduleTableCell() {
  return (
    <div className="absolute h-[49px] left-0 top-0 w-[175px]" data-name="TableCell">
      <div className="absolute left-[8px] top-[3px] max-w-[160px] flex items-start gap-1">
        <a href="#" className="font-['Arimo:Regular',sans-serif] font-bold leading-[20px] text-[14px] text-neutral-950 hover:text-blue-600 break-words">
          <span style={{ color: "#00d17aff", fontSize: "18px", fontWeight: "bold" }} className="blink-animation">ᯤ</span>{" "}
          <span className="underline decoration-dashed">Chủ nhật, ngày 02/11/2025</span>
        </a>
      </div>
    </div>
  );
}

function ScheduleTableCell1() {
  return (
    <div className="absolute h-[48.667px] left-[145px] top-0 w-[200px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[180px]">
        <div className="block mb-0">Theory (Lý thuyết)</div>
        <div className="block">Từ 09:00:00 đến 12:00:00</div>
      </div>
    </div>
  );
}

function ScheduleTableCell2() {
  return (
    <div className="absolute h-[48.667px] left-[345px] top-0 w-[100px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[90px]">
        <div className="block mb-0">Class</div>
        <div className="block">Mazda #204</div>
      </div>
    </div>
  );
}

function ScheduleTableCell3() {
  return (
    <div className="absolute h-[48.667px] left-[445px] top-0 w-[100px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        MLR501.22
      </div>
    </div>
  );
}

function ScheduleTableCell4() {
  return (
    <div className="absolute h-[48.667px] left-[545px] top-0 w-[220px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[182px]">
        Phương pháp học tập và nghiên cứu khoa học
      </div>
    </div>
  );
}

function ScheduleTableCell5() {
  return (
    <div className="absolute h-[48.667px] left-[765px] top-0 w-[100px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.vuongnl
      </div>
    </div>
  );
}

function ScheduleTableCell6() {
  return (
    <div className="absolute h-[48.667px] left-[865px] top-0 w-[150px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[118px]">
        Hồ Thị Bích Ngân - Full
      </div>
    </div>
  );
}

function ScheduleTableCell7() {
  return <div className="absolute h-[49px] left-[1015px] top-0 w-[120px]" data-name="TableCell" />;
}

function ScheduleTableRow1() {
  return (
    <div className="absolute h-[48.667px] left-0 top-0 w-[1060.41px]" data-name="TableRow" style={{ background: "rgba(226, 231, 237, 0.5)" }}>
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <ScheduleTableCell />
      <ScheduleTableCell1 />
      <ScheduleTableCell2 />
      <ScheduleTableCell3 />
      <ScheduleTableCell4 />
      <ScheduleTableCell5 />
      <ScheduleTableCell6 />
      <ScheduleTableCell7 />
    </div>
  );
}

function ScheduleTableCell8() {
  return (
    <div className="absolute h-[48.667px] left-0 top-0 w-[145px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[125px]">
        Chủ nhật, ngày 02/11/2025
      </p>
    </div>
  );
}

function ScheduleTableCell9() {
  return (
    <div className="absolute h-[48.667px] left-[145px] top-0 w-[200px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[180px]">
        <p className="mb-0">Theory (Lý thuyết)</p>
        <p>Từ 13:30:00 đến 16:30:00</p>
      </div>
    </div>
  );
}

function ScheduleTableCell10() {
  return (
    <div className="absolute h-[48.667px] left-[345px] top-0 w-[100px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[90px]">
        <p className="mb-0">Class</p>
        <p>Mazda #204</p>
      </div>
    </div>
  );
}

function ScheduleTableCell11() {
  return (
    <div className="absolute h-[48.667px] left-[445px] top-0 w-[100px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        MLR501.22
      </p>
    </div>
  );
}

function ScheduleTableCell12() {
  return (
    <div className="absolute h-[48.667px] left-[545px] top-0 w-[230px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[182px]">
        Phương pháp học tập và nghiên cứu khoa học
      </p>
    </div>
  );
}

function ScheduleTableCell13() {
  return (
    <div className="absolute h-[48.667px] left-[775px] top-0 w-[100px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.vuongnl
      </p>
    </div>
  );
}

function ScheduleTableCell14() {
  return <div className="absolute h-[48.667px] left-[875px] top-0 w-[150px]" data-name="TableCell" />;
}

function ScheduleTableCell15() {
  return <div className="absolute h-[48px] left-[1025px] top-[0.33px] w-[120px]" data-name="TableCell" />;
}

function ScheduleTableRow2() {
  return (
    <div className="absolute h-[48.667px] left-0 top-[48.67px] w-[1060.41px]" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none" />
      <ScheduleTableCell8 />
      <ScheduleTableCell9 />
      <ScheduleTableCell10 />
      <ScheduleTableCell11 />
      <ScheduleTableCell12 />
      <ScheduleTableCell13 />
      <ScheduleTableCell14 />
      <ScheduleTableCell15 />
    </div>
  );
}

function ScheduleTableCell16() {
  return (
    <div className="absolute h-[48.333px] left-0 top-0 w-[145px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[125px]">
        Thứ 7, ngày 08/11/2025
      </p>
    </div>
  );
}

function ScheduleTableCell17() {
  return (
    <div className="absolute h-[48.333px] left-[145px] top-0 w-[200px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[180px]">
        <p className="mb-0">Theory (Lý thuyết)</p>
        <p>Từ 13:30:00 đến 16:30:00</p>
      </div>
    </div>
  );
}

function ScheduleTableCell18() {
  return (
    <div className="absolute h-[48.333px] left-[345px] top-0 w-[100px]" data-name="TableCell">
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[90px]">
        <p className="mb-0">Class</p>
        <p>Mazda #204</p>
      </div>
    </div>
  );
}

function ScheduleTableCell19() {
  return (
    <div className="absolute h-[48.333px] left-[445px] top-0 w-[100px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        SWM501.21
      </p>
    </div>
  );
}

function ScheduleTableCell20() {
  return (
    <div className="absolute h-[48.333px] left-[545px] top-0 w-[230px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[190px]">
        Quản trị dự án phần mềm nâng cao
      </p>
    </div>
  );
}

function ScheduleTableCell21() {
  return (
    <div className="absolute h-[48.333px] left-[775px] top-0 w-[100px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.tructt
      </p>
    </div>
  );
}

function ScheduleTableCell22() {
  return (
    <div className="absolute h-[48.333px] left-[875px] top-0 w-[150px]" data-name="TableCell">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[108px]">
        Session không có Mama (N/A)
      </p>
    </div>
  );
}

function ScheduleTableCell23() {
  return <div className="absolute h-[49px] left-[1025px] top-[-0.33px] w-[120px]" data-name="TableCell" />;
}

function ScheduleTableRow3() {
  return (
    <div className="absolute h-[48.333px] left-0 top-[97.33px] w-[1060.41px]" data-name="TableRow">
      <ScheduleTableCell16 />
      <ScheduleTableCell17 />
      <ScheduleTableCell18 />
      <ScheduleTableCell19 />
      <ScheduleTableCell20 />
      <ScheduleTableCell21 />
      <ScheduleTableCell22 />
      <ScheduleTableCell23 />
    </div>
  );
}

function ScheduleTableBody() {
  return (
    <div className="absolute h-[146px] left-[0.33px] top-[39.67px] w-[718px]" data-name="TableBody">
      <ScheduleTableRow1 />
      <ScheduleTableRow2 />
      <ScheduleTableRow3 />
    </div>
  );
}

function ScheduleTable() {
  return (
    <div className="[grid-area:1_/_1] h-[200px] relative shrink-0 min-w-[1100px]" data-name="Table">
      <ScheduleTableHeader />
      <ScheduleTableBody />
    </div>
  );
}

function ScheduleTable1() {
  return (
    <div
      className="grid grid-cols-[repeat(1,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] h-[210px] overflow-x-auto overflow-y-hidden relative shrink-0 w-full [&::-webkit-scrollbar]:h-3 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-400"
      data-name="Table"
    >
      <ScheduleTable />
    </div>
  );
}

function ScheduleAppTable() {
  return (
    <div className="relative shrink-0 w-full" data-name="App_table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <ScheduleTable1 />
      </div>
    </div>
  );
}

function ScheduleCard() {
  return (
    <div className="bg-white h-[300px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[300px] items-start p-[0.667px] relative w-full">
          <ScheduleCardHeader />
          From to
          <ScheduleAppTable />
          <div className="flex justify-end w-full mt-2 px-2">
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
      </div>
    </div>
  );
}

// Semester Card Component
function SemesterCard({
  semester,
  isExpanded,
  onToggle,
}: {
  semester: (typeof learningPathData.semesters)[0];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const Icon =
    semester.status === "completed"
      ? CheckCircle
      : semester.status === "current"
      ? Circle
      : Lock;

  return (
    <div className="bg-white rounded-[14px] border border-gray-200 overflow-hidden">
      {/* Semester Header */}
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <Icon
            className={`w-6 h-6 ${
              semester.status === "completed"
                ? "text-green-600"
                : semester.status === "current"
                ? "text-blue-600"
                : "text-gray-400"
            }`}
          />
          <div className="text-left">
            <h3 className="text-[#101828]">{semester.name}</h3>
            <p className="text-[#6a7282] text-[14px]">
              {semester.courses.length} môn học
              {semester.status === "completed" && ` • GPA: ${semester.gpa.toFixed(2)}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={semester.status} />
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          )}
        </div>
      </button>

      {/* Semester Courses */}
      {isExpanded && (
        <div className="border-t border-gray-200 px-4 py-3">
          <div className="space-y-2">
            {semester.courses.map((course) => (
              <div
                key={course.id}
                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-[14px]">
                        {course.code}
                      </span>
                    </div>
                    <h4 className="text-[#101828] mb-1">{course.name}</h4>
                    <p className="text-[#6a7282] text-[14px]">
                      Giảng viên: {course.faculty}
                    </p>
                  </div>
                  <div className="text-right">
                    {course.grade !== null ? (
                      <div>
                        <div
                          className={`text-[24px] ${
                            course.grade >= 8.5
                              ? "text-green-600"
                              : course.grade >= 7.0
                              ? "text-blue-600"
                              : course.grade >= 5.5
                              ? "text-yellow-600"
                              : "text-red-600"
                          }`}
                        >
                          {course.grade.toFixed(1)}
                        </div>
                        <p className="text-[#6a7282] text-[12px]">Điểm</p>
                      </div>
                    ) : (
                      <div className="text-[#9ca3af] text-[14px]">
                        {semester.status === "upcoming" ? "Chưa mở" : "Chưa có điểm"}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LearningPathPage() {
  {/* Placeholder for message content - a content card*/}
  return (    
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <Route className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Lịch trình & Môn học</h1>
          </div>
          <p className="text-[#6a7282] mb-2">
            Chú thích: Đây là trang tạm thời 
          </p>
        </div>
      </div>
    </div>
  );
}
