import { useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  ClipboardCheck,
  AlertCircle,
  TrendingUp,
  Clock,
  ChevronRight,
  Beaker,
  Activity
} from 'lucide-react';
import gsap from 'gsap';

export function TeacherDashboard() {
  const { tasks, studentExperiments, learningStats } = useStore();
  const statsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 统计卡片入场动画
    gsap.fromTo(statsRef.current?.children || [],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );

    // 卡片入场动画
    gsap.fromTo(cardsRef.current?.children || [],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, delay: 0.3, ease: 'power2.out' }
    );
  }, []);

  // 统计数据
  const stats = [
    { label: '总学生数', value: learningStats.totalStudents, icon: Users, color: 'bg-blue-500', trend: '+2' },
    { label: '待批改报告', value: studentExperiments.filter(se => se.status === 'pending').length, icon: ClipboardCheck, color: 'bg-orange-500', trend: '3' },
    { label: '平均分', value: learningStats.averageScore, icon: TrendingUp, color: 'bg-green-500', trend: '+1.5' },
    { label: '及格率', value: `${learningStats.passRate}%`, icon: Activity, color: 'bg-purple-500', trend: '+2%' },
  ];

  // 最近活动
  const recentActivities = [
    { time: '10:23', content: '张三提交了实验报告', type: 'submit' },
    { time: '09:45', content: '李四申请成绩复核', type: 'appeal' },
    { time: '09:12', content: '系统检测到安全隐患预警', type: 'warning' },
    { time: '08:30', content: '王五完成实验操作', type: 'complete' },
  ];

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">欢迎回来，王教授</h2>
          <p className="text-gray-500 mt-1">今天是2024年4月1日，您有3份报告待批改</p>
        </div>
        <Button className="bg-[#1890ff] hover:bg-[#40a9ff]">
          <Beaker className="w-4 h-4 mr-2" />
          发布新任务
        </Button>
      </div>

      {/* 统计卡片 */}
      <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                    <p className="text-xs text-green-500 mt-1 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.trend}
                    </p>
                  </div>
                  <div className={`w-14 h-14 rounded-xl ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${stat.color.replace('bg-', 'text-')}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 主内容区 */}
      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 当前实验任务 */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold">当前实验任务</CardTitle>
            <Button variant="ghost" size="sm" className="text-[#1890ff]">
              查看全部 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 rounded-xl border border-gray-100 hover:border-[#1890ff]/30 hover:shadow-md transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-800 group-hover:text-[#1890ff] transition-colors">
                          {task.title}
                        </h3>
                        <Badge className={task.status === 'published' ? 'bg-green-500' : 'bg-gray-400'}>
                          {task.status === 'published' ? '进行中' : '草稿'}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{task.description}</p>
                      
                      {/* 评分标准 */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {task.scoringCriteria.map((criteria) => (
                          <span
                            key={criteria.id}
                            className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600"
                          >
                            {criteria.name} {criteria.weight}%
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        截止: {task.deadline}
                      </div>
                      <div className="mt-2">
                        <span className="text-2xl font-bold text-[#1890ff]">
                          {studentExperiments.filter(se => se.experimentId === task.id).length}
                        </span>
                        <span className="text-sm text-gray-500">/40人已提交</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 进度条 */}
                  <div className="mt-3">
                    <Progress 
                      value={(studentExperiments.filter(se => se.experimentId === task.id).length / 40) * 100} 
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 右侧栏 */}
        <div className="space-y-6">
          {/* 最近活动 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">最近活动</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'warning' ? 'bg-red-500 animate-pulse' :
                      activity.type === 'appeal' ? 'bg-orange-500' :
                      activity.type === 'submit' ? 'bg-blue-500' : 'bg-green-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{activity.content}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 快速操作 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">快速操作</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <ClipboardCheck className="w-4 h-4 mr-2" />
                  批改实验报告
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  查看安全预警
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  学情分析报告
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
