import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Camera, 
  Server,
  CheckCircle, 
  XCircle,
  RefreshCw,
  Wifi,
  WifiOff,
  Activity,
  HardDrive,
  Cpu,
  Thermometer
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

export function DeviceStatus() {
  const { devices } = useStore();
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(gridRef.current?.children || [],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  // 刷新状态
  const handleRefresh = () => {
    setLastUpdate(new Date());
    toast.success('设备状态已刷新');
  };

  // 分离设备类型
  const cameras = devices.filter(d => d.type === 'camera');
  const edges = devices.filter(d => d.type === 'edge');

  // 统计
  const onlineCameras = cameras.filter(c => c.status === 'online').length;
  const onlineEdges = edges.filter(e => e.status === 'online').length;

  // 设备卡片组件
  const DeviceCard = ({ device }: { device: typeof devices[0] }) => {
    const isOnline = device.status === 'online';
    
    return (
      <div className={`p-4 rounded-xl border-2 transition-all duration-300 ${
        isOnline 
          ? 'border-green-200 bg-green-50 hover:shadow-md' 
          : 'border-red-200 bg-red-50 hover:shadow-md'
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isOnline ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {device.type === 'camera' ? (
                <Camera className={`w-5 h-5 ${isOnline ? 'text-green-600' : 'text-red-600'}`} />
              ) : (
                <Server className={`w-5 h-5 ${isOnline ? 'text-green-600' : 'text-red-600'}`} />
              )}
            </div>
            <div>
              <p className="font-medium text-gray-800">{device.name}</p>
              <p className="text-xs text-gray-500">{device.id}</p>
            </div>
          </div>
          <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
        </div>
        
        <div className="mt-3 pt-3 border-t border-gray-200/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">状态</span>
            <Badge className={isOnline ? 'bg-green-500' : 'bg-red-500'}>
              {isOnline ? (
                <><Wifi className="w-3 h-3 mr-1" />在线</>
              ) : (
                <><WifiOff className="w-3 h-3 mr-1" />离线</>
              )}
            </Badge>
          </div>
          {device.stationId && (
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-500">工位</span>
              <span className="text-gray-700">{device.stationId.replace('station', '工位')}</span>
            </div>
          )}
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-gray-500">最后心跳</span>
            <span className="text-gray-700 text-xs">
              {new Date(device.lastHeartbeat).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    );
  };

  // 边缘设备详情卡片
  const EdgeDetailCard = ({ device }: { device: typeof devices[0] }) => {
    const isOnline = device.status === 'online';
    
    // 模拟性能数据
    const performance = {
      cpu: Math.floor(Math.random() * 40) + 30,
      memory: Math.floor(Math.random() * 30) + 50,
      temperature: Math.floor(Math.random() * 15) + 45,
      storage: Math.floor(Math.random() * 20) + 60
    };

    return (
      <Card className={isOnline ? 'border-green-200' : 'border-red-200'}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                isOnline ? 'bg-green-100' : 'bg-red-100'
              }`}>
                <Server className={`w-6 h-6 ${isOnline ? 'text-green-600' : 'text-red-600'}`} />
              </div>
              <div>
                <CardTitle className="text-lg">{device.name}</CardTitle>
                <p className="text-sm text-gray-500">{device.id}</p>
              </div>
            </div>
            <Badge className={isOnline ? 'bg-green-500' : 'bg-red-500'}>
              {isOnline ? '运行中' : '已离线'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {isOnline && (
            <div className="space-y-4">
              {/* CPU */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-600">CPU</span>
                  </div>
                  <span className="text-sm font-medium">{performance.cpu}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${performance.cpu}%` }}
                  />
                </div>
              </div>

              {/* 内存 */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600">内存</span>
                  </div>
                  <span className="text-sm font-medium">{performance.memory}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full transition-all"
                    style={{ width: `${performance.memory}%` }}
                  />
                </div>
              </div>

              {/* 存储 */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-purple-500" />
                    <span className="text-sm text-gray-600">存储</span>
                  </div>
                  <span className="text-sm font-medium">{performance.storage}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full transition-all"
                    style={{ width: `${performance.storage}%` }}
                  />
                </div>
              </div>

              {/* 温度 */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-gray-600">温度</span>
                  </div>
                  <span className="text-sm font-medium">{performance.temperature}°C</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      performance.temperature > 55 ? 'bg-red-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${(performance.temperature / 80) * 100}%` }}
                  />
                </div>
              </div>

              {/* 模型信息 */}
              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">运行模型</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-xs">YOLOv8 v2.1</Badge>
                  <Badge variant="outline" className="text-xs">SlowFast v1.3</Badge>
                </div>
              </div>
            </div>
          )}

          {!isOnline && (
            <div className="text-center py-8">
              <WifiOff className="w-12 h-12 text-red-300 mx-auto mb-3" />
              <p className="text-red-500">设备已离线</p>
              <p className="text-gray-400 text-sm mt-1">请检查网络连接</p>
              <Button variant="outline" className="mt-4" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                重连
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">设备状态看板</h2>
          <p className="text-gray-500 mt-1">监控40个工位摄像头和边缘计算盒子状态</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            最后更新: {lastUpdate.toLocaleTimeString()}
          </span>
          <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4 mr-2" />
            刷新
          </Button>
        </div>
      </div>

      {/* 统计概览 */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">摄像头总数</p>
                <p className="text-3xl font-bold">{cameras.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">在线摄像头</p>
                <p className="text-3xl font-bold">{onlineCameras}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">边缘计算盒子</p>
                <p className="text-3xl font-bold">{edges.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Server className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">离线设备</p>
                <p className="text-3xl font-bold">{devices.length - onlineCameras - onlineEdges}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <XCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 设备详情 */}
      <Tabs defaultValue="cameras">
        <TabsList>
          <TabsTrigger value="cameras">
            <Camera className="w-4 h-4 mr-2" />
            工位摄像头 ({cameras.length})
          </TabsTrigger>
          <TabsTrigger value="edges">
            <Server className="w-4 h-4 mr-2" />
            边缘计算盒子 ({edges.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cameras">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold">摄像头状态</CardTitle>
            </CardHeader>
            <CardContent>
              <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {cameras.map((camera) => (
                  <DeviceCard key={camera.id} device={camera} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="edges">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {edges.map((edge) => (
              <EdgeDetailCard key={edge.id} device={edge} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
