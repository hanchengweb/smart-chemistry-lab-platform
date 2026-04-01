import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Camera, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  User, 
  Play, 
  Pause,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import gsap from 'gsap';
import { MOCK_KEYFRAMES } from '@/hooks/useStore';

// 模拟正在实验的学生
const ACTIVE_STUDENTS = [
  { id: 's001', name: '张三', station: '工位05', startTime: '14:30', duration: 25, status: 'active' },
  { id: 's002', name: '李四', station: '工位12', startTime: '14:35', duration: 20, status: 'active' },
  { id: 's003', name: '王五', station: '工位08', startTime: '14:40', duration: 15, status: 'warning' },
  { id: 's004', name: '赵六', station: '工位23', startTime: '14:45', duration: 10, status: 'active' },
  { id: 's005', name: '孙七', station: '工位31', startTime: '14:50', duration: 5, status: 'active' },
];

export function ExperimentMonitor() {
  const [selectedStudent, setSelectedStudent] = useState(ACTIVE_STUDENTS[0]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [selectedKeyframe, setSelectedKeyframe] = useState(MOCK_KEYFRAMES[0]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const keyframeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(timelineRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
    gsap.fromTo(keyframeRef.current,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: 'power2.out' }
    );
  }, []);

  // 动画关键帧选择
  const handleKeyframeSelect = (keyframe: typeof MOCK_KEYFRAMES[0]) => {
    setSelectedKeyframe(keyframe);
    gsap.fromTo('.keyframe-image',
      { scale: 0.95, opacity: 0.8 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }
    );
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">线下实验监控</h2>
          <p className="text-gray-500 mt-1">实时查看学生实验操作关键帧及AI识别结果</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-green-500 text-white px-3 py-1">
            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
            监控中
          </Badge>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setIsMonitoring(!isMonitoring)}
          >
            {isMonitoring ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="icon">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">正在实验</p>
                <p className="text-3xl font-bold">5</p>
              </div>
              <User className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">操作规范</p>
                <p className="text-3xl font-bold">4</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">安全预警</p>
                <p className="text-3xl font-bold">1</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">已抓拍关键帧</p>
                <p className="text-3xl font-bold">23</p>
              </div>
              <Camera className="w-8 h-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 主内容区 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧：学生列表 */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">正在实验</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[500px]">
              <div className="space-y-1 p-2">
                {ACTIVE_STUDENTS.map((student) => (
                  <button
                    key={student.id}
                    onClick={() => setSelectedStudent(student)}
                    className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
                      selectedStudent.id === student.id
                        ? 'bg-[#1890ff] text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`font-medium ${selectedStudent.id === student.id ? 'text-white' : 'text-gray-800'}`}>
                          {student.name}
                        </p>
                        <p className={`text-sm ${selectedStudent.id === student.id ? 'text-blue-100' : 'text-gray-500'}`}>
                          {student.station}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={
                          student.status === 'warning' 
                            ? 'bg-red-500' 
                            : selectedStudent.id === student.id 
                              ? 'bg-white/20' 
                              : 'bg-green-500'
                        }>
                          {student.status === 'warning' ? '预警' : '正常'}
                        </Badge>
                        <p className={`text-xs mt-1 ${selectedStudent.id === student.id ? 'text-blue-100' : 'text-gray-400'}`}>
                          {student.duration}分钟
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* 中间：关键帧时间轴 */}
        <Card className="lg:col-span-1" ref={timelineRef}>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">关键帧时间轴</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* 时间轴线 */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
              
              <ScrollArea className="h-[450px]">
                <div className="space-y-4 pl-2">
                  {MOCK_KEYFRAMES.map((keyframe) => (
                    <button
                      key={keyframe.id}
                      onClick={() => handleKeyframeSelect(keyframe)}
                      className={`relative w-full text-left p-3 rounded-lg transition-all duration-200 ${
                        selectedKeyframe.id === keyframe.id
                          ? 'bg-[#1890ff]/10 border border-[#1890ff]'
                          : 'hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      {/* 时间点 */}
                      <div className={`absolute left-2 top-4 w-4 h-4 rounded-full border-2 ${
                        keyframe.type === 'warning' ? 'bg-yellow-500 border-yellow-300' :
                        keyframe.type === 'error' ? 'bg-red-500 border-red-300' :
                        'bg-green-500 border-green-300'
                      }`} />
                      
                      <div className="ml-6">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span className="text-sm font-medium text-gray-600">
                            第{keyframe.timestamp}分钟
                          </span>
                          {keyframe.score !== 0 && (
                            <Badge className={keyframe.score > 0 ? 'bg-green-500' : 'bg-red-500'}>
                              {keyframe.score > 0 ? '+' : ''}{keyframe.score}分
                            </Badge>
                          )}
                        </div>
                        <p className={`text-sm mt-1 line-clamp-2 ${
                          keyframe.type === 'warning' ? 'text-yellow-600' :
                          keyframe.type === 'error' ? 'text-red-600' :
                          'text-green-600'
                        }`}>
                          {keyframe.aiResult}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        {/* 右侧：关键帧详情 */}
        <Card className="lg:col-span-2" ref={keyframeRef}>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">关键帧详情</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* 图片 */}
              <div className="keyframe-image relative rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={selectedKeyframe.imageUrl}
                  alt={`关键帧-${selectedKeyframe.timestamp}分钟`}
                  className="w-full h-64 object-cover"
                />
                {/* 时间戳水印 */}
                <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                  <Clock className="w-3 h-3 inline mr-1" />
                  第{selectedKeyframe.timestamp}分钟
                </div>
                {/* 状态标识 */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white text-sm ${
                  selectedKeyframe.type === 'warning' ? 'bg-yellow-500' :
                  selectedKeyframe.type === 'error' ? 'bg-red-500' :
                  'bg-green-500'
                }`}>
                  {selectedKeyframe.type === 'warning' ? '⚠️ 预警' :
                   selectedKeyframe.type === 'error' ? '❌ 错误' :
                   '✅ 正常'}
                </div>
              </div>

              {/* AI识别结果 */}
              <div className="p-4 rounded-xl bg-gray-50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#1890ff] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-semibold text-gray-800">AI智能识别结果</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{selectedKeyframe.aiResult}</p>
                
                {selectedKeyframe.score !== 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">评分影响</span>
                      <span className={`text-lg font-bold ${selectedKeyframe.score > 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {selectedKeyframe.score > 0 ? '+' : ''}{selectedKeyframe.score}分
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* 操作建议 */}
              {selectedKeyframe.type !== 'normal' && (
                <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-800">改进建议</p>
                      <p className="text-sm text-yellow-700 mt-1">
                        {selectedKeyframe.type === 'warning' 
                          ? '请提醒学生注意安全操作规范，避免发生危险。'
                          : '该操作不符合实验要求，建议重新进行操作训练。'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
