import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, ExperimentTask, StudentExperiment, Instrument, DeviceStatus, AIModel, SystemLog, LearningStats, KeyFrame } from '@/types';

// 模拟用户数据
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'teacher001': {
    password: '123456',
    user: {
      id: 't001',
      username: 'teacher001',
      name: '王教授',
      role: 'teacher',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher'
    }
  },
  'student001': {
    password: '123456',
    user: {
      id: 's001',
      username: 'student001',
      name: '张三',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan'
    }
  },
  'student002': {
    password: '123456',
    user: {
      id: 's002',
      username: 'student002',
      name: '李四',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi'
    }
  },
  'student003': {
    password: '123456',
    user: {
      id: 's003',
      username: 'student003',
      name: '王五',
      role: 'student',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu'
    }
  },
  'admin001': {
    password: '123456',
    user: {
      id: 'a001',
      username: 'admin001',
      name: '系统管理员',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    }
  }
};

// 模拟实验任务
export const MOCK_TASKS: ExperimentTask[] = [
  {
    id: 'exp001',
    title: '乙酸乙酯制备实验',
    description: '通过酯化反应制备乙酸乙酯，学习回流、蒸馏等基本操作',
    deadline: '2024-04-15',
    status: 'published',
    scoringCriteria: [
      { id: 'c1', name: '装置搭建', weight: 20, description: '仪器组装正确、稳固' },
      { id: 'c2', name: '操作规范', weight: 30, description: '操作步骤规范、熟练' },
      { id: 'c3', name: '现象观察', weight: 25, description: '准确记录实验现象' },
      { id: 'c4', name: '实验结果', weight: 15, description: '产物质量、产量' },
      { id: 'c5', name: '安全规范', weight: 10, description: '遵守实验室安全规则' }
    ]
  },
  {
    id: 'exp002',
    title: '阿司匹林合成实验',
    description: '以水杨酸和乙酸酐为原料合成阿司匹林',
    deadline: '2024-04-22',
    status: 'draft',
    scoringCriteria: [
      { id: 'c1', name: '装置搭建', weight: 20, description: '仪器组装正确、稳固' },
      { id: 'c2', name: '操作规范', weight: 30, description: '操作步骤规范、熟练' },
      { id: 'c3', name: '现象观察', weight: 25, description: '准确记录实验现象' },
      { id: 'c4', name: '实验结果', weight: 15, description: '产物质量、产量' },
      { id: 'c5', name: '安全规范', weight: 10, description: '遵守实验室安全规则' }
    ]
  }
];

// 模拟关键帧数据
export const MOCK_KEYFRAMES: KeyFrame[] = [
  {
    id: 'kf001',
    timestamp: 3,
    imageUrl: 'https://placehold.co/400x300?text=关键帧-第3分钟',
    aiResult: '圆底烧瓶固定不规范，铁夹位置偏移，扣5分',
    score: -5,
    type: 'error'
  },
  {
    id: 'kf002',
    timestamp: 8,
    imageUrl: 'https://placehold.co/400x300?text=关键帧-第8分钟',
    aiResult: '浓硫酸加入速度过快，触发安全预警',
    score: -10,
    type: 'warning'
  },
  {
    id: 'kf003',
    timestamp: 15,
    imageUrl: 'https://placehold.co/400x300?text=关键帧-第15分钟',
    aiResult: '冷凝管进出水方向正确，装置搭建规范',
    score: 0,
    type: 'normal'
  },
  {
    id: 'kf004',
    timestamp: 22,
    imageUrl: 'https://placehold.co/400x300?text=关键帧-第22分钟',
    aiResult: '蒸馏速度控制良好，每秒1-2滴',
    score: 5,
    type: 'normal'
  }
];

// 模拟学生实验记录
export const MOCK_STUDENT_EXPERIMENTS: StudentExperiment[] = [
  {
    id: 'se001',
    studentId: 's001',
    studentName: '张三',
    experimentId: 'exp001',
    totalScore: 85,
    keyFrames: MOCK_KEYFRAMES,
    aiComment: '本次乙酸乙酯制备实验，你的总体表现良好，总评85分。装置搭建规范，圆底烧瓶固定牢固。但在浓硫酸加入时速度偏快，建议缓慢滴加并持续搅拌。蒸馏过程中馏速略快，建议控制在每秒1-2滴。',
    teacherComment: '同意AI评分，操作基本规范，注意安全细节。',
    status: 'completed',
    submitTime: '2024-04-10 14:30'
  },
  {
    id: 'se002',
    studentId: 's002',
    studentName: '李四',
    experimentId: 'exp001',
    totalScore: 78,
    keyFrames: [
      {
        id: 'kf101',
        timestamp: 5,
        imageUrl: 'https://placehold.co/400x300?text=关键帧-第5分钟',
        aiResult: '冷凝管进出水方向错误，扣10分',
        score: -10,
        type: 'error'
      },
      ...MOCK_KEYFRAMES.slice(1)
    ],
    aiComment: '本次实验总评78分。冷凝管进出水方向错误是主要失分点，记住"下进上出"原则。其他操作基本规范，产物收率良好。',
    status: 'completed',
    submitTime: '2024-04-10 15:00'
  },
  {
    id: 'se003',
    studentId: 's003',
    studentName: '王五',
    experimentId: 'exp001',
    totalScore: 92,
    keyFrames: [
      {
        id: 'kf201',
        timestamp: 10,
        imageUrl: 'https://placehold.co/400x300?text=关键帧-第10分钟',
        aiResult: '操作规范，装置搭建正确',
        score: 0,
        type: 'normal'
      }
    ],
    aiComment: '优秀！本次实验总评92分。装置搭建规范，操作熟练，安全意识强。产物收率高，纯度好。建议在实验报告中增加对副反应的分析。',
    status: 'completed',
    submitTime: '2024-04-10 13:45'
  }
];

// 模拟仪器数据
export const MOCK_INSTRUMENTS: Instrument[] = [
  {
    id: 'inst001',
    name: '圆底烧瓶',
    nameEn: 'Round-bottom Flask',
    description: '用于加热、回流、蒸馏等操作的玻璃器皿',
    imageUrl: '/images/flask.jpg',
    usage: '常用于有机合成反应，可配合冷凝管、加热套使用',
    precautions: ['加热时必须使用石棉网或加热套', '禁止直接火焰加热空烧瓶', '安装时铁夹位置应在瓶颈处']
  },
  {
    id: 'inst002',
    name: '冷凝管',
    nameEn: 'Condenser',
    description: '用于蒸汽冷凝回流的玻璃仪器',
    imageUrl: '/images/condenser.jpg',
    usage: '配合圆底烧瓶进行回流反应或蒸馏操作',
    precautions: ['冷却水方向：下口进，上口出', '先通水再加热', '禁止在冷凝管中通入过高压力的水']
  },
  {
    id: 'inst003',
    name: '分液漏斗',
    nameEn: 'Separatory Funnel',
    description: '用于液液萃取和分离的仪器',
    imageUrl: '/images/funnel.jpg',
    usage: '分离互不相溶的两种液体',
    precautions: ['使用前检查活塞是否漏液', '振荡时注意放气', '静置分层后再分离']
  },
  {
    id: 'inst004',
    name: '蒸馏头',
    nameEn: 'Distillation Head',
    description: '蒸馏装置的核心连接部件',
    imageUrl: '/images/distillation.jpg',
    usage: '连接烧瓶、冷凝管和温度计',
    precautions: ['确保各接口密封良好', '温度计位置正确', '防止暴沸']
  },
  {
    id: 'inst005',
    name: '接收瓶',
    nameEn: 'Receiving Flask',
    description: '用于接收蒸馏产物的容器',
    imageUrl: 'https://placehold.co/300x300?text=接收瓶',
    usage: '收集蒸馏出的馏分',
    precautions: ['根据馏分沸点选择合适的接收瓶', '及时更换接收瓶收集不同馏分']
  }
];

// 模拟设备状态
export const MOCK_DEVICES: DeviceStatus[] = Array.from({ length: 40 }, (_, i) => ({
  id: `cam${String(i + 1).padStart(3, '0')}`,
  name: `工位${i + 1}摄像头`,
  type: 'camera' as const,
  status: i < 38 ? 'online' : 'offline',
  stationId: `station${i + 1}`,
  lastHeartbeat: new Date(Date.now() - Math.random() * 3600000).toISOString()
}));

// 添加边缘计算设备
MOCK_DEVICES.push(
  {
    id: 'edge001',
    name: '边缘计算盒子-1',
    type: 'edge',
    status: 'online',
    lastHeartbeat: new Date().toISOString()
  },
  {
    id: 'edge002',
    name: '边缘计算盒子-2',
    type: 'edge',
    status: 'online',
    lastHeartbeat: new Date().toISOString()
  }
);

// 模拟AI模型
export const MOCK_MODELS: AIModel[] = [
  {
    id: 'model001',
    name: 'YOLOv8装置检测模型',
    version: 'v2.1',
    type: '目标检测',
    status: 'active',
    updateTime: '2024-03-15',
    description: '用于识别实验装置各部件的位置和状态'
  },
  {
    id: 'model002',
    name: 'SlowFast动作识别模型',
    version: 'v1.3',
    type: '动作识别',
    status: 'active',
    updateTime: '2024-03-10',
    description: '用于识别学生实验操作动作规范性'
  },
  {
    id: 'model003',
    name: '安全预警模型',
    version: 'v1.0',
    type: '异常检测',
    status: 'active',
    updateTime: '2024-02-28',
    description: '实时检测实验中的安全隐患'
  }
];

// 模拟系统日志
export const MOCK_LOGS: SystemLog[] = [
  {
    id: 'log001',
    timestamp: '2024-04-01 09:23:15',
    level: 'info',
    message: '系统启动成功',
    user: 'system',
    ip: '127.0.0.1'
  },
  {
    id: 'log002',
    timestamp: '2024-04-01 09:25:30',
    level: 'info',
    message: '教师王教授登录系统',
    user: 'teacher001',
    ip: '192.168.1.100'
  },
  {
    id: 'log003',
    timestamp: '2024-04-01 10:15:22',
    level: 'warning',
    message: '工位39摄像头连接超时',
    user: 'system',
    ip: '192.168.1.139'
  },
  {
    id: 'log004',
    timestamp: '2024-04-01 10:45:18',
    level: 'info',
    message: '发布新实验任务：乙酸乙酯制备实验',
    user: 'teacher001',
    ip: '192.168.1.100'
  },
  {
    id: 'log005',
    timestamp: '2024-04-01 11:30:45',
    level: 'error',
    message: '边缘计算盒子-2模型加载失败',
    user: 'system',
    ip: '192.168.1.201'
  }
];

// 模拟学情统计数据
export const MOCK_LEARNING_STATS: LearningStats = {
  scoreDistribution: [
    { range: '90-100', count: 8 },
    { range: '80-89', count: 15 },
    { range: '70-79', count: 10 },
    { range: '60-69', count: 5 },
    { range: '0-59', count: 2 }
  ],
  commonErrors: [
    { error: '冷凝管进出水方向错误', count: 12, percentage: 30 },
    { error: '圆底烧瓶固定不规范', count: 10, percentage: 25 },
    { error: '浓硫酸加入速度过快', count: 8, percentage: 20 },
    { error: '蒸馏速度控制不当', count: 6, percentage: 15 },
    { error: '未佩戴护目镜', count: 4, percentage: 10 }
  ],
  averageScore: 82.5,
  passRate: 95,
  totalStudents: 40
};

// Store 接口
interface AppState {
  // 用户相关
  currentUser: User | null;
  isLoggedIn: boolean;
  login: (username: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  
  // 数据
  tasks: ExperimentTask[];
  studentExperiments: StudentExperiment[];
  instruments: Instrument[];
  devices: DeviceStatus[];
  models: AIModel[];
  logs: SystemLog[];
  learningStats: LearningStats;
  
  // 操作
  addTask: (task: ExperimentTask) => void;
  updateTask: (task: ExperimentTask) => void;
  deleteTask: (taskId: string) => void;
  appealExperiment: (experimentId: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 初始状态
      currentUser: null,
      isLoggedIn: false,
      tasks: MOCK_TASKS,
      studentExperiments: MOCK_STUDENT_EXPERIMENTS,
      instruments: MOCK_INSTRUMENTS,
      devices: MOCK_DEVICES,
      models: MOCK_MODELS,
      logs: MOCK_LOGS,
      learningStats: MOCK_LEARNING_STATS,
      
      // 登录
      login: async (username: string, password: string, role: UserRole) => {
        const mockUser = MOCK_USERS[username];
        if (mockUser && mockUser.password === password && mockUser.user.role === role) {
          set({ currentUser: mockUser.user, isLoggedIn: true });
          return true;
        }
        return false;
      },
      
      // 登出
      logout: () => {
        set({ currentUser: null, isLoggedIn: false });
      },
      
      // 添加任务
      addTask: (task: ExperimentTask) => {
        set({ tasks: [...get().tasks, task] });
      },
      
      // 更新任务
      updateTask: (task: ExperimentTask) => {
        set({
          tasks: get().tasks.map(t => t.id === task.id ? task : t)
        });
      },
      
      // 删除任务
      deleteTask: (taskId: string) => {
        set({
          tasks: get().tasks.filter(t => t.id !== taskId)
        });
      },
      
      // 申请复核
      appealExperiment: (experimentId: string) => {
        set({
          studentExperiments: get().studentExperiments.map(se =>
            se.id === experimentId ? { ...se, status: 'appealed' } : se
          )
        });
      }
    }),
    {
      name: 'chem-lab-storage',
      partialize: (state) => ({ currentUser: state.currentUser, isLoggedIn: state.isLoggedIn })
    }
  )
);
