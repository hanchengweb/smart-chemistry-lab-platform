import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { 
  Upload, 
  Scan, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Loader2,
  Lightbulb,
  ArrowRight,
  RefreshCw,
  Image as ImageIcon
} from 'lucide-react';
import { toast } from 'sonner';
import gsap from 'gsap';

export function AIPractice() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const scanRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo('.ai-practice-content',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  // 模拟文件上传
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // 模拟AI分析
  const handleAnalyze = () => {
    if (!uploadedImage) {
      toast.error('请先上传图片');
      return;
    }

    setIsAnalyzing(true);
    setScanProgress(0);

    // 模拟扫描进度
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    // 模拟分析完成
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        overall: 'good',
        score: 85,
        issues: [
          {
            type: 'warning',
            title: '圆底烧瓶固定位置',
            description: '铁夹位置略低，建议调整至瓶颈1/3处',
            suggestion: '重新调整铁夹位置，确保烧瓶稳固'
          },
          {
            type: 'success',
            title: '冷凝管连接',
            description: '冷凝管与烧瓶连接正确，密封良好',
            suggestion: '保持当前状态'
          },
          {
            type: 'error',
            title: '冷凝水方向',
            description: '检测到进出水方向错误，应为下进上出',
            suggestion: '交换冷凝水进出口连接'
          }
        ],
        safety: {
          score: 90,
          items: [
            { name: '护目镜佩戴', status: 'pass' },
            { name: '实验服穿着', status: 'pass' },
            { name: '通风状况', status: 'warning' }
          ]
        }
      });
      
      // 结果入场动画
      setTimeout(() => {
        gsap.fromTo(resultRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
        );
      }, 100);
    }, 2500);
  };

  return (
    <div className="space-y-6 ai-practice-content">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">AI实操智能体学习</h2>
          <p className="text-gray-500 mt-1">上传实验操作照片，让AI智能体帮你识别操作规范性</p>
        </div>
        <Badge className="bg-[#1890ff] text-white px-4 py-2">
          <Scan className="w-4 h-4 mr-2" />
          AI智能识别
        </Badge>
      </div>

      {/* 引导说明 */}
      <Card className="bg-gradient-to-r from-[#1890ff]/10 to-purple-100 border-[#1890ff]/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#1890ff] flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">如何使用AI实操智能体</h3>
              <ol className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1890ff] text-white text-xs flex items-center justify-center flex-shrink-0">1</span>
                  在下方上传你的实验操作照片或视频截图
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1890ff] text-white text-xs flex items-center justify-center flex-shrink-0">2</span>
                  点击"开始AI识别"按钮，等待智能分析
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1890ff] text-white text-xs flex items-center justify-center flex-shrink-0">3</span>
                  查看AI识别结果，了解操作规范性和改进建议
                </li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 主内容区 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 左侧：上传和预览 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">上传操作照片</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* 上传区域 */}
            {!uploadedImage ? (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#1890ff] hover:bg-[#1890ff]/5 transition-all cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer block">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 font-medium">点击或拖拽上传图片</p>
                  <p className="text-gray-400 text-sm mt-1">支持 JPG、PNG 格式</p>
                </label>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={uploadedImage}
                  alt="上传的图片"
                  className="w-full rounded-xl"
                />
                
                {/* 扫描动画 */}
                {isAnalyzing && (
                  <div ref={scanRef} className="absolute inset-0 overflow-hidden rounded-xl">
                    <div 
                      className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#1890ff] to-transparent shadow-lg"
                      style={{
                        top: `${scanProgress}%`,
                        boxShadow: '0 0 20px #1890ff, 0 0 40px #1890ff'
                      }}
                    />
                    <div className="absolute inset-0 bg-[#1890ff]/10" />
                  </div>
                )}

                {/* 重新上传按钮 */}
                <button
                  onClick={() => {
                    setUploadedImage(null);
                    setAnalysisResult(null);
                  }}
                  className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white"
                >
                  <RefreshCw className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            )}

            {/* 操作按钮 */}
            <div className="flex gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="image-reupload"
              />
              <label htmlFor="image-reupload" className="flex-1">
                <Button variant="outline" className="w-full">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  选择图片
                </Button>
              </label>
              <Button 
                className="flex-1 bg-[#1890ff] hover:bg-[#40a9ff]"
                onClick={handleAnalyze}
                disabled={!uploadedImage || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    分析中 {scanProgress}%
                  </>
                ) : (
                  <>
                    <Scan className="w-4 h-4 mr-2" />
                    开始AI识别
                  </>
                )}
              </Button>
            </div>

            {/* 示例图片 */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3">示例图片</p>
              <div className="grid grid-cols-4 gap-2">
                {[
                  'https://placehold.co/100x100?text=示例1',
                  'https://placehold.co/100x100?text=示例2',
                  'https://placehold.co/100x100?text=示例3',
                  'https://placehold.co/100x100?text=示例4'
                ].map((src, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setUploadedImage(src);
                      setAnalysisResult(null);
                    }}
                    className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-[#1890ff] transition-colors"
                  >
                    <img src={src} alt={`示例${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 右侧：AI识别结果 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">AI识别结果</CardTitle>
          </CardHeader>
          <CardContent>
            {!analysisResult ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Scan className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-500">上传图片并点击"开始AI识别"</p>
                <p className="text-gray-400 text-sm mt-1">AI智能体将分析您的操作规范性</p>
              </div>
            ) : (
              <div ref={resultRef} className="space-y-4">
                {/* 总体评分 */}
                <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">操作规范性评分</p>
                      <p className={`text-4xl font-bold ${
                        analysisResult.score >= 90 ? 'text-green-500' :
                        analysisResult.score >= 70 ? 'text-blue-500' : 'text-yellow-500'
                      }`}>
                        {analysisResult.score}
                      </p>
                    </div>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      analysisResult.overall === 'good' ? 'bg-green-100' :
                      analysisResult.overall === 'warning' ? 'bg-yellow-100' : 'bg-red-100'
                    }`}>
                      {analysisResult.overall === 'good' ? (
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      ) : analysisResult.overall === 'warning' ? (
                        <AlertTriangle className="w-8 h-8 text-yellow-500" />
                      ) : (
                        <XCircle className="w-8 h-8 text-red-500" />
                      )}
                    </div>
                  </div>
                </div>

                {/* 详细分析 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800">详细分析</h4>
                  {analysisResult.issues.map((issue: any, index: number) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border-l-4 ${
                        issue.type === 'success' ? 'bg-green-50 border-green-500' :
                        issue.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                        'bg-red-50 border-red-500'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {issue.type === 'success' ? (
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : issue.type === 'warning' ? (
                          <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-medium text-gray-800">{issue.title}</p>
                          <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
                          <p className={`text-sm mt-2 ${
                            issue.type === 'success' ? 'text-green-600' :
                            issue.type === 'warning' ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            建议：{issue.suggestion}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 安全评估 */}
                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-blue-800">安全评估</h4>
                    <span className="text-2xl font-bold text-blue-600">{analysisResult.safety.score}</span>
                  </div>
                  <div className="space-y-2">
                    {analysisResult.safety.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-blue-700">{item.name}</span>
                        {item.status === 'pass' ? (
                          <Badge className="bg-green-500 text-white text-xs">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            通过
                          </Badge>
                        ) : (
                          <Badge className="bg-yellow-500 text-white text-xs">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            注意
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 外部AI演示链接 */}
      <Card className="border-dashed border-2 border-[#1890ff]/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1890ff] to-purple-500 flex items-center justify-center">
                <Scan className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">体验更强大的AI视觉识别</h3>
                <p className="text-gray-500 text-sm mt-1">使用YOLO模型进行更精准的实验装置检测</p>
              </div>
            </div>
            <Button 
              className="bg-gradient-to-r from-[#1890ff] to-purple-500 hover:from-[#40a9ff] hover:to-purple-600"
              onClick={() => window.open('https://yolo.dszkmap.com/', '_blank')}
            >
              前往体验
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
