import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Database, 
  HardDrive, 
  FileImage, 
  Trash2, 
  Search,
  Download,
  AlertCircle,
  Info,
  XCircle,
  Clock,
  User,
  Server,
  RefreshCw
} from 'lucide-react';
import gsap from 'gsap';

export function ResourceLogs() {
  const { logs } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [logFilter, setLogFilter] = useState<'all' | 'info' | 'warning' | 'error'>('all');
  const chartsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(chartsRef.current?.children || [],
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
  }, []);

  // 存储统计
  const storageStats = {
    total: 200,
    used: 156,
    images: 89,
    videos: 45,
    logs: 12,
    other: 10
  };

  // 过滤日志
  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.includes(searchQuery) || (log.user && log.user.includes(searchQuery));
    const matchesFilter = logFilter === 'all' || log.level === logFilter;
    return matchesSearch && matchesFilter;
  });

  const getLogIcon = (level: string) => {
    switch (level) {
      case 'info':
        return <Info className="w-4 h-4 text-blue-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  const getLogBadge = (level: string) => {
    switch (level) {
      case 'info':
        return <Badge className="bg-blue-500">信息</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-500">警告</Badge>;
      case 'error':
        return <Badge className="bg-red-500">错误</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">资源与日志管理</h2>
          <p className="text-gray-500 mt-1">查看存储空间占用和系统操作日志</p>
        </div>
        <Button variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          刷新
        </Button>
      </div>

      {/* 存储统计 */}
      <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 总存储 */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center">
              <HardDrive className="w-5 h-5 mr-2 text-[#1890ff]" />
              存储空间使用
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* 总体进度 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">总存储空间</span>
                  <span className="font-bold text-gray-800">{storageStats.used}GB / {storageStats.total}GB</span>
                </div>
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#1890ff] to-purple-500 rounded-full transition-all"
                    style={{ width: `${(storageStats.used / storageStats.total) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  剩余空间: {storageStats.total - storageStats.used}GB
                </p>
              </div>

              {/* 分类统计 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <FileImage className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-gray-600">关键帧图片</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{storageStats.images}GB</p>
                  <p className="text-xs text-gray-500">{Math.round((storageStats.images / storageStats.used) * 100)}%</p>
                </div>
                <div className="p-4 bg-green-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Server className="w-5 h-5 text-green-500" />
                    <span className="text-sm text-gray-600">视频录像</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{storageStats.videos}GB</p>
                  <p className="text-xs text-gray-500">{Math.round((storageStats.videos / storageStats.used) * 100)}%</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm text-gray-600">系统日志</span>
                  </div>
                  <p className="text-2xl font-bold text-yellow-600">{storageStats.logs}GB</p>
                  <p className="text-xs text-gray-500">{Math.round((storageStats.logs / storageStats.used) * 100)}%</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <HardDrive className="w-5 h-5 text-purple-500" />
                    <span className="text-sm text-gray-600">其他文件</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">{storageStats.other}GB</p>
                  <p className="text-xs text-gray-500">{Math.round((storageStats.other / storageStats.used) * 100)}%</p>
                </div>
              </div>

              {/* 清理建议 */}
              <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-800">存储空间提醒</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      当前存储使用率为 {(storageStats.used / storageStats.total * 100).toFixed(0)}%，
                      建议清理30天前的历史数据以释放空间。
                    </p>
                    <Button variant="outline" size="sm" className="mt-3 border-yellow-300 text-yellow-700 hover:bg-yellow-100">
                      <Trash2 className="w-4 h-4 mr-2" />
                      清理历史数据
                    </Button>
                  </div>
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
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                导出日志
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Trash2 className="w-4 h-4 mr-2" />
                清理缓存
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" />
                备份数据
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Server className="w-4 h-4 mr-2" />
                存储配置
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 系统日志 */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold flex items-center">
            <Database className="w-5 h-5 mr-2 text-[#1890ff]" />
            系统操作日志
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* 过滤和搜索 */}
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索日志内容..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={logFilter} onValueChange={(v) => setLogFilter(v as any)}>
              <TabsList>
                <TabsTrigger value="all">全部</TabsTrigger>
                <TabsTrigger value="info">信息</TabsTrigger>
                <TabsTrigger value="warning">警告</TabsTrigger>
                <TabsTrigger value="error">错误</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* 日志列表 */}
          <ScrollArea className="h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>时间</TableHead>
                  <TableHead>级别</TableHead>
                  <TableHead>内容</TableHead>
                  <TableHead>用户</TableHead>
                  <TableHead>IP地址</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{log.timestamp}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getLogIcon(log.level)}
                        {getLogBadge(log.level)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-700">{log.message}</span>
                    </TableCell>
                    <TableCell>
                      {log.user && (
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">{log.user}</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-500">{log.ip || '-'}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
