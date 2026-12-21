/* Xinyu mock paper: Cambridge IGCSE Chinese as a Second Language 0523, Paper 1 Reading and Writing. Original, written for Xinyu. Format in js/mock.js. */
(function () {
  const LV8 = [['7–8', 'Every prompt is covered clearly. The email opens and closes in the right way for a friend, keeps close to the length and is accurate.'], ['5–6', 'Every prompt is covered, with minor errors or a slightly wrong register.'], ['3–4', 'One or two prompts are missing or unclear, or errors often get in the way.'], ['1–2', 'Little that answers the task.'], ['0', 'Nothing relevant.']];
  const LV22 = [['19–22', 'Every prompt is covered and developed with reasons and examples, in clear paragraphs. A wide range of vocabulary and structures, accurate, and right for a report on a school website.'], ['14–18', 'Every prompt is covered, with some development. A good range; errors are few and do not get in the way.'], ['9–13', 'Most prompts are covered with little development. Simpler language, with errors that sometimes get in the way.'], ['4–8', 'Some prompts are covered. Frequent errors; little organisation.'], ['1–3', 'Very little that answers the task.']];
  (window.XY_MOCK = window.XY_MOCK || {})['0523-1'] = {
    id: '0523-1', zh: '阅读与写作',
    intro: ['Five exercises, 60 marks: reading (Exercises 1–3, 30 marks) and writing (Exercises 4–5, 30 marks).', 'Answer in Chinese. Short answers are enough in Exercises 1 and 2: give the information the question asks for, nothing that contradicts it.', 'A workable split of the two hours: about 50 minutes for reading, 65 for writing, and a few minutes to check.', 'You mark Exercises 4 and 5 yourself against the levels: Xinyu\'s guide to how the syllabus describes the marking, not the official mark scheme.'],
    secs: [
      { h: 'Exercise 1 · 填表', note: 'Read Huang Jiaxin\'s message, then complete the application form **in Chinese**. Short phrases, not sentences.', L: 'sl-1-1',
        text: '大家好，我叫黄嘉欣，今年十六岁，在新加坡一所中学读十一年级。我想报名参加今年十二月在台北举行的“青年志愿者交流营”。\n我本来打算参加环保小组，可是听说今年的名额已经满了，所以我选择了儿童教育小组。我平时在社区图书馆教小学生读书，已经两年了，所以有一些经验。\n我会说华语、英语和一点儿马来语。我希望通过这次交流营认识更多来自不同国家的朋友，也想提高自己的领导能力。\n我不吃猪肉，另外对花生过敏。如果需要联系我，请打我的手机：9123 4567，或者发电子邮件。',
        items: [
        { q: '〈姓名〉', k: 1, p: [['黄嘉欣', '黄嘉欣']], m: '黄嘉欣' },
        { q: '〈年级〉', k: 1, p: [['十一年级 (the year, not the age)', '十一年级 | 11年级 | 十一 & !十六']], m: '十一年级' },
        { q: '〈选择的小组〉', k: 1, p: [['儿童教育小组, not 环保', '儿童 & !环保']], m: '儿童教育小组' },
        { q: '〈相关经验〉', k: 1, p: [['在社区图书馆教小学生读书', '教 & 读书 | 图书馆']], m: '在社区图书馆教小学生读书（两年）' },
        { q: '〈会说的语言〉（三种）', k: 1, p: [['华语、英语、马来语: all three', '华语 | 中文 | 汉语 & 英语 & 马来语']], m: '华语、英语、马来语' },
        { q: '〈参加目的〉（一项）', k: 1, p: [['认识不同国家的朋友 or 提高领导能力', '朋友 | 领导']], m: '认识来自不同国家的朋友' },
        { q: '〈饮食要求〉（两项）', k: 1, p: [['不吃猪肉 and no peanuts', '猪肉 & 花生']], m: '不吃猪肉；不吃花生（过敏）' },
        { q: '〈联系电话〉', k: 1, p: [['9123 4567', '9123']], m: '9123 4567' },
      ] },
      { h: 'Exercise 2 · 短文回答', note: 'Read the article, then answer the questions **in Chinese**.', L: 'sl-1-2',
        text: '一个没有汽车的星期天\n上个月的最后一个星期天，本市第一次举办了“无车日”。从早上七点到晚上七点，市中心的五条主要街道不许私家车开进去，只有公共汽车和救护车可以通过。\n活动开始以前，很多人并不看好。开出租车的陈先生说：“生意一定会差很多。”有些商店老板也担心客人会变少。可是那天的情况跟大家想的完全不一样。街上到处是骑自行车、散步的人，孩子们在马路中间画画儿、踢毽子。一家咖啡馆的老板说，那天的客人竟然比平时多了一倍。\n环保部门的数据显示，那天市中心的空气质量比平时好了百分之三十，噪音也小了很多。住在附近的李奶奶说：“我在这里住了四十年，从来没听过早上的鸟叫声这么清楚。”\n当然，也有人觉得不方便。王先生要送生病的父亲去医院，只好绕了很远的路。对此，市政府表示，下一次活动会提前一个星期通知大家，并且安排专门的车接送老人和病人。\n市长说，如果市民支持，以后每个季度都会举办一次无车日。',
        items: [
        { q: '“无车日”是什么时候举办的？', k: 1, p: [['上个月的最后一个星期天', '星期天 | 星期日 | 周日']], m: '上个月的最后一个星期天。' },
        { q: '那天哪些车可以开进市中心？（两种）', k: 2, p: [['公共汽车', '公共汽车 | 公交车 | 巴士'], ['救护车', '救护车']], m: '公共汽车和救护车。' },
        { q: '开出租车的陈先生为什么不看好这个活动？', k: 1, p: [['he thought business would be much worse', '生意']], m: '他觉得生意一定会差很多。' },
        { q: '那天咖啡馆的生意出乎老板的意料吗？从哪个词可以看出来？', k: 2, p: [['yes: business was better than expected (客人多了一倍)', '多了一倍 | 比平时多 | 更好 | 意料 | 没想到 | 好很多 | 好多了'], ['the word 竟然', '竟然']], m: '出乎意料：客人比平时多了一倍。从“竟然”可以看出来。' },
        { q: '无车日对环境有什么好处？（两点）', k: 2, p: [['空气质量好了百分之三十', '空气'], ['噪音小了', '噪音 | 安静']], m: '空气质量比平时好了百分之三十；噪音也小了很多。' },
        { q: '李奶奶的话说明了什么？', k: 1, p: [['that day was very quiet (birdsong could be heard clearly)', '安静 | 噪音 | 鸟叫 | 听得']], m: '说明那天特别安静，连鸟叫声都听得很清楚。' },
        { q: '王先生为什么觉得不方便？', k: 1, p: [['he had to take a long way round to get his father to hospital', '绕 | 远路']], m: '他送生病的父亲去医院，只好绕了很远的路。' },
        { q: '市政府下一次会怎样改进？（两点）', k: 2, p: [['提前一个星期通知', '通知'], ['安排专门的车接送老人和病人', '接送 | 安排']], m: '提前一个星期通知大家；安排专门的车接送老人和病人。' },
      ] },
      { h: 'Exercise 3 · 配对', note: 'Read what five young people say about their jobs (A–E). Which person does each sentence describe? Each letter is used **twice**.', L: 'sl-1-1',
        opts: [['A', '文杰'], ['B', '思琪'], ['C', '浩然'], ['D', '雅婷'], ['E', '志强']],
        text: 'A　文杰：我去年暑假在一家快餐店打工。工作很辛苦，每天要站八个小时，可是我学会了怎么跟不同的客人打交道。以前我很怕跟陌生人说话，现在已经不怕了。我用赚到的钱给妈妈买了一个手机。\nB　思琪：我从小就喜欢小动物，所以周末在宠物医院帮忙。我没有工资，但是医生教了我很多照顾动物的知识。将来我想当兽医，这个经验对我申请大学一定很有帮助。\nC　浩然：我在网上教外国人中文，一个小时赚八十块。工作时间很自由，在家就可以做。不过有时候学生临时取消课，我就白等了。我觉得自己的耐心比以前好多了。\nD　雅婷：我本来想去咖啡馆打工，可是父母觉得会影响学习，不让我去。后来我们商量好了，只在假期工作。今年寒假我在书店卖书，书店的员工买书可以打折，我买了二十多本小说。\nE　志强：我在爷爷的水果店帮忙已经三年了，每天早上五点就要起床去市场进货。爷爷年纪大了，我想帮他减轻一点儿负担。虽然很累，但是看到爷爷高兴，我觉得很值得。',
        items: [
        { q: '〈这个人做的工作没有钱。〉', a: 'B', y: '思琪: 我没有工资.' },
        { q: '〈这个人现在不怕跟陌生人说话了。〉', a: 'A', y: '文杰: 以前我很怕跟陌生人说话，现在已经不怕了.' },
        { q: '〈这个人在家里就可以工作。〉', a: 'C', y: '浩然: 在家就可以做.' },
        { q: '〈这个人的父母一开始不同意。〉', a: 'D', y: '雅婷: 父母…不让我去, then 后来我们商量好了.' },
        { q: '〈这个人想帮家里的老人减轻负担。〉', a: 'E', y: '志强: 爷爷年纪大了，我想帮他减轻一点儿负担.' },
        { q: '〈这个人的工作跟将来的理想有关系。〉', a: 'B', y: '思琪: 将来我想当兽医.' },
        { q: '〈这个人有时候浪费了时间。〉', a: 'C', y: '浩然: 学生临时取消课，我就白等了. 白 here means in vain.' },
        { q: '〈这个人买东西可以便宜一些。〉', a: 'D', y: '雅婷: 员工买书可以打折.' },
        { q: '〈这个人工作的时候要起得很早。〉', a: 'E', y: '志强: 每天早上五点就要起床.' },
        { q: '〈这个人用工作赚的钱给家人买了礼物。〉', a: 'A', y: '文杰: 我用赚到的钱给妈妈买了一个手机.' },
      ] },
      { h: 'Exercise 4 · 电子邮件', note: 'Write **100–120 characters** in Chinese.', L: 'sl-2-1', items: [
        { w: 8, len: [100, 120], lv: LV8,
          q: '你的中国朋友李明下个月要来你的城市玩三天。给他写一封电子邮件：\n- 告诉他你会在哪儿接他；\n- 介绍一个他一定要去的地方，说明原因；\n- 建议他带什么衣服或东西；\n- 问他一个问题。',
          p: [['where you will meet him (接)', '接'], ['a place he must visit, with a reason', '因为 | 值得 | 推荐'], ['what to bring (带)', '带'], ['a question for him (吗 / 什么 / 几)', '吗 | 什么 | 几 | 哪 | 呢'], ['an email opening and close (你好 / 祝 / 盼望)', '你好 & 祝 | 盼望 | 见']],
          m: '李明：\n你好！听说你下个月要来吉隆坡，我太高兴了！到时候我和爸爸会去机场接你。你一定要去看看双子塔，因为晚上的夜景特别漂亮。这里天气很热，还常常下雨，所以建议你带短袖衣服和一把伞。你喜欢吃辣的吗？我想带你去吃地道的马来菜。\n盼望早日见到你！\n小文' },
      ] },
      { h: 'Exercise 5 · 报道', note: 'Write **250–300 characters** in Chinese.', L: 'sl-2-2', items: [
        { w: 22, len: [250, 300], lv: LV22,
          q: '你们学校最近举办了一次“国际文化节”。为学校网站写一篇报道：\n- 文化节有哪些活动；\n- 你参加了什么，有什么感受；\n- 同学和老师们的反应怎么样；\n- 你认为以后的文化节可以怎样改进。',
          p: [['the activities (活动 / 表演 / 摊位)', '活动 & 表演 | 摊位 | 比赛'], ['what you did, with your feelings (参加了… 觉得 / 感到)', '参加了 & 觉得 | 感到 | 感受'], ['how students and teachers reacted', '同学 & 老师'], ['how it could be improved (建议 / 希望 / 应该 / 改进)', '建议 | 改进 | 希望 | 应该 | 可以'], ['a report\'s facts: when and where it was held (举行 / 举办)', '举行 | 举办'], ['range: connectives across sentences (不但…而且, 虽然…但是, 一方面…另一方面, 总的来说)', '不但 | 虽然 | 一方面 | 总的来说 | 总之 | 不仅']],
          m: '我校成功举办第五届国际文化节\n上个星期五，我校在体育馆举办了第五届国际文化节，全校八百多名师生参加了这次活动。\n文化节的活动非常丰富。上午，各班在操场上摆了二十多个美食摊位，介绍不同国家的食物；下午有民族服装表演和书法比赛。\n我参加了中国文化摊位，和同学们一起教大家包饺子。虽然一开始有些紧张，但是看到外国同学包出了自己的第一个饺子，我感到非常自豪。\n同学和老师们的反应都很热烈。很多同学说，这是他们第一次穿上别的国家的传统服装；王老师也表示，文化节让大家更了解彼此。\n不过，这次活动也有不足的地方。一方面，美食摊位前人太多，排队的时间太长；另一方面，表演的时间安排得太紧。我建议下次把活动分成两天，并且增加一些互动游戏。总的来说，这是一次很成功的文化节。' },
      ] },
    ],
  };
})();
