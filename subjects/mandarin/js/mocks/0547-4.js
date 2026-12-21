/* Xinyu mock paper: Cambridge IGCSE Mandarin Chinese 0547, Paper 4 Writing. Original, written for Xinyu. Format in js/mock.js. */
(function () {
  const LV12 = [['10–12', 'Every point is covered clearly, with a little detail. Sentences are varied and accurate, and each point uses the right time frame (了 for the past, 打算 / 要 for the future).'], ['7–9', 'Every point is covered and the meaning is clear. Mostly simple sentences; some errors that do not get in the way.'], ['4–6', 'Most points are covered. Errors sometimes make the meaning unclear, or the time frames are mixed up.'], ['1–3', 'One or two points are covered, or much of it is hard to understand.'], ['0', 'Nothing that answers the task.']];
  const LV28 = [['23–28', 'Every point is covered and developed, with reasons and examples. A clear structure, a range of structures (several time frames, connectives such as 虽然…但是 and 不但…而且, some Part 2 grammar such as 把, 被 or 得) and very few errors.'], ['17–22', 'Every point is covered, with some development. A good range of language; errors do not get in the way.'], ['11–16', 'Most points are covered. The language is simple and mostly accurate, with little range.'], ['5–10', 'Some points are covered. Frequent errors make it hard to follow in places.'], ['1–4', 'Very little that answers the task.']];
  (window.XY_MOCK = window.XY_MOCK || {})['0547-4'] = {
    id: '0547-4', zh: '写作',
    intro: ['Three questions, 45 marks. Write in Chinese characters (simplified or traditional).', 'Question 1: single words or short phrases. Question 2: about 80–100 characters. Question 3: choose **one** task and write about 150 characters.', 'Cover every point in each task: that is the first thing the marker checks.', 'After you finish, you mark Questions 2 and 3 yourself against the levels. They are Xinyu\'s guide to how the syllabus describes the marking, not the official mark scheme.'],
    secs: [
      { h: 'Question 1 · 表格', note: 'You are joining a Chinese summer camp in Beijing. Fill in the form **in Chinese**, with single words or short phrases about yourself. One mark for each box.', L: 'e-3-1', items: [
        { q: '〈年龄〉', k: 1, p: [['your age, with 岁', '岁']], m: '十五岁' },
        { q: '〈国籍〉', k: 1, p: [['a nationality in characters', '@zh']], m: '马来西亚' },
        { q: '〈爱好〉（一项）', k: 1, p: [['one hobby in characters', '@zh']], m: '打羽毛球' },
        { q: '〈喜欢吃的东西〉（一样）', k: 1, p: [['one food in characters', '@zh']], m: '饺子' },
        { q: '〈在夏令营想学的〉（一样）', k: 1, p: [['one thing to learn in characters', '@zh']], m: '书法' },
      ] },
      { h: 'Question 2 · 短文', note: 'Write about **80–100 characters** in Chinese.', L: 'e-3-1', items: [
        { w: 12, len: [80, 100], lv: LV12,
          q: '给你的中国朋友写一封短信，说说你的生日。你要写：\n- 你的生日是几月几号；\n- 去年生日你做了什么；\n- 你最喜欢的生日礼物是什么，为什么；\n- 今年生日你打算怎么过。',
          p: [['the date of your birthday (…月…号)', '月 & 号 | 日'], ['what you did last year, in the past (…了)', '去年 & 了'], ['your favourite present, with a reason (因为)', '礼物 & 因为'], ['your plan for this year (打算 / 要 / 想)', '今年 & 打算 | 要 | 想 | 会'], ['a natural opening and close for a message (你好 / 你呢)', '你好 | 你呢 | 祝']],
          m: '小明：你好！\n我的生日是五月十二号。去年生日，我和家人一起去饭馆吃了北京烤鸭，还吃了一个很大的蛋糕。我最喜欢的礼物是爸爸送的自行车，因为我可以骑车去学校。今年生日我打算请朋友来我家看电影。你的生日是几月几号？\n文文' },
      ] },
      { h: 'Question 3 · 作文', note: 'Choose **one** task. Write about **150 characters** in Chinese.', L: 'e-3-2', items: [
        { q: 'Choose task (a) or task (b), then write your answer.', w: 28, len: [130, 170], lv: LV28, altName: ['Task (a) 电子邮件', 'Task (b) 文章'], alt: [
          { q: '(a) 给你的中国笔友写一封电子邮件，介绍你上个月参加的学校运动会。你要写：\n- 运动会是什么时候、在哪儿举行的；\n- 你参加了什么比赛，结果怎么样；\n- 你对这次运动会的看法，为什么；\n- 明年你打算参加什么比赛。',
            p: [['when and where it was (是…的 / 举行)', '举行 | 是 & 的'], ['the event you took part in and the result (参加了…)', '参加了 | 比赛 & 了'], ['your opinion with a reason (觉得…因为…)', '觉得 | 认为 & 因为'], ['next year\'s plan (明年…打算 / 要)', '明年'], ['email conventions (你好 / 祝 / 你呢)', '你好 | 祝 | 亲爱的'], ['range: a connective pair or Part 2 grammar (虽然…但是, 不但…而且, 把, 被, 得)', '虽然 | 不但 | 如果 | 把 | 被 | 得']],
            m: '亲爱的小龙：\n你好！上个月我们学校开了运动会。运动会是十月十五号在学校的体育场举行的。\n我参加了一百米跑步和跳远。虽然我跑得很快，但是只得了第二名，跳远得了第一名，我高兴极了。\n我觉得这次运动会非常有意思，因为同学们不但认真比赛，而且互相加油，大家的关系更好了。\n明年我打算参加四百米比赛，所以每天放学以后我都要练习跑步。你们学校也有运动会吗？\n祝好！\n大卫' },
          { q: '(b) 为学校的中文杂志写一篇文章，题目是《我们怎样保护环境》。你要写：\n- 你住的地方有什么环境问题；\n- 你和家人平时为环境做了什么；\n- 你觉得学校应该做什么，为什么；\n- 将来你打算怎样保护环境。',
            p: [['an environmental problem where you live (污染 / 垃圾 / 问题)', '污染 | 垃圾 | 问题 | 塑料'], ['what you and your family have done (…了 / 每天…)', '了 | 平时 | 每天'], ['what the school should do, with a reason (应该…因为…)', '应该 & 因为'], ['your future plans (将来 / 以后 / 打算)', '将来 | 以后 | 打算'], ['article conventions: a title, or writing to readers (大家)', '保护环境 | 大家'], ['range: a connective pair or Part 2 grammar (虽然…但是, 不但…而且, 把, 被, 让)', '虽然 | 不但 | 如果 | 把 | 被 | 让']],
            m: '我们怎样保护环境\n我住在吉隆坡。这里车很多，空气污染比较严重，河里也常常有塑料垃圾。\n我和家人平时都很注意保护环境。我们去超市的时候自己带袋子，上个月我们还把旧衣服送给了别人。\n我觉得学校应该在每个教室放回收箱，因为很多同学把纸和瓶子一起扔掉，太浪费了。如果大家都分类，垃圾就会少很多。\n将来我打算骑自行车上学，不让爸爸开车送我。保护环境不难，只要每个人做一点儿就行。你们觉得呢？' },
        ] },
      ] },
    ],
  };
})();
