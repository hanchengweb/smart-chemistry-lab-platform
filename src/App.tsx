import { useState, useEffect } from 'react';
import { useStore } from '@/hooks/useStore';
import { Toaster } from '@/components/ui/sonner';
import { LoginPage } from '@/sections/LoginPage';
import { MainLayout } from '@/sections/MainLayout';

// 教师端组件
import { TeacherDashboard } from '@/sections/teacher/TeacherDashboard';
import { TaskManagement } from '@/sections/teacher/TaskManagement';
import { ExperimentMonitor } from '@/sections/teacher/ExperimentMonitor';
import { GradeReview } from '@/sections/teacher/GradeReview';
import { LearningAnalytics } from '@/sections/teacher/LearningAnalytics';

// 学生端组件
import { StudentDashboard } from '@/sections/student/StudentDashboard';
import { BasicLearning } from '@/sections/student/BasicLearning';
import { AIPractice } from '@/sections/student/AIPractice';
import { ExperimentReport } from '@/sections/student/ExperimentReport';

// 管理员端组件
import { AdminDashboard } from '@/sections/admin/AdminDashboard';
import { UserManagement } from '@/sections/admin/UserManagement';
import { DeviceStatus } from '@/sections/admin/DeviceStatus';
import { ResourceLogs } from '@/sections/admin/ResourceLogs';
import { ModelManagement } from '@/sections/admin/ModelManagement';

import './App.css';

function App() {
  const { isLoggedIn, currentUser } = useStore();
  const [currentView, setCurrentView] = useState('');

  // 根据角色设置默认视图
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      switch (currentUser.role) {
        case 'teacher':
          setCurrentView('teacher-dashboard');
          break;
        case 'student':
          setCurrentView('student-dashboard');
          break;
        case 'admin':
          setCurrentView('admin-dashboard');
          break;
      }
    }
  }, [isLoggedIn, currentUser]);

  // 渲染当前视图
  const renderView = () => {
    if (!isLoggedIn) {
      return <LoginPage />;
    }

    // 教师端视图
    if (currentView.startsWith('teacher-')) {
      switch (currentView) {
        case 'teacher-dashboard':
          return <TeacherDashboard />;
        case 'teacher-tasks':
          return <TaskManagement />;
        case 'teacher-monitor':
          return <ExperimentMonitor />;
        case 'teacher-grading':
          return <GradeReview />;
        case 'teacher-analytics':
          return <LearningAnalytics />;
        default:
          return <TeacherDashboard />;
      }
    }

    // 学生端视图
    if (currentView.startsWith('student-')) {
      switch (currentView) {
        case 'student-dashboard':
          return <StudentDashboard />;
        case 'student-learning':
          return <BasicLearning />;
        case 'student-practice':
          return <AIPractice />;
        case 'student-report':
          return <ExperimentReport />;
        default:
          return <StudentDashboard />;
      }
    }

    // 管理员端视图
    if (currentView.startsWith('admin-')) {
      switch (currentView) {
        case 'admin-dashboard':
          return <AdminDashboard />;
        case 'admin-users':
          return <UserManagement />;
        case 'admin-devices':
          return <DeviceStatus />;
        case 'admin-resources':
          return <ResourceLogs />;
        case 'admin-models':
          return <ModelManagement />;
        default:
          return <AdminDashboard />;
      }
    }

    return <TeacherDashboard />;
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      {isLoggedIn ? (
        <MainLayout currentView={currentView} setCurrentView={setCurrentView}>
          {renderView()}
        </MainLayout>
      ) : (
        <LoginPage />
      )}
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
