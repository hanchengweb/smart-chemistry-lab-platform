import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  CheckCircle, 
  XCircle, 
  Eye, 
  FileCheck,
  Calendar,
  Award,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

export function GradeReview() {
  const { studentExperiments } = useStore();
  const [selectedExperiment, setSelectedExperiment] = useState<typeof studentExperiments[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [teacherComment, setTeacherComment] = useState('');
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(tableRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  const handleViewDetail = (experiment: typeof studentExperiments[0]) => {
    setSelectedExperiment(experiment);
    setTeacherComment(experiment.teacherComment || '');
    setIsDialogOpen(true);
  };

  const handleApprove = () => {
    toast.success('成绩已确认');
    setIsDialogOpen(false);
  };

  const handleAppeal = () => {
    toast.success('已同意复核申请');
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">成绩复核与智能评语</h2>
          <p className="text-gray-500 mt-1">查看AI自动评分，审核并补充教师评语</p>
        </div>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">待审核</p>
                <p className="text-2xl font-bold text-gray-800">
                  {studentExperiments.filter(se => se.status === 'pending').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">已审核</p>
                <p className="text-2xl font-bold text-gray-800">
                  {studentExperiments.filter(se => se.status === 'completed').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">复核申请</p>
                <p className="text-2xl font-bold text-gray-800">
                  {studentExperiments.filter(se => se.status === 'appealed').length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">平均分</p>
                <p className="text-2xl font-bold text-gray-800">
                  {Math.round(studentExperiments.reduce((acc, se) => acc + se.totalScore, 0) / studentExperiments.length)}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 学生成绩列表 */}
      <Card ref={tableRef}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold">学生成绩列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>学生</TableHead>
                <TableHead>提交时间</TableHead>
                <TableHead>总分</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>AI评语</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentExperiments.map((experiment) => (
                <TableRow key={experiment.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#1890ff] flex items-center justify-center text-white text-sm">
                        {experiment.studentName.charAt(0)}
                      </div>
                      <span className="font-medium">{experiment.studentName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      {experiment.submitTime}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`text-xl font-bold ${
                      experiment.totalScore >= 90 ? 'text-green-500' :
                      experiment.totalScore >= 80 ? 'text-blue-500' :
                      experiment.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {experiment.totalScore}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      experiment.status === 'completed' ? 'bg-green-500' :
                      experiment.status === 'appealed' ? 'bg-red-500' : 'bg-orange-500'
                    }>
                      {experiment.status === 'completed' ? '已审核' :
                       experiment.status === 'appealed' ? '复核中' : '待审核'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">
                      {experiment.aiComment}
                    </p>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDetail(experiment)}>
                      <Eye className="w-4 h-4 mr-1" />
                      查看详情
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 详情对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>成绩详情 - {selectedExperiment?.studentName}</DialogTitle>
          </DialogHeader>
          
          {selectedExperiment && (
            <div className="space-y-6 py-4">
              {/* 总分展示 */}
              <div className="flex items-center justify-center p-6 bg-gradient-to-r from-[#1890ff]/10 to-purple-100 rounded-xl">
                <div className="text-center">
                  <p className="text-gray-500 mb-2">实验总评</p>
                  <p className={`text-6xl font-bold ${
                    selectedExperiment.totalScore >= 90 ? 'text-green-500' :
                    selectedExperiment.totalScore >= 80 ? 'text-blue-500' :
                    selectedExperiment.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {selectedExperiment.totalScore}
                  </p>
                  <p className="text-gray-400 mt-2">满分100分</p>
                </div>
              </div>

              {/* 关键帧扣分详情 */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">关键帧记录</h3>
                <div className="space-y-3">
                  {selectedExperiment.keyFrames.map((keyframe) => (
                    <div key={keyframe.id} className="flex gap-4 p-3 rounded-lg bg-gray-50">
                      <img
                        src={keyframe.imageUrl}
                        alt={`关键帧-${keyframe.timestamp}`}
                        className="w-32 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge className={
                            keyframe.type === 'warning' ? 'bg-yellow-500' :
                            keyframe.type === 'error' ? 'bg-red-500' : 'bg-green-500'
                          }>
                            第{keyframe.timestamp}分钟
                          </Badge>
                          {keyframe.score !== 0 && (
                            <Badge className={keyframe.score > 0 ? 'bg-green-500' : 'bg-red-500'}>
                              {keyframe.score > 0 ? '+' : ''}{keyframe.score}分
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-2">{keyframe.aiResult}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI评语 */}
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#1890ff] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <span className="font-semibold text-blue-800">AI智能评语</span>
                </div>
                <p className="text-blue-700 leading-relaxed">{selectedExperiment.aiComment}</p>
              </div>

              {/* 教师评语 */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">教师评语</h3>
                <Textarea
                  value={teacherComment}
                  onChange={(e) => setTeacherComment(e.target.value)}
                  placeholder="请输入教师评语（可选）"
                  rows={4}
                />
              </div>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3">
                {selectedExperiment.status === 'appealed' && (
                  <Button variant="outline" onClick={handleAppeal} className="text-green-600">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    同意复核
                  </Button>
                )}
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  <XCircle className="w-4 h-4 mr-2" />
                  关闭
                </Button>
                <Button onClick={handleApprove} className="bg-[#1890ff] hover:bg-[#40a9ff]">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  确认成绩
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
