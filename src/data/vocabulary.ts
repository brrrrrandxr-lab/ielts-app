// === IELTS Vocabulary 雅思必背词汇（基于Academic Word List + 1200高频词）====

export interface NounScene {
  id: number;
  scene: string;
  sceneEmoji: string;
  description: string;
  items: NounItem[];
}

export interface NounItem {
  id: number;
  emoji: string;
  word: string;
  chinese: string;
  sentence: string;
}

export interface VerbWord {
  id: number;
  emoji: string;
  word: string;
  chinese: string;
  sentence: string;
  hint?: string;
  synonym?: string;
}

export interface AdjWord {
  id: number;
  emoji: string;
  word: string;
  chinese: string;
  sentence: string;
  hint?: string;
  opposite?: string;
}

export interface VocabCategory {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  desc: string;
  count: number;
}

export const vocabCategories: VocabCategory[] = [
  { id: 'noun', name: '名词场景', emoji: '📦', color: 'from-pink-400 to-rose-500', bgColor: 'bg-pink-50', desc: '雅思听力/阅读高频场景词', count: 8 },
  { id: 'verb', name: '学术动词', emoji: '🏃', color: 'from-sky-400 to-blue-500', bgColor: 'bg-sky-50', desc: 'AWL学术词汇+高频替换', count: 30 },
  { id: 'adj', name: '核心形容词', emoji: '✨', color: 'from-emerald-400 to-teal-500', bgColor: 'bg-emerald-50', desc: '雅思写作评分必备形容词', count: 25 },
  { id: 'adv', name: '高频副词', emoji: '🌈', color: 'from-purple-400 to-violet-500', bgColor: 'bg-purple-50', desc: '连接词+程度副词', count: 15 },
  { id: 'synonym', name: '同义替换', emoji: '🔄', color: 'from-orange-400 to-amber-500', bgColor: 'bg-orange-50', desc: '写作口语提分替换词', count: 20 },
];

// ==================== 名词场景（雅思听力/阅读高频场景）====================

export const nounScenes: NounScene[] = [
  {
    id: 1,
    scene: '租房 Accommodation',
    sceneEmoji: '🏠',
    description: '雅思听力Part 1最高频场景——租房对话，这些词一定要会！',
    items: [
      { id: 1, emoji: '🏠', word: 'accommodation', chinese: '住宿，住所', sentence: 'The university provides affordable ___ for international students.' },
      { id: 2, emoji: '💰', word: 'deposit', chinese: '押金，定金', sentence: 'You need to pay one month\'s rent as a ___ before moving in.' },
      { id: 3, emoji: '📝', word: 'lease / contract', chinese: '租约，合同', sentence: 'Make sure to read the ___ carefully before signing it.' },
      { id: 4, emoji: '🏢', word: 'landlord', chinese: '房东', sentence: 'The ___ is responsible for repairing any damage to the property.' },
      { id: 5, emoji: '🧾', word: 'utility bills', chinese: '水电费账单', sentence: 'Are ___ included in the monthly rent or do we pay separately?' },
      { id: 6, emoji: '🛋️', word: 'furnished / unfurnished', chinese: '带家具的/不带家具的', sentence: 'I prefer a ___ apartment because I don\'t own any furniture.' },
      { id: 7, emoji: '📍', word: 'suburb', chinese: '郊区', sentence: 'Many families choose to live in the ___ for a quieter environment.' },
      { id: 8, emoji: '🪟', word: 'tenant', chinese: '房客，租户', sentence: 'The ___ is required to keep the property in good condition.' },
    ],
  },
  {
    id: 2,
    scene: '旅游 Travel',
    sceneEmoji: '✈️',
    description: '旅游场景在听力和口语中反复出现！',
    items: [
      { id: 1, emoji: '✈️', word: 'destination', chinese: '目的地', sentence: 'Paris is one of the most popular tourist ___s in the world.' },
      { id: 2, emoji: '📅', word: 'itinerary', chinese: '行程，旅行计划', sentence: 'Our travel agent prepared a detailed ___ for the trip.' },
      { id: 3, emoji: '🎒', word: 'sightseeing', chinese: '观光，游览', sentence: 'We spent the first day ___ and taking photographs.' },
      { id: 4, emoji: '🏨', word: 'reservation', chinese: '预订（房间/座位）', sentence: 'I called the hotel to confirm my ___ for the weekend.' },
      { id: 5, emoji: '🧳', word: 'luggage / baggage', chinese: '行李', sentence: 'Passengers are allowed to carry 20kg of ___ on international flights.' },
      { id: 6, emoji: '🛂', word: 'visa', chinese: '签证', sentence: 'You may need to apply for a student ___ before travelling abroad.' },
      { id: 7, emoji: '🏛️', word: 'landmark', chinese: '地标，标志性建筑', sentence: 'The Eiffel Tower is the most famous ___ in Paris.' },
      { id: 8, emoji: '🚗', word: 'transportation', chinese: '交通，运输', sentence: 'Public ___ in this city includes buses, trains and trams.' },
    ],
  },
  {
    id: 3,
    scene: '图书馆 Library',
    sceneEmoji: '📚',
    description: '图书馆场景是雅思听力Section 1常见话题！',
    items: [
      { id: 1, emoji: '📚', word: 'catalogue', chinese: '目录（图书/商品）', sentence: 'You can search the library ___ online to find the book you need.' },
      { id: 2, emoji: '📖', word: 'fiction', chinese: '小说（虚构类）', sentence: 'The library has a wide selection of ___ and non-fiction books.' },
      { id: 3, emoji: '📰', word: 'periodical', chinese: '期刊，杂志', sentence: 'The library subscribes to over 100 academic ___s.' },
      { id: 4, emoji: '🏛️', word: 'reference section', chinese: '参考书区', sentence: 'Books in the ___ can only be used within the library.' },
      { id: 5, emoji: '🔄', word: 'renew', chinese: '续借（图书）', sentence: 'You can ___ the books online if nobody else has reserved them.' },
      { id: 6, emoji: '💰', word: 'fine', chinese: '罚款，罚金', sentence: 'You must pay a ___ if the books are returned after the due date.' },
      { id: 7, emoji: '🎫', word: 'membership', chinese: '会员资格', sentence: 'Library ___ is free for all residents of the city.' },
      { id: 8, emoji: '🔖', word: 'reserve', chinese: '预订，预留', sentence: 'You can ___ a book online if it is currently on loan.' },
    ],
  },
  {
    id: 4,
    scene: '环境 Environment',
    sceneEmoji: '🌍',
    description: '环境话题是雅思写作Task 2的超级高频主题！',
    items: [
      { id: 1, emoji: '🌍', word: 'environment', chinese: '环境', sentence: 'Protecting the ___ is one of the greatest challenges of our time.' },
      { id: 2, emoji: '🌱', word: 'sustainability', chinese: '可持续性', sentence: 'Companies are increasingly focusing on ___ in their business practices.' },
      { id: 3, emoji: '💨', word: 'carbon emission', chinese: '碳排放', sentence: 'Many countries have promised to reduce ___ by 2030.' },
      { id: 4, emoji: '♻️', word: 'renewable energy', chinese: '可再生能源', sentence: 'Solar and wind power are two main sources of ___.' },
      { id: 5, emoji: '🔥', word: 'fossil fuel', chinese: '化石燃料', sentence: 'The burning of ___ is a major cause of air pollution.' },
      { id: 6, emoji: '🌊', word: 'pollution', chinese: '污染', sentence: 'Air ___ in large cities can cause serious health problems.' },
      { id: 7, emoji: '🐾', word: 'ecosystem', chinese: '生态系统', sentence: 'Deforestation is damaging the natural ___ of the region.' },
      { id: 8, emoji: '🌡️', word: 'climate change', chinese: '气候变化', sentence: '___ is causing more extreme weather events around the world.' },
    ],
  },
  {
    id: 5,
    scene: '教育 Education',
    sceneEmoji: '🎓',
    description: '教育类词汇在雅思写作和口语中无处不在！',
    items: [
      { id: 1, emoji: '📋', word: 'curriculum', chinese: '课程体系，教学大纲', sentence: 'The school ___ includes both academic subjects and sports.' },
      { id: 2, emoji: '📝', word: 'assignment', chinese: '作业，任务', sentence: 'The ___ is due next Friday and counts toward your final grade.' },
      { id: 3, emoji: '🎤', word: 'lecture', chinese: '讲座，讲课', sentence: 'The professor\'s ___ on climate change attracted over 200 students.' },
      { id: 4, emoji: '👥', word: 'seminar', chinese: '研讨会', sentence: 'In the ___, students discuss the assigned readings in small groups.' },
      { id: 5, emoji: '📜', word: 'qualification', chinese: '资格，学历', sentence: 'A university ___ can significantly improve your job prospects.' },
      { id: 6, emoji: '📊', word: 'assessment', chinese: '评估，考核', sentence: 'The course includes continuous ___ rather than a single final exam.' },
      { id: 7, emoji: '🎯', word: 'tuition', chinese: '学费', sentence: 'The university has announced a 5% increase in ___ fees for next year.' },
      { id: 8, emoji: '🏫', word: 'faculty', chinese: '学院，全体教职员工', sentence: 'The ___ of Engineering offers a wide range of undergraduate programmes.' },
    ],
  },
  {
    id: 6,
    scene: '健康 Health',
    sceneEmoji: '🏥',
    description: '健康话题在口语Part 3和写作中都是常见考点！',
    items: [
      { id: 1, emoji: '🏥', word: 'treatment', chinese: '治疗，疗法', sentence: 'The patient responded well to the new ___.' },
      { id: 2, emoji: '💊', word: 'prescription', chinese: '处方，药方', sentence: 'You need a doctor\'s ___ to buy this medicine.' },
      { id: 3, emoji: '😷', word: 'symptom', chinese: '症状', sentence: 'Common ___s of the flu include fever and a sore throat.' },
      { id: 4, emoji: '🔬', word: 'diagnosis', chinese: '诊断', sentence: 'The doctor made a ___ of pneumonia after examining the patient.' },
      { id: 5, emoji: '💉', word: 'vaccine', chinese: '疫苗', sentence: 'The ___ has been proven effective in preventing the disease.' },
      { id: 6, emoji: '🧠', word: 'mental health', chinese: '心理健康', sentence: 'More attention should be paid to ___ in the workplace.' },
      { id: 7, emoji: '🥗', word: 'nutrition', chinese: '营养', sentence: 'Good ___ is essential for maintaining a healthy body.' },
      { id: 8, emoji: '🏃', word: 'well-being', chinese: '福祉，健康', sentence: 'Regular exercise contributes to both physical and mental ___.' },
    ],
  },
  {
    id: 7,
    scene: '科技 Technology',
    sceneEmoji: '💻',
    description: '科技话题在雅思考试中越来越重要！',
    items: [
      { id: 1, emoji: '💡', word: 'innovation', chinese: '创新，革新', sentence: 'Technological ___ has transformed the way we communicate.' },
      { id: 2, emoji: '🤖', word: 'artificial intelligence', chinese: '人工智能', sentence: '___ is being used in various fields including healthcare and finance.' },
      { id: 3, emoji: '📱', word: 'device', chinese: '设备，装置', sentence: 'Electronic ___s should be switched off during the flight.' },
      { id: 4, emoji: '🌐', word: 'internet access', chinese: '互联网接入', sentence: 'Reliable ___ is now considered a basic necessity.' },
      { id: 5, emoji: '🔒', word: 'privacy', chinese: '隐私', sentence: 'Many people are concerned about their online ___ and data security.' },
      { id: 6, emoji: '⚡', word: 'automation', chinese: '自动化', sentence: '___ has led to increased efficiency but also job losses.' },
      { id: 7, emoji: '📡', word: 'communication', chinese: '沟通，通讯', sentence: 'Modern ___ technology allows us to connect with people worldwide instantly.' },
      { id: 8, emoji: '🔬', word: 'breakthrough', chinese: '突破，重大发现', sentence: 'The scientific ___ could lead to new treatments for cancer.' },
    ],
  },
  {
    id: 8,
    scene: '工作与就业',
    sceneEmoji: '💼',
    description: '工作话题在写作和口语中都是必考主题！',
    items: [
      { id: 1, emoji: '💼', word: 'employment', chinese: '就业，雇用', sentence: 'The new policy is expected to create more ___ opportunities.' },
      { id: 2, emoji: '📈', word: 'career', chinese: '职业，生涯', sentence: 'A ___ in medicine requires years of training and dedication.' },
      { id: 3, emoji: '💵', word: 'salary / wage', chinese: '薪水，工资', sentence: 'The minimum ___ in this country has increased by 10%.' },
      { id: 4, emoji: '🤝', word: 'interview', chinese: '面试', sentence: 'She prepared thoroughly for the job ___ and felt confident.' },
      { id: 5, emoji: '📊', word: 'qualification', chinese: '资历，资格', sentence: 'Applicants must have relevant ___s and at least two years of experience.' },
      { id: 6, emoji: '👔', word: 'colleague', chinese: '同事', sentence: 'My ___s are very supportive and we work well as a team.' },
      { id: 7, emoji: '🔄', word: 'employment', chinese: '雇佣，就业', sentence: 'Full-time ___ comes with benefits such as health insurance.' },
      { id: 8, emoji: '🏆', word: 'promotion', chinese: '晋升，升职', sentence: 'She received a ___ after working at the company for only two years.' },
    ],
  },
];

// ==================== 学术动词（AWL学术词表+雅思高频动词）====================

export const verbWords: VerbWord[] = [
  { id: 1, emoji: '📊', word: 'analyse', chinese: '分析', sentence: 'Researchers need to ___ the data carefully before drawing any conclusions.', hint: 'a', synonym: 'examine / study' },
  { id: 2, emoji: '📈', word: 'increase', chinese: '增加，增长', sentence: 'The number of tourists visiting the city continues to ___ every year.', hint: 'i', synonym: 'rise / grow' },
  { id: 3, emoji: '📉', word: 'decrease', chinese: '减少，下降', sentence: 'The cost of renewable energy has ___d significantly over the past decade.', hint: 'd', synonym: 'decline / reduce' },
  { id: 4, emoji: '🔍', word: 'investigate', chinese: '调查，研究', sentence: 'Scientists are trying to ___ the cause of the disease.', hint: 'i', synonym: 'examine / explore' },
  { id: 5, emoji: '💬', word: 'communicate', chinese: '交流，沟通', sentence: 'It is essential to ___ clearly with your colleagues.', hint: 'c', synonym: 'convey / express' },
  { id: 6, emoji: '🎯', word: 'achieve', chinese: '实现，达到', sentence: 'She worked hard to ___ her goal of becoming a doctor.', hint: 'a', synonym: 'attain / accomplish' },
  { id: 7, emoji: '🌍', word: 'affect', chinese: '影响', sentence: 'Climate change will ___ the lives of millions of people.', hint: 'a', synonym: 'influence / impact' },
  { id: 8, emoji: '🤝', word: 'contribute', chinese: '贡献，促成', sentence: 'Everyone should ___ to protecting the environment.', hint: 'c', synonym: 'donate / provide' },
  { id: 9, emoji: '🔧', word: 'maintain', chinese: '维持，保养', sentence: 'Regular exercise helps to ___ a healthy body weight.', hint: 'm', synonym: 'sustain / preserve' },
  { id: 10, emoji: '⚖️', word: 'evaluate', chinese: '评估，评价', sentence: 'Teachers regularly ___ students\' performance through tests and assignments.', hint: 'e', synonym: 'assess / judge' },
  { id: 11, emoji: '📋', word: 'implement', chinese: '实施，执行', sentence: 'The government plans to ___ new policies to reduce pollution.', hint: 'i', synonym: 'carry out / execute' },
  { id: 12, emoji: '🌱', word: 'develop', chinese: '发展，开发', sentence: 'The company plans to ___ new software for healthcare.', hint: 'd', synonym: 'create / evolve' },
  { id: 13, emoji: '🏗️', word: 'construct', chinese: '建造，构建', sentence: 'A new bridge is being ___d across the river to improve transport.', hint: 'c', synonym: 'build / assemble' },
  { id: 14, emoji: '🎨', word: 'design', chinese: '设计', sentence: 'Architects ___ buildings that are both functional and beautiful.', hint: 'd', synonym: 'plan / create' },
  { id: 15, emoji: '💡', word: 'suggest', chinese: '建议，提议', sentence: 'Experts ___ that people should exercise at least three times a week.', hint: 's', synonym: 'propose / recommend' },
  { id: 16, emoji: '🔄', word: 'replace', chinese: '取代，替换', sentence: 'Robots will ___ humans in some dangerous jobs.', hint: 'r', synonym: 'substitute / exchange' },
  { id: 17, emoji: '📚', word: 'require', chinese: '需要，要求', sentence: 'Most universities ___ a high level of English for admission.', hint: 'r', synonym: 'demand / necessitate' },
  { id: 18, emoji: '📦', word: 'contain', chinese: '包含，容纳', sentence: 'This bottle can ___ up to one litre of water.', hint: 'c', synonym: 'hold / include' },
  { id: 19, emoji: '🔬', word: 'examine', chinese: '检查，审视', sentence: 'Doctors ___ patients carefully before making a diagnosis.', hint: 'e', synonym: 'inspect / study' },
  { id: 20, emoji: '🌿', word: 'preserve', chinese: '保护，保存', sentence: 'We must ___ natural habitats for future generations.', hint: 'p', synonym: 'conserve / protect' },
  { id: 21, emoji: '💼', word: 'employ', chinese: '雇用，使用', sentence: 'The factory ___s over five hundred local workers.', hint: 'e', synonym: 'hire / utilise' },
  { id: 22, emoji: '📊', word: 'compare', chinese: '比较，对比', sentence: 'The graph allows us to ___ the data from two different years.', hint: 'c', synonym: 'contrast / evaluate' },
  { id: 23, emoji: '💪', word: 'overcome', chinese: '克服', sentence: 'With determination, you can ___ any difficulty.', hint: 'o', synonym: 'conquer / defeat' },
  { id: 24, emoji: '🧹', word: 'eliminate', chinese: '消除，淘汰', sentence: 'Regular exercise can help ___ stress and anxiety.', hint: 'e', synonym: 'remove / eradicate' },
  { id: 25, emoji: '📈', word: 'promote', chinese: '促进，推广', sentence: 'The campaign aims to ___ healthy eating habits among young people.', hint: 'p', synonym: 'encourage / advocate' },
  { id: 26, emoji: '🎓', word: 'acquire', chinese: '获得，习得', sentence: 'Children ___ language skills through interaction with others.', hint: 'a', synonym: 'obtain / gain' },
  { id: 27, emoji: '🔗', word: 'integrate', chinese: '整合，融入', sentence: 'It can be difficult for immigrants to ___ into a new culture.', hint: 'i', synonym: 'combine / unite' },
  { id: 28, emoji: '⚡', word: 'generate', chinese: '产生，发电', sentence: 'Solar panels ___ electricity from sunlight.', hint: 'g', synonym: 'produce / create' },
  { id: 29, emoji: '📝', word: 'establish', chinese: '建立，确立', sentence: 'The company was ___d in 1995 and has grown rapidly since.', hint: 'e', synonym: 'set up / found' },
  { id: 30, emoji: '🎯', word: 'concentrate', chinese: '集中（注意力）', sentence: 'I find it hard to ___ when there is background noise.', hint: 'c', synonym: 'focus / centre' },
];

// ==================== 核心形容词（雅思写作评分必备）====================

export const adjWords: AdjWord[] = [
  { id: 1, emoji: '🏔️', word: 'significant', chinese: '重大的，显著的', sentence: 'There has been a ___ increase in the number of online shoppers.', opposite: 'insignificant' },
  { id: 2, emoji: '🌟', word: 'essential', chinese: '必不可少的', sentence: 'A good education is ___ for a successful career.', opposite: 'non-essential' },
  { id: 3, emoji: '💰', word: 'affordable', chinese: '负担得起的', sentence: 'The government should provide ___ housing for young people.', opposite: 'expensive' },
  { id: 4, emoji: '🌿', word: 'sustainable', chinese: '可持续的', sentence: 'We need to find ___ ways to produce energy.', opposite: 'unsustainable' },
  { id: 5, emoji: '🎉', word: 'beneficial', chinese: '有益的', sentence: 'Regular reading is ___ to language development.', opposite: 'harmful' },
  { id: 6, emoji: '⚡', word: 'efficient', chinese: '高效的', sentence: 'Solar panels are a more ___ way to generate electricity.', opposite: 'inefficient' },
  { id: 7, emoji: '🌍', word: 'global', chinese: '全球的', sentence: 'Climate change is a ___ issue that requires international cooperation.' },
  { id: 8, emoji: '🎨', word: 'creative', chinese: '有创造力的', sentence: '___ thinking is highly valued in the modern workplace.' },
  { id: 9, emoji: '📈', word: 'dramatic', chinese: '巨大的，戏剧性的', sentence: 'There has been a ___ improvement in her test scores.' },
  { id: 10, emoji: '💪', word: 'durable', chinese: '耐用的，持久的', sentence: 'This backpack is made of ___ material that lasts for years.' },
  { id: 11, emoji: '🧘', word: 'flexible', chinese: '灵活的', sentence: 'The company offers ___ working hours for its employees.', opposite: 'rigid' },
  { id: 12, emoji: '🌈', word: 'various', chinese: '各种各样的', sentence: 'The museum has ___ exhibits from different historical periods.' },
  { id: 13, emoji: '👑', word: 'appropriate', chinese: '适当的，合适的', sentence: 'It is important to wear ___ clothing for a job interview.', opposite: 'inappropriate' },
  { id: 14, emoji: '🎪', word: 'diverse', chinese: '多样的，多元化的', sentence: 'London is a ___ city with people from many different cultures.' },
  { id: 15, emoji: '🏆', word: 'outstanding', chinese: '杰出的，出色的', sentence: 'She received an award for her ___ performance in the exam.' },
  { id: 16, emoji: '😟', word: 'anxious', chinese: '焦虑的', sentence: 'Many students feel ___ before taking an important exam.' },
  { id: 17, emoji: '🎯', word: 'precise', chinese: '精确的，准确的', sentence: 'The scientist made ___ measurements using specialised equipment.' },
  { id: 18, emoji: '🔒', word: 'secure', chinese: '安全的，稳固的', sentence: 'Make sure your passwords are ___ and difficult to guess.', opposite: 'insecure' },
  { id: 19, emoji: '🤔', word: 'curious', chinese: '好奇的', sentence: 'Children are naturally ___ about the world around them.' },
  { id: 20, emoji: '📊', word: 'economic', chinese: '经济的', sentence: 'The country is experiencing strong ___ growth this year.' },
  { id: 21, emoji: '🔬', word: 'potential', chinese: '潜在的，可能的', sentence: 'Wind energy has the ___ to supply a large portion of our electricity.' },
  { id: 22, emoji: '🏛️', word: 'contemporary', chinese: '当代的，现代的', sentence: 'The museum focuses on ___ art from the 21st century.' },
  { id: 23, emoji: '🧪', word: 'alternative', chinese: '替代的，另类的', sentence: 'We are looking for ___ sources of energy.' },
  { id: 24, emoji: '💯', word: 'adequate', chinese: '充足的，足够的', sentence: 'The water supply is barely ___ for the needs of the city.', opposite: 'inadequate' },
  { id: 25, emoji: '🎭', word: 'apparent', chinese: '明显的，显而易见的', sentence: 'The ___ cause of the accident was driver fatigue.' },
];

// ==================== 高频副词（连接词+程度副词）====================

export const advWords: VerbWord[] = [
  { id: 1, emoji: '⏳', word: 'gradually', chinese: '逐渐地', sentence: 'The weather ___ became warmer as spring arrived.', hint: 'g' },
  { id: 2, emoji: '⚡', word: 'rapidly', chinese: '迅速地', sentence: 'Technology is ___ changing the way we live and work.', hint: 'r' },
  { id: 3, emoji: '🔄', word: 'frequently', chinese: '频繁地', sentence: 'She ___ checks her email to make sure she doesn\'t miss anything.', hint: 'f' },
  { id: 4, emoji: '🔗', word: 'relatively', chinese: '相对地', sentence: 'The cost of living in this city is ___ low compared to the capital.', hint: 'r' },
  { id: 5, emoji: '🎵', word: 'constantly', chinese: '持续地，不断地', sentence: 'The internet is ___ evolving with new technologies.', hint: 'c' },
  { id: 6, emoji: '🎭', word: 'significantly', chinese: '显著地', sentence: 'Regular exercise can ___ improve your mental health.', hint: 's' },
  { id: 7, emoji: '🔮', word: 'approximately', chinese: '大约', sentence: 'The population of the city is ___ 5 million people.', hint: 'a' },
  { id: 8, emoji: '🌟', word: 'particularly', chinese: '尤其，特别地', sentence: 'I found the last chapter of the book ___ interesting.', hint: 'p' },
  { id: 9, emoji: '🌊', word: 'increasingly', chinese: '越来越，日益', sentence: 'Online shopping is becoming ___ popular among young people.', hint: 'i' },
  { id: 10, emoji: '💯', word: 'obviously', chinese: '显然地', sentence: 'She was ___ very nervous before her presentation.', hint: 'o' },
  { id: 11, emoji: '➕', word: 'furthermore', chinese: '此外，而且', sentence: 'The house is beautiful; ___, it is located in a very convenient area.', hint: 'f' },
  { id: 12, emoji: '🔀', word: 'nevertheless', chinese: '然而，不过', sentence: 'The weather was terrible; ___, we decided to continue our journey.', hint: 'n' },
  { id: 13, emoji: '🎯', word: 'precisely', chinese: '精确地', sentence: 'The experiment must be carried out ___ to obtain accurate results.', hint: 'p' },
  { id: 14, emoji: '📊', word: 'consequently', chinese: '因此，结果', sentence: 'He missed the deadline; ___, his application was rejected.', hint: 'c' },
  { id: 15, emoji: '💡', word: 'therefore', chinese: '因此，所以', sentence: 'The evidence is clear; ___, we must take immediate action.', hint: 't' },
];

// ==================== 同义替换词（写作口语提分必备）====================

export interface SynonymWord {
  id: number;
  emoji: string;
  basic: string;
  advanced: string;
  chinese: string;
  sentence: string;
  hint?: string;
}

export const synonymWords: SynonymWord[] = [
  { id: 1, emoji: '📝', basic: 'important', advanced: 'crucial / vital / essential', chinese: '重要的，关键的', sentence: 'It is ___ to arrive on time for the interview.', hint: 'c' },
  { id: 2, emoji: '🤔', basic: 'think', advanced: 'believe / argue / maintain', chinese: '认为，主张', sentence: 'Many experts ___ that education is the key to success.', hint: 'b' },
  { id: 3, emoji: '⚡', basic: 'cause', advanced: 'lead to / result in / contribute to', chinese: '导致，引起', sentence: 'Poor diet can ___ various health problems.' },
  { id: 4, emoji: '📈', basic: 'increase', advanced: 'surge / soar / grow significantly', chinese: '激增，大幅增长', sentence: 'The demand for electric cars has ___d in recent years.', hint: 's' },
  { id: 5, emoji: '📉', basic: 'decrease', advanced: 'decline / drop / plummet', chinese: '下降，暴跌', sentence: 'The number of applicants ___d sharply this year.', hint: 'd' },
  { id: 6, emoji: '🎯', basic: 'solve', advanced: 'address / tackle / resolve', chinese: '解决，处理', sentence: 'The government needs to ___ the issue of climate change urgently.', hint: 'a' },
  { id: 7, emoji: '🌿', basic: 'protect', advanced: 'preserve / conserve / safeguard', chinese: '保护，维护', sentence: 'We must ___ natural resources for future generations.', hint: 'p' },
  { id: 8, emoji: '💪', basic: 'improve', advanced: 'enhance / boost / strengthen', chinese: '提高，增强', sentence: 'Reading regularly can ___ your vocabulary and comprehension.', hint: 'e' },
  { id: 9, emoji: '🎓', basic: 'get', advanced: 'obtain / acquire / attain', chinese: '获得，取得', sentence: 'She managed to ___ a scholarship to study abroad.', hint: 'o' },
  { id: 10, emoji: '🤝', basic: 'help', advanced: 'assist / facilitate / aid', chinese: '帮助，促进', sentence: 'Technology can ___ the learning process in many ways.', hint: 'a' },
  { id: 11, emoji: '💼', basic: 'use', advanced: 'utilise / employ / apply', chinese: '利用，运用', sentence: 'Companies should ___ renewable energy sources more effectively.', hint: 'u' },
  { id: 12, emoji: '🔄', basic: 'change', advanced: 'transform / alter / modify', chinese: '改变，转变', sentence: 'The internet has ___d the way people communicate.', hint: 't' },
  { id: 13, emoji: '📋', basic: 'show', advanced: 'demonstrate / illustrate / indicate', chinese: '证明，说明', sentence: 'The graph ___s the increase in temperature over time.', hint: 'd' },
  { id: 14, emoji: '🔍', basic: 'look at', advanced: 'examine / analyse / explore', chinese: '考察，分析', sentence: 'The study aims to ___ the effects of social media on teenagers.', hint: 'e' },
  { id: 15, emoji: '👍', basic: 'good', advanced: 'positive / favourable / beneficial', chinese: '好的，积极的', sentence: 'The new policy has had a ___ impact on the economy.', hint: 'p' },
  { id: 16, emoji: '👎', basic: 'bad', advanced: 'negative / harmful / adverse', chinese: '坏的，不利的', sentence: 'Air pollution has a ___ effect on people\'s health.', hint: 'n' },
  { id: 17, emoji: '💰', basic: 'rich', advanced: 'wealthy / affluent / prosperous', chinese: '富裕的', sentence: 'The city has become increasingly ___ due to the tech industry.', hint: 'w' },
  { id: 18, emoji: '🎨', basic: 'different', advanced: 'distinct / diverse / various', chinese: '不同的，多样的', sentence: 'The country has a ___ range of cultural traditions.', hint: 'd' },
  { id: 19, emoji: '🏭', basic: 'make', advanced: 'produce / manufacture / generate', chinese: '生产，制造', sentence: 'The factory ___s over 10,000 cars each year.', hint: 'p' },
  { id: 20, emoji: '📊', basic: 'enough', advanced: 'sufficient / adequate / ample', chinese: '充足的，足够的', sentence: 'The evidence is not ___ to support this conclusion.', hint: 's' },
];
