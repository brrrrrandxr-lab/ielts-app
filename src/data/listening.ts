// === IELTS Listening 听力练习数据（所有Section配有完整原文）====

export interface Question {
  id: number;
  type: 'choice' | 'fill' | 'match' | 'map';
  question: string;
  options?: string[];
  answer: string;
  transcript: string;  // 必须有原文，TTS靠这个朗读
}

export interface Section {
  id: number;
  title: string;
  context: string;
  questions: Question[];
}

export interface ListeningTest {
  id: string;
  title: string;
  type: string;
  sections: Section[];
  totalQuestions: number;
}

export const listeningTests: ListeningTest[] = [
  // ===== 测试一：租房+旅游+学术讨论+讲座 =====
  {
    id: 'listening-test-1',
    title: '雅思听力模拟测试一（经典场景）',
    type: '模拟测试',
    sections: [
      {
        id: 1,
        title: '租房咨询',
        context: '你将听到一段关于租房的电话对话。回答第1-10题。',
        questions: [
          {
            id: 1, type: 'fill',
            question: '租客姓名: ________',
            answer: 'Sarah Johnson',
            transcript: 'Hello, my name is Sarah Johnson. I\'m calling about the apartment you advertised.',
          },
          {
            id: 2, type: 'fill',
            question: '联系电话: ________',
            answer: '07788 654321',
            transcript: 'You can reach me at 07788 654321. That\'s my mobile number.',
          },
          {
            id: 3, type: 'choice',
            question: '租客想要的房型是什么？',
            options: ['A. 一室一厅', 'B. 两室一厅', 'C. 单间公寓', 'D. 合租房'],
            answer: 'B',
            transcript: 'I\'m looking for a two-bedroom apartment, preferably with a separate kitchen and living room.',
          },
          {
            id: 4, type: 'choice',
            question: '租客的预算范围是多少（每月）？',
            options: ['A. £600-£800', 'B. £800-£1000', 'C. £1000-£1200', 'D. £1200-£1500'],
            answer: 'B',
            transcript: 'My budget is around 800 to 1000 pounds per month, including bills if possible.',
          },
          {
            id: 5, type: 'fill',
            question: '期望入住日期: ________',
            answer: '15th March',
            transcript: 'I\'d like to move in on the 15th of March, so ideally the tenancy would start from that date.',
          },
          {
            id: 6, type: 'choice',
            question: '租客更偏好哪个区域？',
            options: ['A. 市中心', 'B. 郊区', 'C. 大学附近', 'D. 商业区'],
            answer: 'C',
            transcript: 'Preferably near the university campus, because I\'m a postgraduate student there.',
          },
          {
            id: 7, type: 'fill',
            question: '是否需要带家具: ________',
            answer: 'furnished',
            transcript: 'I need it to be fully furnished as I don\'t have any furniture of my own.',
          },
          {
            id: 8, type: 'choice',
            question: '租客是否养宠物？',
            options: ['A. 养猫', 'B. 养狗', 'C. 养鱼', 'D. 不养宠物'],
            answer: 'D',
            transcript: 'No, I don\'t have any pets, so that shouldn\'t be a problem for most landlords.',
          },
          {
            id: 9, type: 'fill',
            question: '预约看房时间: ________ AM',
            answer: '10:30',
            transcript: 'Let\'s schedule a viewing at 10:30 on Friday morning. Does that suit you?',
          },
          {
            id: 10, type: 'fill',
            question: '中介姓名: ________',
            answer: 'Mike Thompson',
            transcript: 'I\'m Mike Thompson from ABC Estate Agents. I\'ll meet you at the property on Friday.',
          },
        ],
      },
      {
        id: 2,
        title: '旅游景点介绍',
        context: '你将听到一段关于旅游景点的广播介绍。回答第11-20题。',
        questions: [
          {
            id: 11, type: 'choice',
            question: '这个旅游景点叫什么名字？',
            options: ['A. Green Valley', 'B. Sunny Beach', 'C. Mountain Peak', 'D. Lake District'],
            answer: 'A',
            transcript: 'Welcome to Green Valley Nature Park, one of the most popular tourist destinations in the region.',
          },
          {
            id: 12, type: 'fill',
            question: '开放时间: 上午9:00 — 下午________',
            answer: '6:00',
            transcript: 'The park is open daily from 9 am to 6 pm during the summer season.',
          },
          {
            id: 13, type: 'choice',
            question: '成人门票价格是多少？',
            options: ['A. £8', 'B. £10', 'C. £12', 'D. £15'],
            answer: 'C',
            transcript: 'Adult tickets cost £12, while children under 12 get in for half price.',
          },
          {
            id: 14, type: 'fill',
            question: '家庭套票（2名成人+2名儿童）价格: £________',
            answer: '35',
            transcript: 'A family ticket for two adults and two children is available for just £35.',
          },
          {
            id: 15, type: 'choice',
            question: '以下哪个活动是新增的？',
            options: ['A. 骑马', 'B. 划船', 'C. 攀岩', 'D. 自行车骑行'],
            answer: 'B',
            transcript: 'This year we are excited to introduce a new boating activity on the lake. Boat rentals are available from 10 am.',
          },
          {
            id: 16, type: 'fill',
            question: '建议游客携带的物品: 防晒霜、帽子、________',
            answer: 'water',
            transcript: 'Visitors are advised to bring sunscreen, a hat and plenty of water, especially during hot weather.',
          },
          {
            id: 17, type: 'choice',
            question: '园区内的餐厅提供什么类型的食物？',
            options: ['A. 意大利菜', 'B. 中餐', 'C. 本地特色菜', 'D. 快餐'],
            answer: 'C',
            transcript: 'Our restaurant serves a variety of local specialities, using ingredients sourced from nearby farms.',
          },
          {
            id: 18, type: 'fill',
            question: '纪念品商店位于园区的________侧',
            answer: 'north',
            transcript: 'The souvenir shop is located on the north side of the park, next to the main car park.',
          },
          {
            id: 19, type: 'choice',
            question: '以下哪种交通方式可以到达景点？',
            options: ['A. 火车', 'B. 公交车', 'C. 地铁', 'D. 出租车'],
            answer: 'B',
            transcript: 'The number 27 bus runs from the city centre directly to the park entrance every 20 minutes.',
          },
          {
            id: 20, type: 'fill',
            question: '旺季为每年________月至8月',
            answer: 'June',
            transcript: 'The peak season runs from June to August, so we recommend booking tickets in advance during this period.',
          },
        ],
      },
      {
        id: 3,
        title: '学术讨论：可再生能源研究',
        context: '你将听到两名学生和教授讨论研究课题。回答第21-30题。',
        questions: [
          {
            id: 21, type: 'choice',
            question: '学生的研究课题是关于什么？',
            options: ['A. 气候变化', 'B. 城市化发展', 'C. 可再生能源', 'D. 海洋生物'],
            answer: 'C',
            transcript: 'Professor: So, what\'s your research topic this semester? Student: I\'m focusing on renewable energy adoption in rural communities.',
          },
          {
            id: 22, type: 'fill',
            question: '研究方法将采用________和问卷调查',
            answer: 'interviews',
            transcript: 'I plan to use a combination of interviews and questionnaires to collect data from households.',
          },
          {
            id: 23, type: 'choice',
            question: '教授建议重点关注哪方面？',
            options: ['A. 数据收集', 'B. 成本分析', 'C. 政策影响', 'D. 社会接受度'],
            answer: 'D',
            transcript: 'Professor: I suggest you focus particularly on social acceptance, as this is often the biggest barrier to adoption.',
          },
          {
            id: 24, type: 'fill',
            question: '提交初稿的截止日期: ________',
            answer: '28th April',
            transcript: 'Student: When is the first draft due? Professor: You need to submit it by the 28th of April.',
          },
          {
            id: 25, type: 'choice',
            question: '以下哪个文献被推荐阅读？',
            options: [
              'A. Smith (2019) Renewable Energy Today',
              'B. Brown (2020) Future of Solar Power',
              'C. Johnson (2018) Green Energy Revolution',
              'D. Davis (2021) Sustainable Development',
            ],
            answer: 'A',
            transcript: 'I recommend reading Smith\'s 2019 paper "Renewable Energy Today" - it provides an excellent overview of current trends.',
          },
          {
            id: 26, type: 'fill',
            question: '研究对象数量: ________人',
            answer: '50',
            transcript: 'I\'m planning to recruit around 50 participants from three different villages in the region.',
          },
          {
            id: 27, type: 'choice',
            question: '学生将在哪个时间段进行数据收集？',
            options: ['A. 第1-2周', 'B. 第3-5周', 'C. 第6-8周', 'D. 第9-10周'],
            answer: 'C',
            transcript: 'Data collection will take place during weeks 6 to 8, after I\'ve completed the literature review.',
          },
          {
            id: 28, type: 'fill',
            question: '数据分析将使用________软件',
            answer: 'SPSS',
            transcript: 'Professor: What software do you plan to use for analysis? Student: I\'ll use SPSS for the statistical analysis.',
          },
          {
            id: 29, type: 'choice',
            question: '教授对学生目前的研究计划评价如何？',
            options: ['A. 非常满意', 'B. 基本满意', 'C. 需要改进', 'D. 不达预期'],
            answer: 'B',
            transcript: 'Professor: Overall your plan is quite good. I\'m broadly satisfied, though you may need to refine your methodology section.',
          },
          {
            id: 30, type: 'fill',
            question: '下次会议时间: 下周三下午________点',
            answer: '2',
            transcript: 'Professor: Let\'s meet again next Wednesday at 2 pm to discuss your progress. Does that work for you? Student: Perfect, see you then.',
          },
        ],
      },
      {
        id: 4,
        title: '学术讲座：印度河流域古文明',
        context: '你将听到一段关于古代文明的学术讲座。回答第31-40题。',
        questions: [
          {
            id: 31, type: 'fill',
            question: '讲座讨论的古代文明位于________河流域',
            answer: 'Indus',
            transcript: 'Today we are going to explore the ancient Indus Valley civilisation, one of the oldest urban civilisations in the world.',
          },
          {
            id: 32, type: 'choice',
            question: '该文明大约存在于什么时期？',
            options: ['A. 公元前5000-3000年', 'B. 公元前3300-1300年', 'C. 公元前2000-1000年', 'D. 公元前1500-500年'],
            answer: 'B',
            transcript: 'The Indus Valley civilisation flourished between approximately 3300 and 1300 BCE, making it contemporary with ancient Egypt and Mesopotamia.',
          },
          {
            id: 33, type: 'choice',
            question: '该文明的主要城市有多少个？',
            options: ['A. 2个', 'B. 3个', 'C. 5个', 'D. 7个'],
            answer: 'C',
            transcript: 'Archaeologists have identified five major urban centres, including Harappa and Mohenjo-Daro, which were remarkably well-planned.',
          },
          {
            id: 34, type: 'fill',
            question: '最大的城市人口约为________人',
            answer: '40,000',
            transcript: 'The largest city, Mohenjo-Daro, is estimated to have had a population of around 40,000 people at its peak.',
          },
          {
            id: 35, type: 'choice',
            question: '该文明的城市规划特点是什么？',
            options: ['A. 环形布局', 'B. 网格状规划', 'C. 依山而建', 'D. 沿河分布'],
            answer: 'B',
            transcript: 'What is most striking is the grid-like layout of these cities, with streets running at right angles to each other.',
          },
          {
            id: 36, type: 'fill',
            question: '主要建筑材料: ________',
            answer: 'brick',
            transcript: 'The buildings were constructed primarily from fired brick, which was a significant technological achievement for the time.',
          },
          {
            id: 37, type: 'choice',
            question: '该文明使用哪种文字系统？',
            options: ['A. 楔形文字', 'B. 象形文字', 'C. 尚未破译的文字', 'D. 字母文字'],
            answer: 'C',
            transcript: 'The Indus script, found on numerous seals and tablets, has not yet been deciphered by modern scholars.',
          },
          {
            id: 38, type: 'fill',
            question: '主要经济来源: 农业和________',
            answer: 'trade',
            transcript: 'The economy was based largely on agriculture and trade, with evidence of extensive trading networks reaching as far as Mesopotamia.',
          },
          {
            id: 39, type: 'choice',
            question: '该文明衰落的最可能原因是什么？',
            options: ['A. 外族入侵', 'B. 气候变化', 'C. 疫病流行', 'D. 内部叛乱'],
            answer: 'B',
            transcript: 'Most scholars now believe that climate change, specifically a shift in monsoon patterns leading to prolonged drought, was the primary cause of decline.',
          },
          {
            id: 40, type: 'fill',
            question: '考古学家在该遗址发现了大量________印章',
            answer: 'seal',
            transcript: 'Excavations have uncovered thousands of soapstone seals, carved with animal motifs and the Indus script.',
          },
        ],
      },
    ],
    totalQuestions: 40,
  },

  // ===== 测试二：图书馆+环保活动 =====
  {
    id: 'listening-test-2',
    title: '雅思听力模拟测试二（图书馆+环保）',
    type: '模拟测试',
    sections: [
      {
        id: 1,
        title: '图书馆注册',
        context: '你将听到一段关于图书馆注册的对话。回答第1-10题。',
        questions: [
          {
            id: 1, type: 'fill',
            question: '申请者姓名: ________',
            answer: 'David Chen',
            transcript: 'Librarian: Good morning. Can I take your name, please? David: Yes, it\'s David Chen.',
          },
          {
            id: 2, type: 'fill',
            question: '住址: 25 ________ Road',
            answer: 'Oakland',
            transcript: 'David: My address is 25 Oakland Road, London. Librarian: Could you spell that for me? David: O-A-K-L-A-N-D.',
          },
          {
            id: 3, type: 'fill',
            question: '邮编: ________',
            answer: 'SW12 4HY',
            transcript: 'Librarian: And what\'s your postcode? David: It\'s SW12 4HY.',
          },
          {
            id: 4, type: 'choice',
            question: '申请的是哪种借阅卡？',
            options: ['A. 学生卡', 'B. 普通借阅卡', 'C. 高级借阅卡', 'D. 电子借阅卡'],
            answer: 'B',
            transcript: 'Librarian: What type of membership are you looking for? David: Just a standard borrowing membership, please.',
          },
          {
            id: 5, type: 'fill',
            question: '联系电话: ________',
            answer: '020 7946 0832',
            transcript: 'Librarian: And a contact number? David: My home number is 020 7946 0832.',
          },
          {
            id: 6, type: 'choice',
            question: '申请者希望收到哪种通知？',
            options: ['A. 短信', 'B. 邮件', 'C. 信件', 'D. 电话'],
            answer: 'B',
            transcript: 'Librarian: How would you like to receive notifications about reserved books? David: Email would be best, I check it daily.',
          },
          {
            id: 7, type: 'fill',
            question: '最多可借阅 ________ 本书',
            answer: '8',
            transcript: 'Librarian: With a standard membership you can borrow up to 8 items at any one time.',
          },
          {
            id: 8, type: 'choice',
            question: '借阅期限为多长时间？',
            options: ['A. 2周', 'B. 3周', 'C. 4周', 'D. 6周'],
            answer: 'B',
            transcript: 'David: How long can I keep the books? Librarian: The loan period is 3 weeks for most items.',
          },
          {
            id: 9, type: 'fill',
            question: '逾期罚金: 每天________便士',
            answer: '20',
            transcript: 'Librarian: Overdue fines are 20 pence per day for books. You can renew online if you need more time.',
          },
          {
            id: 10, type: 'fill',
            question: '图书馆开门时间: 周一至周五上午9:00 — 下午________',
            answer: '8:30',
            transcript: 'Librarian: We\'re open from 9 am to 8:30 pm Monday to Friday. On weekends we close earlier at 5 pm.',
          },
        ],
      },
      {
        id: 2,
        title: '社区环保活动',
        context: '你将听到关于社区环保活动的介绍。回答第11-20题。',
        questions: [
          {
            id: 11, type: 'fill',
            question: '活动名称: Clean ________ Campaign',
            answer: 'River',
            transcript: 'Good morning everyone. I\'m here to tell you about our upcoming Clean River Campaign.',
          },
          {
            id: 12, type: 'choice',
            question: '活动在哪一天举行？',
            options: ['A. 6月5日', 'B. 6月12日', 'C. 6月19日', 'D. 6月26日'],
            answer: 'C',
            transcript: 'The event will take place on Saturday the 19th of June, starting at 9 o\'clock in the morning.',
          },
          {
            id: 13, type: 'fill',
            question: '集合地点: 社区________门口',
            answer: 'hall',
            transcript: 'Volunteers should gather at the community hall on Green Street, where we will divide into groups.',
          },
          {
            id: 14, type: 'choice',
            question: '活动将从几点开始？',
            options: ['A. 8:00 AM', 'B. 9:00 AM', 'C. 10:00 AM', 'D. 11:00 AM'],
            answer: 'B',
            transcript: 'We will begin at 9 am sharp with a brief safety talk, so please arrive a few minutes early.',
          },
          {
            id: 15, type: 'fill',
            question: '参加者需要自带: 手套和________',
            answer: 'bin bags',
            transcript: 'Please bring your own gloves and bin bags. We will provide litter pickers and high-visibility vests.',
          },
          {
            id: 16, type: 'choice',
            question: '主办方将提供什么？',
            options: ['A. 午餐', 'B. T恤', 'C. 饮料', 'D. 防晒霜'],
            answer: 'A',
            transcript: 'A free lunch will be provided for all volunteers at midday. Vegetarian options are available.',
          },
          {
            id: 17, type: 'fill',
            question: '志愿者需要在________登记',
            answer: 'online',
            transcript: 'If you\'d like to take part, please register online through our website by the 15th of June.',
          },
          {
            id: 18, type: 'choice',
            question: '活动预计需要多少名志愿者？',
            options: ['A. 20-30', 'B. 30-40', 'C. 40-50', 'D. 50-60'],
            answer: 'C',
            transcript: 'We are hoping to attract between 40 and 50 volunteers to cover the five-kilometre stretch of the river.',
          },
          {
            id: 19, type: 'fill',
            question: '去年活动收集了________公斤垃圾',
            answer: '120',
            transcript: 'Last year we collected 120 kilograms of waste from the riverbank. This year, our target is 150 kilograms.',
          },
          {
            id: 20, type: 'fill',
            question: '本次活动赞助商: ________公司',
            answer: 'Green Earth',
            transcript: 'The campaign is proudly sponsored by Green Earth Environmental, a local company committed to sustainability.',
          },
        ],
      },
    ],
    totalQuestions: 20,
  },

  // ===== 测试三：新增！雅思真题风格——校园场景+博物馆介绍+动物研究 =====
  {
    id: 'listening-test-3',
    title: '雅思听力真题模拟三（校园+博物馆+动物）',
    type: '真题模拟',
    sections: [
      {
        id: 1,
        title: '校园活动咨询',
        context: '你将听到一名学生咨询校园社团活动信息。回答第1-10题。',
        questions: [
          {
            id: 1, type: 'fill',
            question: '学生姓名: ________',
            answer: 'Emily Watson',
            transcript: 'Student: Hi there. My name is Emily Watson. I\'m a new student here and I\'m looking for information about clubs.',
          },
          {
            id: 2, type: 'fill',
            question: '学生编号: ________',
            answer: 'S20245678',
            transcript: 'Staff: Could I have your student ID please? Emily: Yes, it\'s S20245678.',
          },
          {
            id: 3, type: 'fill',
            question: '专业: ________',
            answer: 'Biology',
            transcript: 'Staff: What are you studying? Emily: I\'m studying Biology. I\'m in my first year.',
          },
          {
            id: 4, type: 'choice',
            question: '学生对哪个类型的社团最感兴趣？',
            options: ['A. 运动类', 'B. 音乐类', 'C. 摄影类', 'D. 志愿者类'],
            answer: 'D',
            transcript: 'Staff: What kind of clubs are you interested in? Emily: I\'d really like to join something that involves volunteering and helping the community.',
          },
          {
            id: 5, type: 'fill',
            question: '社团集市将在下周________举行',
            answer: 'Wednesday',
            transcript: 'Staff: There\'s a clubs fair happening next Wednesday in the Student Union building. You can meet all the club representatives there.',
          },
          {
            id: 6, type: 'fill',
            question: '地点: 学生会大楼________层',
            answer: '2',
            transcript: 'Emily: Which floor is it on? Staff: It\'s on the second floor, in the main hall. It runs from 10 am to 4 pm.',
          },
          {
            id: 7, type: 'choice',
            question: '以下哪个是周四的活动？',
            options: ['A. 瑜伽课', 'B. 摄影展', 'C. 新生欢迎会', 'D. 辩论赛'],
            answer: 'C',
            transcript: 'Staff: There\'s also a welcome party for new students on Thursday evening. I recommend attending - it\'s a great way to meet people.',
          },
          {
            id: 8, type: 'fill',
            question: '环保社团活动时间: 每________下午',
            answer: 'Tuesday',
            transcript: 'Emily: When does the environmental club meet? Staff: Every Tuesday afternoon from 2 to 4 pm in room 12B.',
          },
          {
            id: 9, type: 'choice',
            question: '参加环保社团需要什么条件？',
            options: ['A. 自带工具', 'B. 缴纳会费', 'C. 提前注册', 'D. 无需条件'],
            answer: 'C',
            transcript: 'Staff: You do need to register in advance as places are limited. There\'s a sign-up form online.',
          },
          {
            id: 10, type: 'fill',
            question: '社团联络邮箱: ________@university.ac.uk',
            answer: 'societies',
            transcript: 'If you have any other questions, you can email the clubs coordinator at societies@university.ac.uk.',
          },
        ],
      },
      {
        id: 2,
        title: '博物馆展览介绍',
        context: '你将听到一段关于博物馆展览的广播介绍。回答第11-20题。',
        questions: [
          {
            id: 11, type: 'fill',
            question: '博物馆名称: ________ Museum',
            answer: 'City History',
            transcript: 'Welcome to the City History Museum. We are delighted to have you here for our special exhibition.',
          },
          {
            id: 12, type: 'choice',
            question: '本次特展的主题是什么？',
            options: ['A. 古埃及文明', 'B. 工业革命', 'C. 海洋探索', 'D. 维多利亚时代'],
            answer: 'B',
            transcript: 'Our current special exhibition explores the Industrial Revolution and how it transformed this city.',
          },
          {
            id: 13, type: 'fill',
            question: '特展将持续到11月________日',
            answer: '30',
            transcript: 'The exhibition runs until November the 30th, so you still have plenty of time to visit.',
          },
          {
            id: 14, type: 'choice',
            question: '博物馆周一开放吗？',
            options: ['A. 开放', 'B. 仅上午开放', 'C. 闭馆', 'D. 仅对团体开放'],
            answer: 'C',
            transcript: 'Please note that the museum is closed on Mondays. We are open Tuesday to Sunday from 10 am to 5 pm.',
          },
          {
            id: 15, type: 'fill',
            question: '周五开放时间延长至下午________点',
            answer: '8',
            transcript: 'On Fridays we have extended opening hours until 8 pm. This is our most popular time for visitors.',
          },
          {
            id: 16, type: 'choice',
            question: '语音导览提供几种语言？',
            options: ['A. 2种', 'B. 3种', 'C. 4种', 'D. 5种'],
            answer: 'D',
            transcript: 'Audio guides are available in five languages: English, Chinese, French, German and Spanish.',
          },
          {
            id: 17, type: 'fill',
            question: '语音导览租赁费用: £________',
            answer: '3.50',
            transcript: 'You can rent an audio guide device for just £3.50 from the reception desk.',
          },
          {
            id: 18, type: 'choice',
            question: '博物馆咖啡厅提供什么特色？',
            options: ['A. 免费WiFi', 'B. 现场音乐', 'C. 亲子活动', 'D. 本地食材'],
            answer: 'D',
            transcript: 'Our café uses locally sourced ingredients in all of its dishes. We also offer a range of homemade cakes.',
          },
          {
            id: 19, type: 'fill',
            question: '博物馆商店位于________层',
            answer: 'ground',
            transcript: 'Don\'t forget to visit the museum shop on the ground floor, which sells a range of books and souvenirs.',
          },
          {
            id: 20, type: 'choice',
            question: '博物馆会员年费是多少？',
            options: ['A. £25', 'B. £30', 'C. £35', 'D. £45'],
            answer: 'B',
            transcript: 'An annual membership costs £30 and gives you unlimited free entry to all exhibitions throughout the year.',
          },
        ],
      },
    ],
    totalQuestions: 20,
  },

  // ===== 测试四：新增！雅思听力真题风格——医疗咨询+动物保护研究 =====
  {
    id: 'listening-test-4',
    title: '雅思听力真题模拟四（医疗+动物）',
    type: '真题模拟',
    sections: [
      {
        id: 1,
        title: '医院预约',
        context: '你将听到一段患者预约医生的电话对话。回答第1-10题。',
        questions: [
          {
            id: 1, type: 'fill',
            question: '患者姓名: ________',
            answer: 'James Brown',
            transcript: 'Receptionist: Good morning, Greenfield Medical Centre. How can I help you? Patient: My name is James Brown and I\'d like to make an appointment.',
          },
          {
            id: 2, type: 'fill',
            question: '出生日期: 14 ________ 1985',
            answer: 'March',
            transcript: 'Receptionist: Could I have your date of birth, please? Patient: It\'s the 14th of March, 1985.',
          },
          {
            id: 3, type: 'fill',
            question: '联系电话: ________',
            answer: '07700 900123',
            transcript: 'Receptionist: What\'s your contact number? Patient: 07700 900123. That\'s my mobile phone number.',
          },
          {
            id: 4, type: 'choice',
            question: '患者有什么症状？',
            options: ['A. 头痛', 'B. 肚子痛', 'C. 背痛', 'D. 喉咙痛'],
            answer: 'D',
            transcript: 'Receptionist: What seems to be the problem? Patient: I\'ve had a really sore throat for about a week and it\'s not getting any better.',
          },
          {
            id: 5, type: 'choice',
            question: '症状持续了多长时间？',
            options: ['A. 3天', 'B. 5天', 'C. 1周', 'D. 2周'],
            answer: 'C',
            transcript: 'Receptionist: How long have you had these symptoms? Patient: About a week now. I thought it would go away on its own but it hasn\'t.',
          },
          {
            id: 6, type: 'fill',
            question: '预约日期: 本周________',
            answer: 'Friday',
            transcript: 'Receptionist: The next available appointment is this Friday at 3:15 pm. Would that work for you? Patient: Yes, Friday is fine.',
          },
          {
            id: 7, type: 'fill',
            question: '预约时间: ________ pm',
            answer: '3:15',
            transcript: 'Receptionist: Great. So that\'s Friday at 3:15 pm with Dr. Patel. Please arrive 10 minutes early.',
          },
          {
            id: 8, type: 'choice',
            question: '患者需要带什么？',
            options: ['A. 医保卡', 'B. 身份证', 'C. 正在服用的药品', 'D. 体检报告'],
            answer: 'C',
            transcript: 'Receptionist: Please bring any medications you\'re currently taking so the doctor can review them.',
          },
          {
            id: 9, type: 'fill',
            question: '诊所地址: 25 ________ Street',
            answer: 'Queen',
            transcript: 'Receptionist: We\'re located at 25 Queen Street. It\'s opposite the public library.',
          },
          {
            id: 10, type: 'fill',
            question: '附近巴士路线: ________路',
            answer: '15',
            transcript: 'Patient: Is there a bus that goes near there? Receptionist: Yes, the number 15 bus stops right outside the clinic.',
          },
        ],
      },
      {
        id: 2,
        title: '动物保护项目介绍',
        context: '你将听到一段关于野生动物保护项目的讲座。回答第11-20题。',
        questions: [
          {
            id: 11, type: 'fill',
            question: '项目名称: ________ Wildlife Project',
            answer: 'Coastal',
            transcript: 'Good afternoon everyone. Today I\'d like to tell you about the Coastal Wildlife Project, which has been running since 2018.',
          },
          {
            id: 12, type: 'choice',
            question: '项目主要保护哪种动物？',
            options: ['A. 海龟', 'B. 海豚', 'C. 海鸟', 'D. 海豹'],
            answer: 'C',
            transcript: 'The project focuses mainly on protecting seabird populations along the coastline, which have been declining in recent years.',
          },
          {
            id: 13, type: 'fill',
            question: '每年监测的鸟类数量: ________只',
            answer: '5,000',
            transcript: 'Each year our team monitors over 5,000 nesting pairs across 15 different sites.',
          },
          {
            id: 14, type: 'choice',
            question: '项目面临的最大威胁是什么？',
            options: ['A. 气候变化', 'B. 游客干扰', 'C. 天敌捕食', 'D. 污染'],
            answer: 'D',
            transcript: 'The biggest threat we face is plastic pollution, which affects seabirds when they mistake it for food.',
          },
          {
            id: 15, type: 'fill',
            question: '志愿者需要参与至少________周',
            answer: '4',
            transcript: 'We welcome volunteers, but we do ask that they commit to at least 4 weeks of service.',
          },
          {
            id: 16, type: 'choice',
            question: '志愿者需要什么条件？',
            options: ['A. 生物学背景', 'B. 野外经验', 'C. 体能良好', 'D. 会开车'],
            answer: 'C',
            transcript: 'You don\'t need a science background, but you do need to be reasonably fit as the work involves walking long distances along the coast.',
          },
          {
            id: 17, type: 'fill',
            question: '志愿者的住宿费: £________/周',
            answer: '50',
            transcript: 'Accommodation is provided in shared houses for £50 per week. This includes all bills.',
          },
          {
            id: 18, type: 'fill',
            question: '报名截止日期: 3月________日',
            answer: '15',
            transcript: 'If you\'re interested in volunteering, please apply by March the 15th. Application forms are available online.',
          },
          {
            id: 19, type: 'choice',
            question: '项目合作机构是？',
            options: ['A. 地方政府', 'B. 国家公园', 'C. 本地大学', 'D. 环保慈善机构'],
            answer: 'C',
            transcript: 'We work closely with the University of Marine Sciences, which provides scientific expertise and research support.',
          },
          {
            id: 20, type: 'fill',
            question: '项目网站: www.coastalwildlife.________',
            answer: 'org',
            transcript: 'For more information, visit our website at www.coastalwildlife.org.',
          },
        ],
      },
    ],
    totalQuestions: 20,
  },
];
