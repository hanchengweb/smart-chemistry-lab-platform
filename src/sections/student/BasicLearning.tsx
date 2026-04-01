import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/hooks/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  BookOpen, 
  FlaskConical, 
  Shield, 
  Eye, 
  Play,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Info,
  Brain
} from 'lucide-react';
import gsap from 'gsap';
import { SmartLearning } from './SmartLearning';

export function BasicLearning() {
  const { instruments } = useStore();
  const [selectedInstrument, setSelectedInstrument] = useState(instruments[0]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentInstrumentIndex, setCurrentInstrumentIndex] = useState(0);
  const [isVideoStarted, setIsVideoStarted] = useState(false);
  const [videoDuration, setVideoDuration] = useState('案例视频');
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.fromTo(contentRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  const handlePrevInstrument = () => {
    const newIndex = currentInstrumentIndex > 0 ? currentInstrumentIndex - 1 : instruments.length - 1;
    setCurrentInstrumentIndex(newIndex);
    setSelectedInstrument(instruments[newIndex]);
  };

  const handleNextInstrument = () => {
    const newIndex = currentInstrumentIndex < instruments.length - 1 ? currentInstrumentIndex + 1 : 0;
    setCurrentInstrumentIndex(newIndex);
    setSelectedInstrument(instruments[newIndex]);
  };

  const formatDuration = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds <= 0) {
      return '案例视频';
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handlePlayVideo = async () => {
    try {
      await videoRef.current?.play();
      setIsVideoStarted(true);
    } catch (error) {
      console.error('Video playback failed', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">实验基础知识学习</h2>
          <p className="text-gray-500 mt-1">学习实验原理、仪器认知和安全须知</p>
        </div>
      </div>

      {/* 主内容区 */}
      <Tabs defaultValue="principle" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="principle">
            <BookOpen className="w-4 h-4 mr-2" />
            实验原理
          </TabsTrigger>
          <TabsTrigger value="instruments">
            <FlaskConical className="w-4 h-4 mr-2" />
            仪器认知
          </TabsTrigger>
          <TabsTrigger value="safety">
            <Shield className="w-4 h-4 mr-2" />
            安全须知
          </TabsTrigger>
          <TabsTrigger value="smart">
            <Brain className="w-4 h-4 mr-2" />
            智能学习
          </TabsTrigger>
        </TabsList>

        {/* 实验原理 */}
        <TabsContent value="principle" ref={contentRef}>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold">乙酸乙酯制备实验原理</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 视频挂载位 */}
              <div className="relative aspect-video bg-slate-950 rounded-xl overflow-hidden group">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
                  poster="/media/example-poster.png"
                  preload="metadata"
                  controls={isVideoStarted}
                  controlsList="nodownload"
                  onLoadedMetadata={(event) => {
                    setVideoDuration(formatDuration(event.currentTarget.duration));
                  }}
                  onPlay={() => setIsVideoStarted(true)}
                >
                  <source src="/media/example.mp4" type="video/mp4" />
                  您的浏览器暂不支持视频播放，请更换浏览器后重试。
                </video>

                {!isVideoStarted && (
                  <button
                    type="button"
                    onClick={handlePlayVideo}
                    className="absolute inset-0 flex items-center justify-center bg-slate-950/50 transition-colors hover:bg-slate-950/40"
                  >
                    <div className="text-center">
                      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:scale-105">
                        <Play className="ml-1 h-10 w-10 text-white" />
                      </div>
                      <p className="text-white/90">点击播放实验演示视频</p>
                      <p className="mt-1 text-sm text-white/65">时长：{videoDuration}</p>
                    </div>
                  </button>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent">
                  <p className="text-white font-medium">乙酸乙酯制备实验操作演示</p>
                  <p className="text-sm text-white/60">案例视频</p>
                </div>
              </div>

              {/* 实验原理内容 */}
              <div className="prose max-w-none">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">一、实验目的</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>掌握乙酸乙酯的制备原理和方法</li>
                  <li>学习回流、蒸馏等基本操作技能</li>
                  <li>了解酯化反应的特点和影响因素</li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">二、实验原理</h3>
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 my-4">
                  <p className="text-center text-lg font-mono text-blue-800">
                    CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O
                  </p>
                  <p className="text-center text-sm text-blue-600 mt-2">
                    乙酸 + 乙醇 ⇌ 乙酸乙酯 + 水
                  </p>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  乙酸乙酯是通过乙酸与乙醇在浓硫酸催化下发生酯化反应制备的。该反应是可逆反应，
                  浓硫酸不仅起到催化作用，还能吸收反应生成的水，使平衡向生成酯的方向移动，提高产率。
                  反应温度控制在60-70℃为宜，温度过高会导致副反应增加。
                </p>

                <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">三、实验步骤</h3>
                <ol className="list-decimal list-inside space-y-3 text-gray-700">
                  <li>
                    <span className="font-medium">装置搭建</span>
                    <p className="text-gray-600 ml-6 mt-1">按照从左到右、从下到上的顺序搭建回流装置</p>
                  </li>
                  <li>
                    <span className="font-medium">加料</span>
                    <p className="text-gray-600 ml-6 mt-1">在圆底烧瓶中加入乙醇、冰醋酸和浓硫酸</p>
                  </li>
                  <li>
                    <span className="font-medium">回流反应</span>
                    <p className="text-gray-600 ml-6 mt-1">加热回流30-40分钟</p>
                  </li>
                  <li>
                    <span className="font-medium">蒸馏收集</span>
                    <p className="text-gray-600 ml-6 mt-1">改用蒸馏装置，收集74-78℃馏分</p>
                  </li>
                  <li>
                    <span className="font-medium">洗涤干燥</span>
                    <p className="text-gray-600 ml-6 mt-1">用饱和碳酸钠溶液洗涤，无水氯化钙干燥</p>
                  </li>
                </ol>

                <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">四、注意事项</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-yellow-700">浓硫酸具有强腐蚀性，加入时要缓慢并持续搅拌</p>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-yellow-700">乙酸乙酯易燃，操作时应远离明火</p>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                    <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="text-blue-700">冷凝管冷却水方向：下口进，上口出</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 仪器认知 */}
        <TabsContent value="instruments">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl font-bold">实验仪器认知</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handlePrevInstrument}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-gray-500">
                  {currentInstrumentIndex + 1} / {instruments.length}
                </span>
                <Button variant="outline" size="icon" onClick={handleNextInstrument}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 仪器图片 */}
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center p-8">
                    <img
                      src={selectedInstrument.imageUrl}
                      alt={selectedInstrument.name}
                      className="max-w-full max-h-full object-contain drop-shadow-lg"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
                    {instruments.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentInstrumentIndex(index);
                          setSelectedInstrument(instruments[index]);
                        }}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentInstrumentIndex ? 'bg-[#1890ff] w-6' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* 仪器信息 */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{selectedInstrument.name}</h3>
                    <p className="text-gray-500">{selectedInstrument.nameEn}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">用途</h4>
                    <p className="text-gray-700">{selectedInstrument.usage}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">详细说明</h4>
                    <p className="text-gray-700">{selectedInstrument.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">注意事项</h4>
                    <ul className="space-y-2">
                      {selectedInstrument.precautions.map((precaution, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{precaution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    className="w-full bg-[#1890ff] hover:bg-[#40a9ff]"
                    onClick={() => setIsDialogOpen(true)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    查看3D模型
                  </Button>
                </div>
              </div>

              {/* 仪器列表 */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-4">全部仪器 ({instruments.length}种)</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {instruments.map((instrument, index) => (
                    <button
                      key={instrument.id}
                      onClick={() => {
                        setCurrentInstrumentIndex(index);
                        setSelectedInstrument(instrument);
                      }}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        selectedInstrument.id === instrument.id
                          ? 'border-[#1890ff] bg-[#1890ff]/5'
                          : 'border-gray-200 hover:border-[#1890ff]/50'
                      }`}
                    >
                      <img
                        src={instrument.imageUrl}
                        alt={instrument.name}
                        className="w-12 h-12 object-contain mx-auto mb-2"
                      />
                      <p className="text-xs text-center text-gray-700">{instrument.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 安全须知 */}
        <TabsContent value="safety">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center">
                <Shield className="w-6 h-6 mr-2 text-red-500" />
                实验室安全须知
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 个人防护 */}
              <div className="p-6 bg-red-50 rounded-xl border border-red-200">
                <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  个人防护要求
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <Eye className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <p className="font-medium text-red-800">护目镜</p>
                      <p className="text-sm text-red-600">实验过程中必须全程佩戴</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-red-800">实验服</p>
                      <p className="text-sm text-red-600">穿着长袖实验服，扣好纽扣</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-red-800">防护手套</p>
                      <p className="text-sm text-red-600">接触化学品时佩戴</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-red-800">防护鞋</p>
                      <p className="text-sm text-red-600">禁止穿拖鞋或凉鞋</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 化学品安全 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">化学品安全</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="border-yellow-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">⚠️</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">浓硫酸</p>
                          <ul className="text-sm text-gray-600 mt-2 space-y-1">
                            <li>• 强腐蚀性，稀释时"酸入水"</li>
                            <li>• 缓慢加入，持续搅拌</li>
                            <li>• 接触皮肤立即用大量水冲洗</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-red-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">🔥</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">乙酸乙酯</p>
                          <ul className="text-sm text-gray-600 mt-2 space-y-1">
                            <li>• 易燃液体，远离明火</li>
                            <li>• 保持通风良好</li>
                            <li>• 密封保存，避免挥发</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">🧪</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">乙醇</p>
                          <ul className="text-sm text-gray-600 mt-2 space-y-1">
                            <li>• 易燃，远离火源</li>
                            <li>• 避免吸入蒸气</li>
                            <li>• 适量取用，避免浪费</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-green-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">⚗️</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">冰醋酸</p>
                          <ul className="text-sm text-gray-600 mt-2 space-y-1">
                            <li>• 有刺激性气味</li>
                            <li>• 避免接触皮肤和眼睛</li>
                            <li>• 在通风橱中操作</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* 应急处理 */}
              <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h3 className="text-lg font-semibold text-blue-800 mb-4">应急处理</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-3">
                      <span className="text-3xl">💧</span>
                    </div>
                    <p className="font-medium text-blue-800">化学品溅入眼睛</p>
                    <p className="text-sm text-blue-600 mt-1">立即用洗眼器冲洗15分钟</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-3">
                      <span className="text-3xl">🔥</span>
                    </div>
                    <p className="font-medium text-blue-800">火灾</p>
                    <p className="text-sm text-blue-600 mt-1">使用灭火器，关闭电源</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-3">
                      <span className="text-3xl">🚑</span>
                    </div>
                    <p className="font-medium text-blue-800">受伤</p>
                    <p className="text-sm text-blue-600 mt-1">立即报告老师，送医治疗</p>
                  </div>
                </div>
              </div>

              {/* 安全承诺 */}
              <div className="flex items-center justify-center p-4 bg-green-50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <p className="text-green-700">我已阅读并理解实验室安全须知，承诺遵守安全规范</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 智能学习 */}
        <TabsContent value="smart">
          <SmartLearning />
        </TabsContent>
      </Tabs>

      {/* 3D模型对话框 */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selectedInstrument.name} - 3D模型</DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-lg">
                <img
                  src={selectedInstrument.imageUrl}
                  alt={selectedInstrument.name}
                  className="w-24 h-24 object-contain"
                />
              </div>
              <p className="text-gray-600">3D模型查看器</p>
              <p className="text-gray-400 text-sm mt-1">支持旋转、缩放、拆解查看</p>
              <div className="flex justify-center gap-2 mt-4">
                <Button variant="outline" size="sm">旋转</Button>
                <Button variant="outline" size="sm">缩放</Button>
                <Button variant="outline" size="sm">拆解</Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
