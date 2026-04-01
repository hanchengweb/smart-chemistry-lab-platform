import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Plus, 
  Edit2, 
  Trash2, 
  Search,
  Upload,
  Download,
  GraduationCap,
  User,
  Shield,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

// 模拟用户数据
const MOCK_USERS = [
  { id: 't001', name: '王教授', username: 'teacher001', role: 'teacher', status: 'active', lastLogin: '2024-04-01 09:30' },
  { id: 't002', name: '李老师', username: 'teacher002', role: 'teacher', status: 'active', lastLogin: '2024-04-01 08:15' },
  { id: 't003', name: '张老师', username: 'teacher003', role: 'teacher', status: 'inactive', lastLogin: '2024-03-28 14:20' },
  { id: 's001', name: '张三', username: 'student001', role: 'student', status: 'active', lastLogin: '2024-04-01 10:00' },
  { id: 's002', name: '李四', username: 'student002', role: 'student', status: 'active', lastLogin: '2024-04-01 09:45' },
  { id: 's003', name: '王五', username: 'student003', role: 'student', status: 'active', lastLogin: '2024-04-01 10:30' },
  { id: 's004', name: '赵六', username: 'student004', role: 'student', status: 'active', lastLogin: '2024-03-31 16:00' },
  { id: 's005', name: '孙七', username: 'student005', role: 'student', status: 'inactive', lastLogin: '2024-03-25 11:20' },
  { id: 'a001', name: '系统管理员', username: 'admin001', role: 'admin', status: 'active', lastLogin: '2024-04-01 08:00' },
];

export function UserManagement() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [isBatchImportOpen, setIsBatchImportOpen] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(tableRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  // 过滤用户
  const filteredUsers = users.filter(user => 
    user.name.includes(searchQuery) || 
    user.username.includes(searchQuery)
  );

  const teachers = filteredUsers.filter(u => u.role === 'teacher');
  const students = filteredUsers.filter(u => u.role === 'student');
  const admins = filteredUsers.filter(u => u.role === 'admin');

  const handleDelete = (userId: string) => {
    if (confirm('确定要删除该用户吗？')) {
      setUsers(users.filter(u => u.id !== userId));
      toast.success('用户已删除');
    }
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    ));
    toast.success('状态已更新');
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'teacher':
        return <Badge className="bg-green-500"><GraduationCap className="w-3 h-3 mr-1" />教师</Badge>;
      case 'student':
        return <Badge className="bg-blue-500"><User className="w-3 h-3 mr-1" />学生</Badge>;
      case 'admin':
        return <Badge className="bg-yellow-500"><Shield className="w-3 h-3 mr-1" />管理员</Badge>;
      default:
        return null;
    }
  };

  const UserTable = ({ userList }: { userList: typeof users }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>姓名</TableHead>
          <TableHead>账号</TableHead>
          <TableHead>角色</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>最后登录</TableHead>
          <TableHead className="text-right">操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {userList.map((user) => (
          <TableRow key={user.id} className="hover:bg-gray-50">
            <TableCell>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#1890ff] flex items-center justify-center text-white text-sm">
                  {user.name.charAt(0)}
                </div>
                <span className="font-medium">{user.name}</span>
              </div>
            </TableCell>
            <TableCell>{user.username}</TableCell>
            <TableCell>{getRoleBadge(user.role)}</TableCell>
            <TableCell>
              <button
                onClick={() => handleToggleStatus(user.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-colors ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {user.status === 'active' ? (
                  <><CheckCircle className="w-3 h-3" />启用</>
                ) : (
                  <><XCircle className="w-3 h-3" />禁用</>
                )}
              </button>
            </TableCell>
            <TableCell className="text-gray-500">{user.lastLogin}</TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <Button variant="ghost" size="icon" onClick={() => { setEditingUser(user); setIsDialogOpen(true); }}>
                  <Edit2 className="w-4 h-4 text-blue-500" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(user.id)}>
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">用户与权限管理</h2>
          <p className="text-gray-500 mt-1">管理系统用户账号，分配角色权限</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setIsBatchImportOpen(true)}>
            <Upload className="w-4 h-4 mr-2" />
            批量导入
          </Button>
          <Button className="bg-[#1890ff] hover:bg-[#40a9ff]" onClick={() => { setEditingUser(null); setIsDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" />
            添加用户
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">总用户数</p>
                <p className="text-2xl font-bold text-gray-800">{users.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">教师</p>
                <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === 'teacher').length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">学生</p>
                <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.role === 'student').length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">在线用户</p>
                <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.status === 'active').length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索 */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="搜索用户姓名或账号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          导出
        </Button>
      </div>

      {/* 用户列表 */}
      <Card ref={tableRef}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold">用户列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">全部 ({filteredUsers.length})</TabsTrigger>
              <TabsTrigger value="students">学生 ({students.length})</TabsTrigger>
              <TabsTrigger value="teachers">教师 ({teachers.length})</TabsTrigger>
              <TabsTrigger value="admins">管理员 ({admins.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <UserTable userList={filteredUsers} />
            </TabsContent>
            <TabsContent value="students">
              <UserTable userList={students} />
            </TabsContent>
            <TabsContent value="teachers">
              <UserTable userList={teachers} />
            </TabsContent>
            <TabsContent value="admins">
              <UserTable userList={admins} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* 添加/编辑用户对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingUser ? '编辑用户' : '添加用户'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
              <Input defaultValue={editingUser?.name} placeholder="请输入姓名" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">账号</label>
              <Input defaultValue={editingUser?.username} placeholder="请输入账号" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">角色</label>
              <select className="w-full h-10 px-3 rounded-md border border-input bg-background">
                <option value="student">学生</option>
                <option value="teacher">教师</option>
                <option value="admin">管理员</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
              <Input type="password" placeholder={editingUser ? '不修改请留空' : '请输入密码'} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>取消</Button>
            <Button className="bg-[#1890ff] hover:bg-[#40a9ff]">
              {editingUser ? '保存' : '添加'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 批量导入对话框 */}
      <Dialog open={isBatchImportOpen} onOpenChange={setIsBatchImportOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>批量导入用户</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 text-center">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">点击或拖拽上传Excel文件</p>
              <p className="text-gray-400 text-sm mt-1">支持 .xlsx, .csv 格式</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <span className="font-medium">提示：</span>
                请按照模板格式填写用户信息，
                <a href="#" className="underline">下载模板</a>
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBatchImportOpen(false)}>取消</Button>
            <Button className="bg-[#1890ff] hover:bg-[#40a9ff]">开始导入</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
