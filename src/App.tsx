import { useState } from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentDashboard } from "@/components/StudentDashboard";
import { TeacherPage } from "@/components/TeacherPage";
import { ClassesPage } from "@/components/ClassesPage";
import { LearningPathPage } from "@/components/LearningPathPage";
import { MessagesPage } from "@/components/MessagesPage";
import { NotificationsPage } from "@/components/NotificationsPage";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [userRole, setUserRole] = useState<"student" | "teacher">("student");

  const toggleRole = () => {
    setUserRole(userRole === "student" ? "teacher" : "student");
    setActivePage("home");
  };

  const renderContent = () => {
    if (userRole === "teacher") {
        return <TeacherPage />;
    }

    switch (activePage) {
      case "home":
        return <StudentDashboard />;
      case "classes":
        return <ClassesPage />;
      case "learning-path":
        return <LearningPathPage />;
      case "messages":
        return <MessagesPage />;
      case "notifications-reminders":
        return <NotificationsPage />;
      default:
        // For other pages, we can show a placeholder or reuse Dashboard/Empty component
        // Since original App.tsx reused MainContent (which is now StudentDashboard roughly)
        return <StudentDashboard />;
    }
  };

  return (
    <SidebarProvider>
      {userRole === "student" && (
         <StudentSidebar activePage={activePage} onNavigate={setActivePage} />
      )}
      <SidebarInset>
        {/* Header can be customized per role if needed, currently reusing the student one or generic */}
        <div className="flex items-center justify-between p-4 border-b bg-white">
            <div className="flex items-center gap-2">
                {userRole === "student" && <SidebarTrigger />}
                {/* We can put the Toggle Role button here for demo purposes */}
                <button
                    onClick={toggleRole}
                    className="bg-gray-800 text-white text-xs px-3 py-1 rounded hover:bg-gray-700 transition-colors"
                >
                    Switch to {userRole === "student" ? "Teacher" : "Student"} View
                </button>
            </div>
            {/* You can add more header content here like user profile dropdown if needed */}
             <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString()}
             </div>
        </div>

        <main className="flex-1 bg-gray-50 overflow-auto">
            {renderContent()}
        </main>

        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
