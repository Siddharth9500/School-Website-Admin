import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Bell,
  Users,
  GraduationCap,
  Image,
  Building2,
  Settings,
  ChevronLeft,
  Menu,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Bell, label: "Notices", path: "/notices" },
  { icon: Users, label: "Faculty", path: "/faculty" },
  { icon: GraduationCap, label: "Admissions", path: "/admissions" },
  { icon: Image, label: "Gallery", path: "/gallery" },
  { icon: Building2, label: "Facilities", path: "/facilities" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

interface AdminSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function AdminSidebar({ isOpen, onToggle }: AdminSidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden animate-fade-in"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full lamp-sidebar z-50 transition-all duration-300 ease-out",
          "lg:translate-x-0",
          isOpen ? "translate-x-0 w-64" : "-translate-x-full lg:translate-x-0 lg:w-64"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lamp-mustard flex items-center justify-center">
                <Flame className="w-6 h-6 text-lamp-olive" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-lg text-sidebar-foreground">
                  EduPrime
                </h1>
                <p className="text-xs text-sidebar-foreground/60">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "lamp-nav-item",
                    isActive && "lamp-nav-item-active"
                  )}
                  onClick={() => {
                    if (window.innerWidth < 1024) onToggle();
                  }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="lamp-card p-4 bg-sidebar-accent/50">
              <p className="text-xs text-sidebar-foreground/70 mb-2">
                Need help?
              </p>
              <p className="text-sm font-medium text-sidebar-foreground">
                View Documentation
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
