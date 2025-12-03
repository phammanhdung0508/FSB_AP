import { Award } from "lucide-react";

interface Grade {
  courseCode: string;
  courseName: string;
  grade: string;
}

export function GradesCard() {
  const grades: Grade[] = [
    { courseCode: "DSP501.21", courseName: "Xử lý tín hiệu số", grade: "8.0" },
    { courseCode: "PHI501.20", courseName: "Triết học", grade: "7.5" },
    { courseCode: "SWM501.21", courseName: "Quản trị dự án nâng cao", grade: "8.0" },
    { courseCode: "PPR501.21", courseName: "Python", grade: "7.0" },
    { courseCode: "MLR501.22", courseName: "PP Nghiên Cứu KH", grade: "Đang cập nhật..." },
  ];

  return (
    <div className="bg-white rounded-[14px] border-[0.667px] border-[rgba(0,0,0,0.1)] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Award className="w-5 h-5 text-black" strokeWidth={1.66667} />
        <h2 className="font-['Arimo:Regular',sans-serif] text-[16px] text-neutral-950">
          Điểm số
        </h2>
      </div>

      {/* Grades Table */}
      <div className="overflow-y-scroll h-[130px]">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-neutral-950">
                Mã môn
              </th>
              <th className="text-left py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-neutral-950">
                Tên môn
              </th>
              <th className="text-left py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-neutral-950">
                Điểm số
              </th>
            </tr>
          </thead>
          <tbody>
            {[...grades].reverse().map((grade, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-[#101828]">
                  {grade.courseCode}
                </td>
                <td className="py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-[#101828]">
                  {grade.courseName}
                </td>
                <td className="py-1.5 px-2 font-['Arimo:Regular',sans-serif] text-[14px] text-[#101828]">
                  {grade.grade}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
