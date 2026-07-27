'use client';

const examResources = [
  {
    provider: 'British Council',
    logo: '🏛️',
    title: '英国文化协会 官方免费模拟题',
    desc: 'British Council官方提供的免费IELTS模拟测试，含听力MP3音频下载、PDF试题和答案。最权威的免费资源。',
    features: ['4个完整Listening Section', 'MP3音频+PDF试题可下载', '含答案和评分标准', '机考模拟体验'],
    link: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests/listening',
    linkText: '前往British Council免费练习 →',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
  },
  {
    provider: 'IELTS Simulator',
    logo: '🎧',
    title: 'IELTS Simulator 在线模拟',
    desc: '免费的雅思听力在线模拟器，提供多套完整听力真题模拟，可直接在线答题并查看分数。',
    features: ['40题完整听力模拟', '在线答题自动批改', 'MP3音频可下载', '多种题型覆盖'],
    link: 'https://ieltssimulator.com/listening/',
    linkText: '前往IELTS Simulator →',
    color: 'from-green-500 to-green-600',
    bg: 'bg-green-50',
  },
  {
    provider: 'IDP IELTS',
    logo: '📝',
    title: 'IDP 官方免费练习测试',
    desc: 'IDP官方提供的雅思备考资源，包含听力、阅读、写作、口语全科的免费练习材料。',
    features: ['官方真题风格', '听力4个Section完整练习', '机考/笔考模式', '含答案详解'],
    link: 'https://ielts.idp.com/prepare/free-practice-tests',
    linkText: '前往IDP免费练习 →',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
  },
  {
    provider: 'IELTS Online Tests',
    logo: '💻',
    title: 'IELTS Online Tests 免费题库',
    desc: '拥有大量免费雅思模拟题的网站，听力、阅读、写作都有，全部在线完成。',
    features: ['100+套听力模拟题', '实时评分+反馈', '难度分级', '答案解析详细'],
    link: 'https://ieltsonlinetests.com/ielts-exam-library',
    linkText: '前往IELTS Online Tests →',
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50',
  },
  {
    provider: 'IELTS Liz',
    logo: '🎓',
    title: 'IELTS Liz 免费备考视频+资料',
    desc: '资深雅思教师Liz的免费备考网站，包含听力技巧、真题讲解、词汇训练等丰富资源。',
    features: ['听力技巧视频', '真题题型讲解', '词汇练习', '备考策略'],
    link: 'https://ieltsliz.com/ielts-listening/',
    linkText: '前往IELTS Liz →',
    color: 'from-red-500 to-red-600',
    bg: 'bg-red-50',
  },
  {
    provider: 'Cambridge English',
    logo: '📖',
    title: 'Cambridge IELTS 官方样题',
    desc: 'Cambridge English官方提供的雅思样题，含听力音频和答案。Cambridge IELTS系列是备考必备。',
    features: ['官方真题样章', '听力音频MP3', '完整评分标准', '剑桥历年真题'],
    link: 'https://www.cambridgeenglish.org/exams-and-tests/ielts/preparation/',
    linkText: '前往Cambridge官方 →',
    color: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50',
  },
];

const tips = [
  { title: '听力提分技巧', items: ['提前读题，划关键词', '注意同义替换', '拼写必须正确', '答案按顺序出现', '没听到果断放弃下一题'] },
  { title: '高效备考建议', items: ['每天至少做1套听力', '错题反复听直到听懂', '整理场景词汇', '1.25倍速练习提高反应', '考前2周刷真题'] },
  { title: '推荐学习顺序', items: ['先练场景词汇（本站单词本）', '再做专题练习', '然后刷整套模拟题', '最后做真题限时模拟', '分析错题原因'] },
];

export default function PracticePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-full text-sm font-medium text-indigo-600 mb-4">
          <span>📚</span>
          <span>Real IELTS Practice · 雅思真题资源</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            雅思真题备考
          </span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          汇集官方免费真题资源，包含British Council、IDP等权威机构的真实IELTS模拟题。
          <br />所有资源均为完全免费！
        </p>
      </div>

      {/* Resource Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {examResources.map((res, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
            <div className={`h-1.5 bg-gradient-to-r ${res.color}`} />
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl ${res.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {res.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-bold text-slate-800 mb-1">{res.title}</h2>
                  <p className="text-xs text-slate-400 mb-2">{res.provider}</p>
                  <p className="text-sm text-slate-600 mb-3">{res.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {res.features.map((f, fi) => (
                      <span key={fi} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{f}</span>
                    ))}
                  </div>
                  <a
                    href={res.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r ${res.color} hover:shadow-md transition-all`}
                  >
                    {res.linkText}
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {tips.map((section) => (
          <div key={section.title} className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">✓</span>
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.items.map((item, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-indigo-400 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
        <p className="text-amber-700 text-sm">
          💡 <strong>温馨提示：</strong>以上所有链接均为官方或权威第三方免费资源。
          建议结合本站的<span className="font-semibold">「🎧听力练习」「🌸单词本」「✍️写作练习」</span>模块一起使用，效果更佳！
        </p>
      </div>
    </div>
  );
}
