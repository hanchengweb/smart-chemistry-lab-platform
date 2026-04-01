import { useState } from 'react';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import {
  Beaker,
  LayoutDashboard,
  ClipboardList,
  Camera,
  FileCheck,
  BarChart3,
  BookOpen,
  Upload,
  Award,
  Users,
  Monitor,
  Database,
  Brain,
  Settings,
  Bell,
  LogOut,
  Menu,
  ChevronRight,
  User
} from 'lucide-react';
import type { UserRole } from '@/types';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  view: string;
  roles: UserRole[];
}

const menuItems: MenuItem[] = [
  // 教师菜单
  { id: 'teacher-dashboard', label: '工作台', icon: LayoutDashboard, view: 'teacher-dashboard', roles: ['teacher'] },
  { id: 'teacher-tasks', label: '实验任务管理', icon: ClipboardList, view: 'teacher-tasks', roles: ['teacher'] },
  { id: 'teacher-monitor', label: '线下实验监控', icon: Camera, view: 'teacher-monitor', roles: ['teacher'] },
  { id: 'teacher-grading', label: '成绩复核', icon: FileCheck, view: 'teacher-grading', roles: ['teacher'] },
  { id: 'teacher-analytics', label: '学情分析', icon: BarChart3, view: 'teacher-analytics', roles: ['teacher'] },
  
  // 学生菜单
  { id: 'student-dashboard', label: '工作台', icon: LayoutDashboard, view: 'student-dashboard', roles: ['student'] },
  { id: 'student-learning', label: '基础知识学习', icon: BookOpen, view: 'student-learning', roles: ['student'] },
  { id: 'student-practice', label: 'AI实操训练', icon: Upload, view: 'student-practice', roles: ['student'] },
  { id: 'student-report', label: '实验报告', icon: Award, view: 'student-report', roles: ['student'] },
  
  // 管理员菜单
  { id: 'admin-dashboard', label: '工作台', icon: LayoutDashboard, view: 'admin-dashboard', roles: ['admin'] },
  { id: 'admin-users', label: '用户管理', icon: Users, view: 'admin-users', roles: ['admin'] },
  { id: 'admin-devices', label: '设备状态', icon: Monitor, view: 'admin-devices', roles: ['admin'] },
  { id: 'admin-resources', label: '资源与日志', icon: Database, view: 'admin-resources', roles: ['admin'] },
  { id: 'admin-models', label: '算法模型', icon: Brain, view: 'admin-models', roles: ['admin'] },
];

interface MainLayoutProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  children: React.ReactNode;
}

export function MainLayout({ currentView, setCurrentView, children }: MainLayoutProps) {
  const { currentUser, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications] = useState(3);

  // 根据角色过滤菜单
  const filteredMenuItems = menuItems.filter(item => 
    currentUser && item.roles.includes(currentUser.role)
  );

  // 获取角色标签
  const getRoleLabel = (role: UserRole) => {
    const labels = { teacher: '教师', student: '学生', admin: '管理员' };
    return labels[role];
  };

  // 获取角色颜色
  const getRoleColor = (role: UserRole) => {
    const colors = { teacher: 'bg-green-500', student: 'bg-blue-500', admin: 'bg-yellow-500' };
    return colors[role];
  };

  const handleLogout = () => {
    logout();
    toast.success('已退出登录');
  };

  // 侧边栏菜单项组件
  const MenuItemComponent = ({ item }: { item: MenuItem }) => {
    const Icon = item.icon;
    const isActive = currentView === item.view;
    
    return (
      <button
        onClick={() => {
          setCurrentView(item.view);
          setIsMobileMenuOpen(false);
        }}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
          isActive
            ? 'bg-[#1890ff] text-white shadow-md'
            : 'text-gray-600 hover:bg-[#1890ff]/10 hover:text-[#1890ff]'
        }`}
      >
        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#1890ff]'}`} />
        <span className="font-medium">{item.label}</span>
        {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
      </button>
    );
  };

  // 侧边栏内容
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1890ff] to-[#096dd9] flex items-center justify-center shadow-lg">
            <Beaker className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-800 text-sm">智慧化学实验室</h1>
            <p className="text-xs text-gray-400">线上教学管理平台</p>
          </div>
        </div>
      </div>

      {/* 用户信息 */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-[#1890ff]/5 to-transparent">
          <Avatar className="w-12 h-12 border-2 border-white shadow-md">
            <AvatarImage src={currentUser?.avatar} />
            <AvatarFallback className="bg-[#1890ff] text-white">
              {currentUser?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-800 truncate">{currentUser?.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className={`${getRoleColor(currentUser?.role || 'student')} text-white text-xs px-2 py-0`}>
                {getRoleLabel(currentUser?.role || 'student')}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* 导航菜单 */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {filteredMenuItems.map(item => (
            <MenuItemComponent key={item.id} item={item} />
          ))}
        </div>
      </ScrollArea>

      {/* 底部操作 */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">退出登录</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex">
      {/* 桌面端侧边栏 */}
      <aside className="hidden lg:block w-72 bg-white shadow-xl fixed left-0 top-0 bottom-0 z-30">
        <SidebarContent />
      </aside>

      {/* 移动端侧边栏 */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* 主内容区 */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* 顶部Header */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            {/* 左侧：移动端菜单按钮 + 页面标题 */}
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
              </Sheet>
              <h2 className="text-xl font-bold text-gray-800">
                {filteredMenuItems.find(item => item.view === currentView)?.label || '工作台'}
              </h2>
            </div>

            {/* 右侧：通知 + 用户 */}
            <div className="flex items-center gap-3">
              {/* 通知铃铛 */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5 text-gray-600" />
                    {notifications > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                        {notifications}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>消息通知</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="max-h-64 overflow-auto">
                    <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer">
                      <p className="font-medium text-sm">新的实验任务发布</p>
                      <p className="text-xs text-gray-500 mt-1">乙酸乙酯制备实验已开始</p>
                      <p className="text-xs text-gray-400 mt-1">10分钟前</p>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer">
                      <p className="font-medium text-sm">实验报告已批改</p>
                      <p className="text-xs text-gray-500 mt-1">您的实验报告已获得评分</p>
                      <p className="text-xs text-gray-400 mt-1">2小时前</p>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start py-3 cursor-pointer">
                      <p className="font-medium text-sm">系统维护通知</p>
                      <p className="text-xs text-gray-500 mt-1">今晚23:00-24:00系统维护</p>
                      <p className="text-xs text-gray-400 mt-1">昨天</p>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* 用户下拉菜单 */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 px-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={currentUser?.avatar} />
                      <AvatarFallback className="bg-[#1890ff] text-white text-sm">
                        {currentUser?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline font-medium text-gray-700">{currentUser?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>我的账号</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    个人资料
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    设置
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                    <LogOut className="w-4 h-4 mr-2" />
                    退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* 主内容 */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
