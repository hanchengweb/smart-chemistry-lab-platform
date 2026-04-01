import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Edit2, Trash2, Save, X, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';
import type { ExperimentTask } from '@/types';

export function TaskManagement() {
  const { tasks, addTask, updateTask, deleteTask } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<ExperimentTask | null>(null);
  const [newCriteria, setNewCriteria] = useState({ name: '', weight: 0, description: '' });
  const tableRef = useRef<HTMLDivElement>(null);

  // 表单状态
  const [formData, setFormData] = useState<Partial<ExperimentTask>>({
    title: '',
    description: '',
    deadline: '',
    status: 'draft',
    scoringCriteria: []
  });

  useEffect(() => {
    gsap.fromTo(tableRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  const handleAddTask = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      deadline: '',
      status: 'draft',
      scoringCriteria: [
        { id: '1', name: '装置搭建', weight: 20, description: '仪器组装正确、稳固' },
        { id: '2', name: '操作规范', weight: 30, description: '操作步骤规范、熟练' },
        { id: '3', name: '现象观察', weight: 25, description: '准确记录实验现象' },
        { id: '4', name: '实验结果', weight: 15, description: '产物质量、产量' },
        { id: '5', name: '安全规范', weight: 10, description: '遵守实验室安全规则' }
      ]
    });
    setIsDialogOpen(true);
  };

  const handleEditTask = (task: ExperimentTask) => {
    setEditingTask(task);
    setFormData({ ...task });
    setIsDialogOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    if (confirm('确定要删除这个实验任务吗？')) {
      deleteTask(taskId);
      toast.success('任务已删除');
    }
  };

  const handleSaveTask = () => {
    if (!formData.title || !formData.deadline) {
      toast.error('请填写完整信息');
      return;
    }

    const taskData: ExperimentTask = {
      id: editingTask?.id || `exp${Date.now()}`,
      title: formData.title || '',
      description: formData.description || '',
      deadline: formData.deadline || '',
      status: formData.status as 'draft' | 'published' | 'ended' || 'draft',
      scoringCriteria: formData.scoringCriteria || []
    };

    if (editingTask) {
      updateTask(taskData);
      toast.success('任务已更新');
    } else {
      addTask(taskData);
      toast.success('任务已创建');
    }
    setIsDialogOpen(false);
  };

  const addCriteria = () => {
    if (!newCriteria.name || newCriteria.weight <= 0) {
      toast.error('请填写评分项名称和权重');
      return;
    }
    setFormData({
      ...formData,
      scoringCriteria: [
        ...(formData.scoringCriteria || []),
        { id: Date.now().toString(), ...newCriteria }
      ]
    });
    setNewCriteria({ name: '', weight: 0, description: '' });
  };

  const removeCriteria = (id: string) => {
    setFormData({
      ...formData,
      scoringCriteria: formData.scoringCriteria?.filter(c => c.id !== id) || []
    });
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">实验任务管理</h2>
          <p className="text-gray-500 mt-1">发布和管理实验任务，设置评分标准</p>
        </div>
        <Button onClick={handleAddTask} className="bg-[#1890ff] hover:bg-[#40a9ff]">
          <Plus className="w-4 h-4 mr-2" />
          发布新任务
        </Button>
      </div>

      {/* 任务列表 */}
      <Card ref={tableRef}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold">实验任务列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>任务名称</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>截止日期</TableHead>
                <TableHead>评分标准</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div>
                      <p className="font-medium text-gray-800">{task.title}</p>
                      <p className="text-sm text-gray-500 line-clamp-1">{task.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      task.status === 'published' ? 'bg-green-500' :
                      task.status === 'ended' ? 'bg-gray-500' : 'bg-orange-500'
                    }>
                      {task.status === 'published' ? '进行中' :
                       task.status === 'ended' ? '已结束' : '草稿'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      {task.deadline}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {task.scoringCriteria.slice(0, 3).map((c) => (
                        <span key={c.id} className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">
                          {c.name}
                        </span>
                      ))}
                      {task.scoringCriteria.length > 3 && (
                        <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">
                          +{task.scoringCriteria.length - 3}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEditTask(task)}>
                        <Edit2 className="w-4 h-4 text-blue-500" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteTask(task.id)}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 编辑对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle>{editingTask ? '编辑实验任务' : '发布新任务'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>任务名称</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="例如：乙酸乙酯制备实验"
              />
            </div>

            <div className="space-y-2">
              <Label>任务描述</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="简要描述实验目的和要求"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>截止日期</Label>
                <Input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>状态</Label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="draft">草稿</option>
                  <option value="published">发布</option>
                  <option value="ended">结束</option>
                </select>
              </div>
            </div>

            {/* 评分标准 */}
            <div className="space-y-2">
              <Label>评分标准</Label>
              <div className="space-y-2">
                {formData.scoringCriteria?.map((criteria) => (
                  <div key={criteria.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <span className="flex-1 font-medium">{criteria.name}</span>
                    <span className="text-sm text-gray-500">{criteria.weight}%</span>
                    <span className="text-sm text-gray-400 flex-1">{criteria.description}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeCriteria(criteria.id)}>
                      <X className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                ))}
              </div>
              
              {/* 添加新评分项 */}
              <div className="flex gap-2 mt-2">
                <Input
                  placeholder="评分项名称"
                  value={newCriteria.name}
                  onChange={(e) => setNewCriteria({ ...newCriteria, name: e.target.value })}
                  className="flex-1"
                />
                <Input
                  type="number"
                  placeholder="权重%"
                  value={newCriteria.weight || ''}
                  onChange={(e) => setNewCriteria({ ...newCriteria, weight: parseInt(e.target.value) || 0 })}
                  className="w-24"
                />
                <Input
                  placeholder="描述"
                  value={newCriteria.description}
                  onChange={(e) => setNewCriteria({ ...newCriteria, description: e.target.value })}
                  className="flex-1"
                />
                <Button type="button" onClick={addCriteria} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSaveTask} className="bg-[#1890ff] hover:bg-[#40a9ff]">
              <Save className="w-4 h-4 mr-2" />
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
