// === IELTS Speaking 口语练习数据 ===

export interface Part1Question {
  id: number;
  topic: string;
  questions: string[];
}

export interface Part2Topic {
  id: number;
  title: string;
  description: string;
  prompts: string[];
  followUp?: string;
}

export interface Part3Question {
  id: number;
  category: string;
  questions: string[];
}

export interface SpeakingTest {
  id: string;
  title: string;
  part1: Part1Question[];
  part2: Part2Topic[];
  part3: Part3Question[];
}

export const speakingTests: SpeakingTest[] = [
  {
    id: 'speaking-test-1',
    title: '雅思口语模拟练习一',
    part1: [
      {
        id: 1,
        topic: '学习/工作 (Study/Work)',
        questions: [
          'Do you work or are you a student?',
          'What subject are you studying? / What is your job?',
          'Why did you choose to study that subject / do that job?',
          'Do you enjoy your studies/work? Why or why not?',
          'What are your future career plans?',
        ],
      },
      {
        id: 2,
        topic: '兴趣爱好 (Hobbies)',
        questions: [
          'What do you like to do in your free time?',
          'How long have you been doing this hobby?',
          'Do you prefer to spend free time alone or with others?',
          'Have you recently started any new hobbies?',
          'Do you think hobbies are important? Why?',
        ],
      },
      {
        id: 3,
        topic: '家乡 (Hometown)',
        questions: [
          'Where is your hometown?',
          'What is your hometown famous for?',
          'What do you like most about your hometown?',
          'Has your hometown changed much since you were a child?',
          'Would you like to live in your hometown in the future?',
        ],
      },
      {
        id: 4,
        topic: '旅行 (Travel)',
        questions: [
          'Do you like traveling? Why or why not?',
          'What is the best place you have ever visited?',
          'Do you prefer traveling alone or in a group?',
          'Where would you like to travel in the future?',
          'What do you usually do to prepare for a trip?',
        ],
      },
      {
        id: 5,
        topic: '食物 (Food)',
        questions: [
          'What kind of food do you like?',
          'Do you prefer eating at home or eating out?',
          'Can you cook? What dishes can you make?',
          'What is a traditional dish from your country?',
          'Has your taste in food changed as you have grown older?',
        ],
      },
    ],
    part2: [
      {
        id: 1,
        title: '描述一位你钦佩的人',
        description: 'Describe a person you admire.',
        prompts: [
          'Who this person is',
          'How you know them',
          'What they are like',
          'Why you admire them',
        ],
        followUp: 'Do you think it\'s important to have role models?',
      },
      {
        id: 2,
        title: '描述一个让你难忘的假期',
        description: 'Describe a memorable holiday or vacation you have had.',
        prompts: [
          'Where you went',
          'Who you went with',
          'What you did there',
          'Why it was memorable',
        ],
        followUp: 'What do you think makes a holiday enjoyable?',
      },
      {
        id: 3,
        title: '描述一本你喜欢的书',
        description: 'Describe a book that you have enjoyed reading.',
        prompts: [
          'What the book is called',
          'What it is about',
          'Why you decided to read it',
          'Why you enjoyed it',
        ],
        followUp: 'Do you prefer reading books or watching movies? Why?',
      },
      {
        id: 4,
        title: '描述你理想中的房子或公寓',
        description: 'Describe your ideal house or apartment.',
        prompts: [
          'Where it would be located',
          'What it would look like',
          'What special features it would have',
          'Why this is your ideal home',
        ],
        followUp: 'Is it better to rent or buy a home? Why?',
      },
      {
        id: 5,
        title: '描述一件对你意义重大的物品',
        description: 'Describe an object that is very important to you.',
        prompts: [
          'What the object is',
          'How you got it',
          'How long you have had it',
          'Why it is important to you',
        ],
        followUp: 'Do people today value material possessions too much?',
      },
      {
        id: 6,
        title: '描述你去过的一个美丽的地方',
        description: 'Describe a beautiful place you have visited.',
        prompts: [
          'Where it was',
          'When you went there',
          'What made it beautiful',
          'How you felt when you were there',
        ],
        followUp: 'Do you think natural or man-made beauty is more impressive?',
      },
      {
        id: 7,
        title: '描述一项你学会的技能',
        description: 'Describe a skill you learned that was difficult for you.',
        prompts: [
          'What the skill was',
          'How you learned it',
          'What challenges you faced',
          'How you felt after mastering it',
        ],
        followUp: 'What is the best age to learn new skills?',
      },
      {
        id: 8,
        title: '描述一部你看过的电影',
        description: 'Describe a film you have watched that impressed you.',
        prompts: [
          'What the film was',
          'What it was about',
          'Why you watched it',
          'Why it impressed you',
        ],
        followUp: 'Do you think films should be entertaining or educational?',
      },
    ],
    part3: [
      {
        id: 1,
        category: '教育与学习 (Education)',
        questions: [
          'What are the benefits of a university education?',
          'Do you think online education will replace traditional classrooms?',
          'How has education changed in your country over the past decade?',
          'What skills do you think schools should teach to prepare students for the future?',
          'Is it better to specialize in one subject or study a wide range of subjects?',
        ],
      },
      {
        id: 2,
        category: '科技与社会 (Technology & Society)',
        questions: [
          'How has technology changed the way people communicate?',
          'What are the disadvantages of social media?',
          'Do you think technology has made people more or less productive?',
          'What impact will artificial intelligence have on jobs?',
          'Should there be limits on children\'s use of technology?',
        ],
      },
      {
        id: 3,
        category: '环境与可持续发展 (Environment)',
        questions: [
          'What are the biggest environmental problems facing the world today?',
          'Should individuals or governments take more responsibility for protecting the environment?',
          'Do you think people in your country are environmentally conscious?',
          'What can businesses do to operate more sustainably?',
          'Will climate change affect where people choose to live in the future?',
        ],
      },
      {
        id: 4,
        category: '文化与传统 (Culture & Tradition)',
        questions: [
          'Why is it important to preserve cultural traditions?',
          'How has globalization affected local cultures?',
          'Do you think traditional festivals are still relevant today?',
          'What is the best way to learn about another culture?',
          'Should governments fund cultural events and museums?',
        ],
      },
      {
        id: 5,
        category: '城市化与生活 (Urbanization)',
        questions: [
          'What are the advantages and disadvantages of living in a big city?',
          'Why are more people choosing to live in cities?',
          'How can cities become more livable?',
          'Do you think the quality of life in rural areas is better than in cities?',
          'What problems does over-population in cities cause?',
        ],
      },
    ],
  },
  {
    id: 'speaking-test-2',
    title: '雅思口语模拟练习二',
    part1: [
      {
        id: 1,
        topic: '天气 (Weather)',
        questions: [
          'What kind of weather do you like best?',
          'What is the weather like in your hometown?',
          'Does the weather affect your mood?',
          'What do you like to do on rainy days?',
          'Do you think weather is changing due to climate change?',
        ],
      },
      {
        id: 2,
        topic: '购物 (Shopping)',
        questions: [
          'Do you enjoy shopping? Why or why not?',
          'Do you prefer shopping online or in stores?',
          'What kind of things do you usually buy?',
          'Do you think people spend too much money shopping?',
          'Have your shopping habits changed over time?',
        ],
      },
    ],
    part2: [
      {
        id: 1,
        title: '描述一次有意义的旅行',
        description: 'Describe a journey that was meaningful to you.',
        prompts: [
          'Where you went',
          'How you traveled',
          'What happened during the journey',
          'Why it was meaningful',
        ],
      },
      {
        id: 2,
        title: '描述一个帮助过你的人',
        description: 'Describe someone who helped you in an important way.',
        prompts: [
          'Who this person was',
          'How they helped you',
          'Why their help was important',
          'How you felt about it',
        ],
      },
    ],
    part3: [
      {
        id: 1,
        category: '全球化 (Globalization)',
        questions: [
          'What are the benefits of globalization?',
          'What are the drawbacks of cultural globalization?',
          'Do you think English will become the only global language?',
        ],
      },
    ],
  },
];
