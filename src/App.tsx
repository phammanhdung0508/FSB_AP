import {
  Home,
  Bell,
  Calendar,
  BookOpen,
  TrendingUp,
  MessageSquare,
  FileText,
  Clock,
  GraduationCap,
  User,
  Facebook,
  Linkedin,
  Twitter,
  Award,
  FileCheck,
  MessagesSquare,
  Users,
  Info,
  Radio,
  Route,
} from "lucide-react";
import { useState } from "react";
import { ClassesPage } from "./components/ClassesPage";
import { LearningPathPage } from "./components/LearningPathPage";
import { Summary } from "./components/Summary";
import { GradesCard } from "./components/GradesCard";
import { MessagesPage } from "./components/MessagesPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { TeacherPage } from "./components/TeacherPage";

function Icon({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Home
        className={`w-5 h-5 ${isActive ? "text-white" : "text-black"}`}
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[69.063px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[69.063px]">
        <p
          className={`absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-nowrap ${isActive ? "text-white" : "text-black"} top-[-1.67px] whitespace-pre`}
        >
          Trang chủ
        </p>
      </div>
    </div>
  );
}

function Button({
  onClick,
  isActive,
}: {
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[16px] w-[223.333px] cursor-pointer transition-colors ${isActive
        ? "bg-[#6d6d6d] hover:bg-[#5d5d5d]"
        : "hover:bg-gray-200"
        }`}
      data-name="Button"
    >
      <Icon isActive={isActive} />
      <Text isActive={isActive} />
    </div>
  );
}

function Icon1() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Bell
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text1() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[76.594px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[76.594px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Thông báo
        </p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[172px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <Icon1 />
      <Text1 />
    </div>
  );
}

function Icon2() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Calendar
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text2() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[58.063px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[58.063px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Lịch học
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[120px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors hidden"
      data-name="Button"
    >
      <Icon2 />
      <Text2 />
    </div>
  );
}

function Icon3({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <BookOpen
        className={`w-5 h-5 ${isActive ? "text-white" : "text-black"}`}
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text3({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[56.698px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[56.698px]">
        <p
          className={`absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 ${isActive ? "text-white" : "text-black"} text-[16px] text-nowrap top-[-1.67px] whitespace-pre`}
        >
          Lớp học <span style={{ color: "#00d17aff", fontSize: "18px", fontWeight: "bold" }} className="blink-animation">ᯤ</span>{" "}

        </p>
      </div>
    </div>
  );
}

function Button3({
  onClick,
  isActive,
}: {
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[68px] w-[223.333px] cursor-pointer transition-colors ${isActive
        ? "bg-[#6d6d6d] hover:bg-[#5d5d5d]"
        : "hover:bg-gray-200"
        }`}
      data-name="Button"
    >
      <Icon3 isActive={isActive} />
      <Text3 isActive={isActive} />
    </div>
  );
}

function Icon4({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Route
        className={`w-5 h-5 ${isActive ? "text-white" : "text-[#364153]"}`}
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text4({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[97.24px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[97.24px]">
        <p
          className={`absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 ${isActive ? "text-white" : "text-[#364153]"} text-[16px] text-nowrap top-[-1.67px] whitespace-pre`}
        >
          Lịch trình & Môn học
        </p>
      </div>
    </div>
  );
}

function Button4({
  onClick,
  isActive,
}: {
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[120px] w-[223.333px] cursor-pointer transition-colors ${isActive
        ? "bg-[#6d6d6d] hover:bg-[#5d5d5d]"
        : "hover:bg-gray-200"
        }`}
      data-name="Button"
    >
      <Icon4 isActive={isActive} />
      <Text4 isActive={isActive} />
    </div>
  );
}

function Icon5({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <MessageSquare
        className={`w-5 h-5 ${isActive ? "text-white" : "text-[#364153]"}`}
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text5({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[61px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[61px]">
        <p className={`absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-nowrap ${isActive ? "text-white" : "text-[#364153]"} top-[-1.67px] whitespace-pre`}>
          Tin nhắn  & Liên lạc
        </p>
      </div>
    </div>
  );
}

function Button5({
  onClick,
  isActive,
}: {
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[224px] w-[223.333px] cursor-pointer transition-colors ${isActive
        ? "bg-[#6d6d6d] hover:bg-[#5d5d5d]"
        : "hover:bg-gray-200"
        }`}
      data-name="Button"
    >
      <Icon5 isActive={isActive} />
      <Text5 isActive={isActive} />
    </div>
  );
}

function IconNotifications({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Bell
        className={`w-5 h-5 ${isActive ? "text-white" : "text-[#364153]"}`}
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextNotifications({ isActive }: { isActive?: boolean }) {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[180px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[180px]">
        <p className={`absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-nowrap ${isActive ? "text-white" : "text-[#364153]"} top-[-1.67px] whitespace-pre`}>
          Thông báo & Nhắc việc{" "}
        </p>
      </div>
    </div>
  );
}

function ButtonNotifications({
  onClick,
  isActive,
}: {
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[172px] w-[223.333px] cursor-pointer transition-colors ${isActive
        ? "bg-[#6d6d6d] hover:bg-[#5d5d5d]"
        : "hover:bg-gray-200"
        }`}
      data-name="Button"
    >
      <div className="relative">
        <IconNotifications isActive={isActive} />
        <span style={{ color: "#bd5f3dff", fontSize: "18px", position: "absolute", top: "-15px", right: "-8px" }}>●</span>
      </div>
      <TextNotifications isActive={isActive} />
    </div>
  );
}

function Icon6() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <FileText
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text6() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[48.156px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[48.156px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Tài liệu
        </p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[328px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <Icon6 />
      <Text6 />
    </div>
  );
}

function IconMarks() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Award
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextMarks() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[62px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[62px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Điểm số
        </p>
      </div>
    </div>
  );
}

function ButtonMarks() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[380px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <IconMarks />
      <TextMarks />
    </div>
  );
}

function IconAcademicForms() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <FileCheck
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextAcademicForms() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[85px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[85px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Đơn học vụ
        </p>
      </div>
    </div>
  );
}

function ButtonAcademicForms() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[380px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <IconAcademicForms />
      <TextAcademicForms />
    </div>
  );
}

function IconFeedback() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <MessagesSquare
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextFeedback() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[130px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[130px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Phản hồi/Đề xuất
        </p>
      </div>
    </div>
  );
}

function ButtonFeedback() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[432px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <IconFeedback />
      <TextFeedback />
    </div>
  );
}

function IconSeminar() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Users
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextSeminar() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[70px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[70px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Hội Thảo/Bài viết
        </p>
      </div>
    </div>
  );
}

function ButtonSeminar() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[276px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <IconSeminar />
      <TextSeminar />
    </div>
  );
}

function IconOtherInfo() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Info
        className="w-5 h-5 text-[#364153]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function TextOtherInfo() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[130px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[130px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
          Các thông tin khác
        </p>
      </div>
    </div>
  );
}

function ButtonOtherInfo() {
  return (
    <div
      className="absolute box-border content-stretch flex gap-[12px] h-[48px] items-center left-[16px] pl-[16px] pr-0 py-0 rounded-[10px] top-[484px] w-[223.333px] cursor-pointer hover:bg-gray-200 transition-colors"
      data-name="Button"
    >
      <IconOtherInfo />
      <TextOtherInfo />
    </div>
  );
}

function Navigation({
  onNavigate,
  activePage,
}: {
  onNavigate: (page: string) => void;
  activePage: string;
}) {
  return (
    <div
      className="h-[600px] relative shrink-0 w-full"
      data-name="Navigation"
    >
      <Button
        onClick={() => onNavigate("home")}
        isActive={activePage === "home"}
      />
      <Button3
        onClick={() => onNavigate("classes")}
        isActive={activePage === "classes"}
      />
      <Button4
        onClick={() => onNavigate("learning-path")}
        isActive={activePage === "learning-path"}
      />
      <ButtonNotifications
        onClick={() => onNavigate("notifications-reminders")}
        isActive={activePage === "notifications-reminders"}
      />
      <Button5
        onClick={() => onNavigate("messages")}
        isActive={activePage === "messages"}
      />
      <ButtonSeminar />
      <Button6 />
      <ButtonAcademicForms />
      <ButtonFeedback />
      <ButtonOtherInfo />
      <Button2 />
    </div>
  );
}

function Sidebar({
  onNavigate,
  activePage,
}: {
  onNavigate: (page: string) => void;
  activePage: string;
}) {
  return (
    <div
      className="bg-gray-50 h-[1311px] relative shrink-0 w-[256px]"
      data-name="Sidebar"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0.667px_0px_0px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[1311px] items-start pl-0 pr-[0.667px] py-0 relative w-[256px]">
        <Navigation
          onNavigate={onNavigate}
          activePage={activePage}
        />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <Clock
        className="w-5 h-5 text-[#eb730c]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function CardTitle() {
  return (
    <div
      className="content-stretch flex gap-[6px] h-[20px] items-start relative shrink-0"
      data-name="CardTitle"
    >
      <Icon7 />
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#1e1e1e] text-[16px] text-nowrap whitespace-pre">
        Lịch học (từ hôm nay {/*show the current date*/ new Date().toLocaleDateString()})
      </p>
    </div>
  );
}

function CardHeader() {
  return (
    <div
      className="h-[40px] relative shrink-0"
      data-name="CardHeader"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start justify-center px-[10px] py-px relative">
        <CardTitle />
      </div>
    </div>
  );
}

function TableHead() {
  return (
    <div
      className="absolute h-[40px] left-0 top-0 w-[145px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        DATE
      </p>
    </div>
  );
}

function TableHead1() {
  return (
    <div
      className="absolute h-[40px] left-[145px] top-0 w-[200px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SLOT
      </p>
    </div>
  );
}

function TableHead2() {
  return (
    <div
      className="absolute h-[40px] left-[345px] top-0 w-[100px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        ROOM
      </p>
    </div>
  );
}

function TableHead3() {
  return (
    <div
      className="absolute h-[40px] left-[445px] top-0 w-[100px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SUB.CODE
      </p>
    </div>
  );
}

function TableHead4() {
  return (
    <div
      className="absolute h-[40px] left-[545px] top-0 w-[230px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        SUBJECT
      </p>
    </div>
  );
}

function TableHead5() {
  return (
    <div
      className="absolute h-[40px] left-[775px] top-0 w-[100px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        FACULTY
      </p>
    </div>
  );
}

function TableHead6() {
  return (
    <div
      className="absolute h-[40px] left-[875px] top-0 w-[150px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        CSD
      </p>
    </div>
  );
}

function TableHead7() {
  return (
    <div
      className="absolute h-[40px] left-[1025px] top-0 w-[120px]"
      data-name="TableHead"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[8.5px] whitespace-pre">
        EVALUATE
      </p>
    </div>
  );
}

function TableRow() {
  return (
    <div
      className="absolute h-[40px] left-0 top-0 w-[1060.41px]"
      data-name="TableRow"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
      />
      <TableHead />
      <TableHead1 />
      <TableHead2 />
      <TableHead3 />
      <TableHead4 />
      <TableHead5 />
      <TableHead6 />
      <TableHead7 />
    </div>
  );
}

function TableHeader() {
  return (
    <div
      className="absolute h-[40px] left-[0.33px] top-[-0.33px] w-[718px]"
      data-name="TableHeader"
    >
      <TableRow />
    </div>
  );
}

function TableCell() {
  return (
    <div
      className="absolute h-[49px] left-0 top-0 w-[175px]"
      data-name="TableCell"
    >
      <div className="absolute left-[8px] top-[3px] max-w-[160px] flex items-start gap-1" >
        {/* <Radio className="w-4 h-4 text-green-600 shrink-0 mt-0.5" strokeWidth={2} /> */}
        <a
          href="#"
          className="font-['Arimo:Regular',sans-serif] font-bold leading-[20px] text-[14px] text-neutral-950 hover:text-blue-600 break-words"
        >
          <span style={{ color: "#00d17aff", fontSize: "18px", fontWeight: "bold" }} className="blink-animation">ᯤ</span>{" "}
          <span className="underline decoration-dashed">
            Chủ nhật, ngày 02/11/2025
          </span>
        </a>
      </div>
    </div>
  );
}

function TableCell1() {
  return (
    <div
      className="absolute h-[48.667px] left-[145px] top-0 w-[200px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[180px]">
        <div className="block mb-0">Theory (Lý thuyết)</div>
        <div className="block">Từ 09:00:00 đến 12:00:00</div>
      </div>
    </div>
  );
}

function TableCell2() {
  return (
    <div
      className="absolute h-[48.667px] left-[345px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[90px]">
        <div className="block mb-0">Class</div>
        <div className="block">Mazda #204</div>
      </div>
    </div>
  );
}

function TableCell3() {
  return (
    <div
      className="absolute h-[48.667px] left-[445px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        MLR501.22
      </div>
    </div>
  );
}

function TableCell4() {
  return (
    <div
      className="absolute h-[48.667px] left-[545px] top-0 w-[220px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[182px]">
        Phương pháp học tập và nghiên cứu khoa học
      </div>
    </div>
  );
}

function TableCell5() {
  return (
    <div
      className="absolute h-[48.667px] left-[765px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.vuongnl
      </div>
    </div>
  );
}

function TableCell6() {
  return (
    <div
      className="absolute h-[48.667px] left-[865px] top-0 w-[150px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-bold leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[118px]">
        Hồ Thị Bích Ngân - Full
      </div>
    </div>
  );
}

function TableCell7() {
  return (
    <div
      className="absolute h-[49px] left-[1015px] top-0 w-[120px]"
      data-name="TableCell"
    />
  );
}

function TableRow1() {
  return (
    <div
      className="absolute h-[48.667px] left-0 top-0 w-[1060.41px]"
      data-name="TableRow"
      style={{ background: "rgba(226, 231, 237, 0.5)" }}
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
      />
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
    </div>
  );
}

function TableCell8() {
  return (
    <div
      className="absolute h-[48.667px] left-0 top-0 w-[145px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[125px]">
        Chủ nhật, ngày 02/11/2025
      </p>
    </div>
  );
}

function TableCell9() {
  return (
    <div
      className="absolute h-[48.667px] left-[145px] top-0 w-[200px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[180px]">
        <p className="mb-0">Theory (Lý thuyết)</p>
        <p>Từ 13:30:00 đến 16:30:00</p>
      </div>
    </div>
  );
}

function TableCell10() {
  return (
    <div
      className="absolute h-[48.667px] left-[345px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3.33px] w-[90px]">
        <p className="mb-0">Class</p>
        <p>Mazda #204</p>
      </div>
    </div>
  );
}

function TableCell11() {
  return (
    <div
      className="absolute h-[48.667px] left-[445px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        MLR501.22
      </p>
    </div>
  );
}

function TableCell12() {
  return (
    <div
      className="absolute h-[48.667px] left-[545px] top-0 w-[230px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[182px]">
        Phương pháp học tập và nghiên cứu khoa học
      </p>
    </div>
  );
}

function TableCell13() {
  return (
    <div
      className="absolute h-[48.667px] left-[775px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.vuongnl
      </p>
    </div>
  );
}

function TableCell14() {
  return (
    <div
      className="absolute h-[48.667px] left-[875px] top-0 w-[150px]"
      data-name="TableCell"
    />
  );
}

function TableCell15() {
  return (
    <div
      className="absolute h-[48px] left-[1025px] top-[0.33px] w-[120px]"
      data-name="TableCell"
    />
  );
}

function TableRow2() {
  return (
    <div
      className="absolute h-[48.667px] left-0 top-[48.67px] w-[1060.41px]"
      data-name="TableRow"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none"
      />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
    </div>
  );
}

function TableCell16() {
  return (
    <div
      className="absolute h-[48.333px] left-0 top-0 w-[145px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[125px]">
        Thứ 7, ngày 08/11/2025
      </p>
    </div>
  );
}

function TableCell17() {
  return (
    <div
      className="absolute h-[48.333px] left-[145px] top-0 w-[200px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[180px]">
        <p className="mb-0">Theory (Lý thuyết)</p>
        <p>Từ 13:30:00 đến 16:30:00</p>
      </div>
    </div>
  );
}

function TableCell18() {
  return (
    <div
      className="absolute h-[48.333px] left-[345px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <div className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[2.67px] w-[90px]">
        <p className="mb-0">Class</p>
        <p>Mazda #204</p>
      </div>
    </div>
  );
}

function TableCell19() {
  return (
    <div
      className="absolute h-[48.333px] left-[445px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        SWM501.21
      </p>
    </div>
  );
}

function TableCell20() {
  return (
    <div
      className="absolute h-[48.333px] left-[545px] top-0 w-[230px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[190px]">
        Quản trị dự án phần mềm nâng cao
      </p>
    </div>
  );
}

function TableCell21() {
  return (
    <div
      className="absolute h-[48.333px] left-[775px] top-0 w-[100px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 text-nowrap top-[13px] whitespace-pre">
        gv.tructt
      </p>
    </div>
  );
}

function TableCell22() {
  return (
    <div
      className="absolute h-[48.333px] left-[875px] top-0 w-[150px]"
      data-name="TableCell"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[8px] text-[14px] text-neutral-950 top-[3px] w-[108px]">
        Session không có Mama (N/A)
      </p>
    </div>
  );
}

function TableCell23() {
  return (
    <div
      className="absolute h-[49px] left-[1025px] top-[-0.33px] w-[120px]"
      data-name="TableCell"
    />
  );
}

function TableRow3() {
  return (
    <div
      className="absolute h-[48.333px] left-0 top-[97.33px] w-[1060.41px]"
      data-name="TableRow"
    >
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
    </div>
  );
}

function TableBody() {
  return (
    <div
      className="absolute h-[146px] left-[0.33px] top-[39.67px] w-[718px]"
      data-name="TableBody"
    >
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
    </div>
  );
}

function Table() {
  return (
    <div
      className="[grid-area:1_/_1] h-[200px] relative shrink-0 min-w-[1100px]"
      data-name="Table"
    >
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Table1() {
  return (
    <div
      className="grid grid-cols-[repeat(1,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] h-[210px] overflow-x-auto overflow-y-hidden relative shrink-0 w-full [&::-webkit-scrollbar]:h-3 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-400"
      data-name="Table"
    >
      <Table />
    </div>
  );
}

function AppTable() {
  return (
    <div
      className="relative shrink-0 w-full"
      data-name="App_table"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Table1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div
      className="bg-white h-[300px] relative rounded-[14px] shrink-0 w-full"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] h-[300px] items-start p-[0.667px] relative w-full">
          <CardHeader />
          <AppTable />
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

function AttendanceCardTitle() {
  return (
    <div
      className="content-stretch flex gap-[6px] h-[20px] items-start relative shrink-0"
      data-name="CardTitle"
    >
      <div
        className="relative shrink-0 size-[20px]"
        data-name="Icon"
      >
        <User
          className="w-5 h-5 text-[#e37210]"
          strokeWidth={1.66667}
        />
      </div>
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[#1e1e1e] text-[16px] text-nowrap whitespace-pre">
        Điểm danh
      </p>
    </div>
  );
}

function AttendanceCardHeader() {
  return (
    <div
      className="h-[40px] relative shrink-0"
      data-name="CardHeader"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start justify-center px-[10px] py-px relative">
        <AttendanceCardTitle />
      </div>
    </div>
  );
}

function AttendanceTable() {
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
    <div className="relative shrink-0 w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-[rgba(0,0,0,0.1)]">
            <th className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[120px]">
              Buổi học
            </th>
            <th className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[200px]">
              Môn học
            </th>
            <th className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[130px]">
              Trạng thái
            </th>
            <th className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 text-left px-2 py-1 min-w-[150px]">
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
              <td className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 px-2 py-2">
                {row.date}
              </td>
              <td className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 px-2 py-2">
                {row.subject}
              </td>
              <td className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-neutral-950 px-2 py-2">
                {row.status}
              </td>
              <td className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] text-[14px] px-2 py-2">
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
  );
}

function AttendanceCard() {
  return (
    <div
      className="bg-white relative rounded-[14px] shrink-0 w-full min-h-[240px]"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] items-start p-[0.667px] relative w-full">
          <AttendanceCardHeader />
          <div className="w-full px-2">
            <AttendanceTable />
          </div>
          <div className="flex justify-end w-full mt-2 px-2 pb-2">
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

function Icon8() {
  return (
    <div
      className="absolute left-0 size-[20px] top-0"
      data-name="Icon"
    >
      <Calendar
        className="w-5 h-5 text-black"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function CardTitle1() {
  return (
    <div
      className="absolute h-[20px] left-[24px] top-[16px] w-[670.667px]"
      data-name="CardTitle"
    >
      <Icon8 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[28px] text-[16px] text-neutral-950 text-nowrap top-[0.33px] whitespace-pre">
        Thông báo mới nhất
      </p>
    </div>
  );
}

function CardHeader1() {
  return (
    <div
      className="absolute h-[30px] left-[0.67px] top-[0.67px] w-[718.667px]"
      data-name="CardHeader"
    >
      <CardTitle1 />
    </div>
  );
}

function Badge() {
  return (
    <div
      className="bg-[#030213] h-[21.333px] relative rounded-[8px] shrink-0 w-[80.146px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.333px] items-center justify-center overflow-clip px-[8.667px] py-[2.667px] relative rounded-[inherit] w-[80.146px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">
          Quan trọng
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Text7() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[61.104px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[61.104px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">
          28/10/2025
        </p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[21.333px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Badge />
      <Text7 />
    </div>
  );
}

function Paragraph() {
  return (
    <div
      className="flex gap-[8px] items-center relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <a
        href="#"
        className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] text-[#101828] text-[16px] text-nowrap whitespace-pre underline decoration-dashed underline-offset-4 cursor-pointer"
      >
        Thông báo lịch thi cuối kỳ học kỳ 1 năm 2025
      </a>
    </div>
  );
}

function Container1() {
  return (
    <div
      className="basis-0 grow h-[49.333px] min-h-px min-w-px relative shrink-0"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[49.333px] items-start relative w-full">
        <Container />
        <Paragraph />
      </div>
    </div>
  );
}

function Button7() {
  return null;
}

function Container2() {
  return (
    <div
      className="relative rounded-[10px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start pb-[4px] pt-[8px] px-[0px] relative w-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div
      className="bg-[#eceef2] h-[21.333px] relative rounded-[8px] shrink-0 w-[76.156px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.333px] items-center justify-center overflow-clip px-[8.667px] py-[2.667px] relative rounded-[inherit] w-[76.156px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#030213] text-[12px] text-nowrap whitespace-pre">
          Thông báo
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Text8() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[61.104px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[61.104px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">
          25/10/2025
        </p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[21.333px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Badge1 />
      <Text8 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div
      className="flex gap-[8px] items-center relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <a
        href="#"
        className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] text-[#101828] text-[16px] text-nowrap whitespace-pre underline decoration-dashed underline-offset-4 cursor-pointer"
      >
        Đăng ký học phần học kỳ 2 năm học 2024-2025
      </a>
    </div>
  );
}

function Container4() {
  return (
    <div
      className="basis-0 grow h-[49.333px] min-h-px min-w-px relative shrink-0"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[49.333px] items-start relative w-full">
        <Container3 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Button8() {
  return null;
}

function Container5() {
  return (
    <div
      className="relative rounded-[10px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start pb-[4px] pt-[8px] px-[0px] relative w-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div
      className="bg-[#eceef2] h-[21.333px] relative rounded-[8px] shrink-0 w-[57.469px]"
      data-name="Badge"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[21.333px] items-center justify-center overflow-clip px-[8.667px] py-[2.667px] relative rounded-[inherit] w-[57.469px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#030213] text-[12px] text-nowrap whitespace-pre">
          Sự kiện
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
    </div>
  );
}

function Text9() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-[61.104px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[16px] items-start relative w-[61.104px]">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] text-nowrap whitespace-pre">
          20/10/2025
        </p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div
      className="content-stretch flex gap-[8px] h-[21.333px] items-center relative shrink-0 w-full"
      data-name="Container"
    >
      <Badge2 />
      <Text9 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <a
        href="#"
        className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.67px] whitespace-pre underline decoration-dashed underline-offset-4 cursor-pointer"
      >
        Hội thảo khoa học sinh viên năm 2025
      </a>
    </div>
  );
}

function Container7() {
  return (
    <div
      className="basis-0 grow h-[49.333px] min-h-px min-w-px relative shrink-0"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[4px] h-[49.333px] items-start relative w-full">
        <Container6 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[73.292px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[73.292px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#1a1a1a] text-[14px] text-nowrap top-[-1.33px] whitespace-pre underline decoration-dashed underline-offset-4 cursor-pointer">
          Xem chi tiết
        </p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div
      className="relative rounded-[10px] shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between pb-[4px] pt-[8px] px-[8px] relative w-full">
          <Container7 />
          <Button9 />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] items-start left-[24.67px] top-[40px] w-[670.667px]"
      data-name="App"
    >
      <Container2 />
      <Container5 />
      <div className="w-full flex justify-start pt-2 pb-2 px-[0px]">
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

function Card1() {
  return (
    <div
      className="bg-white relative rounded-[14px] shrink-0 w-full min-h-[240px]"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <CardHeader1 />
      <App />
    </div>
  );
}

function TaskItem({
  title,
  deadline,
}: {
  title: string;
  deadline: string;
}) {
  return (
    <div className="relative rounded-[10px] shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[12px] items-center pb-[4px] pt-[4px] px-[0px] relative w-full">
          <div className="basis-0 grow min-h-px min-w-px relative shrink-0 flex flex-col gap-[2px]">
            <a
              href="#"
              className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] text-[#1a1a1a] text-[16px] underline decoration-dashed underline-offset-4 cursor-pointer"
            >
              {title}
            </a>
            <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[10px] text-[#cf670c] text-[16px] whitespace-nowrap">
              Thời hạn: {deadline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TasksCardContent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-0.5 items-start left-[24.67px] top-[40px] w-[670.667px]">
      <TaskItem
        title="Nộp bài báo cáo - Môn Quản Trị Dự Án"
        deadline="16:00 03/12/2025"
      />
      <TaskItem
        title="Làm Form Feedback B - Môn P.P Nghiên Cứu Khoa Học"
        deadline="23:59 05/12/2025"
      />
      <TaskItem
        title="Đóng phí học kỳ tiếp theo"
        deadline="08:00 31/12/2025"
      />
      <div className="w-full flex justify-start pt-2 pb-2 px-[0px]">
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

function TasksCardTitle() {
  return (
    <div
      className="absolute h-[20px] left-[24px] top-[16px] w-[670.667px]"
      data-name="CardTitle"
    >
      <Clock
        className="absolute left-0 w-5 h-5 top-0 text-black"
        strokeWidth={1.66667}
      />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[28px] text-[16px] text-neutral-950 text-nowrap top-[0.33px] whitespace-pre">
        Việc cần thực hiện
      </p>
    </div>
  );
}

function TasksCardHeader() {
  return (
    <div
      className="absolute h-[30px] left-[0.67px] top-[0.67px] w-[718.667px]"
      data-name="CardHeader"
    >
      <TasksCardTitle />
    </div>
  );
}

function Card1Tasks() {
  return (
    <div
      className="bg-white relative rounded-[14px] shrink-0 w-full min-h-[240px]"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <TasksCardHeader />
      <TasksCardContent />
    </div>
  );
}

function Icon9() {
  return (
    <div
      className="absolute left-0 size-[20px] top-0"
      data-name="Icon"
    >
      <GraduationCap
        className="w-5 h-5 text-black"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function CardTitle2() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-[298.667px]"
      data-name="CardTitle"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[20px] relative w-[298.667px]">
        <Icon9 />
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[28px] text-[16px] text-neutral-950 text-nowrap top-[0.33px] whitespace-pre">
          Thông tin học tập
        </p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Tổng tín chỉ
      </p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#ececec] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        120/150
      </p>
    </div>
  );
}

function Container9() {
  return (
    <div
      className="absolute bg-blue-50 box-border content-stretch flex flex-col gap-[4px] h-[80px] items-start left-0 pb-0 pt-[16px] px-[16px] rounded-[10px] top-0 w-[141.333px]"
      data-name="Container"
    >
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Điểm TB tích lũy
      </p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#0d542b] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        3.42/4.0
      </p>
    </div>
  );
}

function Container10() {
  return (
    <div
      className="absolute bg-green-50 box-border content-stretch flex flex-col gap-[4px] h-[80px] items-start left-[157.33px] pb-0 pt-[16px] px-[16px] rounded-[10px] top-0 w-[141.333px]"
      data-name="Container"
    >
      <Paragraph5 />
      <Paragraph6 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Học kỳ hiện tại
      </p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div
      className="h-[48px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#59168b] text-[16px] top-[-1.67px] w-[77px]">
        HK1/2024-2025
      </p>
    </div>
  );
}

function Container11() {
  return (
    <div
      className="absolute bg-purple-50 box-border content-stretch flex flex-col gap-[4px] h-[104px] items-start left-0 pb-0 pt-[16px] px-[16px] rounded-[10px] top-[96px] w-[141.333px]"
      data-name="Container"
    >
      <Paragraph7 />
      <Paragraph8 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Xếp loại
      </p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#7e2a0c] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        Khá
      </p>
    </div>
  );
}

function Container12() {
  return (
    <div
      className="absolute bg-orange-50 box-border content-stretch flex flex-col gap-[4px] h-[104px] items-start left-[157.33px] pb-0 pt-[16px] px-[16px] rounded-[10px] top-[96px] w-[141.333px]"
      data-name="Container"
    >
      <Paragraph9 />
      <Paragraph10 />
    </div>
  );
}

function App1() {
  return (
    <div
      className="h-[200px] relative shrink-0 w-[298.667px]"
      data-name="App"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[200px] relative w-[298.667px]">
        <Container9 />
        <Container10 />
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div
      className="[grid-area:1_/_1] bg-white h-[299.333px] relative rounded-[14px] shrink-0"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] h-[299.333px] items-start p-[0.667px] relative w-full">
          <CardTitle2 />
          <App1 />
        </div>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div
      className="absolute left-0 size-[20px] top-0"
      data-name="Icon"
    >
      <TrendingUp
        className="w-5 h-5 text-black"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function CardTitle3() {
  return (
    <div
      className="absolute h-[20px] left-[24px] top-[24px] w-[298.667px]"
      data-name="CardTitle"
    >
      <Icon10 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[28px] text-[16px] text-neutral-950 text-nowrap top-[0.33px] whitespace-pre">
        Tiến trình học tập
      </p>
    </div>
  );
}

function CardHeader2() {
  return (
    <div
      className="h-[50px] relative shrink-0 w-[346.667px]"
      data-name="CardHeader"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 relative w-[346.667px]"></div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        Lập trình Web
      </p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] top-[-1px] w-[43px]">
        3 tín chỉ
      </p>
    </div>
  );
}

function Container13() {
  return (
    <div
      className="h-[40px] relative shrink-0 w-[98.906px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start relative w-[98.906px]">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[30.344px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[30.344px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#155dfc] text-[16px] top-[-1.67px] w-[31px]">
          75%
        </p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div
      className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Container13 />
      <Text10 />
    </div>
  );
}

function Container15() {
  return (
    <div
      className="bg-[#155dfc] h-[8px] rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    />
  );
}

function Container16() {
  return (
    <div
      className="bg-gray-200 h-[8px] relative rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[8px] items-start pl-0 pr-[74.667px] py-0 relative w-full">
          <Container15 />
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] h-[56px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container14 />
      <Container16 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        Cơ sở dữ liệu
      </p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] top-[-1px] w-[43px]">
        3 tín chỉ
      </p>
    </div>
  );
}

function Container18() {
  return (
    <div
      className="h-[40px] relative shrink-0 w-[92.958px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start relative w-[92.958px]">
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[30.344px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[30.344px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#155dfc] text-[16px] top-[-1.67px] w-[31px]">
          60%
        </p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div
      className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Container18 />
      <Text11 />
    </div>
  );
}

function Container20() {
  return (
    <div
      className="bg-[#155dfc] h-[8px] rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    />
  );
}

function Container21() {
  return (
    <div
      className="bg-gray-200 h-[8px] relative rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[8px] items-start pl-0 pr-[119.469px] py-0 relative w-full">
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] h-[56px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container19 />
      <Container21 />
    </div>
  );
}

function Paragraph15() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        Mạng máy tính
      </p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] top-[-1px] w-[43px]">
        4 tín chỉ
      </p>
    </div>
  );
}

function Container23() {
  return (
    <div
      className="h-[40px] relative shrink-0 w-[106.823px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start relative w-[106.823px]">
        <Paragraph15 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[30.344px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[30.344px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#155dfc] text-[16px] top-[-1.67px] w-[31px]">
          45%
        </p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div
      className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Container23 />
      <Text12 />
    </div>
  );
}

function Container25() {
  return (
    <div
      className="bg-[#155dfc] h-[8px] rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    />
  );
}

function Container26() {
  return (
    <div
      className="bg-gray-200 h-[8px] relative rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[8px] items-start pl-0 pr-[164.271px] py-0 relative w-full">
          <Container25 />
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] h-[56px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container24 />
      <Container26 />
    </div>
  );
}

function Paragraph17() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.67px] whitespace-pre">
        Toán rời rạc
      </p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div
      className="h-[16px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] top-[-1px] w-[43px]">
        3 tín chỉ
      </p>
    </div>
  );
}

function Container28() {
  return (
    <div
      className="h-[40px] relative shrink-0 w-[82.25px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start relative w-[82.25px]">
        <Paragraph17 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-[30.344px]"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[30.344px]">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#155dfc] text-[16px] top-[-1.67px] w-[31px]">
          80%
        </p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div
      className="content-stretch flex h-[40px] items-center justify-between relative shrink-0 w-full"
      data-name="Container"
    >
      <Container28 />
      <Text13 />
    </div>
  );
}

function Container30() {
  return (
    <div
      className="bg-[#155dfc] h-[8px] rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    />
  );
}

function Container31() {
  return (
    <div
      className="bg-gray-200 h-[8px] relative rounded-[2.23696e+07px] shrink-0 w-full"
      data-name="Container"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col h-[8px] items-start pl-0 pr-[59.74px] py-0 relative w-full">
          <Container30 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] h-[56px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container29 />
      <Container31 />
    </div>
  );
}

function App2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[272px] items-start relative shrink-0 w-full"
      data-name="App"
    >
      <Container17 />
      <Container22 />
      <Container27 />
      <Container32 />
    </div>
  );
}

function Paragraph19() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">
        Tổng tiến độ học kỳ
      </p>
    </div>
  );
}

function Text14() {
  return (
    <div
      className="absolute h-[36px] left-0 top-0 w-[56.896px]"
      data-name="Text"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[36px] left-0 text-[30px] text-nowrap text-white top-[-3px] whitespace-pre">
        65%
      </p>
    </div>
  );
}

function Text15() {
  return (
    <div
      className="absolute h-[20px] left-[64.9px] opacity-80 top-[14.67px] w-[70.646px]"
      data-name="Text"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[14px] text-nowrap text-white top-[-1.33px] whitespace-pre">
        hoàn thành
      </p>
    </div>
  );
}

function Container33() {
  return (
    <div
      className="h-[36px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Text14 />
      <Text15 />
    </div>
  );
}

function App3() {
  return (
    <div
      className="bg-gradient-to-r from-[#155dfc] h-[96px] relative rounded-[10px] shrink-0 to-[#1447e6] w-full"
      data-name="App"
    >
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] h-[96px] items-start pb-0 pt-[16px] px-[16px] relative w-full">
          <Paragraph19 />
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function CardContent() {
  return (
    <div
      className="h-[416px] relative shrink-0 w-[346.667px]"
      data-name="CardContent"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[24px] h-[416px] items-start px-[24px] py-0 relative w-[346.667px]">
        <App2 />
        <App3 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div
      className="[grid-area:1_/_2] bg-white h-[539.333px] relative rounded-[14px] shrink-0"
      data-name="Card"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px] border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] h-[539.333px] items-start p-[0.667px] relative w-full">
          <CardHeader2 />
          <CardContent />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  // Summary data for home page
  const completedSubjects = 24;
  const totalSubjects = 30;
  const currentCourses = 4;
  const completedSeminars = 3;
  const totalSeminars = 5;
  const currentGPA = 3.42;
  const progressPercentage = 80;

  return (
    <div
      className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] relative shrink-0 w-full"
      data-name="Container"
    >
      <div className="[grid-area:1_/_1]">
        <Summary
          completedSubjects={completedSubjects}
          totalSubjects={totalSubjects}
          currentCourses={currentCourses}
          completedSeminars={completedSeminars}
          totalSeminars={totalSeminars}
          currentGPA={currentGPA}
          progressPercentage={progressPercentage}
        />
      </div>
      <div className="[grid-area:1_/_2]">
        <GradesCard />
      </div>
    </div>
  );
}

function MainContent() {
  {/* Placeholder for message content - a content card*/ }
  return (
    <div className="flex-1 min-h-screen bg-[#F9FAFB] px-[8px]">
      <div className="max-w-[1400px] mx-auto py-8">
        {/* Header Section */}
        <div className="bg-white rounded-[14px] p-6 mb-6 border border-gray-200 -mt-4">
          <div className="flex items-center gap-3 mb-4">
            <Home className="w-6 h-6 text-black" />
            <h1 className="text-[#101828] font-bold">Trang chủ</h1>
          </div>
          <p className="text-[#6a7282] mb-2">
            Chú thích: Đây là trang tạm thời - nằm ngoài phạm vi bài làm dự án
          </p>
          <p className="text-[#6a7282]">
            Trang này sẽ cung cấp những thông tin và chức năng sau:
            <br />
            - Hiển thị tổng quan về lịch học, thông báo mới nhất, và các việc cần thực hiện.
            <br />
            - Cung cấp thông tin điểm danh và trạng thái học tập hiện tại.
            <br />
            - Dashboard tổng hợp các hoạt động học tập và thông báo quan trọng.
          </p>
        </div>
      </div>
    </div>
  );
}

function Container35({
  onNavigate,
  activePage,
  userRole,
}: {
  onNavigate: (page: string) => void;
  activePage: string;
  userRole: "student" | "teacher";
}) {
  // If user is a teacher, show teacher page
  if (userRole === "teacher") {
    return (
      <div
        className="bg-gray-50 relative shrink-0 w-full min-h-screen"
        data-name="Container"
      >
        <TeacherPage />
      </div>
    );
  }

  // Otherwise show student portal
  return (
    <div
      className="bg-gray-50 h-[1387px] relative shrink-0 w-full"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[1387px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Sidebar
          onNavigate={onNavigate}
          activePage={activePage}
        />
        {activePage === "home" ? (
          <MainContent />
        ) : activePage === "classes" ? (
          <ClassesPage />
        ) : activePage === "learning-path" ? (
          <LearningPathPage />
        ) : activePage === "messages" ? (
          <MessagesPage />
        ) : activePage === "notifications-reminders" ? (
          <NotificationsPage />
        ) : (
          <MainContent />
        )}
      </div>
    </div>
  );
}

function Company() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative shrink-0"
      data-name="Company"
    >
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#f0f0f0] text-[20px] text-center text-nowrap tracking-[-0.4px]">
        <p className="leading-[1.45] whitespace-pre">FSB AP</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <nav
      className="box-border content-stretch flex font-['Inter:Medium',sans-serif] font-medium gap-[32px] items-start leading-[0] not-italic overflow-visible p-0 relative shrink-0 text-[16px] text-[rgba(229,229,229,0.55)] text-nowrap tracking-[-0.08px]"
      data-name="Nav"
    >
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.45] text-nowrap whitespace-pre">
          Features
        </p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.45] text-nowrap whitespace-pre">
          Learn more
        </p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0">
        <p className="leading-[1.45] text-nowrap whitespace-pre">
          Support
        </p>
      </div>
    </nav>
  );
}

function Text16() {
  return (
    <div
      className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0"
      data-name="Text"
    >
      <Company />
      <Nav />
    </div>
  );
}

function SocialLink() {
  return (
    <button
      className="block relative shrink-0 size-[24px]"
      data-name="Social link 1"
    >
      <Facebook className="w-6 h-6 text-[#E2E2E2] opacity-45" />
    </button>
  );
}

function SocialLink1() {
  return (
    <button
      className="block relative shrink-0 size-[24px]"
      data-name="Social link 2"
    >
      <Linkedin className="w-6 h-6 text-[#E2E2E2] opacity-45" />
    </button>
  );
}

function SocialLink2() {
  return (
    <button
      className="block relative shrink-0 size-[24px]"
      data-name="Social link 3"
    >
      <Twitter className="w-6 h-6 text-[#E2E2E2] opacity-45" />
    </button>
  );
}

function SocialLinks() {
  return (
    <nav
      className="box-border content-stretch cursor-pointer flex gap-[24px] items-center overflow-visible p-0 relative shrink-0"
      data-name="Social links"
    >
      <SocialLink />
      <SocialLink1 />
      <SocialLink2 />
    </nav>
  );
}

function Footer() {
  return (
    <div
      className="bg-[#1f2325] h-[117px] relative shrink-0 w-full"
      data-name="Footer"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0.667px_0px_0px] border-black border-solid inset-0 pointer-events-none"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[32px] h-[117px] items-start pb-0 pt-[7px] px-[24px] relative w-full">
        <Text16 />
        <SocialLinks />
      </div>
    </div>
  );
}

function App4({
  onNavigate,
  activePage,
  userRole,
}: {
  onNavigate: (page: string) => void;
  activePage: string;
  userRole: "student" | "teacher";
}) {
  return (
    <div
      className="absolute bg-[#1f2325] box-border content-stretch flex flex-col gap-[0.667px] inset-0 items-start pb-0 pt-[64.667px] px-0"
      data-name="App"
    >
      <Container35
        onNavigate={onNavigate}
        activePage={activePage}
        userRole={userRole}
      />
      <Footer />
    </div>
  );
}

function ImageFptLogo() {
  return (
    <div
      className="relative shrink-0 size-[120px]"
      data-name="Image (FPT Logo)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full"
        src={"src/assets/LOGO-FSB.png"}
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[120px]" />
    </div>
  );
}

function Heading() {
  return (
    <div
      className="h-[24px] relative shrink-0 w-full"
      data-name="Heading 1"
    >
      <p className="absolute font-['Coiny:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#e9e9e9] text-[24px] text-nowrap top-[-1.67px] whitespace-pre">
        Academic Portal
      </p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#989898] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Môn Quản Trị Dự Án Nâng Cao
      </p>
    </div>
  );
}

function Container36() {
  return (
    <div
      className="h-[44px] relative shrink-0 w-[175.542px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[44px] items-start relative w-[175.542px]">
        <Heading />
        <Paragraph20 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div
      className="h-[120px] relative shrink-0 w-[303.542px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[8px] h-[120px] items-center relative w-[303.542px]">
        <ImageFptLogo />
        <Container36 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div
      className="h-[20px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#e9e9e9] text-[14px] text-nowrap top-[-1.33px] whitespace-pre">
        Phạm Mạnh Dũng
      </p>
    </div>
  );
}

function Paragraph22() {
  return (
    <div
      className="content-stretch flex h-[16px] items-start relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#e9e9e9] text-[12px]">
        MSSV: 33055
      </p>
    </div>
  );
}

function Container38() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[36px] items-start left-[52px] top-[2px] w-[104.573px]"
      data-name="Container"
    >
      <Paragraph21 />
      <Paragraph22 />
    </div>
  );
}

function Icon11() {
  return (
    <div
      className="relative shrink-0 size-[20px]"
      data-name="Icon"
    >
      <User
        className="w-5 h-5 text-[#E6A255]"
        strokeWidth={1.66667}
      />
    </div>
  );
}

function Text17() {
  return (
    <div
      className="basis-0 bg-[#585858] grow h-[40px] min-h-px min-w-px relative rounded-[2.23696e+07px] shrink-0"
      data-name="Text"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[40px] items-center justify-center relative w-full">
        <Icon11 />
      </div>
    </div>
  );
}

function PrimitiveSpan() {
  return (
    <div
      className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[2.23696e+07px] size-[40px] top-0"
      data-name="Primitive.span"
    >
      <Text17 />
    </div>
  );
}

function Container39() {
  return (
    <div
      className="absolute h-[40px] left-[52px] top-0 w-[156.573px]"
      data-name="Container"
    >
      <Container38 />
      <PrimitiveSpan />
    </div>
  );
}

function Icon12() {
  return (
    <div
      className="absolute left-[10px] size-[16px] top-[10px]"
      data-name="Icon"
    >
      <Bell
        className="w-4 h-4 text-[#C1C1C1]"
        strokeWidth={1.33333}
      />
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute bg-[#e1561b] left-[24px] rounded-[2.23696e+07px] size-[8px] top-[4px]"
      data-name="Header"
    />
  );
}

function Button10() {
  return (
    <div
      className="absolute left-0 rounded-[8px] size-[36px] top-[2px]"
      data-name="Button"
    >
      <Icon12 />
      <Header />
    </div>
  );
}

function Container40() {
  return (
    <div
      className="h-[40px] relative shrink-0 w-[208.573px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[40px] relative w-[208.573px]">
        <Container39 />
        {/* Date positioned before the bell icon (in the gap between 36-52px) */}
        <div className="absolute left-[210px] text-sm text-gray-400 top-[10px] whitespace-nowrap">
          {new Date().toLocaleDateString()}
        </div>
        <Button10 />
      </div>
    </div>
  );
}

function Header1({ onToggleRole, userRole }: { onToggleRole: () => void; userRole: "student" | "teacher" }) {
  return (
    <div
      className="absolute bg-[#1f2325] box-border content-stretch flex h-[64px] items-center justify-between left-0 pb-[0.667px] pt-0 px-[24px] top-0 w-full"
      data-name="Header"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#3c3c3c] border-[0px_0px_0.667px] border-solid inset-0 pointer-events-none"
      />
      <Container37 />
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleRole}
          className="bg-[#155dfc] hover:bg-[#0d4acf] text-white px-4 py-2 rounded-lg transition-colors text-[14px]"
        >
          {userRole === "student" ? "Chuyển sang giảng viên" : "Chuyển sang sinh viên"}
        </button>
        <Container40 />
      </div>
    </div>
  );
}

export default function AcademicPortalLandingPage() {
  const [activePage, setActivePage] = useState("home");
  const [userRole, setUserRole] = useState<"student" | "teacher">("student");

  const handleNavigate = (page: string) => {
    setActivePage(page);
  };

  const toggleRole = () => {
    setUserRole(userRole === "student" ? "teacher" : "student");
    setActivePage("home");
  };

  return (
    <div
      className="bg-[#1f2325] relative size-full"
      data-name="Academic Portal Landing Page"
    >
      <App4
        onNavigate={handleNavigate}
        activePage={activePage}
        userRole={userRole}
      />
      <Header1 onToggleRole={toggleRole} userRole={userRole} />
    </div>
  );
}