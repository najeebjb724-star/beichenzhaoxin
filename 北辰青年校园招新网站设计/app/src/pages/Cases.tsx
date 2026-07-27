import { Link } from 'react-router'
import { Coffee, Landmark, Briefcase, Cpu, Store, MapPin, ArrowRight, Lightbulb, AlertCircle } from 'lucide-react'
import { PaperCard, SectionTitle, StarDoodle, SparkleDoodle } from '../components/deco'

const CASES = [
  {
    icon: Coffee,
    color: '#8a5a3b',
    name: '太平洋咖啡｜凌晨四点的大学校园',
    tag: '校园活动与品牌体验',
    desc: '感恩节前夕，邀请大学生关注校园守夜人，通过「带杯咖啡，去看凌晨四点的大学校园」的行动，向校园里长期默默工作的人表达感谢。',
    stats: ['覆盖 200+ 所高校、50+ 个城市', '约 3000 名学生参与', '100+ 场直播，线上曝光 500 万+'],
    lesson: '好的校园内容不只介绍项目本身——它会找到大学生熟悉但容易忽略的真实场景，用具体行动承载价值观。',
    rotate: -1,
  },
  {
    icon: Landmark,
    color: '#c0455e',
    name: '唯品会非遗大赛｜课程 + 实践 + 共创',
    tag: '校园赛事与项目制学习',
    desc: '围绕非遗主题设计「课程 + 课后实践」的全国校园赛事，让学生以项目制方式学习，并提交团队创意方案。',
    stats: ['1000+ 名学生报名', '收集 260+ 份团队创意方案', '报名覆盖 31 个省份、300+ 所学校', '产出 70+ 条短视频'],
    lesson: '当学生不只是「被传播」，而是能参与真实任务、留下作品，项目会更容易产生投入感和成长感。',
    rotate: 1.2,
  },
  {
    icon: Briefcase,
    color: '#0a66c2',
    name: '领英｜围绕求职需求精准触达',
    tag: '平台与项目用户增长',
    desc: '通过地推、求职社群、线上线下活动、赛事与沙龙，触达有求职需求的学生，并促成全国大学生简历大赛等活动。',
    stats: ['覆盖全国 10+ 城市高校', '累计拉新 40 万+（历史资料记录）'],
    lesson: '先找到学生正在面对的具体任务（求职、简历、实习），再把参与入口嵌入真实需求中，比泛泛宣传「机会很好」更有效。',
    rotate: -1.4,
  },
  {
    icon: Cpu,
    color: '#d03a31',
    name: '华为云｜围绕专业圈层建设合作网络',
    tag: '校园团队与社群运营',
    desc: '围绕计算机相关学生，通过技术社团、培训、赛事和求职社群展开合作，结合技术竞赛与官方资源开展项目。',
    stats: ['整合全国 140+ 重点院校计算机类社团', '累计拉新 20 万+（历史资料记录）'],
    lesson: '「大学生」不是一个单一群体——专业、年级、目标和兴趣不同，触达渠道与表达重点也应该不同。',
    rotate: 1,
  },
  {
    icon: Store,
    color: '#e8830c',
    name: '旺旺、珂润等｜校园体验活动',
    tag: '校园活动与品牌体验',
    desc: '通过校园快闪、产品体验、互动打卡、小红书内容、社群承接等方式，让学生从看见内容走向真实体验。',
    stats: ['旺旺：校内路演、试吃、扫码入会、优惠券与话题打卡组合', '珂润：多城多校校园活动及粉丝见面会，结合产品知识与内容分享'],
    lesson: '传播不只是「发一张海报」——内容、参与动作、线下体验和后续承接需要形成完整路径。',
    rotate: -0.8,
  },
]

export default function Cases() {
  return (
    <div className="relative overflow-hidden">
      {/* 页头 */}
      <section className="px-4 pt-14 pb-10 text-center relative">
        <SparkleDoodle className="absolute top-16 left-[8%] w-10 floaty hidden md:block" />
        <StarDoodle className="absolute top-24 right-[10%] w-12 floaty-slow hidden md:block" />
        <span className="sticker inline-block px-5 py-1.5 font-hand text-lg text-[#f0762b] rotate-[-2deg]">
          REAL STORIES
        </span>
        <h1 className="font-hand mt-6 text-4xl md:text-6xl text-white drop-shadow-[0_4px_0_rgba(10,80,125,.5)]">
          我们做过<span className="text-[#ffd23f]">真实的事</span>
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-white/95 font-medium leading-relaxed">
          不说空话。这些是北辰青年历史资料中真实发生过的校园项目——
          你加入后做的，也是这样能被记录、被讲述的事。
        </p>
        <div className="mt-6 mx-auto max-w-2xl sticker-dashed px-5 py-3 flex items-start gap-3 text-left rotate-[0.5deg]">
          <AlertCircle className="w-5 h-5 text-[#f0762b] shrink-0 mt-0.5" />
          <p className="text-sm text-[#3d688a]">
            数据口径说明：以下数字来自不同年份的历史资料，仅用于理解北辰青年过去的高校实践范围，
            不代表当前实时覆盖数量。
          </p>
        </div>
      </section>

      {/* 历史校园网络 */}
      <section className="px-4 pb-14">
        <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
          <PaperCard rotate={-1} tapeColor="tape-orange" className="p-7">
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#f0762b]" />
              <h3 className="font-hand text-2xl text-[#17456b]">2016–2018 年校园团队历史数据</h3>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                ['181 所', '高校（分校区合并统计）'],
                ['28 个', '省份，覆盖全国七大区域'],
                ['70+', '城市，以一二线城市为主并辐射全国'],
                ['75 所', '985 / 211 / 双一流高校（占历史样本 41.43%）'],
              ].map(([n, d]) => (
                <div key={d} className="sticker-dashed p-3 text-center">
                  <p className="font-hand text-3xl text-[#0e7fb8]">{n}</p>
                  <p className="text-xs text-[#3d688a] mt-1">{d}</p>
                </div>
              ))}
            </div>
          </PaperCard>
          <PaperCard rotate={1.2} tapeColor="tape-blue" className="p-7">
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#0e7fb8]" />
              <h3 className="font-hand text-2xl text-[#17456b]">2023–2024 年首席校园运营官数据</h3>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-4">
              {[
                ['94 所', '高校'],
                ['25 个', '省份'],
                ['52 个', '城市'],
              ].map(([n, d]) => (
                <div key={d} className="sticker-dashed p-3 text-center">
                  <p className="font-hand text-3xl text-[#0e7fb8]">{n}</p>
                  <p className="text-xs text-[#3d688a] mt-1">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-[#3d688a] leading-relaxed">
              这不是简单的「数量变化」，而是运营思路的演进：从尽可能广的覆盖，
              转向更聚焦地建设重点区域、重点学校和更稳定的协作关系。
            </p>
          </PaperCard>
        </div>
      </section>

      {/* 案例卡片 */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-5xl">
          <SectionTitle kicker="CASE FILES" title={<>代表性高校项目案例</>} />
          <div className="space-y-10">
            {CASES.map((c) => (
              <PaperCard key={c.name} rotate={c.rotate} className="p-7 md:p-9" tapeColor="tape-white">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div
                    className="w-16 h-16 rounded-2xl border-[3px] border-white shadow-md flex items-center justify-center shrink-0 rotate-[-4deg]"
                    style={{ background: c.color }}
                  >
                    <c.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="inline-block text-xs font-bold text-white bg-[#1b9bd7] rounded-full px-3 py-1 rotate-[-1deg]">
                      {c.tag}
                    </span>
                    <h3 className="font-hand text-2xl md:text-3xl text-[#17456b] mt-2">{c.name}</h3>
                    <p className="mt-3 text-[#3d688a] leading-relaxed">{c.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {c.stats.map((s) => (
                        <span key={s} className="sticker-dashed px-3.5 py-1.5 text-sm font-bold text-[#0e7fb8]">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-start gap-2.5 bg-[#fff7e0] rounded-xl p-4 border-2 border-dashed border-[#ffd23f]">
                      <Lightbulb className="w-5 h-5 text-[#f0a500] shrink-0 mt-0.5" />
                      <p className="text-sm text-[#7a5b16] leading-relaxed">
                        <span className="font-bold">值得学习：</span>
                        {c.lesson}
                      </p>
                    </div>
                  </div>
                </div>
              </PaperCard>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="font-hand text-2xl md:text-3xl text-white drop-shadow-[0_2px_0_rgba(10,80,125,.4)]">
              下一个被记录的案例，由你和你的校园团队来写
            </p>
            <Link to="/join" className="btn-sticker bg-[#ff8a3d] text-white text-xl mt-6 inline-flex">
              加入我们 <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
