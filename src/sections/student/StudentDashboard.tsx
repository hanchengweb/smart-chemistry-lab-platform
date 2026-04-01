import { useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { 
  BookOpen, 
  Beaker, 
  Award, 
  Clock, 
  ChevronRight,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import gsap from 'gsap';

export function StudentDashboard() {
  const { tasks, studentExperiments, currentUser } = useStore();
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardsRef.current?.children || [],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
    );
  }, []);

  // 获取当前学生的实验记录
  const myExperiments = studentExperiments.filter(se => se.studentId === currentUser?.id);
  
  // 获取进行中的任务
  const activeTasks = tasks.filter(t => t.status === 'published');

  // 最近的成绩
  const latestGrade = myExperiments[0];

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">欢迎回来，{currentUser?.name}</h2>
          <p className="text-gray-500 mt-1">准备好开始今天的实验学习了吗？</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-500 text-white px-3 py-1">
            <CheckCircle className="w-4 h-4 mr-1" />
            学习中
          </Badge>
        </div>
      </div>

      {/* 核心数据 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">最新成绩</p>
                <p className="text-3xl font-bold">{latestGrade?.totalScore || '--'}</p>
                <p className="text-blue-200 text-sm mt-1">乙酸乙酯制备</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已完成实验</p>
                <p className="text-3xl font-bold text-gray-800">{myExperiments.length}</p>
                <p className="text-xs text-green-500 mt-1 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  继续加油
                </p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center">
                <Beaker className="w-7 h-7 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">待完成任务</p>
                <p className="text-3xl font-bold text-gray-800">{activeTasks.length}</p>
                <p className="text-xs text-orange-500 mt-1">请及时完成</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center">
                <Clock className="w-7 h-7 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">学习进度</p>
                <p className="text-3xl font-bold text-gray-800">75%</p>
                <p className="text-xs text-blue-500 mt-1">已学15/20课时</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 主内容区 */}
      <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 当前任务 */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold">当前实验任务</CardTitle>
            <Button variant="ghost" size="sm" className="text-[#1890ff]">
              查看全部 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-4 rounded-xl border border-gray-100 hover:border-[#1890ff]/30 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-800">{task.title}</h3>
                        <Badge className="bg-green-500">进行中</Badge>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                      
                      <div className="mt-3 flex items-center gap-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          截止: {task.deadline}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Award className="w-4 h-4 mr-1" />
                          满分100分
                        </div>
                      </div>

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
                    <Button className="bg-[#1890ff] hover:bg-[#40a9ff]">
                      开始实验
                    </Button>
                  </div>
                </div>
              ))}

              {activeTasks.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">暂无进行中的实验任务</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 右侧栏 */}
        <div className="space-y-6">
          {/* 最近成绩 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">最近成绩</CardTitle>
            </CardHeader>
            <CardContent>
              {latestGrade ? (
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-[#1890ff]/10 to-purple-100 rounded-xl">
                    <p className="text-gray-500 text-sm">乙酸乙酯制备实验</p>
                    <p className={`text-5xl font-bold mt-2 ${
                      latestGrade.totalScore >= 90 ? 'text-green-500' :
                      latestGrade.totalScore >= 80 ? 'text-blue-500' :
                      latestGrade.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {latestGrade.totalScore}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">满分100分</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">排名</span>
                      <span className="font-medium">第3名 / 40人</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">提交时间</span>
                      <span className="font-medium">{latestGrade.submitTime}</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    查看详细报告
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400">暂无成绩记录</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 学习提醒 */}
          <Card className="bg-yellow-50 border-yellow-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold text-yellow-800 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                学习提醒
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-yellow-700">
                  您还有 <span className="font-bold">1</span> 个实验任务待完成
                </p>
                <p className="text-sm text-yellow-700">
                  距离截止时间还有 <span className="font-bold">3</span> 天
                </p>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white">
                  立即学习
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 快速入口 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">快速入口</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  实验原理学习
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Beaker className="w-4 h-4 mr-2" />
                  AI实操训练
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="w-4 h-4 mr-2" />
                  查看成绩报告
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
