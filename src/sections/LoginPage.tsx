import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Beaker, GraduationCap, Shield, User, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';
import type { UserRole } from '@/types';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const login = useStore(state => state.login);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 背景动画
    gsap.fromTo(bgRef.current,
      { opacity: 0, scale: 1.2 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }
    );
    
    // 表单3D翻转入场
    gsap.fromTo(formRef.current,
      { rotateX: 90, y: 100, opacity: 0 },
      { rotateX: 0, y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'power3.out' }
    );
    
    // 输入框交错入场
    gsap.fromTo('.login-input',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.8, ease: 'power2.out' }
    );
  }, []);

  // 鼠标移动3D倾斜效果
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!formRef.current) return;
      const rect = formRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = (e.clientY - centerY) / 50;
      const rotateY = (centerX - e.clientX) / 50;
      
      gsap.to(formRef.current, {
        rotateX: Math.max(-10, Math.min(10, rotateX)),
        rotateY: Math.max(-10, Math.min(10, rotateY)),
        duration: 0.3,
        ease: 'power2.out'
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('请填写用户名和密码');
      return;
    }
    
    setIsLoading(true);
    const success = await login(username, password, role);
    setIsLoading(false);
    
    if (success) {
      toast.success('登录成功！');
    } else {
      toast.error('登录失败，请检查账号密码和角色选择');
    }
  };

  // 快速登录按钮
  const quickLogin = (userType: UserRole) => {
    const credentials = {
      teacher: { username: 'teacher001', password: '123456' },
      student: { username: 'student001', password: '123456' },
      admin: { username: 'admin001', password: '123456' }
    };
    setUsername(credentials[userType].username);
    setPassword(credentials[userType].password);
    setRole(userType);
  };

  return (
    <div ref={containerRef} className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#1890ff] via-[#096dd9] to-[#001529]">
      {/* 动态背景 */}
      <div ref={bgRef} className="absolute inset-0 overflow-hidden">
        {/* 浮动分子 */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 animate-float"
            style={{
              width: `${Math.random() * 60 + 20}px`,
              height: `${Math.random() * 60 + 20}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          />
        ))}
        {/* 连接线 */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="white"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* 登录表单 */}
      <div
        ref={formRef}
        className="relative z-10 w-full max-w-md mx-4"
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
      >
        <Card className="backdrop-blur-xl bg-white/95 shadow-2xl border-0">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1890ff] to-[#096dd9] flex items-center justify-center shadow-lg">
                <Beaker className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-800">
                智慧化学实验室
              </CardTitle>
              <CardDescription className="text-gray-500 mt-1">
                线上教学管理平台
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 角色选择 */}
              <div className="login-input space-y-2">
                <Label className="text-sm font-medium text-gray-700">选择角色</Label>
                <RadioGroup
                  value={role}
                  onValueChange={(v) => setRole(v as UserRole)}
                  className="grid grid-cols-3 gap-2"
                >
                  <div>
                    <RadioGroupItem value="student" id="student" className="peer sr-only" />
                    <Label
                      htmlFor="student"
                      className="flex flex-col items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-[#1890ff] peer-data-[state=checked]:bg-[#1890ff]/5 hover:bg-gray-50"
                    >
                      <GraduationCap className="w-5 h-5 mb-1 text-[#1890ff]" />
                      <span className="text-xs">学生</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="teacher" id="teacher" className="peer sr-only" />
                    <Label
                      htmlFor="teacher"
                      className="flex flex-col items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-[#1890ff] peer-data-[state=checked]:bg-[#1890ff]/5 hover:bg-gray-50"
                    >
                      <User className="w-5 h-5 mb-1 text-[#52c41a]" />
                      <span className="text-xs">教师</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="admin" id="admin" className="peer sr-only" />
                    <Label
                      htmlFor="admin"
                      className="flex flex-col items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-[#1890ff] peer-data-[state=checked]:bg-[#1890ff]/5 hover:bg-gray-50"
                    >
                      <Shield className="w-5 h-5 mb-1 text-[#faad14]" />
                      <span className="text-xs">管理员</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* 用户名 */}
              <div className="login-input space-y-2">
                <Label htmlFor="username" className="text-sm font-medium text-gray-700">用户名</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="请输入用户名"
                    className="pl-10 h-11"
                  />
                </div>
              </div>

              {/* 密码 */}
              <div className="login-input space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">密码</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="请输入密码"
                    className="pl-10 pr-10 h-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 登录按钮 */}
              <Button
                type="submit"
                disabled={isLoading}
                className="login-input w-full h-11 bg-gradient-to-r from-[#1890ff] to-[#096dd9] hover:from-[#40a9ff] hover:to-[#1890ff] text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    登录中...
                  </>
                ) : (
                  '登录'
                )}
              </Button>
            </form>

            {/* 快速登录提示 */}
            <div className="login-input mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center mb-3">快速登录（测试账号）</p>
              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => quickLogin('student')}
                  className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                >
                  学生账号
                </button>
                <button
                  onClick={() => quickLogin('teacher')}
                  className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                >
                  教师账号
                </button>
                <button
                  onClick={() => quickLogin('admin')}
                  className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                >
                  管理员账号
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 底部信息 */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-white/60 text-sm">
          AI赋能实验教学 · 智能监控 · 精准评估
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
}
