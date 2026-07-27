// === IELTS Writing 写作练习数据 ===

export interface ChartData {
  type: 'bar' | 'line' | 'pie' | 'table' | 'process';
  title: string;
  data?: Record<string, number | string>[];
  description: string;
}

export interface WritingTask1 {
  id: string;
  title: string;
  question: string;
  type?: 'bar' | 'line' | 'pie' | 'table' | 'process';
  chart: ChartData;
  wordLimit: number;
  timeMinutes: number;
  tips?: string[];
}

export interface WritingTask2 {
  id: string;
  title: string;
  topic: string;
  question: string;
  type: 'opinion' | 'discussion' | 'problem_solution' | 'advantages_disadvantages' | 'direct_question';
  wordLimit: number;
  timeMinutes: number;
  tips?: string[];
  structure?: string[];
}

export interface WritingTest {
  id: string;
  title: string;
  task1: WritingTask1;
  task2: WritingTask2;
  totalTimeMinutes: number;
}

export const writingTests: WritingTest[] = [
  {
    id: 'writing-test-1',
    title: '雅思写作模拟测试一',
    totalTimeMinutes: 60,
    task1: {
      id: 't1-1',
      title: 'Task 1: 图表描述',
      question: `You should spend about 20 minutes on this task.

The chart below shows the number of international students studying in different countries from 2015 to 2020.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.`,
      wordLimit: 150,
      timeMinutes: 20,
      chart: {
        type: 'bar',
        title: 'International Students by Country (2015-2020)',
        description: '柱状图展示了2015年至2020年间在四个主要国家（美国、英国、澳大利亚、加拿大）的国际学生数量变化。',
        data: [
          { year: '2015', USA: 974926, UK: 496690, Australia: 294074, Canada: 253531 },
          { year: '2016', USA: 1000086, UK: 501045, Australia: 319740, Canada: 267780 },
          { year: '2017', USA: 1022115, UK: 509620, Australia: 335418, Canada: 281145 },
          { year: '2018', USA: 1042514, UK: 518185, Australia: 348483, Canada: 295540 },
          { year: '2019', USA: 1061890, UK: 526580, Australia: 358672, Canada: 306615 },
          { year: '2020', USA: 914095, UK: 471215, Australia: 318366, Canada: 320180 },
        ],
      },
      tips: [
        '先分析整体趋势，再描述具体数据',
        '注意比较不同国家之间的差异',
        '使用恰当的图表描述词汇（increase, decrease, fluctuate, peak等）',
        '不要加入个人观点，只需客观描述数据',
        '注意句型多样化',
      ],
    },
    task2: {
      id: 't2-1',
      title: 'Task 2: 议论文',
      type: 'discussion',
      topic: '教育 (Education)',
      question: `Some people believe that university education should be free for all students, while others think that students should pay for their own education.

Discuss both these views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
      wordLimit: 250,
      timeMinutes: 40,
      tips: [
        '明确表达自己的观点',
        '两方观点都要讨论，做到平衡',
        '每个段落有一个中心论点',
        '使用具体例子支持论点',
        '注意连接词的使用，使文章连贯',
      ],
      structure: [
        '引言段: 重述题目 + 表明自己的立场',
        '主体段1: 讨论第一种观点（免费大学教育的论据）',
        '主体段2: 讨论第二种观点（学生应自费的论据）',
        '结论段: 总结并重申自己的观点',
      ],
    },
  },
  {
    id: 'writing-test-2',
    title: '雅思写作模拟测试二',
    totalTimeMinutes: 60,
    task1: {
      id: 't1-2',
      title: 'Task 1: 图表描述',
      question: `You should spend about 20 minutes on this task.

The table below shows the percentage of households with access to the internet in five different countries from 2010 to 2020.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.`,
      wordLimit: 150,
      timeMinutes: 20,
      chart: {
        type: 'table',
        title: 'Household Internet Access by Country (2010-2020)',
        description: '表格展示了五个国家在2010、2015和2020年的家庭互联网接入率百分比。',
        data: [
          { year: '2010', 'South Korea': '81%', 'Japan': '71%', 'Germany': '68%', 'China': '32%', 'India': '9%' },
          { year: '2015', 'South Korea': '88%', 'Japan': '79%', 'Germany': '76%', 'China': '52%', 'India': '18%' },
          { year: '2020', 'South Korea': '95%', 'Japan': '86%', 'Germany': '85%', 'China': '73%', 'India': '41%' },
        ],
      },
      tips: [
        '注意不同国家之间的差距变化',
        '描述增长趋势时注意用量化数据',
        '可以按国家分组或按年份分组描述',
      ],
    },
    task2: {
      id: 't2-2',
      title: 'Task 2: 议论文',
      type: 'opinion',
      topic: '科技 (Technology)',
      question: `Some people think that the increasing use of technology in the workplace has made employees less productive. Others believe that it has greatly improved efficiency.

To what extent do you agree or disagree with the statement that technology improves workplace productivity?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
      wordLimit: 250,
      timeMinutes: 40,
      tips: [
        '明确表明同意或不同意的程度',
        '用具体例子支持论点',
        '可以考虑反方观点并回应',
      ],
    },
  },
  {
    id: 'writing-test-3',
    title: '雅思写作模拟测试三',
    totalTimeMinutes: 60,
    task1: {
      id: 't1-3',
      title: 'Task 1: 流程图描述',
      question: `You should spend about 20 minutes on this task.

The diagram below shows the process of recycling plastic bottles.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.`,
      wordLimit: 150,
      timeMinutes: 20,
      chart: {
        type: 'process',
        title: 'Plastic Bottle Recycling Process',
        description: '流程图展示塑料瓶回收再利用的整个过程，从收集到最终产品。步骤包括：收集→分类→清洗→粉碎→熔化→制成颗粒→制造新产品。',
        data: [
          { step: 'Step 1', process: 'Collection of plastic bottles' },
          { step: 'Step 2', process: 'Sorting by material type' },
          { step: 'Step 3', process: 'Cleaning and removing labels' },
          { step: 'Step 4', process: 'Shredding into small pieces' },
          { step: 'Step 5', process: 'Melting at high temperature' },
          { step: 'Step 6', process: 'Forming into plastic pellets' },
          { step: 'Step 7', process: 'Manufacturing new products' },
        ],
      },
      tips: [
        '流程图的描述要用被动语态',
        '使用顺序连接词（first, then, next, after that, finally）',
        '描述每个步骤的目的而非机械重复',
      ],
    },
    task2: {
      id: 't2-3',
      title: 'Task 2: 议论文',
      type: 'advantages_disadvantages',
      topic: '环境保护 (Environment)',
      question: `More and more people are choosing to live in cities rather than in rural areas. This trend has both positive and negative effects on the environment.

What are the advantages and disadvantages of urbanization on the environment?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
      wordLimit: 250,
      timeMinutes: 40,
      tips: [
        '优缺点都要讨论',
        '用具体数据或研究支持论点',
        '可以给出自己的判断或建议',
      ],
    },
  },
];

export function getWritingTips(): string[] {
  return [
    '合理安排时间：Task 1 不超过20分钟，Task 2 不超过40分钟',
    'Task 1 不需要结论段，只需总结主要特征',
    'Task 2 要有明确的结构：引言→主体→结论',
    '作文评分标准：任务完成度、连贯与衔接、词汇资源、语法范围与准确性',
    '使用正式、学术化的语言风格',
    '不要使用缩写（don\'t → do not）',
    '注意字数要求：Task 1 ≥150词，Task 2 ≥250词',
    '留出2-3分钟检查拼写和语法错误',
    'Task 2 的分数权重是 Task 1 的两倍',
    '多做练习，积累高频话题的词汇和表达',
  ];
}
