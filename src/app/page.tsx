import Link from 'next/link';

const features = [
  {
    href: '/listening',
    emoji: '🎧',
    title: '听力练习',
    subtitle: 'Listening',
    description: 'IELTS听力模拟测试，包含4个Section共40道题。支持音频播放、变速播放、答案核对与原文对照。',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50',
    stats: '2套模拟题 · 60道练习',
  },
  {
    href: '/vocabulary',
    emoji: '🌸',
    title: '单词本',
    subtitle: 'Vocabulary',
    description: '分类学习雅思核心词汇。名词场景配多图、动词形容词配句子填空，可爱又高效！',
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-50',
    stats: '5类词性 · 8大场景 · 100+单词',
  },
  {
    href: '/speaking',
    emoji: '🎤',
    title: '口语练习',
    subtitle: 'Speaking',
    description: 'IELTS口语三部分完整模拟。Part 1问答、Part 2个人陈述（含计时）、Part 3深度讨论。',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-50',
    stats: '2套模拟题 · 50+话题',
  },
  {
    href: '/writing',
    emoji: '✍️',
    title: '写作练习',
    subtitle: 'Writing',
    description: 'IELTS写作Task 1 (图表/流程) 和 Task 2 (议论文) 模拟。内置计时器、字数统计、写作技巧提示。',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    stats: '3套模拟题 · 6篇作文',
  },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      {/* Hero Section */}
      <div className="text-center mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
          <span>🇬🇧</span>
          <span>IELTS 备考练习平台</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            雅思听力 · 口语 · 写作
          </span>
          <br />
          <span className="text-slate-800">一站式备考练习</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          全面的IELTS模拟练习平台，帮助你提升英语听说读写能力。
          每个模块都配有真实的模拟题目和实用的练习工具。
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link
            href="/listening"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
          >
            开始听力练习 →
          </Link>
          <Link
            href="/speaking"
            className="px-6 py-3 bg-white text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-lg border border-slate-200"
          >
            探索口语话题
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
        {features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1"
          >
            <div className={`h-1.5 bg-gradient-to-r ${feature.color}`} />
            <div className="p-6 md:p-8">
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${feature.bg} mb-5 text-2xl group-hover:scale-110 transition-transform`}>
                {feature.emoji}
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">{feature.title}</h2>
              <p className="text-sm text-slate-400 font-mono mb-3">{feature.subtitle}</p>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">{feature.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">{feature.stats}</span>
                <span className={`text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent group-hover:translate-x-1 transition-transform`}>
                  开始练习 →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Real Exam Resources Banner */}
      <div className="mb-10">
        <Link
          href="/practice"
          className="block group bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border-2 border-indigo-100 hover:border-indigo-200 p-6 transition-all hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              📚
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-indigo-800">雅思真题资源中心</h3>
              <p className="text-sm text-indigo-600">British Council · IDP · IELTS Simulator · Cambridge 官方免费真题 →</p>
            </div>
            <span className="hidden sm:inline px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium group-hover:bg-indigo-700 transition-colors">
              前往 →
            </span>
          </div>
        </Link>
      </div>

      {/* Quick Tips */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-4">💡 备考小贴士</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { emoji: '🎧', title: '听力技巧', tip: '提前阅读题目，注意关键词，边听边做笔记' },
            { emoji: '🌸', title: '单词技巧', tip: '结合场景配图和例句记忆，比死记硬背效率高2倍' },
            { emoji: '🎤', title: '口语技巧', tip: '流利度 > 词汇量，多说多练，注意发音和语调' },
            { emoji: '✍️', title: '写作技巧', tip: '结构清晰 > 华丽词藻，Task 2分数权重是Task 1的两倍' },
          ].map((item) => (
            <div key={item.title} className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{item.emoji}</span>
                <span className="font-semibold text-slate-700">{item.title}</span>
              </div>
              <p className="text-sm text-slate-600">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
