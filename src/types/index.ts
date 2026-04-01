// 用户角色类型
export type UserRole = 'teacher' | 'student' | 'admin';

// 用户信息接口
export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

// 登录表单数据
export interface LoginFormData {
  username: string;
  password: string;
  role: UserRole;
}

// 实验任务
export interface ExperimentTask {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: 'draft' | 'published' | 'ended';
  scoringCriteria: ScoringCriterion[];
}

// 评分标准
export interface ScoringCriterion {
  id: string;
  name: string;
  weight: number;
  description: string;
}

// 关键帧记录
export interface KeyFrame {
  id: string;
  timestamp: number;
  imageUrl: string;
  aiResult: string;
  score: number;
  type: 'normal' | 'warning' | 'error';
}

// 学生实验记录
export interface StudentExperiment {
  id: string;
  studentId: string;
  studentName: string;
  experimentId: string;
  totalScore: number;
  keyFrames: KeyFrame[];
  aiComment: string;
  teacherComment?: string;
  status: 'pending' | 'completed' | 'appealed';
  submitTime: string;
}

// 仪器信息
export interface Instrument {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  imageUrl: string;
  usage: string;
  precautions: string[];
}

// 设备状态
export interface DeviceStatus {
  id: string;
  name: string;
  type: 'camera' | 'edge';
  status: 'online' | 'offline';
  stationId?: string;
  lastHeartbeat: string;
}

// AI模型信息
export interface AIModel {
  id: string;
  name: string;
  version: string;
  type: string;
  status: 'active' | 'inactive';
  updateTime: string;
  description: string;
}

// 系统日志
export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  user?: string;
  ip?: string;
}

// 学情统计数据
export interface LearningStats {
  scoreDistribution: { range: string; count: number }[];
  commonErrors: { error: string; count: number; percentage: number }[];
  averageScore: number;
  passRate: number;
  totalStudents: number;
}

// 导航菜单项
export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  roles: UserRole[];
}
