/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { 
  Trees, 
  Menu, 
  ArrowRight, 
  Palette, 
  Sun, 
  Moon, 
  Flame, 
  ChevronRight,
  Share2,
  Map,
  Mail,
  Heart,
  Image as ImageIcon,
  Paintbrush,
  Footprints,
  History
} from "lucide-react";

// Mapping lucide icons to match the aesthetic
const Icons = {
  Park: () => <Trees className="w-6 h-6" />,
  Menu: () => <Menu className="w-6 h-6" />,
  ArrowForward: () => <ArrowRight className="w-5 h-5" />,
  Palette: () => <Palette className="w-8 h-8" />,
  Sun: () => <Sun className="w-6 h-6" />,
  Moon: () => <Moon className="w-6 h-6" />,
  Flame: () => <Flame className="w-6 h-6" />,
  ChevronRight: () => <ChevronRight className="w-5 h-5" />,
  Share: () => <Share2 className="w-5 h-5" />,
  Map: () => <Map className="w-5 h-5" />,
  Mail: () => <Mail className="w-5 h-5" />,
  Heart: () => <Heart className="w-5 h-5" />,
  Image: () => <ImageIcon className="w-8 h-8" />,
  Paintbrush: () => <Paintbrush className="w-8 h-8" />,
  Footprints: () => <Footprints className="w-8 h-8" />,
  History: () => <History className="w-8 h-8" />,
};

const experiencesData = [
  {
    id: "painting",
    title: "零基础油画冥想",
    shortDesc: "不教技巧，只教如何通过色彩释放压力。在静谧的画室里，不设目的地涂抹，让潜意识在画布上自由流淌，释放深藏的情绪。",
    icon: <Icons.Paintbrush />,
    bgColor: "bg-morandi-clay/20",
    hoverBg: "group-hover:bg-morandi-clay/40",
    textColor: "text-secondary",
    details: {
      intro: "这不仅是一节绘画课，更是一场与自我的深度对话。",
      content: [
        "在我们的油画冥想室，没有对错，没有美丑。我们鼓励你合上双眼，感受颜料在指尖或画笔下的阻力，听见画布被填满的声音。",
        "我们会为你准备全套莫兰迪色系的专业油画颜料，这些色彩本身就具有极强的安抚力量。在轻柔的背景音乐中，你将学会如何将焦虑、压力或难以言说的情感，转化为画布上流动的色彩。",
        "课程结束时，你带走的不仅是一幅独一无二的作品，更是一份久违的内心平静。"
      ],
      images: ["/images/16.jpg", "/images/23.jpg"]
    }
  },
  {
    id: "walking",
    title: "前洋写生漫步",
    shortDesc: "在溪水边、古宅旁，用画笔记录时间的流逝。身体与自然的连接，在第一缕阳光洒在石桥上时，捕捉那抹跳动的“油画暖黄”。",
    icon: <Icons.Footprints />,
    bgColor: "bg-morandi-blue/20",
    hoverBg: "group-hover:bg-morandi-blue/40",
    textColor: "text-primary",
    details: {
      intro: "走出画室，走进前洋的呼吸里。",
      content: [
        "前洋古村是一座活着的博物馆。我们会带你穿过蜿蜒的石板路，停留在那些被时光亲吻过的角落：长满青苔的石桥、虚掩的木门、或是溪边洗衣的农妇。",
        "写生漫步强调的是‘观察’而非‘临摹’。张勇老师会指导你如何捕捉自然光影的瞬息万变，如何用色彩表现空气的湿度和古木的质感。",
        "在漫步中，你会发现，当你的注意力完全集中在眼前的景色时，外界的喧嚣自然消退，你与这片土地建立了真实的连接。"
      ],
      images: ["/images/1.jpg", "/images/18.jpg"]
    }
  },
  {
    id: "history",
    title: "古瓷器鉴赏",
    shortDesc: "触摸瓷片温度。在程庸教授指导下，鉴赏历经岁月的古瓷碎片，感受跨越时间的艺术生命力，在指尖触摸中寻找历史的共鸣。",
    icon: <Icons.History />,
    bgColor: "bg-secondary-container/30",
    hoverBg: "group-hover:bg-secondary-container/50",
    textColor: "text-secondary",
    details: {
      intro: "碎片中藏着千年的繁华与落寞。",
      content: [
        "每一枚古瓷片都是历史的切片。在这里，你可以近距离观察宋元的青瓷、明清的青花，甚至亲手触摸那些带有窑火余温的残片。",
        "我们邀请了著名的古陶瓷专家程庸教授及其团队，为你揭开这些碎片背后的工艺之美与历史故事。你会了解到什么是‘入窑一色，出窑万彩’，也会学习如何从胎土、釉色中辨识时代的印记。",
        "鉴赏的过程，是一次审美的升华，也是一次对‘残缺美’的深刻领悟。在这些破碎的完美中，我们学习如何接纳生活中的不完美。"
      ],
      images: ["/images/22.jpg", "/images/26.jpg"]
    }
  }
];

const recentActivities = [
  {
    id: 1,
    date: "2024.04.15 - 04.20",
    title: "春日·前洋写生营",
    desc: "在万物复苏的季节，跟随张勇老师深入古村秘境，捕捉第一抹春色。包含五天四晚食宿及专业指导。",
    status: "报名中",
    img: "/images/18.jpg"
  },
  {
    id: 2,
    date: "每周六下午 14:00",
    title: "指尖上的历史：古瓷片修复",
    desc: "由程庸教授团队指导，亲手触摸并学习古瓷片的清理与初步鉴赏。感受跨越千年的温度。",
    status: "预约中",
    img: "/images/23.jpg"
  },
  {
    id: 3,
    date: "2024.05.01 - 05.07",
    title: "五一·油画冥想周",
    desc: "避开人潮，在画室里进行为期一周的深度色彩冥想。通过不设限的涂抹，找回内心的平静。",
    status: "即将开启",
    img: "/images/16.jpg"
  }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showWeChatModal, setShowWeChatModal] = useState(false);
  const [showActivitiesModal, setShowActivitiesModal] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<null | typeof experiencesData[0]>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-surface">
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            key="loader"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-surface flex items-center justify-center"
          >
            <div className="relative">
              <svg width="120" height="120" viewBox="0 0 100 100">
                <motion.circle 
                  cx="50" cy="50" r="40" 
                  stroke="var(--color-secondary-container)" 
                  strokeWidth="2" 
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path 
                  d="M30,50 Q50,20 70,50 T110,50" 
                  fill="none" 
                  stroke="var(--color-primary)" 
                  strokeWidth="3"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </svg>
              <p className="text-center font-serif italic text-primary mt-4 tracking-widest">颜料化开中...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activities Modal */}
      <AnimatePresence>
        {showActivitiesModal && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[150] bg-surface overflow-y-auto no-scrollbar"
          >
            <div className="max-w-5xl mx-auto px-8 py-20 relative">
              <button 
                onClick={() => setShowActivitiesModal(false)}
                className="fixed top-8 right-8 p-4 rounded-full bg-surface-container-high hover:bg-secondary-container transition-colors z-[160]"
              >
                <Icons.Menu className="rotate-45" />
                <span className="sr-only">关闭</span>
              </button>

              <div className="mb-20">
                <span className="text-secondary font-medium tracking-[0.3em] text-xs uppercase">Upcoming Events</span>
                <h2 className="text-4xl md:text-5xl font-serif text-primary mt-4">近期活动介绍</h2>
                <p className="text-on-surface-variant mt-6 font-light max-w-2xl">
                  在前洋，每一季都有不同的色彩故事。我们邀请您参与这些精心策划的艺术实验，在古村的慢时光中，遇见未见的自己。
                </p>
              </div>

              <div className="space-y-16">
                {recentActivities.map((activity) => (
                  <motion.div 
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center group"
                  >
                    <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl">
                      <img 
                        src={activity.img} 
                        alt={activity.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-primary tracking-widest uppercase">
                        {activity.status}
                      </div>
                    </div>
                    <div>
                      <span className="text-secondary font-mono text-sm tracking-tighter">{activity.date}</span>
                      <h3 className="text-2xl font-serif text-primary mt-3 mb-6">{activity.title}</h3>
                      <p className="text-on-surface-variant font-light leading-relaxed mb-8">
                        {activity.desc}
                      </p>
                      <button 
                        onClick={() => window.open('https://www.wjx.cn/', '_blank')}
                        className="bg-primary text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-secondary transition-all flex items-center gap-2 shadow-lg"
                      >
                        立即预约咨询
                        <Icons.ArrowForward />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-32 pt-12 border-t border-on-surface/5 text-center">
                <p className="text-on-surface-variant/60 font-light italic">
                  “艺术不是答案，而是通往内心的路径。” —— 前洋·艺术疗愈空间
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-surface w-full max-w-4xl max-h-[90vh] rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedExperience.details.images[0]} 
                  alt={selectedExperience.title} 
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setSelectedExperience(null)}
                  className="absolute top-4 left-4 md:hidden p-2 rounded-full bg-white/80 backdrop-blur-sm"
                >
                  <Icons.Menu />
                </button>
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto no-scrollbar">
                <div className="hidden md:flex justify-end mb-8">
                  <button 
                    onClick={() => setSelectedExperience(null)}
                    className="p-2 rounded-full hover:bg-secondary-container transition-colors"
                  >
                    <Icons.Menu />
                  </button>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full ${selectedExperience.bgColor} ${selectedExperience.textColor} text-[10px] font-bold tracking-widest uppercase mb-4`}>
                  Experience Detail
                </span>
                <h3 className="text-3xl font-serif text-primary mb-6">{selectedExperience.title}</h3>
                <p className="text-primary font-serif italic text-lg mb-8 border-l-2 border-secondary/30 pl-4">
                  {selectedExperience.details.intro}
                </p>
                <div className="space-y-4 text-on-surface-variant font-light leading-relaxed text-sm">
                  {selectedExperience.details.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="mt-10 grid grid-cols-2 gap-4">
                  {selectedExperience.details.images.slice(1).map((img, i) => (
                    <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-md">
                      <img src={img} alt="Detail" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => {
                    setSelectedExperience(null);
                    setShowActivitiesModal(true);
                  }}
                  className="w-full mt-12 bg-primary text-white py-4 rounded-full font-bold hover:bg-secondary transition-all shadow-lg"
                >
                  立即预约此体验
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 glass-header h-16 transition-all duration-300">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-full">
          <div className="flex items-center gap-2">
            <div className="text-primary">
              <Icons.Park />
            </div>
            <span className="text-xl md:text-2xl font-serif italic text-primary">前洋·艺术疗愈空间</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-serif tracking-tight font-light">
            <a className="text-on-surface/60 hover:text-primary transition-colors duration-300" href="#">首页</a>
            <a className="text-on-surface/60 hover:text-primary transition-colors duration-300" href="#soul">主理人</a>
            <a className="text-on-surface/60 hover:text-primary transition-colors duration-300" href="#experiences">疗愈实验</a>
            <a className="text-on-surface/60 hover:text-primary transition-colors duration-300" href="#space">空间</a>
            <button 
              onClick={() => setShowActivitiesModal(true)}
              className="text-on-surface/60 hover:text-primary transition-colors duration-300"
            >
              活动预约
            </button>
          </nav>
          <button className="scale-100 active:scale-95 transition-transform text-primary md:hidden">
            <Icons.Menu />
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover paint-reveal" 
              src="/images/21.jpg"
              alt="前洋古村与油画架"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="max-w-3xl"
            >
              <span className="inline-block px-4 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-sm tracking-[0.3em] font-medium mb-8">艺术疗愈·冥想·古村落生活体验。</span>
              <h1 className="text-4xl md:text-5xl font-serif italic font-light text-white leading-[1.2] mb-8 drop-shadow-2xl tracking-tight">
                在前洋，<br />画出生活的呼吸
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-xl mb-12 leading-relaxed">
                逃离现代世界的喧嚣。在前洋村，时间如晨间的溪流般静静流淌，邀请您重新发现生命的底色。
              </p>
              <div className="flex flex-wrap gap-6">
              </div>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
          >
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
          </motion.div>
        </section>

        {/* Section 2: 主理人的故事 (The Soul) */}
        <section id="soul" className="gallery-spacing bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="order-2 md:order-1"
              >
                <span className="text-secondary font-medium tracking-widest text-xs uppercase">The Soul / 主理人说</span>
                <h2 className="text-2xl md:text-3xl font-serif mt-4 mb-8 text-primary">一位艺术家的山野之梦</h2>
                <div className="space-y-6 text-on-surface-variant leading-relaxed text-base font-light">
                  <p className="italic text-xl font-serif text-primary border-l-4 border-secondary/30 pl-6 py-2">
                    “我在这里找到了黛瓦青与古木褐的完美交融，那是城市里没有的呼吸感。”
                  </p>
                  <p>我是张勇，在前洋古村，我不仅是在经营一家民宿，更是在经营一场关于色彩与灵魂的实验。</p>
                  <p>前洋的一草一木都是新奇陌生的，每个转角和屋顶都有意义。我希望每一位来到这里的客人，都能拿起画笔，哪怕只是涂抹出一片属于自己的“黛瓦青”。</p>
                  <p>在这里，艺术不是高不可攀的殿堂，而是清晨石缝中的几株小草，是村民家虚掩的木门。我在这里等候每一个渴望色彩慰藉的灵魂。</p>
                </div>
                <div className="mt-12 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-morandi-clay/20 flex items-center justify-center">
                    <Icons.Heart />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-primary">张勇</p>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest">Artist & Host</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="order-1 md:order-2 relative"
              >
                <div className="organic-shape w-full aspect-[4/5] bg-surface-container-high overflow-hidden shadow-2xl">
                  <img 
                    className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700" 
                    src="/images/5.jpg" 
                    alt="主理人张勇在前洋古村"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-morandi-blue/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-morandi-clay/20 rounded-full blur-3xl -z-10"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: 疗愈体验产品化 (The Experiences) */}
        <section id="experiences" className="gallery-spacing bg-surface-container-low py-20">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center section-title-spacing">
              <span className="text-secondary font-medium tracking-[0.3em] text-xs uppercase">The Experiences</span>
              <h2 className="text-2xl md:text-3xl font-serif text-primary mt-4">疗愈实验</h2>
              <p className="text-on-surface-variant mt-4 font-light max-w-2xl mx-auto text-sm">我们将艺术转化为可感知的疗愈力量，在古村的静谧中，重新连接身体与灵魂。</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {experiencesData.map((exp, index) => (
                <motion.div 
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -15 }}
                  onClick={() => setSelectedExperience(exp)}
                  className="bg-surface p-12 rounded-3xl flex flex-col group transition-all duration-500 shadow-sm hover:shadow-2xl border border-transparent hover:border-secondary/10 cursor-pointer"
                >
                  <div className={`w-20 h-20 rounded-2xl ${exp.bgColor} flex items-center justify-center mb-10 ${exp.hoverBg} transition-colors`}>
                    <div className={exp.textColor}>
                      {exp.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif mb-6 brush-stroke">{exp.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed font-light mb-10 flex-grow text-sm">
                    {exp.shortDesc}
                  </p>
                  <button className="text-primary font-bold flex items-center gap-2 group/btn">
                    了解详情 <Icons.ChevronRight />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: 写生作品 (Sketching Works) */}
        <section className="gallery-spacing bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center section-title-spacing">
              <span className="text-secondary font-medium tracking-[0.3em] text-xs uppercase">The Artworks</span>
              <h2 className="text-2xl md:text-3xl font-serif text-primary mt-4">写生作品</h2>
              <p className="text-on-surface-variant mt-4 font-light max-w-2xl mx-auto text-sm">捕捉前洋的瞬息光影。每一幅画作都是一次与古村灵魂的深度对话。</p>
            </div>
          </div>
          
          <div className="flex overflow-x-auto gap-12 px-8 md:px-[calc((100vw-1280px)/2+32px)] pb-20 snap-x snap-mandatory no-scrollbar">
            {[
              { id: 1, title: "古宅一角的静物写生", img: "/images/17.jpg" },
              { id: 2, title: "前洋远山的晨曦", img: "/images/18.jpg" },
              { id: 3, title: "庭院里的红色写生椅", img: "/images/19.jpg" },
              { id: 4, title: "溪边洗涤的午后", img: "/images/1.jpg" },
              { id: 5, title: "石阶上的苔藓与光", img: "/images/2.jpg" },
              { id: 6, title: "老屋檐下的燕子窝", img: "/images/3.jpg" },
              { id: 7, title: "村口古树的轮廓", img: "/images/4.jpg" },
              { id: 8, title: "巷弄里的光影游戏", img: "/images/6.jpg" },
            ].map((work) => (
              <motion.div 
                key={work.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group flex-none w-[85vw] md:w-[450px] snap-center"
              >
                <div className="relative aspect-[3/4] bg-white p-4 shadow-2xl transition-all duration-500 group-hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)]">
                  <div className="w-full h-full overflow-hidden bg-surface-container">
                    <img 
                      src={work.img} 
                      alt={work.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  {/* Canvas texture overlay */}
                  <div className="absolute inset-4 pointer-events-none opacity-20 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')]"></div>
                </div>
                <div className="mt-8 text-center">
                  <h3 className="text-xl font-serif text-primary italic">{work.title}</h3>
                  <div className="w-8 h-px bg-secondary/30 mx-auto mt-3"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 4: 空间细节 (The Space) */}
        <section id="space" className="gallery-spacing bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end section-title-spacing gap-8">
              <div className="max-w-xl">
                <span className="text-secondary font-medium tracking-widest text-xs uppercase">The Space / 空间</span>
                <h2 className="text-2xl md:text-3xl font-serif text-primary mt-4">老屋新生的温度</h2>
              </div>
              <p className="text-on-surface-variant max-w-sm leading-relaxed font-light italic text-sm">
                “每一块老木头都有它的纹理，每一扇窗外都藏着一片翠绿。在这里，建筑本身就是一场疗愈。”
              </p>
            </div>
            
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {[
                { id: 1, title: "光影斑驳的创作画室", img: "/images/16.jpg" },
                { id: 2, title: "被绿意包裹的古宅外立面", img: "/images/25.jpg" },
                { id: 3, title: "雨后黛瓦的层叠肌理", img: "/images/23.jpg" },
                { id: 5, title: "极简主义的肌理墙与红椅", img: "/images/26.jpg" },
                { id: 6, title: "画室角落的干花艺术", img: "/images/22.jpg" },
              ].map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl shadow-lg"
                >
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <p className="text-white font-serif text-xl">{item.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: 预约与链接 (Call to Action) */}
        <section className="gallery-spacing bg-surface">
          <div className="max-w-5xl mx-auto px-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-daiwa-green rounded-[3rem] p-10 md:p-16 text-center text-surface relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-oil-yellow rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-morandi-blue rounded-full blur-3xl"></div>
              </div>
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-serif mb-6">此时此刻，开启你的疗愈之旅</h2>
                <p className="text-surface/70 text-lg font-light mb-12 max-w-2xl mx-auto">
                  如果此时你正需要一场色彩的慰藉，请联系我们。在前洋的画卷里，找回那个未曾被喧嚣惊扰的自己。
                </p>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                  <button 
                    onClick={() => setShowActivitiesModal(true)}
                    className="bg-oil-yellow text-daiwa-green px-12 py-6 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl flex items-center gap-3"
                  >
                    预约近期活动
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 6: 近期活动 - REMOVED and moved to modal */}
      </main>

      {/* WeChat Contact Modal */}
      <AnimatePresence>
        {showWeChatModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowWeChatModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-surface max-w-md w-full rounded-[2.5rem] p-12 text-center shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowWeChatModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary-container transition-colors"
              >
                <Icons.Menu className="rotate-45" />
              </button>
              <div className="w-20 h-20 bg-morandi-clay/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <Icons.Mail className="text-secondary w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif text-primary mb-4">微信预约咨询</h3>
              <p className="text-on-surface-variant font-light mb-8">
                扫描下方二维码或添加微信号，开启您的艺术疗愈之旅。
              </p>
              <div className="bg-surface-container-high aspect-square w-48 mx-auto rounded-2xl mb-6 flex items-center justify-center border-2 border-dashed border-secondary/20">
                <p className="text-xs text-on-surface-variant/50 italic">微信二维码占位</p>
              </div>
              <p className="text-primary font-mono font-bold text-lg tracking-widest">WeChat ID: QianYangArt</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full py-16 px-8 bg-surface-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Icons.Park />
                <span className="text-2xl font-serif italic text-primary">前洋·艺术疗愈空间</span>
              </div>
              <p className="text-on-surface-variant font-light text-base leading-relaxed max-w-md">
                福建省屏南县前洋古村。一位油画老师的艺术疗愈空间，献给每一个在喧嚣中寻找静谧的灵魂。
              </p>
            </div>
            <div>
              <h5 className="font-bold text-primary mb-8 uppercase tracking-widest text-sm">探索</h5>
              <ul className="space-y-4 text-on-surface-variant font-light">
                <li><a href="#soul" className="hover:text-primary transition-colors">主理人故事</a></li>
                <li><a href="#experiences" className="hover:text-primary transition-colors">疗愈实验</a></li>
                <li><a href="#space" className="hover:text-primary transition-colors">空间细节</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-primary mb-8 uppercase tracking-widest text-sm">联系</h5>
              <ul className="space-y-4 text-on-surface-variant font-light">
                <li>
                  <button 
                    onClick={() => setShowWeChatModal(true)}
                    className="hover:text-primary transition-colors"
                  >
                    微信预约
                  </button>
                </li>
                <li><a href="#" className="hover:text-primary transition-colors">小红书: 前洋艺术</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-on-surface/5 flex flex-col md:flex-row justify-between items-center gap-8 text-on-surface-variant/50 text-xs tracking-widest uppercase">
            <p>© 2026 前洋·艺术疗愈空间。在前洋，遇见未见的自己。</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
