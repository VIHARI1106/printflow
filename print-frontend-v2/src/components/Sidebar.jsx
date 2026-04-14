import { Link } from "react-router-dom";
import { Upload, FileText, Menu, LogOut } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) {
  const menu = [
    { name: "Upload", icon: Upload, path: "/" },
    { name: "My Orders", icon: FileText, path: "/orders" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col h-screen bg-white dark:bg-gray-800 shadow-lg transition-all duration-300
        ${collapsed ? "w-14" : "w-44"}`}
      >
        {/* Collapse Button */}
        <button
          className="self-end p-2 mt-2 text-gray-700 dark:text-gray-200"
          onClick={() => setCollapsed(!collapsed)}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Menu items */}
        <nav className="mt-4 space-y-2">
          {menu.map((m, i) => {
            const Icon = m.icon;
            return (
              <Link
                key={i}
                to={m.path}
                className="flex items-center space-x-3 p-3 mx-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                <Icon className="w-5 h-5" />
                {!collapsed && <span>{m.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="mt-auto p-4">
          <button className="flex items-center space-x-3 text-red-500">
            <LogOut className="w-5 h-5" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-56 bg-white dark:bg-gray-800">
          <nav className="mt-6 space-y-4">
            {menu.map((m, i) => {
              const Icon = m.icon;
              return (
                <Link
                  key={i}
                  to={m.path}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  <Icon className="w-5 h-5" />
                  <span>{m.name}</span>
                </Link>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
