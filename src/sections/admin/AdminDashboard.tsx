import { useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { 
  Users, 
  Monitor, 
  Database, 
  Brain,
  CheckCircle,
  Activity,
  Server,
  HardDrive,
  Cpu
} from 'lucide-react';
import gsap from 'gsap';

export function AdminDashboard() {
  const { devices, models } = useStore();
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardsRef.current?.children || [],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
    );
  }, []);

  // 统计
  const onlineDevices = devices.filter(d => d.status === 'online').length;
  const offlineDevices = devices.filter(d => d.status === 'offline').length;
  const activeModels = models.filter(m => m.status === 'active').length;

  // 系统状态
  const systemStatus = {
    cpu: 45,
    memory: 62,
    storage: 78,
    network: '正常'
  };

  return (
    <div className="space-y-6">
      {/* 欢迎语 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">系统管理控制台</h2>
          <p className="text-gray-500 mt-1">监控系统状态、管理用户和设备</p>
        </div>
        <Badge className="bg-green-500 text-white px-4 py-2">
          <CheckCircle className="w-4 h-4 mr-2" />
          系统正常运行
        </Badge>
      </div>

      {/* 核心指标 */}
      <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">总用户数</p>
                <p className="text-3xl font-bold">43</p>
                <p className="text-blue-200 text-sm mt-1">教师3人 / 学生40人</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">在线设备</p>
                <p className="text-3xl font-bold">{onlineDevices}</p>
                <p className="text-green-200 text-sm mt-1">离线: {offlineDevices}</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Monitor className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">AI模型</p>
                <p className="text-3xl font-bold">{activeModels}</p>
                <p className="text-purple-200 text-sm mt-1">运行中</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">存储使用</p>
                <p className="text-3xl font-bold">78%</p>
                <p className="text-orange-200 text-sm mt-1">156GB / 200GB</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                <Database className="w-7 h-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 系统状态监控 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 服务器状态 */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center">
              <Server className="w-5 h-5 mr-2 text-[#1890ff]" />
              服务器状态监控
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* CPU */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-blue-500" />
                    <span className="font-medium text-gray-700">CPU 使用率</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">{systemStatus.cpu}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.cpu}%` }}
                  />
                </div>
              </div>

              {/* 内存 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-500" />
                    <span className="font-medium text-gray-700">内存 使用率</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">{systemStatus.memory}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.memory}%` }}
                  />
                </div>
              </div>

              {/* 存储 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-5 h-5 text-purple-500" />
                    <span className="font-medium text-gray-700">存储 使用率</span>
                  </div>
                  <span className="text-lg font-bold text-purple-600">{systemStatus.storage}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full transition-all duration-500"
                    style={{ width: `${systemStatus.storage}%` }}
                  />
                </div>
              </div>

              {/* 网络状态 */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">网络状态</p>
                    <p className="text-sm text-gray-500">连接正常</p>
                  </div>
                </div>
                <Badge className="bg-green-500 text-white">
                  {systemStatus.network}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 右侧栏 */}
        <div className="space-y-6">
          {/* 设备概览 */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">设备概览</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">摄像头</span>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">38/40</span>
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">边缘计算盒子</span>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">2/2</span>
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">服务器</span>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-medium">1/1</span>
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                </div>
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
                  <Users className="w-4 h-4 mr-2" />
                  用户管理
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Monitor className="w-4 h-4 mr-2" />
                  设备监控
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Brain className="w-4 h-4 mr-2" />
                  模型管理
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  系统日志
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 系统公告 */}
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold text-blue-800">系统公告</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <p className="text-sm text-blue-700">系统将于今晚23:00进行例行维护</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <p className="text-sm text-blue-700">YOLOv8模型已更新至v2.1版本</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
