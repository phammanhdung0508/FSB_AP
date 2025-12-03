import { useState } from "react";
import {
  MessageSquare,
  Send,
  Users,
  Search,
  Filter,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
} from "lucide-react";

// Mock data for messages
const messagesData = [
  {
    id: 1,
    sender: "gv.tructt",
    name: "Trúc TT",
    avatar: "TT",
    message: "Các em nhớ nộp bài tập tuần này trước 23:59 hôm nay nhé!",
    time: "14:30",
    unread: true,
    isTeacher: true,
  },
  {
    id: 2,
    sender: "gv.vuongnl",
    name: "Vượng NL",
    avatar: "VN",
    message: "Bài giảng tuần 3 đã được upload lên hệ thống.",
    time: "09:15",
    unread: false,
    isTeacher: true,
  },
  {
    id: 3,
    sender: "Nguyễn Văn A",
    name: "Nguyễn Văn A",
    avatar: "NA",
    message: "Thầy ơi, em có câu hỏi về phần database...",
    time: "Hôm qua",
    unread: false,
    isTeacher: false,
  },
  {
    id: 4,
    sender: "Trần Thị B",
    name: "Trần Thị B",
    avatar: "TB",
    message: "Cảm ơn thầy đã giải thích rõ ràng!",
    time: "2 ngày",
    unread: false,
    isTeacher: false,
  },
];

// Mock conversation data
const conversationData = [
  {
    id: 1,
    sender: "Bạn",
    message: "Thầy ơi, em có thể hỏi về phần Product Backlog được không ạ?",
    time: "13:38",
    isTeacher: false,
  },
  {
    id: 2,
    sender: "gv.tructt",
    message: "Được em, em cứ hỏi đi. Product Backlog là danh sách các yêu cầu được sắp xếp theo độ ưu tiên trong phương pháp Agile.",
    time: "13:40",
    isTeacher: true,
  },
  {
    id: 3,
    sender: "Bạn",
    message: "Vậy thì làm thế nào để ưu tiên các yêu cầu ạ?",
    time: "13:42",
    isTeacher: false,
  },
  {
    id: 4,
    sender: "gv.tructt",
    message: "Có nhiều cách ưu tiên như MoSCoW method (Must have, Should have, Could have, Won't have) hoặc sử dụng điểm story point.",
    time: "13:45",
    isTeacher: true,
  },
];

export function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const selectedMessage = messagesData.find(msg => msg.id === selectedConversation);

  {/* Placeholder for message content - a content card*/}
  return (    
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Tin nhắn & Liên lạc</h1>
          </div>
          <p className="text-[#6a7282] mb-2">
            Chú thích: Đây là trang tạm thời - nằm ngoài phạm vi bài làm dự án
          </p>
          <p className="text-[#6a7282]">
            Trang này sẽ cung cấp những thông tin và chức năng sau:
            <br />
            - Tương tác và trao đổi qua tin nhắn giữa học viên và giảng viên, 
            giữa các học viên với nhau, và giữa học viên và các bộ phận/cán bộ học vụ/hành chính.
            Hỗ trợ trao đổi 1-1 hoặc theo nhóm.
            Ngoài ra có thể tích hợp với Zalo để tự động gửi thông báo
            tới zalo khi có tin nhắn xuất hiện.
            <br />
            - Ngoài ra nó cung cấp thông tin liên lạc (số điện thoại, zalo, email)
            của giảng viên liên quan, các bạn trong cùng lớp, và cán bộ phụ trách lớp.
          </p>
          </div>
        </div>
      </div>
  );

  return (
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Tin nhắn & Liên lạc</h1>
          </div>
          <p className="text-[#6a7282] mb-6">
            Trao đổi, liên lạc với giảng viên và bạn học
          </p>

          {/* Search and Filter */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />
              <input
                type="text"
                placeholder="Tìm kiếm tin nhắn..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4 text-black" />
              <span>Lọc</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[14px] border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-[#101828] font-semibold">Hộp thư</h2>
              </div>
              <div className="max-h-[600px] overflow-y-auto">
                {messagesData.map((message) => (
                  <button
                    key={message.id}
                    onClick={() => setSelectedConversation(message.id)}
                    className={`w-full p-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                      selectedConversation === message.id ? "bg-blue-50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold ${
                        message.isTeacher ? "bg-blue-600" : "bg-gray-600"
                      }`}>
                        {message.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className={`text-sm font-medium truncate ${
                            message.isTeacher ? "text-blue-600" : "text-[#101828]"
                          }`}>
                            {message.name}
                          </p>
                          <span className="text-xs text-[#6a7282]">{message.time}</span>
                        </div>
                        <p className="text-sm text-[#6a7282] truncate">{message.message}</p>
                        {message.unread && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-1"></div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Conversation View */}
          <div className="lg:col-span-2">
            {selectedConversation ? (
              <div className="bg-white rounded-[14px] border border-gray-200 overflow-hidden">
                {/* Conversation Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold ${
                        selectedMessage?.isTeacher ? "bg-blue-600" : "bg-gray-600"
                      }`}>
                        {selectedMessage?.avatar}
                      </div>
                      <div>
                        <p className="text-[#101828] font-semibold">{selectedMessage?.name}</p>
                        <p className="text-[#6a7282] text-sm">
                          {selectedMessage?.isTeacher ? "Giảng viên" : "Sinh viên"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Phone className="w-4 h-4 text-[#6a7282]" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Video className="w-4 h-4 text-[#6a7282]" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-[#6a7282]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 max-h-[400px] overflow-y-auto">
                  <div className="space-y-4">
                    {conversationData.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.sender === "Bạn" ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[70%] p-3 rounded-lg ${
                          msg.sender === "Bạn"
                            ? "bg-blue-600 text-white"
                            : msg.isTeacher
                            ? "bg-blue-50 text-[#101828]"
                            : "bg-gray-100 text-[#101828]"
                        }`}>
                          <p className="text-sm">{msg.message}</p>
                          <p className={`text-xs mt-1 ${
                            msg.sender === "Bạn" ? "text-blue-100" : "text-[#6a7282]"
                          }`}>
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-4 h-4 text-[#6a7282]" />
                    </button>
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Nhập tin nhắn..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[14px] border border-gray-200 p-8 text-center">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-[#6a7282]">Chọn một cuộc trò chuyện để bắt đầu</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}