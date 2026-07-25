import React from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { Home, Users, Calendar, MessageCircle, Trophy, Bell, User, Search, Sparkles, Heart } from "lucide-react";
import { Avatar } from "./ui";
import AiFloatingBubble from "./AiFloatingBubble";
import { useAuth } from "../context/AuthContext";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/discover", label: "Discover", icon: Heart },
  { to: "/groups", label: "Groups", icon: Users },
  { to: "/events", label: "Events", icon: Calendar },
  { to: "/chat", label: "Messages", icon: MessageCircle },
  { to: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: User },
];

export default function Layout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="w-full min-h-screen bg-surface flex text-ink">
      <div className="w-56 shrink-0 bg-white border-r border-border p-4 flex flex-col">
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-[14px] font-bold tracking-tight">Campus Connect</span>
        </div>
        <nav className="space-y-1 flex-1">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${
                    isActive ? "bg-brand text-white" : "text-[#5B6584] hover:bg-[#F2F4FA]"
                  }`
                }
              >
                <Icon size={16} />
                {n.label}
              </NavLink>
            );
          })}
        </nav>
        <button
          onClick={() => navigate("/profile")}
          className="flex items-center gap-2.5 px-2 pt-4 border-t border-[#F2F4FA] text-left"
        >
          <Avatar initials={(user?.name || "?").split(" ").map((s) => s[0]).join("").slice(0, 2)} size={34} />
          <div className="min-w-0">
            <p className="text-[12px] font-semibold truncate">{user?.name || "Guest"}</p>
            <p className="text-[11px] text-faint truncate">{user?.major || ""}</p>
          </div>
        </button>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-16 border-b border-border bg-white flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-2 bg-[#F2F4FA] rounded-xl px-3 py-2 w-72">
            <Search size={15} className="text-faint" />
            <input placeholder="Search people, groups, events..." className="bg-transparent outline-none text-[12.5px] flex-1 placeholder:text-faint" />
          </div>
          <button onClick={() => navigate("/notifications")} className="relative w-9 h-9 rounded-full hover:bg-[#F2F4FA] flex items-center justify-center">
            <Bell size={17} className="text-[#5B6584]" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </div>
      {location.pathname !== "/ai-assistant" && <AiFloatingBubble />}
    </div>
  );
}
