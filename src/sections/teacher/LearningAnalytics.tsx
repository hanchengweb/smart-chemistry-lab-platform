import { useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Award, 
  AlertTriangle,
  Target,
  BookOpen,
  Activity
} from 'lucide-react';
import gsap from 'gsap';

const COLORS = ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1'];

export function LearningAnalytics() {
  const { learningStats } = useStore();
  const chartsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(chartsRef.current?.children || [],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
    );
  }, []);

  // 成绩分布数据
  const scoreData = learningStats.scoreDistribution.map(item => ({
    range: item.range,
    count: item.count,
    percentage: (item.count / learningStats.totalStudents) * 100
  }));

  // 常见错误数据
  const errorData = learningStats.commonErrors.map((item, index) => ({
    name: item.error,
    value: item.count,
    percentage: item.percentage,
    color: COLORS[index % COLORS.length]
  }));

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">学情数据分析</h2>
          <p className="text-gray-500 mt-1">班级整体学习情况统计与常见错误分析</p>
        </div>
        <Badge className="bg-[#1890ff] text-white px-4 py-2">
          <Activity className="w-4 h-4 mr-2" />
          实时更新
        </Badge>
      </div>

      {/* 核心指标 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">班级平均分</p>
                <p className="text-4xl font-bold">{learningStats.averageScore}</p>
                <p className="text-blue-200 text-sm mt-1">较上次 +1.5</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">及格率</p>
                <p className="text-4xl font-bold">{learningStats.passRate}%</p>
                <p className="text-green-200 text-sm mt-1">目标达成</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Target className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">总人数</p>
                <p className="text-4xl font-bold">{learningStats.totalStudents}</p>
                <p className="text-purple-200 text-sm mt-1">已全数提交</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">优秀率</p>
                <p className="text-4xl font-bold">
                  {Math.round((learningStats.scoreDistribution[0].count / learningStats.totalStudents) * 100)}%
                </p>
                <p className="text-orange-200 text-sm mt-1">90分以上</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 图表区 */}
      <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 成绩分布柱状图 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center">
              <BarChart className="w-5 h-5 mr-2 text-[#1890ff]" />
              成绩分布
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scoreData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="range" 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <YAxis 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#e0e0e0' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value: any, _name: any, props: any) => [
                      `${value}人 (${props.payload.percentage.toFixed(1)}%)`,
                      '人数'
                    ]}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="#1890ff" 
                    radius={[8, 8, 0, 0]}
                    animationDuration={1500}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 常见错误饼图 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-[#faad14]" />
              常见错误 Top5
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={errorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    animationDuration={1500}
                  >
                    {errorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e0e0e0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value: any, _name: any, props: any) => [
                      `${value}次 (${props.payload.percentage}%)`,
                      props.payload.name
                    ]}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    iconType="circle"
                    formatter={(value: any, _entry: any) => (
                      <span style={{ color: '#666', fontSize: '12px' }}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 详细错误分析 */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-[#52c41a]" />
            错误详情分析
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {learningStats.commonErrors.map((error, index) => (
              <div key={index} className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    >
                      {index + 1}
                    </div>
                    <span className="font-medium text-gray-800">{error.error}</span>
                  </div>
                  <Badge className="bg-red-100 text-red-600">
                    {error.count}人
                  </Badge>
                </div>
                <div className="flex items-center gap-4 ml-11">
                  <div className="flex-1">
                    <Progress 
                      value={error.percentage} 
                      className="h-2"
                      style={{ 
                        backgroundColor: '#e0e0e0',
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-600 w-12 text-right">
                    {error.percentage}%
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2 ml-11">
                  建议：加强{error.error.replace(/错误/g, '').replace(/不规范/g, '')}相关操作训练
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 教学建议 */}
      <Card className="bg-gradient-to-r from-[#1890ff]/5 to-purple-50 border-[#1890ff]/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold text-[#1890ff]">AI教学建议</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#1890ff] flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">1</div>
              <p className="text-gray-700">
                <span className="font-medium">冷凝管使用</span>：30%的学生存在进出水方向错误，建议在下次实验前重点讲解演示。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#1890ff] flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">2</div>
              <p className="text-gray-700">
                <span className="font-medium">装置固定</span>：25%的学生圆底烧瓶固定不规范，建议加强装置搭建训练。
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#1890ff] flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">3</div>
              <p className="text-gray-700">
                <span className="font-medium">安全意识</span>：浓硫酸加入速度过快是主要安全隐患，需加强安全教育。
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
