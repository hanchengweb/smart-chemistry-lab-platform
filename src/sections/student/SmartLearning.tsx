import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  CheckCircle, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  BookOpen,
  Beaker,
  AlertTriangle,
  Lightbulb,
  Target
} from 'lucide-react';
import gsap from 'gsap';

// 学习步骤数据
const learningSteps = [
  {
    id: 1,
    title: "实验服穿戴规范",
    desc: "进入实验室必须穿戴整齐实验服，这是实验安全的第一道防线",
    correctTip: "正确穿戴实验服，扣好所有扣子",
    errorRisk: "未穿戴实验服可能导致化学灼伤",
    keyPoints: ["扣好所有扣子", "袖口要扎紧", "长度过膝盖", "定期清洗"],
    instruments: ["实验服"],
    safety: "实验服是最后一道防护屏障。",
    mnemonic: "实验服要穿整齐，扣子全部扣仔细。",
    tags: ["安全规范"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Chemical_hood_with_researcher.jpg/640px-Chemical_hood_with_researcher.jpg",
    errorImage: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=640&h=480&fit=crop"
  },
  {
    id: 2,
    title: "护目镜佩戴",
    desc: "佩戴护目镜保护眼睛，防止化学飞溅伤害",
    correctTip: "护目镜应紧贴面部，覆盖眼睛周围区域",
    errorRisk: "未佩戴护目镜可能导致眼部化学灼伤",
    keyPoints: ["紧贴面部", "覆盖眼睛周围", "防雾处理", "定期更换"],
    instruments: ["护目镜"],
    safety: "眼部伤害可能造成永久性损伤。",
    mnemonic: "护目镜要戴好，眼睛安全最重要。",
    tags: ["安全规范"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Safety_goggles.jpg/640px-Safety_goggles.jpg",
    errorImage: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=640&h=480&fit=crop"
  },
  {
    id: 3,
    title: "药品取用规范",
    desc: "正确取用化学药品，避免污染和浪费",
    correctTip: "用药匙取用固体，用量筒量取液体",
    errorRisk: "直接用手取用可能导致皮肤灼伤",
    keyPoints: ["固体用药匙", "液体用量筒", "标签朝外", "用后盖好瓶盖"],
    instruments: ["药匙", "量筒"],
    safety: "避免药品直接接触皮肤。",
    mnemonic: "固体药匙液体筒，标签朝外记心中。",
    tags: ["基本操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Laboratory_chemicals.jpg/640px-Laboratory_chemicals.jpg",
    errorImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=640&h=480&fit=crop"
  },
  {
    id: 4,
    title: "浓硫酸稀释",
    desc: "正确稀释浓硫酸，防止酸液飞溅",
    correctTip: "将浓硫酸缓慢倒入水中，边倒边搅拌",
    errorRisk: "将水倒入浓硫酸会导致酸液飞溅灼伤",
    keyPoints: ["酸入水", "缓慢倒入", "边倒边搅拌", "在通风橱中操作"],
    instruments: ["烧杯", "玻璃棒"],
    safety: "浓硫酸稀释放出大量热。",
    mnemonic: "酸入水，慢慢倒，边倒边搅效果好。",
    tags: ["危险操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Sulfuric_acid.jpg/640px-Sulfuric_acid.jpg",
    errorImage: "https://images.unsplash.com/photo-1532094349884-894fbb16e074?w=640&h=480&fit=crop"
  },
  {
    id: 5,
    title: "冰醋酸量取",
    desc: "准确量取冰醋酸，控制反应物比例",
    correctTip: "用量筒量取，视线与液面凹面最低点平齐",
    errorRisk: "量取不准会影响反应产率",
    keyPoints: ["视线平齐", "读数准确", "避免洒落", "及时盖盖"],
    instruments: ["量筒", "冰醋酸"],
    safety: "冰醋酸有刺激性气味。",
    mnemonic: "量筒读数视线平，凹面最低点为准。",
    tags: ["基本操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Glacial_acetic_acid.jpg/640px-Glacial_acetic_acid.jpg",
    errorImage: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=640&h=480&fit=crop"
  },
  {
    id: 6,
    title: "无水乙醇量取",
    desc: "准确量取无水乙醇作为反应物",
    correctTip: "远离火源量取，防止火灾",
    errorRisk: "乙醇易燃，靠近火源可能引发火灾",
    keyPoints: ["远离火源", "密封保存", "准确量取", "避免挥发"],
    instruments: ["量筒", "无水乙醇"],
    safety: "乙醇是易燃液体。",
    mnemonic: "乙醇易燃远火源，密封保存记心间。",
    tags: ["安全规范"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Ethanol.jpg/640px-Ethanol.jpg",
    errorImage: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=640&h=480&fit=crop"
  },
  {
    id: 7,
    title: "混合液配制",
    desc: "按正确顺序配制反应混合液",
    correctTip: "先加乙醇，再加浓硫酸，最后加冰醋酸",
    errorRisk: "顺序错误可能导致酸液飞溅",
    keyPoints: ["乙醇→浓硫酸→冰醋酸", "边加边摇", "冷却后再加下一步", "在通风橱中操作"],
    instruments: ["圆底烧瓶", "量筒"],
    safety: "混合时放出大量热。",
    mnemonic: "乙醇先加硫酸后，冰醋酸最后加进去。",
    tags: ["核心步骤"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Chemical_hood_with_researcher.jpg/640px-Chemical_hood_with_researcher.jpg",
    errorImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=640&h=480&fit=crop"
  },
  {
    id: 8,
    title: "回流装置搭建",
    desc: "正确搭建回流装置，确保气密性良好",
    correctTip: "从下到上依次安装，检查气密性",
    errorRisk: "装置漏气会导致产物损失",
    keyPoints: ["铁架台固定", "冷凝管垂直", "接口密封", "检查气密性"],
    instruments: ["圆底烧瓶", "冷凝管", "铁架台"],
    safety: "装置不稳可能导致烫伤。",
    mnemonic: "从下到上依次装，气密检查不能忘。",
    tags: ["装置搭建"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Laboratory_distillation.jpg/640px-Laboratory_distillation.jpg",
    errorImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=640&h=480&fit=crop"
  },
  {
    id: 9,
    title: "冷凝水连接",
    desc: "冷却水必须下口进上口出",
    correctTip: "蓝色标记进水口，红色标记出水口",
    errorRisk: "接反导致冷凝管局部过热破裂",
    keyPoints: ["下进上出", "先通水再加热", "充满夹套"],
    instruments: ["冷凝管", "橡胶管"],
    safety: "接反导致冷凝管破裂。",
    mnemonic: "下进上出要记牢，逆流冷却效果好。",
    tags: ["关键操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Liebig_condensor.jpg/640px-Liebig_condensor.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=640&h=480&fit=crop"
  },
  {
    id: 10,
    title: "恒压漏斗滴加",
    desc: "使用恒压滴液漏斗控制滴加速度",
    correctTip: "观察液滴速度，约1-2滴/秒",
    errorRisk: "滴加过快导致反应剧烈，可能冲料",
    keyPoints: ["必须使用恒压漏斗", "缓慢滴加", "保持恒压管通畅"],
    instruments: ["恒压滴液漏斗"],
    safety: "滴加过快可能冲料。",
    mnemonic: "恒压漏斗控速度，一秒一两滴。",
    tags: ["核心步骤"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Dropping_funnel.svg/640px-Dropping_funnel.svg.png",
    errorImage: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=640&h=480&fit=crop"
  },
  {
    id: 11,
    title: "温度计位置",
    desc: "温度计水银球应浸入液面下",
    correctTip: "从直形冷凝管上口插入，深度约2-3cm",
    errorRisk: "位置不当导致温度读数不准",
    keyPoints: ["完全浸入反应液", "不碰瓶底", "水银球位于液面中央"],
    instruments: ["温度计"],
    safety: "温度读数不准影响反应。",
    mnemonic: "水银球要浸液中，不碰瓶底读数准。",
    tags: ["测量技能"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Laboratory_thermometer.jpg/640px-Laboratory_thermometer.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=640&h=480&fit=crop"
  },
  {
    id: 12,
    title: "沸石使用",
    desc: "加热前必须加入沸石防止暴沸",
    correctTip: "沸石可重复使用，蒸馏后留在瓶中",
    errorRisk: "无沸石可能导致暴沸，液体冲出",
    keyPoints: ["加热前加2-3粒沸石", "忘记加时要冷却", "可重复使用"],
    instruments: ["沸石"],
    safety: "无沸石可能导致暴沸伤人。",
    mnemonic: "加热之前加沸石，忘记加时要冷却。",
    tags: ["安全规范"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Boiling_chips.jpg/640px-Boiling_chips.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=640&h=480&fit=crop"
  },
  {
    id: 13,
    title: "分液操作",
    desc: "使用分液漏斗进行液液分离",
    correctTip: "分液时先打开上盖或对准通气孔",
    errorRisk: "放液时漏斗内压增大，液体无法流出",
    keyPoints: ["静置分层", "下层从下口放出", "上层从上口倒出"],
    instruments: ["分液漏斗"],
    safety: "防止液体喷出。",
    mnemonic: "下口放下层，上口倒上层。",
    tags: ["分离技术"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Separatory_funnel.jpg/640px-Separatory_funnel.jpg",
    errorImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=640&h=480&fit=crop"
  },
  {
    id: 14,
    title: "酸度测定",
    desc: "使用pH试纸测定溶液酸碱性",
    correctTip: "将试纸放在表面皿上操作",
    errorRisk: "直接浸入可能污染整瓶溶液",
    keyPoints: ["玻璃棒蘸取", "点在试纸上", "半秒比色"],
    instruments: ["pH试纸", "玻璃棒"],
    safety: "防止污染溶液。",
    mnemonic: "玻棒蘸取点试纸，半秒比色读数值。",
    tags: ["检测技术"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/PH_Paper.jpg/640px-PH_Paper.jpg",
    errorImage: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=640&h=480&fit=crop"
  },
  {
    id: 15,
    title: "除碳酸钠",
    desc: "用饱和氯化钠溶液洗涤除去碳酸钠",
    correctTip: "饱和食盐水可减少酯在水中的溶解损失",
    errorRisk: "洗不彻底可能导致产物呈碱性",
    keyPoints: ["等体积加入", "振荡静置", "降低溶解度"],
    instruments: ["饱和NaCl", "分液漏斗"],
    safety: "产物可能呈碱性。",
    mnemonic: "等体积饱和盐，除钠又减溶。",
    tags: ["洗涤操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Separatory_funnel.jpg/640px-Separatory_funnel.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=640&h=480&fit=crop"
  },
  {
    id: 16,
    title: "除乙醇",
    desc: "用饱和氯化钙溶液洗涤除去未反应的乙醇",
    correctTip: "Ca²⁺与乙醇形成配合物，易被水洗去",
    errorRisk: "乙醇未除尽会影响产物纯度",
    keyPoints: ["洗涤两次", "检查酒味", "充分分层"],
    instruments: ["饱和CaCl₂"],
    safety: "影响产物纯度。",
    mnemonic: "氯化钙洗两遍，乙醇除干净。",
    tags: ["洗涤操作"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Separatory_funnel.jpg/640px-Separatory_funnel.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=640&h=480&fit=crop"
  },
  {
    id: 17,
    title: "干燥剂使用",
    desc: "用无水碳酸钾干燥有机相",
    correctTip: "流沙状表示干燥剂适量",
    errorRisk: "干燥剂结块说明水量过多",
    keyPoints: ["呈松散流沙状", "静置10分钟", "有机相应澄清"],
    instruments: ["无水K₂CO₃"],
    safety: "结块需补加。",
    mnemonic: "加钾要适量，流沙状最好。",
    tags: ["干燥技术"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Desiccator.jpg/640px-Desiccator.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=640&h=480&fit=crop"
  },
  {
    id: 18,
    title: "分离干燥剂",
    desc: "用倾析法分离有机相和干燥剂",
    correctTip: "倾析法简单快速，适合颗粒较大的干燥剂",
    errorRisk: "干燥剂颗粒可能堵塞蒸馏头",
    keyPoints: ["静置沉降", "倾析上层液", "避免搅动"],
    instruments: ["烧杯"],
    safety: "可能堵塞蒸馏头。",
    mnemonic: "静置沉降后，倾析上层液。",
    tags: ["分离技术"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Desiccator.jpg/640px-Desiccator.jpg",
    errorImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=640&h=480&fit=crop"
  },
  {
    id: 19,
    title: "产品蒸馏",
    desc: "蒸馏纯化乙酸乙酯",
    correctTip: "蒸馏速度1-2滴/秒，收集74-80°C馏分",
    errorRisk: "位置过高读数偏低，过低读数偏高",
    keyPoints: ["水银球对齐支管口", "收集74-80°C馏分", "沸程不超过2°C"],
    instruments: ["蒸馏头", "温度计", "冷凝管"],
    safety: "温度计位置影响读数。",
    mnemonic: "水银球上缘，对齐支管口下缘。",
    tags: ["蒸馏技术"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Laboratory_distillation.jpg/640px-Laboratory_distillation.jpg",
    errorImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=640&h=480&fit=crop"
  },
  {
    id: 20,
    title: "产品称重",
    desc: "称量产品质量，计算产率",
    correctTip: "使用分析天平，精确到0.01g",
    errorRisk: "无法计算实际产量和产率",
    keyPoints: ["先称空瓶", "再称产物", "计算产率"],
    instruments: ["分析天平"],
    safety: "避免腐蚀天平。",
    mnemonic: "先称空瓶后称物，相减得产量。",
    tags: ["定量分析"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Analytical_balance.jpg/640px-Analytical_balance.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=640&h=480&fit=crop"
  },
  {
    id: 21,
    title: "折光率测定",
    desc: "使用阿贝折光仪测定产品纯度",
    correctTip: "乙酸乙酯nD20=1.3727",
    errorRisk: "强酸强碱会腐蚀棱镜",
    keyPoints: ["擦镜纸擦洗", "铺满下棱镜", "闭合读数"],
    instruments: ["阿贝折光仪"],
    safety: "强酸碱腐蚀棱镜。",
    mnemonic: "擦镜滴样合棱镜，调光读数查表校。",
    tags: ["纯度检测"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Refractometer_Abbé_2.jpg/640px-Refractometer_Abbé_2.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=640&h=480&fit=crop"
  },
  {
    id: 22,
    title: "拆洗装置",
    desc: "实验结束后正确拆卸和清洗仪器",
    correctTip: "磨口接头用洗液浸泡，忌用硬物刮擦",
    errorRisk: "热时拆卸可能导致玻璃破裂",
    keyPoints: ["先冷却后拆卸", "洗净归原位", "从右到左"],
    instruments: ["洗液"],
    safety: "热拆可能破裂。",
    mnemonic: "先冷却后拆卸，洗净归原位。",
    tags: ["实验结束"],
    correctImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Chemical_hood_with_researcher.jpg/640px-Chemical_hood_with_researcher.jpg",
    errorImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=640&h=480&fit=crop"
  }
];

// 互动题库
const quizBank = [
  { stepId: 1, question: "进入实验室时，实验服的正确穿戴方式是？", options: ["敞开穿，方便活动", "扣好所有扣子，保护身体", "只扣最上面的扣子", "可以不穿实验服"], correctIndex: 1, explanation: "实验服应扣好所有扣子，确保身体得到完整保护，防止化学品溅到皮肤上。" },
  { stepId: 2, question: "以下关于护目镜使用的说法，正确的是？", options: ["只有做危险实验时才需要佩戴", "戴眼镜的同学不需要戴护目镜", "进入实验室就必须佩戴护目镜", "护目镜可以和他人共用"], correctIndex: 2, explanation: "进入实验室就必须佩戴护目镜，这是保护眼睛的基本要求，无论是否进行实验操作。" },
  { stepId: 3, question: "取用固体药品时，正确的操作是？", options: ["直接用手取用", "用药匙或镊子取用", "用嘴吹去多余的药品", "把多余的药品倒回原瓶"], correctIndex: 1, explanation: "取用固体药品必须使用药匙或镊子，不能用手直接接触，多余的药品不能倒回原瓶以防污染。" },
  { stepId: 4, question: "稀释浓硫酸的正确操作是？", options: ["将水倒入浓硫酸中", "将浓硫酸缓慢倒入水中", "两者可以任意顺序混合", "快速将浓硫酸倒入水中"], correctIndex: 1, explanation: "稀释浓硫酸时必须将浓硫酸缓慢倒入水中，并不断搅拌。如果反过来操作，水会沸腾飞溅，造成危险。" },
  { stepId: 5, question: "量取冰醋酸时应该注意什么？", options: ["可以用嘴尝味道", "直接用鼻子闻气味", "在通风橱中操作，避免吸入蒸气", "不需要特殊防护"], correctIndex: 2, explanation: "冰醋酸具有刺激性气味和腐蚀性，应在通风橱中操作，避免吸入蒸气。" },
  { stepId: 6, question: "无水乙醇的正确存放方式是？", options: ["敞口放置", "远离火源，密封保存", "放在阳光直射处", "可以放在普通塑料瓶中"], correctIndex: 1, explanation: "无水乙醇是易燃液体，必须远离火源，密封保存，防止挥发和火灾隐患。" },
  { stepId: 7, question: "配制乙酸乙酯反应混合液时，药品加入顺序是？", options: ["乙醇→浓硫酸→冰醋酸", "冰醋酸→乙醇→浓硫酸", "浓硫酸→乙醇→冰醋酸", "任意顺序都可以"], correctIndex: 0, explanation: "正确的加入顺序是先加乙醇，再加浓硫酸（边加边摇），最后加冰醋酸，这样可以避免浓硫酸与冰醋酸直接混合产生危险。" },
  { stepId: 8, question: "搭建回流装置时，冷凝管应该？", options: ["垂直安装", "倾斜约30度安装", "水平安装", "任意角度都可以"], correctIndex: 0, explanation: "回流装置中冷凝管应垂直安装，这样蒸气上升后冷凝成液体能顺利回流到反应瓶中。" },
  { stepId: 9, question: "冷凝管冷却水的正确流向是？", options: ["上进下出", "下进上出", "从中间进出", "方向无所谓"], correctIndex: 1, explanation: "冷却水必须下进上出，这样可以使冷凝管充满水，冷却效果最好，避免局部过热。" },
  { stepId: 10, question: "使用恒压滴液漏斗时，滴加速度应控制在？", options: ["越快越好", "约1-2滴/秒", "一次性全部加入", "越慢越好"], correctIndex: 1, explanation: "滴加速度应控制在约1-2滴/秒，过快可能导致反应剧烈，产生危险。" },
  { stepId: 11, question: "蒸馏时温度计水银球的位置应该是？", options: ["插入液体中", "位于蒸馏瓶支管口下缘水平线", "位于蒸馏瓶支管口上缘水平线", "任意位置都可以"], correctIndex: 1, explanation: "温度计水银球应位于蒸馏瓶支管口下缘水平线，这样才能准确测量蒸气的温度。" },
  { stepId: 12, question: "关于沸石的使用，以下说法正确的是？", options: ["加热后可以随时加入沸石", "沸石使用一次后必须丢弃", "加热前加入，忘记加时要冷却后再加", "沸石对蒸馏没有作用"], correctIndex: 2, explanation: "沸石必须在加热前加入，如果忘记加，必须等液体冷却后再加，否则可能引起暴沸。" },
  { stepId: 13, question: "使用分液漏斗分离液体时，下层液体应该？", options: ["从上口倒出", "从下口放出", "上下口都可以", "用吸管吸出"], correctIndex: 1, explanation: "分液时下层液体从下口放出，上层液体从上口倒出，这样可以避免两层液体重新混合。" },
  { stepId: 14, question: "使用pH试纸测定溶液酸碱性时，正确操作是？", options: ["将试纸直接浸入溶液中", "用玻璃棒蘸取溶液点在试纸上", "用手拿试纸浸入溶液", "将溶液倒在试纸上"], correctIndex: 1, explanation: "正确的操作是用玻璃棒蘸取溶液点在试纸上，避免污染整瓶溶液。" },
  { stepId: 15, question: "用饱和食盐水洗涤乙酸乙酯的目的是？", options: ["增加产物的溶解度", "除去碳酸钠并降低酯的溶解度", "增加产物的纯度", "只是为了稀释"], correctIndex: 1, explanation: "饱和食盐水可以除去碳酸钠，同时降低乙酸乙酯在水中的溶解度，减少产物损失。" },
  { stepId: 16, question: "用饱和氯化钙溶液洗涤的目的是？", options: ["除去乙酸", "除去乙醇", "除去水", "除去碳酸钠"], correctIndex: 1, explanation: "饱和氯化钙溶液可以与乙醇形成配合物，从而除去未反应的乙醇。" },
  { stepId: 17, question: "判断干燥剂用量是否合适的标准是？", options: ["干燥剂越多越好", "干燥剂呈松散流沙状", "干燥剂完全溶解", "干燥剂结块最好"], correctIndex: 1, explanation: "干燥剂呈松散流沙状表示用量合适，如果结块说明水量过多需要补加干燥剂。" },
  { stepId: 18, question: "分离干燥剂和有机相的方法是？", options: ["过滤法", "倾析法", "蒸馏法", "萃取法"], correctIndex: 1, explanation: "使用倾析法分离有机相和干燥剂，简单快速，适合颗粒较大的干燥剂。" },
  { stepId: 19, question: "蒸馏收集乙酸乙酯的温度范围是？", options: ["60-70°C", "74-80°C", "85-95°C", "100°C以上"], correctIndex: 1, explanation: "乙酸乙酯的沸点约为77°C，收集74-80°C的馏分可以得到纯净的乙酸乙酯。" },
  { stepId: 20, question: "使用分析天平称量时，应该精确到？", options: ["1g", "0.1g", "0.01g", "0.001g"], correctIndex: 2, explanation: "使用分析天平称量产品时，应精确到0.01g，以便准确计算产率。" },
  { stepId: 21, question: "乙酸乙酯在20°C时的折光率约为？", options: ["1.3727", "1.4000", "1.3333", "1.5000"], correctIndex: 0, explanation: "乙酸乙酯在20°C时的折光率nD20=1.3727，可以通过测定折光率来判断产品纯度。" },
  { stepId: 22, question: "实验结束后拆卸装置的正确顺序是？", options: ["从左到右拆卸", "从右到左拆卸", "任意顺序都可以", "趁热拆卸效率高"], correctIndex: 1, explanation: "拆卸装置应从右到左进行，且必须等装置冷却后再拆卸，避免玻璃破裂。" }
];

export function SmartLearning() {
  const [currentStep, setCurrentStep] = useState(0);
  const [learnedSteps, setLearnedSteps] = useState<Set<number>>(new Set());
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const step = learningSteps[currentStep];
  const progress = Math.round((learnedSteps.size / 22) * 100);

  useEffect(() => {
    // 加载当前步骤对应的题目
    const stepQuiz = quizBank.find(q => q.stepId === step.id);
    setCurrentQuiz(stepQuiz || quizBank[0]);
    setSelectedOption(null);
    setQuizSubmitted(false);
    
    // 动画效果
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }, [currentStep, step.id]);

  const handleMarkLearned = () => {
    const newLearned = new Set(learnedSteps);
    newLearned.add(step.id);
    setLearnedSteps(newLearned);
    toast.success('已标记为学习完成！');
  };

  const handleSelectOption = (index: number) => {
    if (quizSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitQuiz = () => {
    if (selectedOption === null) return;
    
    setQuizTotal(prev => prev + 1);
    if (selectedOption === currentQuiz.correctIndex) {
      setQuizCorrect(prev => prev + 1);
    }
    setQuizSubmitted(true);
  };

  const handleNextQuiz = () => {
    // 随机加载新题目
    const randomQuiz = quizBank[Math.floor(Math.random() * quizBank.length)];
    setCurrentQuiz(randomQuiz);
    setSelectedOption(null);
    setQuizSubmitted(false);
  };

  const goToStep = (index: number) => {
    if (index >= 0 && index < 22) {
      setCurrentStep(index);
    }
  };

  const isCorrect = selectedOption === currentQuiz?.correctIndex;

  return (
    <div className="flex flex-col lg:flex-row gap-6" ref={contentRef}>
      {/* 左侧学习流程 */}
      <div className="w-full lg:w-80 shrink-0">
        <Card className="sticky top-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">学习进度</p>
                <p className="text-xl font-bold text-[#1890ff]">{learnedSteps.size}/22</p>
              </div>
              <div className="relative w-16 h-16">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                  <circle 
                    cx="50" cy="50" r="40" 
                    stroke="#1890ff" 
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * progress / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold">{progress}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {learningSteps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => goToStep(idx)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                    idx === currentStep 
                      ? 'bg-[#1890ff] text-white' 
                      : learnedSteps.has(s.id)
                        ? 'bg-green-50 text-green-700 border-l-4 border-green-500'
                        : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                    learnedSteps.has(s.id) 
                      ? 'bg-green-500 text-white' 
                      : idx === currentStep 
                        ? 'bg-white text-[#1890ff]' 
                        : 'bg-gray-300 text-white'
                  }`}>
                    {learnedSteps.has(s.id) ? '✓' : s.id}
                  </div>
                  <span className="text-sm font-medium truncate">{s.title}</span>
                </button>
              ))}
            </div>

            {/* 答题统计 */}
            <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-sm font-medium text-amber-800 mb-2">答题统计</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white rounded-lg p-2 text-center">
                  <p className="text-lg font-bold text-green-600">{quizCorrect}</p>
                  <p className="text-xs text-gray-500">答对</p>
                </div>
                <div className="bg-white rounded-lg p-2 text-center">
                  <p className="text-lg font-bold text-gray-600">{quizTotal}</p>
                  <p className="text-xs text-gray-500">已答题</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 中间内容区 */}
      <div className="flex-1">
        <Card>
          <CardContent className="p-6">
            {/* 标题区 */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Badge className="bg-gradient-to-r from-[#1890ff] to-indigo-600 text-white">
                  步骤 {step.id}
                </Badge>
                <div className="flex gap-2">
                  {step.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{step.title}</h2>
              <p className="text-gray-600">{step.desc}</p>
            </div>

            {/* 图片对比区 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* 正确操作 */}
              <div className="rounded-xl overflow-hidden border-2 border-green-200">
                <div className="bg-green-100 px-4 py-3 border-b border-green-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-bold text-green-800">正确操作</span>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={handleMarkLearned}
                    className="bg-green-500 hover:bg-green-600 text-white"
                  >
                    标记已学
                  </Button>
                </div>
                <div className="p-4">
                  <img 
                    src={step.correctImage} 
                    alt="正确操作" 
                    className="w-full h-48 object-cover rounded-lg bg-gray-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=正确操作';
                    }}
                  />
                  <p className="text-sm text-gray-600 mt-3">{step.correctTip}</p>
                </div>
              </div>

              {/* 错误操作 */}
              <div className="rounded-xl overflow-hidden border-2 border-red-200">
                <div className="bg-red-100 px-4 py-3 border-b border-red-200 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="font-bold text-red-800">错误/危险操作</span>
                </div>
                <div className="p-4">
                  <img 
                    src={step.errorImage} 
                    alt="错误操作" 
                    className="w-full h-48 object-cover rounded-lg bg-gray-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x300?text=错误操作';
                    }}
                  />
                  <p className="text-sm text-gray-600 mt-3">{step.errorRisk}</p>
                </div>
              </div>
            </div>

            {/* 知识要点 */}
            <div className="bg-gray-50 rounded-xl p-5 mb-6">
              <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#1890ff]" />
                关键要点
              </h3>
              <ul className="space-y-2">
                {step.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-white rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 仪器与安全 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-indigo-50 rounded-xl p-5">
                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Beaker className="w-5 h-5 text-indigo-500" />
                  使用仪器
                </h3>
                <div className="flex flex-wrap gap-2">
                  {step.instruments.map((inst, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-white text-indigo-700 rounded-lg text-sm font-medium">
                      {inst}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-amber-50 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-amber-800 text-sm mb-1">安全提醒</div>
                    <p className="text-sm text-amber-700">{step.safety}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 记忆口诀 */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 mb-6 border border-purple-200">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-500" />
                记忆口诀
              </h3>
              <p className="text-purple-700 font-medium">{step.mnemonic}</p>
            </div>

            {/* 互动答题区 */}
            {currentQuiz && (
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 border-2 border-amber-200">
                <h3 className="font-bold text-lg text-amber-800 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  互动答题 - 检验你的学习成果
                </h3>
                <p className="text-amber-700 mb-4">{currentQuiz.question}</p>
                <div className="space-y-2">
                  {currentQuiz.options.map((opt: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={quizSubmitted}
                      className={`w-full p-4 rounded-xl text-left transition-all border-2 ${
                        selectedOption === idx && !quizSubmitted
                          ? 'border-[#1890ff] bg-blue-50'
                          : quizSubmitted && idx === currentQuiz.correctIndex
                            ? 'border-green-500 bg-green-50'
                            : quizSubmitted && selectedOption === idx && idx !== currentQuiz.correctIndex
                              ? 'border-red-500 bg-red-50'
                              : 'border-gray-200 bg-white hover:border-[#1890ff] hover:bg-blue-50'
                      }`}
                    >
                      <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-6">
                  {!quizSubmitted ? (
                    <Button 
                      onClick={handleSubmitQuiz}
                      disabled={selectedOption === null}
                      className="bg-gradient-to-r from-[#1890ff] to-indigo-600 text-white"
                    >
                      提交答案
                    </Button>
                  ) : (
                    <Button 
                      onClick={handleNextQuiz}
                      className="bg-gradient-to-r from-green-500 to-green-600 text-white"
                    >
                      下一题
                    </Button>
                  )}
                </div>
                {quizSubmitted && (
                  <div className={`mt-4 p-4 rounded-xl ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    <div className="font-bold mb-2">{isCorrect ? '✅ 回答正确！' : '❌ 回答错误'}</div>
                    <div className="text-sm">{currentQuiz.explanation}</div>
                  </div>
                )}
              </div>
            )}

            {/* 导航按钮 */}
            <div className="flex justify-between items-center mt-8">
              <Button
                variant="outline"
                onClick={() => goToStep(currentStep - 1)}
                disabled={currentStep === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                上一步
              </Button>
              <Button
                onClick={() => goToStep(currentStep + 1)}
                className="bg-gradient-to-r from-[#1890ff] to-indigo-600 text-white"
              >
                {currentStep === 21 ? '完成学习' : '下一步'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
