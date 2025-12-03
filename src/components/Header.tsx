import { Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";
import logoImage from "figma:asset/5f9a2c28475867236c57e2e004898eaf56cdf867.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="flex h-16 items-center justify-between px-6 w-full">
        <div className="flex items-center gap-2">
          <div className="h-30 w-30 flex items-center justify-center">
            <img
              src={logoImage}
              alt="FPT Logo"
              className="h-30 w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="text-blue-900">Academic Portal</h1>
            <p className="text-sm text-gray-500">
              Cổng thông tin học viện FSB
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
          </Button>

          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="" alt="Student" />
              <AvatarFallback className="bg-blue-100 text-blue-600">
                <User className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm">Nguyễn Sỹ Hùng -</p>
              <p className="text-xs text-gray-500">
                MSSV: 33055
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}