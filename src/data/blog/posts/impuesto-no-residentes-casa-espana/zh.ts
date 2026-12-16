import type { BlogPostContent } from '../../types';

export const zh: BlogPostContent = {
  slug: 'spain-non-resident-tax-home',
  title: '西班牙非居民税：房子不出租，每年也要交的税',
  subtitle: '住在国外的业主，在西班牙有一套不出租的房子，每年要交什么税、什么时候交、2027 年起有什么变化，以及从没交过会怎样。',
  seoTitle: '西班牙非居民房产税（210 表）：不出租也要交',
  metaDescription:
    '住在国外、在西班牙有一套不出租的房子，每年都要交一笔税。这是什么税、申报期限、2027 年的变化，以及没交的年份会怎样。',
  excerpt:
    '住在国外、在西班牙有房子但不出租，每年也要为这套房子交税。我用简单的话说明这是什么税、什么时候交，以及从没交过会怎样。',
  authorRole: '具备西班牙房地产经纪人（API）资格，房地产估值专家（Perito Judicial Inmobiliario）',
  readingTime: '阅读约 7 分钟',
  updatedLabel: '更新于 2026 年 12 月',
  blocks: [
    {
      type: 'p',
      text: '今天早上起床后，我看到[西班牙税务局的一则通知](https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/impuesto-sobre-renta-no-residentes/modelo-210-irnr______a-no-residentes-permanente_/nota-modificaciones-plazos-presentacion-modelo-210.html)，内容是**非居民所得税**（Impuesto sobre la Renta de No Residentes）申报期限的变化。',
    },
    {
      type: 'p',
      text: '我马上想到了我的外国客户，也想到所有在西班牙买房的外国人。很多人并不知道，买下房子以后，每年都要交这笔税。',
    },
    {
      type: 'p',
      text: '这是一个常见的问题。在西班牙有一套房子，是不是每年都要交税？答案是肯定的。不是每个人都知道，也不是每个中介都会说明，因为这件事发生在买房之后。所以最好在买房之前就了解清楚。',
    },
    {
      type: 'p',
      text: '金额并不大。麻烦在于不知道它的存在，因为它会一年一年累积下来，而您可能一直没有察觉。',
    },
    {
      type: 'p',
      text: '所以我想写这篇文章，用简单的方式告诉您这是什么税、什么时候交，以及有哪些地方值得检查。这笔税在全西班牙都适用。我的工作范围在锡切斯（Sitges）到卡拉费尔（Calafell）之间，如果您的房子在这一带，欢迎给我发消息，我会把各个市镇适用到 2026 年度的比例发给您。',
    },
    {
      type: 'p',
      text: '从 2027 年起，这项税的一些规则会改变，包括缴纳的期限和计算方式。',
    },

    { type: 'h2', text: '这是什么税，谁需要交' },
    {
      type: 'p',
      text: '如果您住在西班牙以外，在这里有一套不出租的房子，西班牙税务局认为这套房子对您是有价值的，即使它没有给您带来任何收入，因为您随时可以使用它。所以税务局会给这套房子算出一笔实际上并不存在的收入，也就是一笔虚拟的收入，再对这笔收入征税。这笔虚拟收入叫做**推定收入**（renta imputada），对应的税就是**非居民所得税**，也就是大家常说的西班牙非居民税。',
    },
    { type: 'p', text: '同时符合下面三点，就和您有关。' },
    {
      type: 'ul',
      items: [
        '**您住在西班牙以外。** 也就是说，您的税务居民身份，也就是您报税的国家，在别的地方。',
        '**您在西班牙有一套住房**，不论是自己使用还是空置。',
        '**您没有出租**，或者一年中只出租一段时间。',
      ],
    },
    {
      type: 'p',
      text: '申报时使用税务局的一份表格，叫做 **210 表**（modelo 210）。如果房子属于两个人，比如一对夫妻，每个人都要按照自己的份额各自申报。',
    },

    { type: 'h2', text: '金额由什么决定' },
    {
      type: 'p',
      text: '您要交多少，不取决于房子当初的购买价格，而取决于它的**房产登记价值**（也叫地籍价值，valor catastral）。这是西班牙地籍局（Catastro）给出的官方价值，地籍局是记录全国所有房产的公共登记机构。这个价值通常比市场价低很多，您可以在 IBI 缴费单上找到它。IBI 是房产税（Impuesto sobre Bienes Inmuebles），业主每年交给市政府。',
    },
    {
      type: 'p',
      text: '税务局会取这个价值的一部分，也就是一个百分比，这部分就是那笔虚拟收入。到 2026 年为止，这个百分比取决于房子所在的市镇，因为地籍局并不是在同一年重新评估所有市镇的价值。有的市镇是 1.1%，有的是 2%。这适用于 2026 年度以及之前的年份。',
    },
    {
      type: 'p',
      text: '从 2027 年起，法律改变，不再按市镇规定不同的比例，只看房产登记价值。如果您在西班牙有不止一套房产，所有房产的价值要加在一起计算。前 10 万欧元按 1.1% 计算，超过的部分按稍高的比例计算。',
    },
    {
      type: 'p',
      text: '这项改变不会追溯以前。每一年都按照当年有效的规则计算，所以 2022 年或 2025 年，仍然按各市镇的比例计算。',
    },
    {
      type: 'p',
      text: '税就是对这笔虚拟收入征收的。如果您住在欧盟国家、冰岛、挪威或列支敦士登，税率是 **19%**；如果住在其他任何国家，包括中国和英国，税率是 **24%**。',
    },
    {
      type: 'p',
      text: '重要的是记住这两个信息。IBI 缴费单上的房产登记价值，以及房子所在的市镇。有了这两个信息，我们就能看出适用于您的比例，以及您每年要交多少。',
    },

    { type: 'h2', text: '什么时候交，2027 年起有什么变化' },
    {
      type: 'p',
      text: '这项税是在第二年缴纳的。2025 年的税在 2026 年交，以后每年都是这样。',
    },
    {
      type: 'ul',
      items: [
        '**2025 年的税**可以在 2026 年 12 月 31 日之前申报。如果您在网上申报，并选择从银行账户直接扣款，最后一天是 12 月 28 日。',
        '**从 2026 年的税开始**，可以开始缴纳的日期改变了。以前是从 1 月 1 日开始，今后改为从 4 月 1 日开始。最后一天仍然是 12 月 31 日。例如，2026 年的税在 2027 年 4 月 1 日到 12 月 31 日之间缴纳。',
      ],
    },

    { type: 'h2', text: '如果一年中只出租一段时间' },
    {
      type: 'p',
      text: '如果您只把房子出租几个月，这项税只按没有出租的天数计算。如果您是在年中买入或卖出房子，也是一样，只计算房子属于您的天数。',
    },
    {
      type: 'p',
      text: '收到的租金是另外一回事。租金要单独申报，同样使用 210 表，并有自己的期限。',
    },

    { type: 'h2', text: '如果从来没有交过，法律怎么规定？' },
    {
      type: 'p',
      text: '这种情况是可能发生的，尤其是买房时没有人向您提过这项税。下面是法律的规定。',
    },
    {
      type: 'ul',
      items: [
        '**没交的税，税务局可以在四年内追缴。** 四年过后，这笔欠税就过了追征时效（prescripción），也就是失效了。如果四年过去，税务局一直没有追缴，就不能再追缴了。每一年分开计算。例如，2022 年的税可以交到 2023 年 12 月 31 日，税务局可以追缴到 2027 年 12 月 31 日。过了这个日期，这一年就过了时效，不能再追缴。',
        '**如果税务局联系您，期限会重新计算。** 在这四年里，如果税务局就这项税向您发出任何正式通知，或者您自己提交了缴税的申报，四年的期限就从头开始计算。',
        '**某一年将来会过时效，并不代表在此之前没有风险。** 在这四年里，税务局可能因为任何原因查看您的情况，发现有些年份没有交。',
        '**如果在税务局要求之前自己补交，费用较低。** 您要交欠下的税款，再加一笔因逾期产生的小额附加费，附加费会随着月份增加。不会有罚款。',
        '**如果税务局先找上您，费用较高。** 您要交欠下的税款，再加利息，税务局还可能另外处以罚款。',
      ],
    },

    { type: 'h2', text: '将来卖房的时候' },
    {
      type: 'p',
      text: '住在国外的人在西班牙卖房时，买方必须从房款中扣留一部分交给税务局，作为卖方出售房产应缴税款的预付。这时税务局知道是谁在卖房、房子从什么时候起属于他，也可以核查这项税是否有没交的年份。',
    },
    {
      type: 'p',
      text: '这并不意味着以前所有的年份都会被追缴。前面说过，已经过了时效的年份不能再追缴，最多只会追缴最近四年。即使如此，最好在卖房之前把一切都处理好。以后我会再写一篇文章，介绍住在国外时如何在西班牙卖房。',
    },

    { type: 'h2', text: '需要准备什么，可以问谁' },
    {
      type: 'p',
      text: '如果您在海边有房子，但不知道这项税有没有交，请准备好下面三样东西。',
    },
    {
      type: 'ul',
      items: [
        '**您的 NIE**，也就是您在西班牙的外国人身份号码。',
        '**最近一张 IBI 缴费单**，上面有房产登记价值。',
        '**房产契约**（escritura），用来确认购买日期，以及房子中属于您的份额。',
      ],
    },
    {
      type: 'p',
      text: '有了这些，一家熟悉非居民业务的 gestoría（办理行政和税务手续的事务所）就可以告诉您哪些年份还没交，并帮您申报。',
    },

    { type: 'h2', text: '我可以怎样陪伴您' },
    {
      type: 'p',
      text: '我陪伴的很多客户，在这里有他们的第二居所。除了帮他们买房、卖房或出租，我也会留意房子随着时间需要处理的事情，比如期限、文件，以及影响他们的规定变化。需要的时候，我会和合作伙伴网络（gestoría、律师、技术人员）一起，按照每个情况的需要来处理。',
    },
  ],
  summaryTitle: '要点',
  summary: [
    '住在国外、在西班牙有一套不出租的房子，每年都要交一笔小额的税（210 表）。',
    '金额取决于房产登记价值（在 IBI 缴费单上），到 2026 年为止还取决于房子所在的市镇。从 2027 年起不再按市镇计算，以前的年份仍按当时的规则计算。',
    '2025 年的税在 2026 年 12 月 31 日前缴纳。从 2026 年的税开始，缴纳期为第二年的 4 月 1 日到 12 月 31 日。',
    '每一年的税可以在四年内追缴，之后就过了时效。自己逾期申报要交附加费，如果是税务局追缴，可能会有罚款。',
    '卖房时，税务局可以核查是否有尚未过时效的年份没交，所以最好把一切处理好再卖房。',
  ],
  ctaTitle: '您在锡切斯（Sitges）到卡拉费尔（Calafell）一带有房子，又住在国外吗？',
  ctaText: '如果您几年前买了房，但不确定这项税有没有交，欢迎给我发消息，我们一起看看，没有任何义务。',
  ctaButton: '给我发消息',
  sourcesTitle: '官方资料来源',
  sources: [
    { label: '西班牙税务局：210 表新期限的通知（西班牙语）', url: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/impuesto-sobre-renta-no-residentes/modelo-210-irnr______a-no-residentes-permanente_/nota-modificaciones-plazos-presentacion-modelo-210.html' },
    { label: '西班牙税务局：非居民申报表格和期限（英语）', url: 'https://sede.agenciatributaria.gob.es/Sede/en_gb/no-residentes/irnr-sin-establecimiento-permanente/declaracion-irnr-sin-establecimiento-permanente/modelo-plazo-declaracion.html' },
    { label: '西班牙税务局：非居民自用住房的推定收入，计税基础、比例、天数及 19% 和 24% 的税率（西班牙语）', url: 'https://sede.agenciatributaria.gob.es/Sede/no-residentes/irnr-sin-establecimiento-permanente/cuestiones-especificas-sobre-tributacion-inmuebles/renta-imputada-inmueble-urbano-uso-propio.html' },
    { label: 'Orden HAC/623/2026（6 月 12 日）：210 表的新期限（BOE，西班牙官方公报）', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13573' },
    { label: '西班牙税务局：推定收入的计算（2027 年起的分级比例）（西班牙语）', url: 'https://sede.agenciatributaria.gob.es/Sede/vivienda-otros-inmuebles/imputacion-rentas-inmobiliarias/calculo-renta-imputada.html' },
    { label: 'Real Decreto-ley 29/2026（10 月 6 日）第 6 条：2027 年起的变化（BOE）', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823' },
    { label: '西班牙地籍总局：各市镇最近一次价值评估的年份', url: 'https://www.sedecatastro.gob.es/portalcatastro/CoeficientesPonencias.aspx' },
    { label: '第 58/2003 号《税收总法》：第 27 条（附加费）、第 66 至 68 条（时效及中断）和第 191 条（罚款）（BOE）', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186' },
    { label: '西班牙税务局：买方向非居民购买房产时的预扣（西班牙语）', url: 'https://sede.agenciatributaria.gob.es/Sede/no-residentes/irnr-sin-establecimiento-permanente/retenciones-irnr-sin-establecimiento-permanente/retencion-adquirente-inmueble.html' },
  ],
  disclaimer:
    '一般性信息，更新于 2026 年 12 月 16 日。每个情况都不同，在申报或补缴这项税之前，请向熟悉非居民业务的 gestoría 确认您的情况。',
};
