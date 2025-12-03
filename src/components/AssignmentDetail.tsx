import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  FileText,
  Upload,
  CheckCircle2,
  Paperclip,
} from "lucide-react";

interface Assignment {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  points: number;
  submitted: boolean;
  status: "not_started" | "submitted" | "completed";
}

interface AssignmentDetailProps {
  assignment: Assignment;
  onBack: () => void;
}

export function AssignmentDetail({
  assignment,
  onBack,
}: AssignmentDetailProps) {
  const [isSubmitted, setIsSubmitted] = useState(assignment.submitted);
  const [isDone, setIsDone] = useState(assignment.status === "completed");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      setIsSubmitted(true);
      // In a real app, this would upload the file
    }
  };

  const handleMarkDone = () => {
    setIsDone(!isDone);
    // In a real app, this would update the backend
  };

  return (
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#155dfc] hover:text-[#0d4acf] mb-6 -mt-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay lại lớp học</span>
        </button>

        {/* Assignment Header */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-[#101828] mb-2">{assignment.title}</h1>
              <div className="flex items-center gap-4 text-[#6a7282]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-black" />
                  <span className="text-[14px]">Hạn nộp: {assignment.dueDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-black" />
                  <span className="text-[14px]">{assignment.points} điểm</span>
                </div>
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-lg ${
                isDone
                  ? "bg-green-100 text-green-700"
                  : isSubmitted
                  ? "bg-blue-100 text-blue-600"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {isDone ? "Hoàn thành" : isSubmitted ? "Đã nộp" : "Chưa nộp"}
            </div>
          </div>

          {/* Assignment Description */}
          <div className="border-t border-gray-100 pt-4">
            <h3 className="text-[#101828] mb-2">Mô tả bài tập</h3>
            <p className="text-[#6a7282] leading-relaxed">
              {assignment.description}
            </p>
          </div>
        </div>

        {/* Submission Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200">
          <h3 className="text-[#101828] mb-4">Nộp bài</h3>

          {!isSubmitted ? (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-[#6a7282] mb-4">
                  Kéo thả file hoặc chọn file để tải lên
                </p>
                <label className="inline-block">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="bg-[#155dfc] text-white px-6 py-2 rounded-lg hover:bg-[#0d4acf] transition-colors cursor-pointer inline-block">
                    Chọn file
                  </span>
                </label>
                {selectedFile && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-[#364153]">
                    <Paperclip className="w-4 h-4 text-black" />
                    <span className="text-[14px]">{selectedFile.name}</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleSubmit}
                disabled={!selectedFile}
                className="w-full bg-[#155dfc] text-white px-6 py-3 rounded-lg hover:bg-[#0d4acf] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Nộp bài
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-green-800">
                    Bài tập đã được nộp thành công
                  </p>
                  <p className="text-green-600 text-[14px] mt-1">
                    Nộp lúc: {new Date().toLocaleString("vi-VN")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleMarkDone}
                  className={`flex-1 px-6 py-3 rounded-lg transition-colors ${
                    isDone
                      ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {isDone ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu hoàn thành"}
                </button>
              </div>

              {selectedFile && (
                <div className="border border-gray-200 rounded-lg p-4">
                  <p className="text-[#6a7282] mb-2">File đã nộp:</p>
                  <div className="flex items-center gap-2 text-[#364153]">
                    <Paperclip className="w-4 h-4 text-black" />
                    <span className="text-[14px]">{selectedFile.name}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
