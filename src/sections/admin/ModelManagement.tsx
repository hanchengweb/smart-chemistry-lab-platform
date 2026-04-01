import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  CheckCircle, 
  XCircle,
  Upload,
  RefreshCw,
  History,
  Zap,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

export function ModelManagement() {
  const { models } = useStore();
  const [selectedModel, setSelectedModel] = useState<typeof models[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardsRef.current?.children || [],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  const handleViewDetail = (model: typeof models[0]) => {
    setSelectedModel(model);
    setIsDialogOpen(true);
  };

  const handleUpdate = () => {
    toast.success('模型更新已启动');
  };

  const handleToggleStatus = () => {
    toast.success('模型状态已切换');
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">算法模型管理</h2>
          <p className="text-gray-500 mt-1">管理AI识别模型，查看性能和版本信息</p>
        </div>
        <Button className="bg-[#1890ff] hover:bg-[#40a9ff]">
          <Upload className="w-4 h-4 mr-2" />
          上传新模型
        </Button>
      </div>

      {/* 模型概览 */}
      <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">模型总数</p>
                <p className="text-3xl font-bold">{models.length}</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">运行中</p>
                <p className="text-3xl font-bold">{models.filter(m => m.status === 'active').length}</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">平均准确率</p>
                <p className="text-3xl font-bold">92.5%</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 模型列表 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {models.map((model) => (
          <Card key={model.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1890ff] to-purple-500 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{model.name}</CardTitle>
                    <p className="text-sm text-gray-500">{model.type}</p>
                  </div>
                </div>
                <Badge className={model.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}>
                  {model.status === 'active' ? '运行中' : '已停用'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">{model.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">当前版本</span>
                  <span className="font-medium text-[#1890ff]">{model.version}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">更新时间</span>
                  <span className="text-gray-700">{model.updateTime}</span>
                </div>

                {/* 性能指标 */}
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">模型准确率</span>
                    <span className="text-sm font-medium text-green-600">
                      {model.id === 'model001' ? '94.2%' : model.id === 'model002' ? '89.5%' : '91.8%'}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 rounded-full"
                      style={{ width: model.id === 'model001' ? '94.2%' : model.id === 'model002' ? '89.5%' : '91.8%' }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleViewDetail(model)}
                  >
                    查看详情
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={handleUpdate}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 模型性能对比 */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#1890ff]" />
            模型性能对比
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {models.map((model, index) => {
              const metrics = {
                accuracy: model.id === 'model001' ? 94.2 : model.id === 'model002' ? 89.5 : 91.8,
                precision: model.id === 'model001' ? 93.8 : model.id === 'model002' ? 88.2 : 90.5,
                recall: model.id === 'model001' ? 95.1 : model.id === 'model002' ? 91.3 : 93.2,
                fps: model.id === 'model001' ? 30 : model.id === 'model002' ? 25 : 45
              };

              return (
                <div key={model.id} className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#1890ff] flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-800">{model.name}</span>
                    </div>
                    <Badge variant="outline">{model.version}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">准确率</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${metrics.accuracy}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metrics.accuracy}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">精确率</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${metrics.precision}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metrics.precision}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">召回率</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500 rounded-full"
                            style={{ width: `${metrics.recall}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{metrics.recall}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">处理速度</p>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">{metrics.fps} FPS</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* 模型详情对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedModel?.name} - 详细信息</DialogTitle>
          </DialogHeader>
          
          {selectedModel && (
            <div className="space-y-6 py-4">
              {/* 基本信息 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1890ff] to-purple-500 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedModel.name}</h3>
                  <p className="text-gray-500">{selectedModel.type}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={selectedModel.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}>
                      {selectedModel.status === 'active' ? '运行中' : '已停用'}
                    </Badge>
                    <Badge variant="outline">{selectedModel.version}</Badge>
                  </div>
                </div>
              </div>

              <Tabs defaultValue="info">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="info">基本信息</TabsTrigger>
                  <TabsTrigger value="performance">性能指标</TabsTrigger>
                  <TabsTrigger value="history">版本历史</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-gray-700">{selectedModel.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">模型ID</p>
                      <p className="font-medium">{selectedModel.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">模型类型</p>
                      <p className="font-medium">{selectedModel.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">当前版本</p>
                      <p className="font-medium text-[#1890ff]">{selectedModel.version}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">更新时间</p>
                      <p className="font-medium">{selectedModel.updateTime}</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="performance" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-xl text-center">
                      <p className="text-sm text-green-600">准确率</p>
                      <p className="text-3xl font-bold text-green-600">
                        {selectedModel.id === 'model001' ? '94.2%' : selectedModel.id === 'model002' ? '89.5%' : '91.8%'}
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl text-center">
                      <p className="text-sm text-blue-600">处理速度</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {selectedModel.id === 'model001' ? '30' : selectedModel.id === 'model002' ? '25' : '45'} FPS
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>精确率</span>
                        <span>{selectedModel.id === 'model001' ? '93.8%' : selectedModel.id === 'model002' ? '88.2%' : '90.5%'}</span>
                      </div>
                      <Progress value={selectedModel.id === 'model001' ? 93.8 : selectedModel.id === 'model002' ? 88.2 : 90.5} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>召回率</span>
                        <span>{selectedModel.id === 'model001' ? '95.1%' : selectedModel.id === 'model002' ? '91.3%' : '93.2%'}</span>
                      </div>
                      <Progress value={selectedModel.id === 'model001' ? 95.1 : selectedModel.id === 'model002' ? 91.3 : 93.2} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>F1分数</span>
                        <span>{selectedModel.id === 'model001' ? '94.4%' : selectedModel.id === 'model002' ? '89.7%' : '91.8%'}</span>
                      </div>
                      <Progress value={selectedModel.id === 'model001' ? 94.4 : selectedModel.id === 'model002' ? 89.7 : 91.8} />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="history" className="space-y-3">
                  {[
                    { version: 'v2.1', date: '2024-03-15', desc: '优化检测精度，提升小目标识别能力' },
                    { version: 'v2.0', date: '2024-02-01', desc: '升级 backbone 网络，推理速度提升20%' },
                    { version: 'v1.5', date: '2024-01-10', desc: '修复内存泄漏问题' },
                    { version: 'v1.0', date: '2023-12-01', desc: '初始版本发布' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                      <History className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{item.version}</span>
                          <span className="text-sm text-gray-500">{item.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>

              {/* 操作按钮 */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  关闭
                </Button>
                <Button variant="outline" onClick={handleToggleStatus}>
                  {selectedModel.status === 'active' ? (
                    <><XCircle className="w-4 h-4 mr-2" />停用</>
                  ) : (
                    <><CheckCircle className="w-4 h-4 mr-2" />启用</>
                  )}
                </Button>
                <Button className="bg-[#1890ff] hover:bg-[#40a9ff]" onClick={handleUpdate}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  更新模型
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
