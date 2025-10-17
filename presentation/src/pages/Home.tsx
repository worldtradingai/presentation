import { useState, useEffect } from "react";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

import { motion } from "framer-motion";

const performanceData = [{
    name: "1月",
    return: 24
}, {
    name: "2月",
    return: 28
}, {
    name: "3月",
    return: 32
}, {
    name: "4月",
    return: 29
}, {
    name: "5月",
    return: 35
}, {
    name: "6月",
    return: 38
}];

const investmentDistribution = [{
    name: "加密貨幣",
    value: 45
}, {
    name: "股票",
    value: 30
}, {
    name: "外匯",
    value: 15
}, {
    name: "商品",
    value: 10
}];

const investmentPlans = [{
    period: "45天",
    dailyReturn: "0.6%",
    multiple: "3倍",
    investment: "10,000美金",
    profit: "2,700美金",
    color: "bg-blue-500"
}, {
    period: "90天",
    dailyReturn: "0.7%",
    multiple: "3.5倍",
    investment: "10,000美金",
    profit: "6,300美金",
    color: "bg-indigo-500"
}, {
    period: "180天",
    dailyReturn: "0.8%",
    multiple: "4倍",
    investment: "10,000美金",
    profit: "14,400美金",
    color: "bg-purple-500"
}, {
    period: "360天",
    dailyReturn: "0.9%",
    multiple: "5倍",
    investment: "10,000美金",
    profit: "32,400美金",
    color: "bg-amber-500"
}];

const referralCommissionData = [{
    level: "1",
    members: 3,
    investment: "3,000",
    commission: "64.8"
}, {
    level: "2",
    members: 9,
    investment: "9,000",
    commission: "194.4"
}, {
    level: "3",
    members: 27,
    investment: "27,000",
    commission: "583.2"
}, {
    level: "4",
    members: 81,
    investment: "81,000",
    commission: "1,749.6"
}, {
    level: "5",
    members: 243,
    investment: "243,000",
    commission: "5,248.8"
}];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function Home() {
    // 增强的广告和开发提示移除功能
    useEffect(() => {
        // 移除任何广告和开发环境提示
        const removeAdsAndDevNotices = () => {
            // 扩展的选择器列表，覆盖更多可能的广告元素
            const adSelectors = [
                '.dev-notice', 
                '.vite-error-overlay', 
                '.development-notice',
                '.ad-container',
                '.popup-notice',
                '.banner-ad',
                '[data-ad]',
                '[data-development]'
            ];
            
            // 移除所有匹配的元素
            adSelectors.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(el => el.remove());
            });
        };
        
        // 立即执行一次
        removeAdsAndDevNotices();
        
        // 设置更频繁的检查间隔
        const interval = setInterval(removeAdsAndDevNotices, 500);
        
        return () => clearInterval(interval);
    }, []);
    
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white">
            {}
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-slate-900/90 backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-5"}`}>
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <div
                                className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">Worldtrading AI
                                                                                                                                                                                                                                              </div>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <a
                                href="#about"
                                className="text-slate-300 hover:text-white transition-colors">關於我們</a>
                            <a
                                href="#investment"
                                className="text-slate-300 hover:text-white transition-colors">投資計劃</a>
                            <a
                                href="#referral"
                                className="text-slate-300 hover:text-white transition-colors">推薦獎勵</a>
                            <a href="#faq" className="text-slate-300 hover:text-white transition-colors">常見問題</a>
                            <a
                                href="https://rwaworldhub.com/"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20">立即註冊
                                                                                                                                                            </a>
                        </div>
                        <></>
                    </div>
                </div>
            </motion.nav>
            {}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-950/90 z-10"></div>
                    <img
                        src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Financial%20investment%20dashboard%20with%20charts%20and%20data%20visualization&sign=5396a16543210b65437dc505be54121c"
                        alt="金融背景"
                        className="w-full h-full object-cover" />
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.h1
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{
                                duration: 0.8
                            }}
                            className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            <span
                                className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">智能量化交易系統
                                                                                                                                                                                                                        </span>
                            <br />新時代一站式RWA金融服務平台
                                                                                                                                                                                                                </motion.h1>
                        <motion.p
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{
                                duration: 0.8,
                                delay: 0.2
                            }}
                            className="text-xl text-slate-300 mb-10 leading-relaxed">無需了解加密貨幣、區塊鏈和量化交易，我們的AI智能演算法模型讓您在全球金融市場中獲得穩定收入
                                                                                                                                                                                                </motion.p>
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{
                                duration: 0.8,
                                delay: 0.4
                            }}
                            className="flex flex-col sm:flex-row justify-center gap-4">
                            <a
                                href="https://rwaworldhub.com/"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20">開始投資
                                                                                                                                                            </a>
                            <button
                                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-white/30">了解更多 <i className="fa-solid fa-arrow-right ml-2"></i>
                            </button>
                        </motion.div>
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 30
                            }}
                            animate={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{
                                duration: 0.8,
                                delay: 0.6
                            }}
                            className="mt-16 flex justify-center">
                            <div className="flex items-center space-x-8">
                                <div className="text-center">
                                    <div
                                        className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-1">0.001秒</div>
                                    <div className="text-slate-400">行情回應延遲</div>
                                </div>
                                <div className="h-10 w-px bg-slate-700"></div>
                                <div className="text-center">
                                    <div
                                        className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-1">7×24小時</div>
                                    <div className="text-slate-400">不間斷監控</div>
                                </div>
                                <div className="h-10 w-px bg-slate-700"></div>
                                <div className="text-center">
                                    <div
                                        className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-1">1000+</div>
                                    <div className="text-slate-400">交易對監控</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
            {}
            <section id="about" className="py-20 bg-slate-950">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">新時代投資架構</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">我們通過連接私人投資者與專業機構，消除地域和資金限制，提供全球普惠金融服務</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            initial={{
                                opacity: 0,
                                x: -50
                            }}
                            transition={{
                                duration: 0.8
                            }}
                            viewport={{
                                once: true
                            }}>
                            <div className="relative">
                                <div
                                    className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl blur-xl"></div>
                                <img
                                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20financial%20investment%20system%20dashboard%20interface&sign=bbb037df5213909a731caaea8478dc0e"
                                    alt="智能量化交易系統"
                                    className="relative z-10 rounded-xl shadow-2xl w-full h-auto" />
                            </div>
                        </motion.div>
                        <div className="space-y-8">
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    x: 50
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.1
                                }}
                                viewport={{
                                    once: true
                                }}
                                className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all">
                                <div className="flex items-start">
                                    <div className="bg-blue-600/20 p-3 rounded-full mr-4">
                                        <i className="fa-solid fa-robot text-blue-400 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">AGI智能演算法模型</h3>
                                        <p className="text-slate-400">通過自主研發的智能演算法模型，不間斷監控上千個交易對，實現行情延時不超過0.001秒的快速回應，自動執行交易策略。</p>
                                    </div>
                                </div>
                            </motion.div>
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    x: 50
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.2
                                }}
                                viewport={{
                                    once: true
                                }}
                                className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all">
                                <div className="flex items-start">
                                    <div className="bg-blue-600/20 p-3 rounded-full mr-4">
                                        <i className="fa-solid fa-shield text-blue-400 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">投資基金與管理</h3>
                                        <p className="text-slate-400">公司提供智能風險管理系統和專業的風險管理策略，保障投資者資金安全，讓您信任我們管理您的資金。</p>
                                    </div>
                                </div>
                            </motion.div>
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    x: 50
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.3
                                }}
                                viewport={{
                                    once: true
                                }}
                                className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all">
                                <div className="flex items-start">
                                    <div className="bg-blue-600/20 p-3 rounded-full mr-4">
                                        <i className="fa-solid fa-chart-line text-blue-400 text-xl"></i>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">穩定收入</h3>
                                        <p className="text-slate-400">利潤不取決於一筆交易的結果，通過戰略和多樣化的工作模式，實現長期穩定的投資回報。</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
            {}
            <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">穩定的投資回報</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">我們的AI演算法模型持續為投資者創造穩定收益，過去6個月平均月回報率達32%</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    y: 50
                                }}
                                transition={{
                                    duration: 0.8
                                }}
                                viewport={{
                                    once: true
                                }}
                                className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 h-80">
                                <h3 className="text-xl font-bold mb-4">歷史投資回報率</h3>
                                <ResponsiveContainer width="100%" height="80%">
                                    <LineChart data={performanceData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                        <XAxis dataKey="name" stroke="#9CA3AF" />
                                        <YAxis stroke="#9CA3AF" />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "#1F2937",
                                                borderColor: "#374151",
                                                color: "white"
                                            }} />
                                        <Line
                                            type="monotone"
                                            dataKey="return"
                                            stroke="#3B82F6"
                                            strokeWidth={3}
                                            dot={{
                                                r: 6,
                                                fill: "#3B82F6",
                                                strokeWidth: 2,
                                                stroke: "#1E40AF"
                                            }}
                                            activeDot={{
                                                r: 8,
                                                fill: "#60A5FA",
                                                strokeWidth: 2,
                                                stroke: "#3B82F6"
                                            }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </motion.div>
                        </div>
                        <div>
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    y: 50
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.2
                                }}
                                viewport={{
                                    once: true
                                }}
                                className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 h-80">
                                <h3 className="text-xl font-bold mb-4">投資組合分布</h3>
                                <ResponsiveContainer width="100%" height="80%">
                                    <PieChart>
                                        <Pie
                                            data={investmentDistribution}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={90}
                                            paddingAngle={5}
                                            dataKey="value">
                                            {investmentDistribution.map(
                                                (entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            )}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "#1F2937",
                                                borderColor: "#374151",
                                                color: "white"
                                            }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="flex justify-center mt-4 space-x-4">
                                    {investmentDistribution.map((item, index) => <div key={index} className="flex items-center">
                                        <div
                                            className="w-3 h-3 rounded-full mr-2"
                                            style={{
                                                backgroundColor: COLORS[index % COLORS.length]
                                            }}></div>
                                        <span className="text-sm text-slate-300">{item.name}: {item.value}%</span>
                                    </div>)}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
            {}
            <section id="investment" className="py-20 bg-slate-900">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">投資計劃</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">AGI量化套利：50%USDT+50%WLD，參與委託≥500美金等值數字貨幣</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {investmentPlans.map((plan, index) => <motion.div
                            key={index}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            initial={{
                                opacity: 0,
                                y: 50
                            }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1
                            }}
                            viewport={{
                                once: true
                            }}
                            className={`bg-gradient-to-b from-slate-900 to-slate-800 p-6 rounded-xl border ${index === 3 ? "border-blue-500/50 shadow-lg shadow-blue-500/10 scale-105 z-10" : "border-slate-800"} hover:border-blue-500/50 transition-all`}>
                            {index === 3 && <div
                                className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-sm font-bold px-4 py-1 rounded-full">最受歡迎
                                                                                                                                                                                                                        </div>}
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold mb-2">{plan.period}投資週期</h3>
                                <div className="text-3xl font-bold mb-1">{plan.dailyReturn}</div>
                                <div className="text-slate-400 text-sm">日收益率</div>
                            </div>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400">出局倍數</span>
                                    <span className="font-medium">{plan.multiple}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400">10000美金委託預期收益</span>
                                    <span className="font-medium">{plan.profit}</span>
                                </div>
                                <div className="pt-4 border-t border-slate-800">
                                    <div className="text-sm text-slate-400 mb-1">出局標準</div>
                                    <div className="text-xs text-slate-500">本金、靜態收益及動態收益的總和達到倍數標準</div>
                                </div>
                            </div>
                            <button
                                className={`w-full py-3 rounded-lg font-bold transition-all transform hover:scale-105 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-blue-500/20`}>選擇此計劃
                                                                                                                                                                                                                         </button>
                        </motion.div>)}
                    </div>
                </div>
            </section>
            {}
            <section
                id="referral"
                className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">推薦獎勵計劃</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">三三智能公排接力制，直推1人拿1層，最多拿10層</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <motion.div
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                initial={{
                                    opacity: 0,
                                    x: -50
                                }}
                                transition={{
                                    duration: 0.8
                                }}
                                viewport={{
                                    once: true
                                }}>
                                <div
                                    className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800 mb-6">
                                    <h3 className="text-xl font-bold mb-4">推薦獎勵</h3>
                                    <ul className="space-y-4">
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-.500 mt-1 mr-3"></i>
                                            <span>直推獎勵: 直推夥伴靜態收益的20%</span>
                                        </li>
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>發起人激勵獎：團隊靜態收益的8%（達成條件：發起人必須為有效投資賬戶）</span>
                                        </li>
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>直推1人拿1層,直推2人拿2層,....直推10人拿10層,最多拿10層</span>
                                        </li>
                                    </ul>
                                </div>
                                <div
                                    className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800">
                                    <h3 className="text-xl font-bold mb-4">資金存入和提取</h3>
                                    <ul className="space-y-4">
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>500美元起 - 最低補貨量</span>
                                        </li>
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>100美元起 - 最低提款額</span>
                                        </li>
                                        <li className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>最多48小時 - 處理時間</span>
                                        </li>
                                    </ul>
                                </div>
                            </motion.div>
                        </div>
                        <motion.div
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            initial={{
                                opacity: 0,
                                x: 50
                            }}
                            transition={{
                                duration: 0.8
                            }}
                            viewport={{
                                once: true
                            }}
                            className="bg-slate-900/50 backdrop-blur-md p-6 rounded-xl border border-slate-800">
                            <h3 className="text-xl font-bold mb-4">推薦獎勵收益試算</h3>
                            <p className="text-sm text-slate-400 mb-4">多推薦3人(每人委託1000美金)45日週期收益預算</p>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart
                                    data={referralCommissionData}
                                    margin={{
                                        top: 20,
                                        right: 30,
                                        left: 20,
                                        bottom: 5
                                    }}
                                    style={{
                                        backgroundImage: "none"
                                    }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                                    <XAxis
                                        dataKey="level"
                                        stroke="#9CA3AF"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fill: "#9CA3AF",
                                            fontSize: 14
                                        }}
                                        label={{
                                            value: "推薦層級",
                                            fill: "#9CA3AF",
                                            position: "bottom",
                                            dy: 15
                                        }}
                                        margin={{
                                            bottom: 20
                                        }} />
                                    <YAxis
                                        stroke="#9CA3AF"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fill: "#9CA3AF",
                                            fontSize: 14
                                        }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "#1F2937",
                                            borderColor: "#374151",
                                            color: "white",
                                            borderRadius: "8px",
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                                        }}
                                        formatter={(value, name) => {
                                            if (name === "commission")
                                                return [`$${value}`, "周期收益 (美金)"];

                                            if (name === "members")
                                                return [`${value} 人`, "團隊人數"];

                                            return [value, name];
                                        }}
                                        labelFormatter={label => `層級: ${label}`} />
                                    <Legend
                                        wrapperStyle={{
                                            paddingTop: 30
                                        }} />
                                    <Bar
                                        dataKey="members"
                                        name="團隊人數"
                                        fill="#60A5FA"
                                        radius={[4, 4, 0, 0]}
                                        barSize={20}>
                                        {referralCommissionData.map(
                                            (entry, index) => <Cell key={`cell-${index}`} fill={`rgba(96, 165, 250, ${0.5 + index * 0.1})`} />
                                        )}
                                    </Bar>
                                    <Bar
                                        dataKey="commission"
                                        name="周期收益"
                                        fill="#3B82F6"
                                        radius={[4, 4, 0, 0]}
                                        barSize={20}>
                                        {referralCommissionData.map((entry, index) => <Cell
                                            key={`cell-${index + 10}`}
                                            fill={`rgba(59, 130, 246, ${0.5 + index * 0.1})`} />)}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </div>
                </div>
            </section>
            {}
            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">關於我們和我們的使命</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">讓金融交易成為一種便捷且安全的投資工具</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            initial={{
                                opacity: 0,
                                x: -50
                            }}
                            transition={{
                                duration: 0.8
                            }}
                            viewport={{
                                once: true
                            }}>
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold">我們的團隊</h3>
                                <p className="text-slate-300">該團隊由OpenAI人工智能團隊、國際專業交易員、數據分析師和軟體開發人員組成，他們將混亂的加密金融市場轉變為清晰、易懂且有利可圖的系統。</p>
                                <h3 className="text-2xl font-bold mt-8">公司的關鍵優勢</h3>
                                <ul className="space-y-3 text-slate-300">
                                    <li className="flex items-start">
                                        <i className="fa-solid fa-check-circle text-blue-400 mt-1 mr-3"></i>
                                        <span>利用大數據和人工智能進行自動化分析</span>
                                    </li>
                                    <li className="flex items-start">
                                        <i className="fa-solid fa-check-circle text-blue-400 mt-1 mr-3"></i>
                                        <span>我們不賭博—我們根據嚴格的計算來管理資金</span>
                                    </li>
                                    <li className="flex items-start">
                                        <i className="fa-solid fa-check-circle text-blue-400 mt-1 mr-3"></i>
                                        <span>您只需投資，其餘一切都是我們的工作，從尋找機會到管理風險</span>
                                    </li>
                                    <li className="flex items-start">
                                        <i className="fa-solid fa-check-circle text-blue-400 mt-1 mr-3"></i>
                                        <span>透明、技術、盈利</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                        <motion.div
                            whileInView={{
                                opacity: 1,
                                x: 0
                            }}
                            initial={{
                                opacity: 0,
                                x: 50
                            }}
                            transition={{
                                duration: 0.8
                            }}
                            viewport={{
                                once: true
                            }}>
                            <div className="relative">
                                <div
                                    className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl blur-xl"></div>
                                <img
                                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Financial%20investment%20team%20working%20together%20in%20modern%20office&sign=68060030406d65ff7f72b6cab0635db0"
                                    alt="我們的團隊"
                                    className="relative z-10 rounded-xl shadow-2xl w-full h-auto" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
            {}
            <section
                className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-indigo-900/30 z-10"></div>
                    <div
                        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent z-0"></div>
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <motion.div
                        whileInView={{
                            opacity: 1,
                            scale: 1
                        }}
                        initial={{
                            opacity: 0,
                            scale: 0.9
                        }}
                        transition={{
                            duration: 0.8
                        }}
                        viewport={{
                            once: true
                        }}
                        className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">開始您的智能投資之旅</h2>
                        <p className="text-xl text-slate-300 mb-10">系統，而不是運氣。憑藉多年的經驗和強大的團隊，我們為投資者制定了盈利策略，讓您以最小的風險獲得有保障的收益。</p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <a
                                href="https://rwaworldhub.com/"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/20">立即註冊並投資
                                                                                                                                                            </a>
                            <button
                                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all border border-white/30">了解更多投資方案
                                                                                                                                                                                                                        </button>
                        </div>
                    </motion.div>
                </div>
            </section>
            {}
            <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-4 gap-10 mb-12">
                        <div>
                            <div
                                className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent mb-4">Worldtrading AI
                                                                                                                                                                                                                        </div>
                            <p className="text-slate-400 mb-6">新時代一站式RWA金融量化服務平台，讓金融交易成為一種便捷且安全的投資工具。</p>
                            <div className="flex space-x-4">
                                <></>
                                <a
                                    href="https://t.me/World_Trading_AI"
                                    className="bg-slate-800 hover:bg-blue-600 p-2 rounded-full transition-colors"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    <i className="fa-brands fa-telegram text-white"></i>
                                </a>
                                <></>
                                <></>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-4">快速連結</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">關於我們</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">投資計劃</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">推薦獎勵</a></li>
                                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">常見問題</a></li>
                            </ul>
                        </div>
                        <></>
                        <div>
                            <h4 className="text-lg font-bold mb-4">聯繫我們</h4>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <i className="fa-solid fa-envelope text-slate-500 mt-1 mr-3"></i>
                                    <span className="text-slate-400">aiworldsupport@proton.me</span>
                                </li>
                                <></>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                        <p>© 2025 Worldtrading AI. 保留所有權利。</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}