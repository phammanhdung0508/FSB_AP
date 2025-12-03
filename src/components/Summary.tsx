import { TrendingUp, BookOpen, Award, Circle, LayoutDashboard } from "lucide-react";

interface SummaryProps {
  completedSubjects: number;
  totalSubjects: number;
  currentCourses: number;
  completedSeminars: number;
  totalSeminars: number;
  currentGPA: number;
  progressPercentage: number;
}

export function Summary({
  completedSubjects,
  totalSubjects,
  currentCourses,
  completedSeminars,
  totalSeminars,
  currentGPA,
  progressPercentage,
}: SummaryProps) {
  return (
    <div className="bg-white rounded-[14px] p-6 mb-4 border border-gray-200 h-full">
      <div className="flex items-center gap-2 mb-3">
        <LayoutDashboard className="w-5 h-5 text-black" strokeWidth={1.66667} />
        <h2 className="font-['Arimo:Regular',sans-serif] text-[16px] text-neutral-950">Summary</h2>
      </div>
      
      {/* Overview Stats */}
      <div className="flex flex-wrap gap-2">
        <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-1.5 mb-0.5">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <p className="text-[rgb(56,56,56)] text-[13px]">Số môn: </p>
            <p className="text-[#101828] text-[14px] font-bold">
              {completedSubjects}/{totalSubjects}
            </p>
          </div>
        </div>

        <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="flex items-center gap-1.5 mb-0.5">
            <Circle className="w-4 h-4 text-yellow-600" />
            <p className="text-[rgb(56,56,56)] text-[13px]">Đang học: </p>
            <p className="text-[#101828] text-[14px] font-bold">
              {currentCourses} môn
            </p>
          </div>
        </div>

        <div className="p-2 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-1.5 mb-0.5">
            <BookOpen className="w-4 h-4 text-purple-600" />
            <p className="text-[rgb(56,56,56)] text-[13px]">Hội Thảo/Bài viết: </p>
            <p className="text-[#101828] text-[14px] font-bold">
              {completedSeminars}/{totalSeminars}
            </p>
          </div>
        </div>

        <div className="p-2 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-1.5 mb-0.5">
            <Award className="w-4 h-4 text-green-600" />
            <p className="text-[rgb(56,56,56)] text-[13px]">GPA: </p>
            <p className="text-green-600 text-[14px] font-bold">
              {currentGPA.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="p-2 bg-gradient-to-br from-blue-50 to-yellow-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-1.5 mb-0.5">
            <TrendingUp className="w-4 h-4" style={{ color: "#0099cc" }} />
            <p className="text-[rgb(56,56,56)] text-[13px]">Tiến độ: </p>
            <p
              className="text-[14px] bg-clip-text text-transparent font-bold"
              style={{
                backgroundImage: "linear-gradient(to right, #0099cc, #cc9600)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {progressPercentage.toFixed(0)}%
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-2">
        <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r h-full transition-all duration-500"
            style={{
              width: `${progressPercentage}%`,
              backgroundImage: "linear-gradient(to right, #0099cc, #cc9600)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
