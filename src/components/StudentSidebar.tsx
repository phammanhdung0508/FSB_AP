import {
  Home,
  Bell,
  BookOpen,
  Route,
  MessageSquare,
  FileText,
  Award,
  FileCheck,
  MessagesSquare,
  Users,
  Info,
  Calendar,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function StudentSidebar({
  activePage,
  onNavigate,
}: {
  activePage: string;
  onNavigate: (page: string) => void;
}) {
  const items = [
    {
      title: "Trang chủ",
      page: "home",
      icon: Home,
    },
    {
      title: "Lớp học",
      page: "classes",
      icon: BookOpen,
      badge: "ᯤ", // The blink animation badge from original code
    },
    {
      title: "Lịch trình & Môn học",
      page: "learning-path",
      icon: Route,
    },
    {
      title: "Thông báo & Nhắc việc",
      page: "notifications-reminders",
      icon: Bell,
      notificationCount: 1,
    },
    {
      title: "Tin nhắn & Liên lạc",
      page: "messages",
      icon: MessageSquare,
    },
    {
      title: "Hội Thảo/Bài viết",
      page: "seminar",
      icon: Users,
    },
    {
      title: "Tài liệu",
      page: "documents",
      icon: FileText,
    },
    {
      title: "Điểm số",
      page: "marks",
      icon: Award,
    },
    {
      title: "Đơn học vụ",
      page: "academic-forms",
      icon: FileCheck,
    },
    {
      title: "Phản hồi/Đề xuất",
      page: "feedback",
      icon: MessagesSquare,
    },
    {
      title: "Các thông tin khác",
      page: "other-info",
      icon: Info,
    },
    {
      title: "Lịch học",
      page: "calendar",
      icon: Calendar,
      hidden: true,
    }
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b">
        <div className="flex items-center gap-2 font-bold text-lg text-blue-900">
           <div className="w-8 h-8 flex items-center justify-center rounded-md bg-blue-100 text-blue-600">
             FSB
           </div>
           <span className="group-data-[collapsible=icon]:hidden">Academic Portal</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.filter(item => !item.hidden).map((item) => (
                <SidebarMenuItem key={item.page}>
                  <SidebarMenuButton
                    isActive={activePage === item.page}
                    onClick={() => onNavigate(item.page)}
                    tooltip={item.title}
                    size="lg"
                    className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 hover:bg-gray-100 transition-colors"
                  >
                    <item.icon className={activePage === item.page ? "text-white" : "text-gray-600"} />
                    <span>{item.title}</span>
                    {item.badge && (
                       <span className="ml-auto text-green-500 font-bold animate-pulse">{item.badge}</span>
                    )}
                    {item.notificationCount && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-red-500"></span>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
          <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <Avatar className="w-8 h-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-orange-100 text-orange-600 text-xs">SV</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium">Phạm Mạnh Dũng</span>
                <span className="text-xs text-gray-500">MSSV: 33055</span>
            </div>
          </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
