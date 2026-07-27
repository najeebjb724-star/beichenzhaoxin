import { Link } from 'react-router'
import { QrCode, MessagesSquare, ClipboardList, Handshake, BadgeCheck, ArrowLeft, Clock } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { PaperCard, SectionTitle, StarDoodle, SunDoodle, Tape } from '../components/deco'

const STEPS = [
  {
    icon: QrCode,
    title: '扫码报名',
    desc: '扫描下方二维码，进入报名通道，填写你的基本信息和感兴趣的方向。',
  },
  {
    icon: ClipboardList,
    title: '简单聊聊',
    desc: '我们会和你线上聊一聊：你想做什么、能投入多少时间——双向选择，不藏着掖着。',
  },
  {
    icon: Handshake,
    title: '明确分工',
    desc: '内容、活动、项目三个方向，根据你的兴趣和特长确定角色，领取第一个真实任务。',
  },
  {
    icon: BadgeCheck,
    title: '开始行动',
    desc: '有任务、有交付、有复盘。在真实的项目里，长出真实的能力。',
  },
]

const FAQS = [
  {
    q: '零基础可以加入吗？',
    a: '可以。我们不要求你一开始就很优秀——不同性格、不同年级的人，在团队里都找得到自己的位置。我们更看重的是：愿意行动，并愿意在实践中成长。',
  },
  {
    q: '每周需要投入多少时间？',
    a: '这不是一个「随便看看」的体验：有任务、有交付、有复盘，需要你投入稳定的课余时间。具体的时间节奏，我们会在报名后的沟通中坦率讲清楚，你先了解、再决定，接受我们就一起往前走。',
  },
  {
    q: '和普通社团有什么区别？',
    a: '三件事：真实的任务、明确的路径、可带走的成果。你不是来打杂和开无效会议的——你会负责具体任务，从策划到执行走完整流程，最后留下能展示、能讲述的成果。',
  },
  {
    q: '能承诺实习或就业机会吗？',
    a: '不能，我们也不画这个饼。我们承诺的是确定性的东西：做什么、做到什么程度、最后能带走什么——一套 AI 工作方式、一段真实项目经历、一个能讲给面试官听的故事。',
  },
  {
    q: '只有准大二才能报名吗？',
    a: '不是。我们的重点人群是准大二 / 大二同学——有时间、有意愿、想为简历攒一段经得起追问的经历；但只要你认同「不是来玩的，是来行动的」，其他年级同样欢迎。',
  },
  {
    q: '「AI 是默认配置」是什么意思？',
    a: '加入团队后，你会学会用 AI 辅助调研、提升内容生产效率、优化执行流程——不是用 AI 提效这么简单，而是培养一种能力：带着 AI 这个「外挂」，做出远超同龄人的成果。方向和判断，永远由人拍板。',
  },
]

export default function Join() {
  return (
    <div className="relative overflow-hidden">
      {/* 页头 */}
      <section className="px-4 pt-14 pb-12 text-center relative">
        <SunDoodle className="absolute top-14 right-[8%] w-20 floaty-slow hidden md:block" />
        <StarDoodle className="absolute top-32 left-[8%] w-10 floaty hidden md:block" />
        <span className="sticker inline-block px-5 py-1.5 font-hand text-lg text-[#f0762b] rotate-[2deg]">
          JOIN US
        </span>
        <h1 className="font-hand mt-6 text-4xl md:text-6xl text-white drop-shadow-[0_4px_0_rgba(10,80,125,.5)]">
          加入我们，让大学生活<span className="text-[#ffd23f]">不留遗憾</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-white/95 font-medium">
          先坦白，再信任——下面把流程、投入和大家最关心的问题，都讲清楚。
        </p>
      </section>

      {/* 报名流程 */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl">
          <SectionTitle kicker="HOW TO JOIN" title={<>四步，成为校园伙伴</>} />
          <div className="grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <PaperCard key={s.title} rotate={[-1.2, 1, -0.8, 1.2][i]} tapeColor={['tape-orange', 'tape-blue', '', 'tape-orange'][i]} className="p-6 pt-8">
                <span className="num-chip absolute -top-4 -left-3 px-3 py-1.5 text-xl text-[#0e7fb8] rotate-[-6deg]">
                  {i + 1}
                </span>
                <div className="w-12 h-12 rounded-xl bg-[#1b9bd7] border-[3px] border-white shadow flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-hand text-xl mt-3 text-[#17456b]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#3d688a] leading-relaxed">{s.desc}</p>
              </PaperCard>
            ))}
          </div>
          <p className="mt-8 text-center">
            <span className="sticker inline-flex items-center gap-2 px-5 py-2 text-sm font-bold text-[#3d688a] rotate-[-1deg]">
              <Clock className="w-4 h-4 text-[#f0762b]" />
              我们会在入口就说清楚：这是一个需要投入时间和行动的项目，不是一个「随便看看」的体验
            </span>
          </p>
        </div>
      </section>

      {/* 报名二维码 */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-4xl">
          <SectionTitle kicker="SIGN UP" title={<>扫码报名，开启你的北辰青年之旅</>} />
          <PaperCard rotate={-0.6} tapeColor="tape-blue" className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              {/* 二维码占位 */}
              <div className="sticker p-4 rotate-[-2deg] text-center">
                <div className="w-44 h-44 rounded-lg border-[3px] border-dashed border-[#1b9bd7] bg-[#eaf6fe] flex items-center justify-center overflow-hidden">
                  <img src="/signup-qr.png" alt="报名问卷二维码" className="w-full h-full object-contain" />
                </div>
                <p className="font-hand text-lg text-[#0e7fb8] mt-3">报名通道</p>
              </div>
              <div className="sticker p-4 rotate-[1.5deg] text-center">
                <div className="w-44 h-44 rounded-lg border-[3px] border-dashed border-[#f0762b] bg-[#fff3e8] flex flex-col items-center justify-center gap-2">
                  <MessagesSquare className="w-16 h-16 text-[#f0762b]" />
                  <p className="text-xs text-[#3d688a] font-bold px-3">咨询群二维码占位</p>
                </div>
                <p className="font-hand text-lg text-[#f0762b] mt-3">先聊聊也行</p>
              </div>
              <div className="max-w-xs text-center md:text-left">
                <h3 className="font-hand text-2xl text-[#17456b]">还没想好？</h3>
                <p className="mt-2 text-[#3d688a] leading-relaxed">
                  没关系。可以先看看我们的真实案例，或者翻到下面的答疑——
                  把顾虑都解决了，再来找我们。
                </p>
                <Link to="/cases" className="btn-sticker bg-white text-[#0e7fb8] text-base mt-5 inline-flex">
                  <ArrowLeft className="w-4 h-4" /> 去看看案例
                </Link>
              </div>
            </div>
            <Tape className="-bottom-3 left-1/2 -translate-x-1/2 rotate-2 w-24" color="tape-orange" />
          </PaperCard>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-3xl">
          <SectionTitle kicker="Q & A" title={<>你可能想问</>} />
          <PaperCard rotate={0.6} tapeColor="tape-orange" className="p-6 md:p-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-b-2 border-dashed border-[#bfe0f5] last:border-b-0">
                  <AccordionTrigger className="font-hand text-lg md:text-xl text-[#17456b] hover:text-[#0e7fb8] hover:no-underline py-4 text-left">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#3d688a] leading-relaxed pb-5">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </PaperCard>
          <p className="mt-8 text-center font-hand text-2xl text-white drop-shadow-[0_2px_0_rgba(10,80,125,.4)]">
            在每所学校，让行动被看见，让成长被点亮
          </p>
        </div>
      </section>
    </div>
  )
}
