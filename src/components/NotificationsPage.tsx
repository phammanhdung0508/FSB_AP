import { Bell } from "lucide-react";

export function NotificationsPage() {
  {/* Placeholder for message content - a content card*/}
  return (
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Thông báo và nhắc việc</h1>
          </div>
          <p className="text-[#6a7282] mb-2">
            Chú thích: Đây là trang tạm thời - nằm ngoài phạm vi bài làm dự án
          </p>
          <p className="text-[#6a7282]">
            Trang này sẽ cung cấp những thông tin và chức năng sau:
            <br />
            - Hiển thị các thông báo quan trọng từ nhà trường, giảng viên, và hệ thống
            <br />
            - Nhắc việc về các deadline, lịch học, lịch thi, và các sự kiện sắp tới
            <br />
            - Tích hợp với lịch cá nhân để quản lý thời gian hiệu quả
            <br />
            - Cho phép đánh dấu đã đọc, lưu trữ, hoặc xóa thông báo
          </p>
        </div>
      </div>
    </div>
  );
}
