import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  FolderKanban,
  ClipboardList,
  FileText,
  MessageSquare,
  BarChart3,
  Menu,
  X,
  Bell,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { cn } from "./ui/utils";

const menuItems = [
  {
    id: "project",
    label: "项目与交付管理",
    icon: FolderKanban,
    children: [
      { path: "/project-management", label: "项目管理" },
      { path: "/data-delivery", label: "数据包交付" },
    ],
  },
  {
    id: "task",
    label: "任务分配管理",
    icon: ClipboardList,
    path: "/task-allocation",
  },
  {
    id: "monitoring",
    label: "标注数据管理",
    icon: FileText,
    path: "/annotation-monitoring",
  },
  {
    id: "information",
    label: "信息与答疑管理",
    icon: MessageSquare,
    children: [
      { path: "/information-publish", label: "信息发布" },
      { path: "/knowledge-base", label: "知识库管理" },
      { path: "/qa-management", label: "人工答疑管理" },
      { path: "/training-management", label: "培训管理" },
    ],
  },
  {
    id: "analytics",
    label: "数据与激励管理",
    icon: BarChart3,
    children: [
      { path: "/data-analysis", label: "数据分析" },
      { path: "/incentive-management", label: "激励管理" },
    ],
  },
];

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  // 记住上次的路径
  useEffect(() => {
    localStorage.setItem("lastPath", location.pathname);
  }, [location.pathname]);

  // 根据当前路径展开对应的菜单
  useEffect(() => {
    const currentMenuItem = menuItems.find((item) => {
      if (item.children) {
        return item.children.some((child) => child.path === location.pathname);
      }
      return item.path === location.pathname;
    });

    if (currentMenuItem && currentMenuItem.children) {
      setExpandedMenus((prev) =>
        prev.includes(currentMenuItem.id)
          ? prev
          : [...prev, currentMenuItem.id]
      );
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("lastPath");
    navigate("/login");
  };

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 左侧菜单栏 */}
      <aside
        className={cn(
          "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo 区域 */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {!collapsed && (
            <h1 className="font-bold text-lg text-gray-900">数据标注平台</h1>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* 菜单列表 */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleMenu(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        "hover:bg-gray-100 text-gray-700"
                      )}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">
                            {item.label}
                          </span>
                          <ChevronRight
                            className={cn(
                              "h-4 w-4 transition-transform",
                              expandedMenus.includes(item.id) && "rotate-90"
                            )}
                          />
                        </>
                      )}
                    </button>
                    {!collapsed && expandedMenus.includes(item.id) && (
                      <ul className="mt-1 space-y-1 pl-11">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <button
                              onClick={() => navigate(child.path)}
                              className={cn(
                                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                isActive(child.path)
                                  ? "bg-blue-50 text-blue-600 font-medium"
                                  : "text-gray-600 hover:bg-gray-100"
                              )}
                            >
                              {child.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => item.path && navigate(item.path)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      isActive(item.path || "")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* 右侧内容区 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部导航栏 */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-900">管理后台</h2>
          </div>

          <div className="flex items-center gap-4">
            {/* 消息中心 */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                3
              </Badge>
            </Button>

            {/* 用户菜单 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2"
                >
                  <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">管理员</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  个人设置
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* 主内容区 */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}