import { Link } from 'react-router'
import {
  Megaphone,
  Users,
  Camera,
  TrendingUp,
  Sparkles,
  PenLine,
  PartyPopper,
  KanbanSquare,
  ArrowRight,
  Check,
  Star,
  FileText,
  Bot,
  Handshake,
  MessageSquareQuote,
} from 'lucide-react'
import {
  PaperCard,
  SectionTitle,
  SunDoodle,
  StarDoodle,
  PlaneDoodle,
  SparkleDoodle,
  Tape,
} from '../components/deco'

const DOINGS = [
  {
    icon: PartyPopper,
    title: '落地活动',
    desc: '用有趣、有创意的方式，让校园里发生好内容、好事件。',
    color: '#ff8a3d',
  },
  {
    icon: Users,
    title: '招募参与者',
    desc: '让不想只刷绩点、卷综测的人，找到真正参与、真正被看见的地方。',
    color: '#1b9bd7',
  },
  {
    icon: Camera,
    title: '内容传播',
    desc: '把校园里真实发生的故事写成推文、剪成视频，发到社交平台。',
    color: '#7c5cd6',
  },
  {
    icon: TrendingUp,
    title: '团队成长',
    desc: '定期复盘、互相反馈、一起迭代——从参与到组织，再到管理协调。',
    color: '#2fb56b',
  },
  {
    icon: Sparkles,
    title: 'AI 赋能',
    desc: 'AI 是默认配置。带着这个「外挂」，做出远超同龄人的成果。',
    color: '#f0a500',
  },
]

const ROLES = [
  {
    icon: PenLine,
    title: '内容方向',
    points: ['运营校园账号', '输出校园故事', '制作图文 / 视频内容'],
    rotate: -1.6,
    tape: 'tape-orange',
  },
  {
    icon: Megaphone,
    title: '活动方向',
    points: ['策划校园活动', '设计活动流程', '负责现场执行'],
    rotate: 1.2,
    tape: 'tape-blue',
  },
  {
    icon: KanbanSquare,
    title: '项目方向',
    points: ['推进团队协作', '管理项目进度', '完成复盘总结'],
    rotate: -1,
    tape: '',
  },
]

const GAINS = [
  { icon: FileText, text: '亲手落地的活动方案与项目经验' },
  { icon: Handshake, text: '一群一起扛过事、可靠同频的伙伴' },
  { icon: Bot, text: '一套越用越顺的 AI 工作流' },
  { icon: MessageSquareQuote, text: '一段能讲给面试官听的完整故事' },
]

const EXPECT = [
  '热爱校园生活，想让大学更有意义',
  '主动行动，敢想敢做',
  '乐于合作，真诚靠谱',
  '愿意学习，用 AI 放大自己的能力',
]

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* ============ HERO ============ */}
      <section className="relative px-4 pt-14 md:pt-20 pb-16">
        <SunDoodle className="absolute top-10 right-[6%] w-20 md:w-28 floaty-slow" />
        <SparkleDoodle className="absolute top-40 left-[4%] w-10 floaty" />
        <StarDoodle className="absolute bottom-24 right-[12%] w-10 floaty" />

        <div className="mx-auto max-w-5xl text-center relative">
          {/* 飘浮贴纸 */}
          <div className="hidden md:block absolute -left-6 top-16 sticker px-4 py-2 rotate-[-8deg] floaty">
            <p className="font-hand text-[#0e7fb8]">一起成长的伙伴</p>
            <p className="font-hand text-[#0e7fb8]">在这里等你！</p>
          </div>
          <div className="hidden md:block absolute -right-4 top-40 sticker px-4 py-2 rotate-[6deg] floaty-slow">
            <p className="font-hand text-[#f0762b]">这个夏天</p>
            <p className="font-hand text-[#f0762b]">一起发光！</p>
          </div>
          <div className="hidden lg:flex absolute -left-2 bottom-6 sticker px-4 py-2 rotate-[5deg] floaty-slow items-center gap-2">
            <Camera className="w-5 h-5 text-[#0e7fb8]" />
            <span className="font-hand text-[#0e7fb8]">记录 · 连接 · 成长</span>
          </div>

          <span className="sticker inline-block px-5 py-1.5 font-hand text-lg text-[#f0762b] rotate-[-2deg]">
            2026 北辰青年校园团队招新正式启动
          </span>

          <h1 className="font-hand mt-8 text-5xl md:text-7xl leading-tight text-white drop-shadow-[0_4px_0_rgba(10,80,125,.5)]">
            在校园里，提前做一次
            <br />
            <span className="text-[#ffd23f]">真实的项目</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/95 font-medium max-w-2xl mx-auto">
            不是加入一个普通社团，而是和一群人一起——
            <br className="hidden md:block" />
            把一场真实的校园活动，从策划到落地，亲手做出来。
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/join" className="btn-sticker bg-[#ff8a3d] text-white text-xl">
              我要报名 <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/cases" className="btn-sticker bg-white text-[#0e7fb8] text-xl">
              看看我们做过什么
            </Link>
          </div>

          {/* 三个关键词贴纸 */}
          <div className="mt-12 flex flex-wrap justify-center gap-3 md:gap-5">
            {['有任务', '有成长', '有影响力'].map((t, i) => (
              <span
                key={t}
                className="sticker-dashed px-5 py-2 font-hand text-lg text-[#0e7fb8] flex items-center gap-2"
                style={{ transform: `rotate(${[-2, 1.5, -1][i]}deg)` }}
              >
                <Check className="w-5 h-5 text-[#2fb56b]" strokeWidth={3.5} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 痛点共鸣 ============ */}
      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-8">
            <span className="sticker inline-block px-4 py-1 text-sm font-bold text-[#f0762b] rotate-[2deg]">
              说的是不是你
            </span>
          </div>
          <PaperCard rotate={-0.8} tapeColor="tape-orange" className="p-7 md:p-10 grid-paper">
            <h2 className="font-hand text-2xl md:text-3xl text-center text-[#17456b]">
              用三个词形容你的大学生活，会是什么？
            </h2>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:gap-4">
              <span className="sticker-dashed px-5 py-2.5 font-hand text-xl text-[#17456b] rotate-[-2deg]">
                忙碌<span className="text-sm text-[#3d688a] font-sans">，但有时不知道在忙什么</span>
              </span>
              <span className="sticker-dashed px-5 py-2.5 font-hand text-xl text-[#17456b] rotate-[1.5deg]">
                快乐<span className="text-sm text-[#3d688a] font-sans">，有大把自由的时间</span>
              </span>
              <span className="sticker-dashed px-5 py-2.5 font-hand text-xl text-[#17456b] rotate-[-1deg]">
                迷茫<span className="text-sm text-[#3d688a] font-sans">，不知道自己擅长什么</span>
              </span>
            </div>
            <p className="mt-7 text-[#3d688a] leading-relaxed text-center">
              上了大学之后，没有了标准答案：竞赛、自习、刷到的「确切答案」——
              被激励一两个月，然后又陷入内耗，再靠玩手机缓解内耗……
              <br />
              <span className="hl font-bold text-[#17456b]">
                你缺的可能不是信息，也不是努力，而是一次真实做事的确认感。
              </span>
            </p>
            <p className="mt-5 text-center font-hand text-2xl text-[#0e7fb8]">
              所以，我们想和你做这样一件事 ↓
            </p>
          </PaperCard>
        </div>
      </section>

      {/* ============ 我们在做什么 ============ */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="WHAT WE DO" title={<>我们在做什么？</>} />
          <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {DOINGS.map((d, i) => (
              <PaperCard
                key={d.title}
                rotate={[-1.2, 1, -0.8, 1.4, -1][i]}
                tapeColor={['tape-orange', 'tape-blue', '', 'tape-orange', 'tape-blue'][i]}
                className={`p-6 ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border-[3px] border-white shadow-md rotate-[-4deg]"
                  style={{ background: d.color }}
                >
                  <d.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-hand text-2xl mt-4 text-[#17456b]">{d.title}</h3>
                <p className="mt-2 text-[#3d688a] leading-relaxed">{d.desc}</p>
              </PaperCard>
            ))}

            {/* 愿景卡 */}
            <PaperCard rotate={1.2} tapeColor="tape-orange" className="p-6 grid-paper">
              <h3 className="font-hand text-2xl text-[#17456b]">
                100–200 所高校的<span className="hl">同一个画面</span>
              </h3>
              <p className="mt-2 text-[#3d688a] leading-relaxed">
                全国 100–200 所高校里，每所都有一个北辰青年校园团队：有人擅长策划，有人擅长执行，
                有人擅长记录，有人擅长把气氛带起来——不同性格、不同年级的人，都找得到自己的位置。
              </p>
            </PaperCard>
          </div>
        </div>
      </section>

      {/* ============ 角色方向 ============ */}
      <section className="px-4 py-16 relative">
        <PlaneDoodle className="absolute top-8 left-[8%] w-24 opacity-90 floaty-slow hidden md:block" />
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            kicker="FIND YOUR PLACE"
            title={
              <>
                三个方向，<span className="text-[#ffd23f]">找到你的位置</span>
              </>
            }
          />
          <div className="grid gap-8 md:grid-cols-3">
            {ROLES.map((r) => (
              <PaperCard key={r.title} rotate={r.rotate} tapeColor={r.tape} className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#1b9bd7] border-[3px] border-white shadow flex items-center justify-center rotate-[-4deg]">
                    <r.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-hand text-2xl text-[#17456b]">{r.title}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[#3d688a]">
                      <Star className="w-4 h-4 text-[#f0a500] fill-[#ffd23f] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </PaperCard>
            ))}
          </div>
          <p className="mt-10 text-center">
            <span className="sticker inline-block px-6 py-2.5 font-hand text-xl text-[#0e7fb8] rotate-[-1deg]">
              不需要一开始就很优秀，只需愿意行动，并在实践中成长
            </span>
          </p>
        </div>
      </section>

      {/* ============ 你将收获 ============ */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            kicker="WHAT YOU GAIN"
            title={
              <>
                结束时，你能<span className="text-[#ffd23f]">带走什么</span>
              </>
            }
          />
          <PaperCard rotate={-0.6} className="p-7 md:p-10 grid-paper" tapeColor="tape-blue">
            <div className="grid gap-5 md:grid-cols-2">
              {GAINS.map((g, i) => (
                <div
                  key={g.text}
                  className="sticker-dashed flex items-center gap-4 p-4"
                  style={{ transform: `rotate(${[-0.8, 1, 0.8, -1][i]}deg)` }}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#ffd23f] border-[3px] border-white shadow flex items-center justify-center shrink-0">
                    <g.icon className="w-5.5 h-5.5 text-[#0e7fb8]" />
                  </div>
                  <p className="font-bold text-[#17456b] text-lg">{g.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 text-center text-[#3d688a] leading-relaxed">
              策划方案可以成为作品，运营数据可以成为成果，项目经历可以成为面试案例——
              <span className="hl font-bold">我们不承诺实习或就业，只帮你提前积累真实做事的经验。</span>
            </p>
          </PaperCard>
        </div>
      </section>

      {/* ============ AI 协作特色 ============ */}
      <section className="px-4 py-16 relative">
        <SparkleDoodle className="absolute top-10 right-[10%] w-12 floaty hidden md:block" />
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            kicker="AI AS DEFAULT"
            title={
              <>
                AI 是默认配置，<span className="text-[#ffd23f]">不是噱头</span>
              </>
            }
          />
          <div className="grid gap-8 md:grid-cols-2">
            <PaperCard rotate={-1.2} tapeColor="tape-orange" className="p-7">
              <h3 className="font-hand text-2xl text-[#17456b] flex items-center gap-2">
                <Bot className="w-7 h-7 text-[#0e7fb8]" /> AI 帮你做什么
              </h3>
              <ul className="mt-4 space-y-3 text-[#3d688a]">
                {['用 AI 辅助调研，快速理解一个青年群体', '用 AI 提升内容生产效率，从初稿到排版', '用 AI 优化执行流程，让协作更顺滑'].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check className="w-5 h-5 text-[#2fb56b] shrink-0 mt-0.5" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </PaperCard>
            <PaperCard rotate={1.2} tapeColor="tape-blue" className="p-7">
              <h3 className="font-hand text-2xl text-[#17456b] flex items-center gap-2">
                <Handshake className="w-7 h-7 text-[#f0762b]" /> 人来拍板什么
              </h3>
              <ul className="mt-4 space-y-3 text-[#3d688a]">
                {['策略与方向，由团队一起讨论决定', '案例与数据，只用真实发生的，不让 AI 编造', '最终表达，由人判断能不能真正打动人'].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Star className="w-5 h-5 text-[#f0a500] fill-[#ffd23f] shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </PaperCard>
          </div>
          <p className="mt-8 text-center font-hand text-2xl text-white drop-shadow-[0_2px_0_rgba(10,80,125,.4)]">
            最终带走：一套 AI 工作方式、一段真实项目经历、一个能讲给面试官听的故事
          </p>
        </div>
      </section>

      {/* ============ 我们期待这样的你 + CTA ============ */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <SectionTitle
            kicker="WE WANT YOU"
            title={
              <>
                我们期待<span className="text-[#ffd23f]">这样的你</span>
              </>
            }
          />
          <div className="flex flex-wrap justify-center gap-4">
            {EXPECT.map((e, i) => (
              <span
                key={e}
                className="sticker px-5 py-2.5 font-bold text-[#17456b] flex items-center gap-2"
                style={{ transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}
              >
                <Check className="w-5 h-5 text-[#2fb56b]" strokeWidth={3.5} />
                {e}
              </span>
            ))}
          </div>
          <p className="mt-6 text-center text-white/95 font-medium">
            重点面向准大二 / 大二同学——有时间、有意愿、想为简历攒一段真实经历；其他年级同样欢迎。
          </p>

          <PaperCard rotate={0.8} tapeColor="tape-orange" className="mt-12 p-8 md:p-12 text-center">
            <h3 className="font-hand text-3xl md:text-4xl text-[#17456b]">
              未来的你，会感谢<span className="hl-blue">现在行动的自己</span>
            </h3>
            <p className="mt-3 text-[#3d688a]">先坦白，再信任——投入多少、收获什么，报名前我们都会讲清楚。</p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link to="/join" className="btn-sticker bg-[#ff8a3d] text-white text-xl">
                立即报名 <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/cases" className="btn-sticker bg-white text-[#0e7fb8] text-xl">
                先看看真实案例
              </Link>
            </div>
            <StarDoodle className="absolute -top-5 -right-4 w-12 rotate-12" />
            <Tape className="-bottom-3 right-16 rotate-6 w-20" color="tape-blue" />
          </PaperCard>
        </div>
      </section>
    </div>
  )
}
