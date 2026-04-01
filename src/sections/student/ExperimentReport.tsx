import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Award, 
  FileText, 
  MessageSquare, 
  AlertCircle, 
  CheckCircle,
  Clock,
  Camera,
  ChevronRight,
  RefreshCw,
  Download,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

export function ExperimentReport() {
  const { studentExperiments, currentUser, appealExperiment } = useStore();
  const [selectedReport, setSelectedReport] = useState<typeof studentExperiments[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAppealDialogOpen, setIsAppealDialogOpen] = useState(false);
  const [appealReason, setAppealReason] = useState('');
  const reportsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(reportsRef.current?.children || [],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  // 获取当前学生的实验报告
  const myReports = studentExperiments.filter(se => se.studentId === currentUser?.id);

  const handleViewDetail = (report: typeof studentExperiments[0]) => {
    setSelectedReport(report);
    setIsDialogOpen(true);
  };

  const handleAppeal = () => {
    if (!appealReason.trim()) {
      toast.error('请填写复核原因');
      return;
    }
    if (selectedReport) {
      appealExperiment(selectedReport.id);
      toast.success('复核申请已提交');
      setIsAppealDialogOpen(false);
      setAppealReason('');
    }
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">线下实操分数报告</h2>
          <p className="text-gray-500 mt-1">查看您的实验操作评分、关键帧记录和评语</p>
        </div>
      </div>

      {/* 报告列表 */}
      <div ref={reportsRef} className="space-y-4">
        {myReports.length > 0 ? (
          myReports.map((report) => (
            <Card key={report.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* 左侧信息 */}
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      report.totalScore >= 90 ? 'bg-green-100' :
                      report.totalScore >= 80 ? 'bg-blue-100' :
                      report.totalScore >= 60 ? 'bg-yellow-100' : 'bg-red-100'
                    }`}>
                      <Award className={`w-8 h-8 ${
                        report.totalScore >= 90 ? 'text-green-500' :
                        report.totalScore >= 80 ? 'text-blue-500' :
                        report.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">乙酸乙酯制备实验</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          提交时间: {report.submitTime}
                        </span>
                        <span className="flex items-center">
                          <Camera className="w-4 h-4 mr-1" />
                          关键帧: {report.keyFrames.length}个
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Badge className={
                          report.status === 'completed' ? 'bg-green-500' :
                          report.status === 'appealed' ? 'bg-orange-500' : 'bg-blue-500'
                        }>
                          {report.status === 'completed' ? '已评分' :
                           report.status === 'appealed' ? '复核中' : '待评分'}
                        </Badge>
                        {report.teacherComment && (
                          <Badge variant="outline" className="text-green-600 border-green-300">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            教师已确认
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 右侧分数和操作 */}
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">总评</p>
                      <p className={`text-4xl font-bold ${
                        report.totalScore >= 90 ? 'text-green-500' :
                        report.totalScore >= 80 ? 'text-blue-500' :
                        report.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                      }`}>
                        {report.totalScore}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewDetail(report)}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        查看详情
                      </Button>
                      {report.status !== 'appealed' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-orange-600 border-orange-300 hover:bg-orange-50"
                          onClick={() => {
                            setSelectedReport(report);
                            setIsAppealDialogOpen(true);
                          }}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          申请复核
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-700">暂无实验报告</h3>
              <p className="text-gray-500 mt-1">完成实验后将在此查看评分报告</p>
              <Button className="mt-4 bg-[#1890ff] hover:bg-[#40a9ff]">
                去完成任务
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 报告详情对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>实验报告详情</DialogTitle>
          </DialogHeader>
          
          {selectedReport && (
            <div className="space-y-6 py-4">
              {/* 总分展示 */}
              <div className="flex items-center justify-center p-8 bg-gradient-to-r from-[#1890ff]/10 to-purple-100 rounded-xl">
                <div className="text-center">
                  <p className="text-gray-500 mb-2">实验总评</p>
                  <p className={`text-6xl font-bold ${
                    selectedReport.totalScore >= 90 ? 'text-green-500' :
                    selectedReport.totalScore >= 80 ? 'text-blue-500' :
                    selectedReport.totalScore >= 60 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {selectedReport.totalScore}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    <Badge className={
                      selectedReport.status === 'completed' ? 'bg-green-500' :
                      selectedReport.status === 'appealed' ? 'bg-orange-500' : 'bg-blue-500'
                    }>
                      {selectedReport.status === 'completed' ? '已评分' :
                       selectedReport.status === 'appealed' ? '复核中' : '待评分'}
                    </Badge>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="keyframes">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="keyframes">
                    <Camera className="w-4 h-4 mr-2" />
                    关键帧记录
                  </TabsTrigger>
                  <TabsTrigger value="scoring">
                    <Award className="w-4 h-4 mr-2" />
                    评分细则
                  </TabsTrigger>
                  <TabsTrigger value="comments">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    综合评语
                  </TabsTrigger>
                </TabsList>

                {/* 关键帧记录 */}
                <TabsContent value="keyframes" className="space-y-4">
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-4">
                      {selectedReport.keyFrames.map((keyframe) => (
                        <div key={keyframe.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                          <img
                            src={keyframe.imageUrl}
                            alt={`关键帧-${keyframe.timestamp}`}
                            className="w-40 h-32 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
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
                            <p className="text-gray-700">{keyframe.aiResult}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* 评分细则 */}
                <TabsContent value="scoring">
                  <div className="space-y-4">
                    {[
                      { name: '装置搭建', score: 18, max: 20, weight: 20 },
                      { name: '操作规范', score: 25, max: 30, weight: 30 },
                      { name: '现象观察', score: 22, max: 25, weight: 25 },
                      { name: '实验结果', score: 13, max: 15, weight: 15 },
                      { name: '安全规范', score: 7, max: 10, weight: 10 },
                    ].map((item, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <span className="font-medium text-gray-800">{item.name}</span>
                            <span className="text-sm text-gray-500 ml-2">(权重{item.weight}%)</span>
                          </div>
                          <span className={`font-bold ${
                            item.score >= item.max * 0.9 ? 'text-green-500' :
                            item.score >= item.max * 0.7 ? 'text-blue-500' : 'text-yellow-500'
                          }`}>
                            {item.score}/{item.max}
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              item.score >= item.max * 0.9 ? 'bg-green-500' :
                              item.score >= item.max * 0.7 ? 'bg-blue-500' : 'bg-yellow-500'
                            }`}
                            style={{ width: `${(item.score / item.max) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                    
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-blue-800">总分</span>
                        <span className="text-2xl font-bold text-blue-600">{selectedReport.totalScore}/100</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* 综合评语 */}
                <TabsContent value="comments">
                  <div className="space-y-4">
                    {/* AI评语 */}
                    <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-[#1890ff] flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span className="font-semibold text-blue-800">AI智能评语</span>
                      </div>
                      <p className="text-blue-700 leading-relaxed">{selectedReport.aiComment}</p>
                    </div>

                    {/* 教师评语 */}
                    {selectedReport.teacherComment ? (
                      <div className="p-5 bg-green-50 rounded-xl border border-green-200">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-semibold text-green-800">教师评语</span>
                        </div>
                        <p className="text-green-700 leading-relaxed">{selectedReport.teacherComment}</p>
                      </div>
                    ) : (
                      <div className="p-5 bg-gray-50 rounded-xl text-center">
                        <p className="text-gray-500">教师评语待添加</p>
                      </div>
                    )}

                    {/* 改进建议 */}
                    <div className="p-5 bg-yellow-50 rounded-xl border border-yellow-200">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-6 h-6 text-yellow-600" />
                        <span className="font-semibold text-yellow-800">改进建议</span>
                      </div>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <span className="text-yellow-700">注意冷凝管进出水方向，记住"下进上出"原则</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <span className="text-yellow-700">浓硫酸加入时要缓慢滴加并持续搅拌</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <span className="text-yellow-700">圆底烧瓶固定时铁夹位置应在瓶颈1/3处</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  下载报告
                </Button>
                {selectedReport.status !== 'appealed' && (
                  <Button 
                    className="bg-orange-500 hover:bg-orange-600"
                    onClick={() => {
                      setIsDialogOpen(false);
                      setIsAppealDialogOpen(true);
                    }}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    申请复核
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 复核申请对话框 */}
      <Dialog open={isAppealDialogOpen} onOpenChange={setIsAppealDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>申请成绩复核</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-yellow-50 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-800">复核说明</p>
                  <p className="text-sm text-yellow-700 mt-1">
                    请详细说明您认为评分有误的原因，教师将重新审核您的实验记录。
                  </p>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                复核原因
              </label>
              <textarea
                value={appealReason}
                onChange={(e) => setAppealReason(e.target.value)}
                placeholder="请详细描述您认为评分有误的原因..."
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#1890ff]"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAppealDialogOpen(false)}>
              取消
            </Button>
            <Button 
              className="bg-[#1890ff] hover:bg-[#40a9ff]"
              onClick={handleAppeal}
              disabled={!appealReason.trim()}
            >
              提交申请
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
