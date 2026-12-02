export const REPO_URL = 'https://github.com/KuaYueTeam/KuaYue'
export const KASUGA_URL = 'https://github.com/KasugaLibGroup/KasugaLibNext'

export type StockCategory =
  | '机车'
  | '客车'
  | '货车'
  | '转向架'
  | '动车组'
  //| '供电与联锁'
  //| '站车设施与餐饮'

export interface RollingStock {
  code: string
  name: string
  category: StockCategory
  kind: string
}

export const rollingStock: RollingStock[] = [
  // 机车
  { code: 'DF5', name: '东风5型', category: '机车', kind: '由唐山机车车辆厂、大连机车车辆厂、青岛四方机车车辆厂于1976年至2006年间生产的调车用柴油机车，车辆功率1040kw，最高速度100km/h。' },
  { code: 'DF11', name: '东风11型', category: '机车', kind: '东风11型准高速客运内燃机车，常州戚墅堰机车车辆厂制造，车辆功率3040kw，最高速度170km/h。' },
  { code: 'DF11G', name: '东风11G型', category: '机车', kind: '东风11G型双机重联准高速客运内燃机车，常州戚墅堰机车车辆厂制造，车辆功率2x3040kw，最高速度170km/h，可向旅客列车提供AC380V或DC600V的电力。' },
  { code: 'DF21', name: '东风21型', category: '机车', kind: '由青岛四方机车车辆厂于2001年6月研制的新一代电力传动的米轨专用内燃机车，用于替换老旧的东方红21型，车辆功率1455kw，最高速度60km/h。'},
  { code: 'DFH21', name: '东方红21型', category: '机车', kind: '由青岛四方机车车辆厂于1977年至1988年间生产的液力传动米轨内燃机车，用于云南省与越南间的米轨铁路客货运及调车任务，车辆功率810kw，最高运行速度50km/h。' },
  { code: 'SS3', name: '韶山3型', category: '机车', kind: '由株洲电力机车厂、株洲电力机车研究所于1979年研制的干线货运交直传动电力机车，最大功率可达4800kw，最高速度100km/h。' },
  { code: 'SS8', name: '韶山8型', category: '机车', kind: '由株洲电力机车厂、株洲电力机车研究所于1991年至1994年间研制的准高速干线客运交直传动电力机车，车辆功率3600kw，最高速度170km/h，曾在实验时跑出240km/h的“中国铁路第一速。”' },
  { code: 'HXD3D', name: '和谐电3D型', category: '机车', kind: '由中国北车集团大连机车车辆有限公司于2013年起生产，中车大同电力机车有限公司参与制造的准高速交流传动六轴干线客运电力机车，总功率7200kw，最高速度160km/h。' },
  { code: 'JY290', name: '金鹰 JY290', category: '机车', kind: '金鹰重工研制生产的工务轨道车，用途广泛，拥有多种改型和变体以适配各种任务需求。' },

  //动车组
  { code: 'CR200J', name: '复兴号CR200J型动力集中电力动车组', category: '动车组', kind: '中国铁路复兴号系列的160km/h级动力集中型动车组，动力车采用FXD1型、FXD3型电力机车为原型，拖车基于成熟的25T型客车平台开发。' },

  // 客车
  { code: '22', name: '22型客车', category: '客车', kind: '中国铁路第二代主型铁路客车，长度23.6m，22型客车于1959年开始生产，直至1994年停止生产，车体侧墙的加强筋是其显著的特征。' },
  //{ code: '25', name: '25型通用车', category: '客车', kind: '' },
  { code: '25B', name: '25B型客车', category: '客车', kind: '由长春客车厂设计，于1992年至2010年间制造的非空调列车，用于替换22型列车，最高运营速度120km/h。' },
  { code: '25G', name: '25G型客车', category: '客车', kind: '由长春客车厂设计，于1992年开始制造的空调列车，可由空调发电车或机车集中供电，为25A型列车的改进型，是当前应用最广泛的普速客车型号。特征为红白涂装配橙色腰线，后续采用统型涂装，最高运营速度120km/h。' },
  { code: '25K', name: '25K型客车', category: '客车', kind: '由长春客车厂、唐山机车车辆厂、四方机车车辆厂和南京浦镇车辆厂于1996年至2003年间生产，基于25Z型客车改进，特征为蓝白涂装配红色腰线，后续采用统型涂装，最高运行速度140km/h。' },
  { code: '25T', name: '25T型客车', category: '客车', kind: '由青岛四方-庞巴迪-鲍尔铁路运输设备有限公司为中国铁路第五次大提速开行直达特快列车而设计的客车车体，衍生自比利时国铁I11型动力集中动车组拖车及25K型客车，并作为BSP25T型客车于2002年开始量产。2004年起，完全国产化25T型客车开始生产，特征为蓝白涂装和灰色车顶，国产25T型客车具有灰色裙板，后续均采用统型涂装，最高运行时速为160km/h,' },
  { code: '25Z', name: '25Z型客车', category: '客车', kind: '由长春轨道客车、四方机车车辆厂及南京浦镇车辆厂于1993-1996年间制造的准高速客车，“Z”意为准高速，该型客车在各路局涂装并不统一，后续归为25K型客车统筹管理，最高运行速度140km/h' },
  { code: 'M1', name: 'M1型客车', category: '客车', kind: '由唐山机车车辆厂于1991年投产的米轨专用客车，曾承担中越国际联运客车任务、短途客运及通勤任务，构造速度80km/h' },
  //资料暂无法查证 //{ code: 'JY30', name: 'JY30宿营车', category: '客车', kind: '' },

  // 货车
  { code: 'C70', name: 'C70型敞车', category: '货车', kind: '根据原铁道部科技研究开发计划“25t轴重通用敞车的研制”及70t级新型通用敞车设计任务书而研制，基于C64型敞车改进的多用途敞车，载重70吨，容积77立方米，最高运行速度120km/h。' },
  { code: 'NX70', name: 'NX70型平车', category: '货车', kind: '由中车齐车集团主导研发，用于运输体积或重量较大的货物或用于装载集装箱，并能适应国防需要装载军用装备的通用平车。最高载重可达70t，最高运行速度120km/h。' },

  // 转向架与轨道
  { code: 'SW220K', name: 'SW-220K 转向架', category: '转向架', kind: '25T型客车所用准高速客车转向架，运用时速160km/h' },
  { code: 'PK209P', name: 'PK209P 转向架', category: '转向架', kind: '25B型客车所用转向架，运用时速120km/h' },
  { code: 'CW2', name: 'CW-2 转向架', category: '转向架', kind: '25K及25Z型客车所用转向架，构造时速160km/h，运用时速140km/h' },
  { code: 'SW160', name: 'SW-160 转向架', category: '转向架', kind: '25K及25Z型客车所用转向架，构造时速160km/h，运用时速140km/h' },
  { code: 'MKZ', name: 'MKZ系列转向架', category: '转向架', kind: '米轨专用货车转向架' },
  { code: 'TKZ1/TKZ2', name: 'TKZ系列转向架', category: '转向架', kind: '米轨专用客车转向架' },
  { code: 'ZK6', name: 'ZK6转向架', category: '转向架', kind: '货车专用转向架' },
  //{ code: 'QJ', name: '前进型动/导轮', category: '转向架与轨道', kind: '蒸汽机车连杆动轮组与前导轮转向架' },
  //{ code: 'STD / GUARD', name: '标准轨与护轮轨', category: '转向架与轨道', kind: '1435 mm 标准轨距道砟木枕轨、桥面护轮轨' },
  //{ code: 'METER / TIELESS', name: '米轨 · 无砟 · 无枕轨', category: '转向架与轨道', kind: '米轨窄轨线、高速无砟整体道床与检查坑无枕轨道' },

  // 供电与联锁
  //{ code: 'PILLAR-C / H', name: '等距圆 · H型钢支柱', category: '供电与联锁', kind: '直线与站场区段基础接触网支柱，支持分体拼接高度' },
  //{ code: 'PILLAR-STEEL', name: '矩形格构钢柱', category: '供电与联锁', kind: '多股道跨线站场重型格构钢柱与横腹板混凝土支柱' },
 // { code: 'TRUSS-PORTAL', name: '角钢 / 钢管硬横跨', category: '供电与联锁', kind: '单层与双层跨线硬横跨桁架、连接件及中央倒立柱' },
 // { code: 'INSULATOR-ARM', name: '悬垂绝缘子与定位支架', category: '供电与联锁', kind: 'A/B/C/D 四类内外侧接触网定位腕臂与支持偏移微调' },
 // { code: 'END-WEIGHT', name: '接触网挂线与路端配重', category: '供电与联锁', kind: '自动张力补偿配重坠砣与跨距悬链线悬挂导电网' },
 // { code: 'PANTOGRAPH', name: 'HXD3D 单臂受电弓', category: '供电与联锁', kind: '电力机车受流核心部件，支持手动或列车动作联动升降' },
 // { code: 'INTERLOCKING', name: '车站控制器与联锁信号', category: '供电与联锁', kind: '虚拟轨道图监控、进出站信号机、轨道绝缘节与时刻表拆合' },

  // 站车设施与餐饮
 // { code: 'DRIVE-DESK', name: '内燃机通用驾驶台', category: '站车设施与餐饮', kind: '双联车载仪表屏、制动手柄与牵引级位操舵控制器' },
  //{ code: 'DOUBLE-SEAT', name: '双驾驶座', category: '站车设施与餐饮', kind: '正副司机双位乘坐操控台，支持第一/第三人称视角驾驶' },
  //{ code: 'BLUEPRINT-DESK', name: '蓝图桌与研发科技树', category: '站车设施与餐饮', kind: '生存模式核心工作台，加工耐候钢并解锁机车与电路蓝图' },
 // { code: 'LIVERY-SIGN', name: '申必刷子 · 水牌与贴纸', category: '站车设施与餐饮', kind: 'HSV 车身调色模板分享、运行区段水牌刻字与车厢铭牌贴纸' },
 // { code: 'TEA-STOVE', name: '列车茶炉', category: '站车设施与餐饮', kind: '客车走廊开水房设备 · 手持干脆面右键可现场冲泡开水' },
  //{ code: 'PROVISIONS', name: '铁路餐饮全家桶', category: '站车设施与餐饮', kind: '冲泡方便面（小心别端着跳车）、火车盒饭、六香卤蛋与跨可乐' },
 // { code: 'PLATFORM-PSD', name: '站台屏蔽门与雨棚', category: '站车设施与餐饮', kind: '站台安全屏蔽门、耐候钢建筑构件、日光灯与路徽装饰' },
]

export interface GameplayFeature {
  title: string
  summary: string
  detail: string
}

export const gameplayFeatures: GameplayFeature[] = [
  {
    title: '分体方块现场拼装',
    summary: '每一台机车与客车都不是整块召唤，而是由车头、排障器、地板、厢板、门窗与车顶方块亲手搭建。',
    detail: '支持对开塞拉门、可开合车窗、侧百叶、冷却风扇与烟囱，搭配折棚风挡与车钩连接成完整编组。',
  },
  {
    title: '蓝图研发与耐候钢体系',
    summary: '在生存模式中建造蓝图桌、制备耐候钢与高分子材料，逐步解锁机车、客车总体设计与电路组件。',
    detail: '耐候钢方块还拥有从金属本色到斑驳锈蚀的外观变化，适合搭建车站雨棚、跨线桥与站场构筑物。',
  },
  {
    title: '自定义涂装、水牌与贴纸',
    summary: '使用刷子、带颜色的刷子或申必刷子调节车身涂装，保存常用配色方案并在车厢侧板挂牌标记。',
    detail: '右键下厢板即可放置运行区段水牌并实时编辑文字，配合车厢号、速度等级与车种贴纸还原真车铭牌。',
  },
  {
    title: '接触网架设与受电弓联动',
    summary: '沿线路竖立等距圆钢、H 型钢或格构钢支柱，加挂硬横跨、绝缘子、接触网线与路端配重。',
    detail: '电力机车顶部配备可手动切换升降闭合的单臂受电弓，搭配双驾驶座与内燃通用驾驶台操控运行。',
  },
  {
    title: '车站控制器与信号联锁',
    summary: '通过车站控制器查看虚拟轨道图，配置进站、出站与简易信号机，并使用轨道绝缘节划分闭塞区间。',
    detail: '支持车站调度与值班联动记录运行日志；多列车合并或车钩解挂时，时刻表可随编组独立拆分或保留。',
  },
  {
    title: '车厢内饰与铁路餐饮',
    summary: '在客车内部布置多色硬座、软席、行李架、卫生间与照明灯具，并放置茶炉为乘客提供热水。',
    detail: '手持干脆面右键茶炉即可冲泡热腾腾的方便面；此外还有可返还餐盒的火车盒饭、卤蛋、火腿肠与可乐。',
  },
]

export type ModelKey =
  | 'df11'
  | 'df11g-head'
  | 'df11g'
  | 'hxd3d'
  | 'ss3'
  | 'sw220k-bogey'
  | 'overhead-gantry'
  | 'station-facilities'

export type PartKey = 'all' | 'head' | 'cowcatcher' | 'body' | 'roof' | 'underbody' | 'track'
export type ViewPresetKey = 'overview' | 'trackside' | 'cab' | 'bogey'
export type PageSectionKey = 'top' | 'features' | 'example' | 'gallery' | 'stock' | 'getting-started'

export interface SectionCameraMeta {
  id: PageSectionKey
  label: string
}

export const sectionCameraList: SectionCameraMeta[] = [
  { id: 'top', label: '全景巡航' },
  { id: 'features', label: '路基近景' },
  { id: 'example', label: '交互检视' },
  { id: 'gallery', label: '实景光影' },
  { id: 'stock', label: '侧视谱系' },
  { id: 'getting-started', label: '前瞻调度' },
]

export const modelScaleById: Record<ModelKey, number> = {
  df11: 1.0,
  'df11g-head': 0.72,
  df11g: 1.48,
  hxd3d: 1.0,
  ss3: 0.98,
  'sw220k-bogey': 0.42,
  'overhead-gantry': 0.65,
  'station-facilities': 0.48,
}

export function getHeroNoseCameraPose(modelId: ModelKey): CameraPose {
  switch (modelId) {
    case 'df11':
      return { position: [-14.0, 3.65, 6.9], target: [-7.8, 2.55, 0] }
    case 'hxd3d':
      return { position: [-13.8, 3.75, 6.9], target: [-7.6, 2.6, 0] }
    case 'ss3':
      return { position: [-13.4, 3.75, 6.8], target: [-7.2, 2.65, 0] }
    case 'df11g':
      return { position: [-25.0, 3.75, 7.2], target: [-18.6, 2.55, 0] }
    case 'df11g-head':
      return { position: [-7.6, 3.55, 6.6], target: [-1.4, 2.45, 0] }
    default: {
      const spec = showcaseModels.find((m) => m.id === modelId) ?? showcaseModels[0]
      return { position: [...spec.defaultCamera], target: [...spec.defaultTarget] }
    }
  }
}

export function getSectionCameraPose(section: PageSectionKey, modelId: ModelKey): CameraPose {
  const s = modelScaleById[modelId]
  switch (section) {
    case 'top':
      return getHeroNoseCameraPose(modelId)
    case 'features':
      return {
        position: [-18.5 * s, 6.8 * Math.max(0.92, s * 0.8), 16.5 * s],
        target: [0, 2.2, 0],
      }
    case 'gallery':
      return {
        position: [-10.5 * s, 3.3 * Math.max(0.88, s * 0.85), -14.8 * s],
        target: [0, 2.0, 0],
      }
    case 'stock':
      return {
        position: [2.5 * s, 5.0 * Math.max(0.9, s * 0.85), 19.0 * s],
        target: [0, 1.9, 0],
      }
    case 'getting-started':
      return {
        position: [13.5 * s, 6.2 * Math.max(0.88, s * 0.85), -10.5 * s],
        target: [-5.5 * s, 2.2, 0],
      }
    default: {
      const spec = showcaseModels.find((m) => m.id === modelId) ?? showcaseModels[0]
      return {
        position: [...spec.defaultCamera],
        target: [...spec.defaultTarget],
      }
    }
  }
}

export interface CameraPose {
  position: [number, number, number]
  target: [number, number, number]
}

export interface PartOverrideSpec {
  label: string
  description: string
  craftNote: string
}

export interface ShowcaseModelSpec {
  id: ModelKey
  label: string
  category: '机车车辆' | '非车体组件'
  url: string
  subtitle: string
  dimensions: string
  cruisable: boolean
  showCorridor: boolean
  scrollTrack: boolean
  defaultCamera: [number, number, number]
  defaultTarget: [number, number, number]
  minDistance: number
  maxDistance: number
  visibleParts: PartKey[]
  partOverrides?: Partial<Record<PartKey, PartOverrideSpec>>
  viewPresets: Record<ViewPresetKey, CameraPose>
  partCameras: Partial<Record<PartKey, CameraPose>>
}

export const viewPresetLabels: Array<{ id: ViewPresetKey; label: string }> = [
  { id: 'overview', label: '全景视角' },
  { id: 'trackside', label: '路基仰视' },
  { id: 'cab', label: '前瞻平视' },
  { id: 'bogey', label: '底盘近景' },
]

export const showcaseModels: ShowcaseModelSpec[] = [
  {
    id: 'df11',
    label: 'DF11 整车拼装',
    category: '机车车辆',
    url: '/models/df11.glb',
    subtitle: '东风11型内燃机车完整单节编组（23×6×5 方块），两端对称布置驾驶室与流线车头。',
    dimensions: '23 × 6 × 5 方块 · 双端驾驶室',
    cruisable: true,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-15.5, 6.2, 13.5],
    defaultTarget: [0, 2.2, 0],
    minDistance: 4,
    maxDistance: 42,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'underbody', 'track'],
    viewPresets: {
      overview: { position: [-15.5, 6.2, 13.5], target: [0, 2.2, 0] },
      trackside: { position: [-17.5, 1.85, 5.4], target: [-1.5, 2.4, 0] },
      cab: { position: [-9.2, 3.8, -0.5], target: [-28.0, 2.8, 0] },
      bogey: { position: [-9.6, 1.35, 4.4], target: [-6.0, 0.9, 0] },
    },
    partCameras: {
      all: { position: [-15.5, 6.2, 13.5], target: [0, 2.2, 0] },
      head: { position: [-14.2, 4.4, 5.4], target: [-9.2, 3.0, 0] },
      cowcatcher: { position: [-13.6, 2.2, 4.6], target: [-9.8, 1.1, 0] },
      body: { position: [0.5, 3.6, 10.6], target: [0, 2.7, 0] },
      roof: { position: [7.5, 8.8, 7.8], target: [0, 4.6, 0] },
      underbody: { position: [-9.2, 1.6, 5.4], target: [-6.0, 1.0, 0] },
      track: { position: [9.5, 2.8, 7.2], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'hxd3d',
    label: 'HXD3D 电力机车',
    category: '机车车辆',
    url: '/models/hxd3d.glb',
    subtitle: '和谐电 3D 型大功率交流客运电力机车（23×6×5 方块），红白涂装搭配单臂受电弓与三轴转向架。',
    dimensions: '23 × 6 × 5 方块 · 交流客运电力机车',
    cruisable: true,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-16.2, 6.6, 14.0],
    defaultTarget: [0.4, 2.5, 0],
    minDistance: 4,
    maxDistance: 42,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'underbody', 'track'],
    partOverrides: {
      all: {
        label: '整车全景',
        description: '完整拼装的 HXD3D 电力机车，车顶一端降弓、另一端单臂受电弓升起以衔接电气化区段接触网。',
        craftNote: '在蓝图桌研读和谐3D总体设计与电力电路图后，按车体、三轴转向架与受电弓分块装配成型。',
      },
      roof: {
        label: '单臂受电弓与顶盖',
        description: '模组内置高精度五连杆单臂受电弓模型（底座、下臂、拉杆、上臂与滑板弓头），随升弓指令联动运动。',
        craftNote: 'HXD3D 受电弓支持设定目标接触网导线高度，在 Create 列车运行期间实时贴合线路导高起伏。',
      },
      underbody: {
        label: '三轴转向架与车底设备',
        description: '配备前后端 HXD3D 专属三轴构架与 1260 mm 大直径动轮，中部悬挂主变压器风道与车底设备舱。',
        craftNote: '每个转向架拥有三组独立旋转轴轮对，配合车底设备模块构成大功率干线客运底盘。',
      },
    },
    viewPresets: {
      overview: { position: [-16.2, 6.6, 14.0], target: [0.4, 2.5, 0] },
      trackside: { position: [-17.2, 1.9, 5.6], target: [-1.0, 2.6, 0] },
      cab: { position: [-8.8, 3.8, -0.4], target: [-28.0, 2.9, 0] },
      bogey: { position: [-9.2, 1.45, 4.6], target: [-5.5, 1.0, 0] },
    },
    partCameras: {
      all: { position: [-16.2, 6.6, 14.0], target: [0.4, 2.5, 0] },
      head: { position: [-14.0, 4.3, 5.6], target: [-9.0, 3.0, 0] },
      cowcatcher: { position: [-13.5, 2.1, 4.6], target: [-9.6, 1.1, 0] },
      body: { position: [0.8, 3.6, 10.6], target: [0.5, 2.7, 0] },
      roof: { position: [10.8, 8.6, 6.4], target: [6.0, 5.3, 0] },
      underbody: { position: [-9.0, 1.6, 5.2], target: [-5.5, 1.0, 0] },
      track: { position: [9.5, 2.8, 7.2], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'ss3',
    label: 'SS3 韶山3型',
    category: '机车车辆',
    url: '/models/ss3.glb',
    subtitle: '韶山3型六轴交直传动电力机车（22×6×5 方块），经典双司机室棱角外观与车顶高压布线总成。',
    dimensions: '22 × 6 × 5 方块 · 经典干线电力机车',
    cruisable: true,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-15.8, 6.6, 13.8],
    defaultTarget: [0, 2.5, 0],
    minDistance: 4,
    maxDistance: 42,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'underbody', 'track'],
    partOverrides: {
      all: {
        label: '整车全景',
        description: '由早/晚期车头、侧百叶窗厢板、车底主变压器以及车顶布线天窗构成的韶山3型干线电力机车。',
        craftNote: '机车两端保留经典多片式司机室前窗与对开端门，适合在货运与普速客运线网充当主力牵引机车。',
      },
      roof: {
        label: '车顶布线总成与受电弓',
        description: '集成 SS3 车顶高压绝缘子布线总成、观察天窗与通风百叶帽，搭配两端单臂受电弓底座。',
        craftNote: '电力机车可与架空硬横跨接触网协同运营，升弓即可体现真实的电气化铁路编组风貌。',
      },
    },
    viewPresets: {
      overview: { position: [-15.8, 6.6, 13.8], target: [0, 2.5, 0] },
      trackside: { position: [-16.8, 1.9, 5.5], target: [-1.0, 2.5, 0] },
      cab: { position: [-8.6, 3.8, -0.4], target: [-28.0, 2.9, 0] },
      bogey: { position: [-8.8, 1.45, 4.5], target: [-5.2, 0.95, 0] },
    },
    partCameras: {
      all: { position: [-15.8, 6.6, 13.8], target: [0, 2.5, 0] },
      head: { position: [-13.6, 4.3, 5.5], target: [-8.6, 3.0, 0] },
      cowcatcher: { position: [-13.2, 2.1, 4.5], target: [-9.2, 1.1, 0] },
      body: { position: [0.5, 3.6, 10.4], target: [0, 2.7, 0] },
      roof: { position: [9.8, 8.6, 6.2], target: [4.8, 5.3, 0] },
      underbody: { position: [-8.8, 1.6, 5.2], target: [-5.2, 0.95, 0] },
      track: { position: [9.2, 2.8, 7.0], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'df11g',
    label: 'DF11G 双机重联',
    category: '机车车辆',
    url: '/models/df11g.glb',
    subtitle: '东风11G型 A+B 双节重联机车（45×6×5 方块），中段以折棚风挡贯通连接，还原跨越长编组列车比例。',
    dimensions: '45 × 6 × 5 方块 · A+B 双节重联',
    cruisable: true,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-31.0, 10.6, 26.0],
    defaultTarget: [0, 2.3, 0],
    minDistance: 6,
    maxDistance: 58,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'underbody', 'track'],
    viewPresets: {
      overview: { position: [-31.0, 10.6, 26.0], target: [0, 2.3, 0] },
      trackside: { position: [-26.5, 1.9, 6.2], target: [-6.0, 2.5, 0] },
      cab: { position: [-20.2, 3.8, -0.5], target: [-40.0, 2.8, 0] },
      bogey: { position: [-19.8, 1.4, 4.6], target: [-17.0, 0.9, 0] },
    },
    partCameras: {
      all: { position: [-31.0, 10.6, 26.0], target: [0, 2.3, 0] },
      head: { position: [-25.5, 4.8, 6.2], target: [-20.0, 3.1, 0] },
      cowcatcher: { position: [-25.0, 2.3, 5.2], target: [-21.0, 1.1, 0] },
      body: { position: [0.0, 4.4, 15.5], target: [0, 2.8, 0] },
      roof: { position: [11.5, 11.2, 11.0], target: [0, 4.6, 0] },
      underbody: { position: [-14.0, 1.7, 5.6], target: [-17.0, 1.0, 0] },
      track: { position: [12.0, 4.2, 12.0], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'df11g-head',
    label: 'DF11G 车头特写',
    category: '机车车辆',
    url: '/models/df11g_head_example.glb',
    subtitle: '聚焦东风 11G 型前鼻流线外形、排障器与 Co-Co 三轴转向架的局部拼装构造。',
    dimensions: '9 × 6 × 5 方块 · 车头局部特写',
    cruisable: true,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-8.6, 4.4, 7.4],
    defaultTarget: [-0.8, 2.2, 0],
    minDistance: 3.2,
    maxDistance: 24,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'underbody', 'track'],
    viewPresets: {
      overview: { position: [-8.6, 4.4, 7.4], target: [-0.8, 2.2, 0] },
      trackside: { position: [-8.2, 1.6, 3.8], target: [0.5, 2.2, 0] },
      cab: { position: [-3.2, 3.7, -0.4], target: [-20.0, 2.7, 0] },
      bogey: { position: [-2.8, 1.3, 4.1], target: [0.5, 0.9, 0] },
    },
    partCameras: {
      all: { position: [-8.6, 4.4, 7.4], target: [-0.8, 2.2, 0] },
      head: { position: [-7.8, 4.1, 4.6], target: [-2.6, 3.1, 0] },
      cowcatcher: { position: [-7.2, 2.0, 3.8], target: [-3.0, 1.1, 0] },
      body: { position: [1.8, 3.8, 7.0], target: [0.8, 2.7, 0] },
      roof: { position: [2.2, 7.2, 5.8], target: [1.2, 4.5, 0] },
      underbody: { position: [-1.5, 1.7, 4.8], target: [0.5, 1.0, 0] },
      track: { position: [-4.5, 2.5, 5.2], target: [-0.5, 0.2, 0] },
    },
  },
  {
    id: 'sw220k-bogey',
    label: 'SW-220K 高速转向架',
    category: '非车体组件',
    url: '/models/sw220k_bogey.glb',
    subtitle: '非车体机械总成示例：无摇枕高速客车转向架在标准轨上滚行，可分层拆解构架、轮对与二系空气弹簧。',
    dimensions: '7 × 2 × 3 方块 · 二轴高速客车转向架',
    cruisable: false,
    showCorridor: true,
    scrollTrack: true,
    defaultCamera: [-4.2, 2.4, 3.9],
    defaultTarget: [0, 0.95, 0],
    minDistance: 2.0,
    maxDistance: 12,
    visibleParts: ['all', 'underbody', 'body', 'track'],
    partOverrides: {
      all: {
        label: '转向架总成',
        description: '完整的 SW-220K 无摇枕高速客车转向架，配备 H 型焊接构架、一系轴箱定位与二系空气弹簧枕梁。',
        craftNote: '在标准轨距铁轨上用 Create 扳手右键转向架即可在 CW2、SW160、SW220K 等多种样式间实时切换。',
      },
      underbody: {
        label: '铸钢构架与轮对',
        description: '展示 SW-220K 主体构架、轴箱减振器与两对高强度实心钢轮；运行状态下轮对与轨枕严格同步转动。',
        craftNote: '模组内置正反两向构架变体与盘式制动细节，满足 25T 等高速客车底盘搭建需要。',
      },
      body: {
        label: '二系空簧与枕梁',
        description: '承担车体重量、隔离高速行车振动的二系大挠度空气弹簧与中心销承重座，开启“分层拆解”可单独抬升检视。',
        craftNote: '组装列车时，车体地板直接承接在转向架上方一格位置，确保多节车厢车钩中心线完全平齐。',
      },
      track: {
        label: '标准轨距底座',
        description: '1435 mm 标准轨距道砟与木枕路基，精准咬合转向架轮缘内侧踏面。',
        craftNote: '除标准轨距外，模组还提供无砟轨道、无枕轨道与桥面护轮轨供高速正线和检修库使用。',
      },
    },
    viewPresets: {
      overview: { position: [-4.2, 2.4, 3.9], target: [0, 0.95, 0] },
      trackside: { position: [-3.9, 0.9, 2.4], target: [0, 0.85, 0] },
      cab: { position: [-0.2, 3.2, 4.6], target: [0, 1.0, 0] },
      bogey: { position: [-2.6, 1.3, 2.8], target: [0, 0.9, 0] },
    },
    partCameras: {
      all: { position: [-4.2, 2.4, 3.9], target: [0, 0.95, 0] },
      underbody: { position: [-3.1, 1.35, 2.9], target: [0, 0.85, 0] },
      body: { position: [-2.7, 2.8, 2.8], target: [0, 1.4, 0] },
      track: { position: [3.2, 1.7, 3.2], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'overhead-gantry',
    label: '硬横跨接触网门架',
    category: '非车体组件',
    url: '/models/overhead_gantry.glb',
    subtitle: '非车体线路设施示例：格构钢支柱、角钢硬横跨桁架、悬垂绝缘子、定位腕臂与路端坠砣张紧机构组合结构。',
    dimensions: '9 × 6 × 7 方块 · 电气化铁路接触网门架',
    cruisable: false,
    showCorridor: false,
    scrollTrack: false,
    defaultCamera: [-7.8, 4.9, 8.2],
    defaultTarget: [0, 2.9, 0],
    minDistance: 3.5,
    maxDistance: 20,
    visibleParts: ['all', 'roof', 'body', 'underbody', 'track'],
    partOverrides: {
      all: {
        label: '门架全景',
        description: '一套完整的 KuaYue 电气化站场/正线硬横跨结构，跨越标准轨距线路并预留受电弓滑行净空。',
        craftNote: '硬横跨适合多股道咽喉区与站场集中挂线，只需沿轨道立起两侧支柱再拼装横梁与挂架即可通电挂网。',
      },
      roof: {
        label: '绝缘子与定位腕臂',
        description: '包含 B 型悬垂瓷绝缘子串与 A1 型斜腕臂定位网架，将上方承力索与下方接触线稳固悬吊于轨道中轴上方。',
        craftNote: '架设时支持通过专用调整界面微调 X/Y/Z 偏移与转角，精准对齐曲线和道岔上方导线拉出值。',
      },
      body: {
        label: '角钢硬横跨主桁架',
        description: '由双层角钢硬横跨单元、端头钢柱连接件与中央三角形吊柱倒立支架组装而成的顶部横跨承力桁架。',
        craftNote: '模组同时提供等距圆钢管、单层钢管以及双层重型角钢等多种横跨规格应对不同股道跨度。',
      },
      underbody: {
        label: '格构钢支柱与坠砣',
        description: '两侧立起三段式矩形格构钢柱，并于左柱旁安置落地式接触网路端配重坠砣用以恒定导线张力。',
        craftNote: '支柱底座、标准段与柱帽可按需要自由叠高；旁侧坠砣支持连接接触网锚段端头。',
      },
      track: {
        label: '电气化轨道基础',
        description: '门架跨距内的标准轨距钢轨与立柱混凝土基座墩台，形成稳固的电气化线路横断面。',
        craftNote: '搭配站内轨道绝缘节与信号机，可直接组建完整的电气化铁路闭塞与供电测试区段。',
      },
    },
    viewPresets: {
      overview: { position: [-7.8, 4.9, 8.2], target: [0, 2.9, 0] },
      trackside: { position: [-6.8, 1.5, 2.2], target: [0, 3.2, 0] },
      cab: { position: [-9.0, 2.8, 0.0], target: [0, 3.0, 0] },
      bogey: { position: [-4.6, 4.2, 4.8], target: [0, 4.4, 0] },
    },
    partCameras: {
      all: { position: [-7.8, 4.9, 8.2], target: [0, 2.9, 0] },
      roof: { position: [-3.9, 4.6, 3.8], target: [-0.4, 3.9, 0.2] },
      body: { position: [5.0, 6.2, 5.4], target: [0, 5.0, 0] },
      underbody: { position: [-5.2, 2.6, -4.8], target: [-0.2, 1.8, -2.5] },
      track: { position: [4.8, 2.4, 4.8], target: [0, 0.2, 0] },
    },
  },
  {
    id: 'station-facilities',
    label: '驾驶台与站车设施',
    category: '非车体组件',
    url: '/models/station_facilities.glb',
    subtitle: '非车体交互设施示例：汇聚内燃机通用驾驶台、双驾驶座、蓝图桌、列车茶炉、站台屏蔽门与铁路餐饮方块。',
    dimensions: '6 × 3 × 4 方块 · 操纵台、蓝图桌与餐饮组合',
    cruisable: false,
    showCorridor: false,
    scrollTrack: false,
    defaultCamera: [0.3, 3.1, 6.1],
    defaultTarget: [0, 1.05, 0.2],
    minDistance: 2.2,
    maxDistance: 14,
    visibleParts: ['all', 'head', 'cowcatcher', 'body', 'roof', 'track'],
    partOverrides: {
      all: {
        label: '设施全景',
        description: '集中展示车内操纵设备、生存模式蓝图工作台、站台安全屏蔽门与标志性的茶炉泡面饮食道具。',
        craftNote: 'KuaYue 不止造车体本身——从驾驶控制台、科技树蓝图桌到客车走廊茶炉一应俱全。',
      },
      head: {
        label: '内燃机通用驾驶台',
        description: '带有双块车载电子显示屏、大闸制动阀、方向手柄与指示灯拨钮的三连体模块化机车驾驶操纵台。',
        craftNote: '摆放进司机室后与列车控制联动，屏幕可实时显示速度、限速与车门联锁状态。',
      },
      cowcatcher: {
        label: '双驾驶座',
        description: '主副司机双排座椅，贴合驾驶台高度设计，支持乘客/司机乘骑并绑定交互式操控菜单。',
        craftNote: '搭配驾驶台与可开关的司机室门扇，迅速布置出一座功能完备的火车司机室。',
      },
      body: {
        label: '蓝图工程桌',
        description: '生存模式下研读总体设计图、解锁耐候钢配方与电路板蓝图的核心功能工作台。',
        craftNote: '桌面上摊开的车体设计图纸清晰可辨，支持与团队玩家共享研发后的铁路设计图。',
      },
      roof: {
        label: '茶炉与列车餐饮',
        description: '集合绿皮车厢经典红色茶炉（开水房）、泡好的方便面碗（附叉子）、火车盒饭与跨可乐罐。',
        craftNote: '用未冲泡的方便面右键茶炉即可注入开水冲泡！小心：端着滚烫泡面千万别在方块世界里起跳。',
      },
      track: {
        label: '站台屏蔽门底座',
        description: '高站台石材地坪背靠两翼可联动对开的车站安全屏蔽门与侧护墙，构筑站场候车边界。',
        craftNote: '车门开启时可搭配站台屏蔽门共同放行旅客，适合建造现代高铁与城际枢纽站台。',
      },
    },
    viewPresets: {
      overview: { position: [0.3, 3.1, 6.1], target: [0, 1.05, 0.2] },
      trackside: { position: [-4.4, 1.7, 3.6], target: [0, 1.0, 0] },
      cab: { position: [-0.8, 2.0, 2.5], target: [-0.9, 0.85, -0.1] },
      bogey: { position: [3.2, 2.2, 2.9], target: [1.3, 1.15, 0.4] },
    },
    partCameras: {
      all: { position: [0.3, 3.1, 6.1], target: [0, 1.05, 0.2] },
      head: { position: [-0.9, 2.0, 2.4], target: [-1.0, 0.85, -0.1] },
      cowcatcher: { position: [-3.2, 1.9, 3.1], target: [-1.0, 0.85, 1.2] },
      body: { position: [3.1, 2.2, 2.8], target: [1.5, 1.15, 0.5] },
      roof: { position: [2.0, 2.4, 3.1], target: [1.1, 1.1, 0.8] },
      track: { position: [-3.8, 2.4, 4.2], target: [0, 0.8, -1.2] },
    },
  },
]

export interface ShowcasePartSpec {
  id: PartKey
  label: string
  description: string
  craftNote: string
}

export const showcaseParts: ShowcasePartSpec[] = [
  {
    id: 'all',
    label: '整车全景',
    description: '完整机车由六大结构层拼合而成，各部分按真实列车比例在铁轨上对齐拼接。',
    craftNote: '巡航状态下会随路轨同步转动轮对并随机触发交接换车；切换“分层拆解”可纵向展开六层构筑。',
  },
  {
    id: 'head',
    label: '流线车头',
    description: '车头整合前窗视野、前照灯与端面造型；在重联或动力集中编组中还可串联折棚贯通端面。',
    craftNote: '车内前部可直接摆放双驾驶座与内燃通用驾驶台，方便第一人称与第三人称切换驾驶。',
  },
  {
    id: 'cowcatcher',
    label: '排障器',
    description: '悬挂于车头下方的专属排障器，贴近轨面预留净空并承接车钩高度。',
    craftNote: '拼装时将其置于车头前下方的铁轨正上方一格，即可与地板和转向架齐平过渡。',
  },
  {
    id: 'body',
    label: '车体门窗与路牌',
    description: '由底板、上下厢板、百叶窗、设备间门窗、驾驶室门以及运行区段水牌组成完整车体外壳。',
    craftNote: '使用带有颜色的刷子可在下厢板上书写水牌；部分门扇支持开合交互并区分左右铰链方向。',
  },
  {
    id: 'roof',
    label: '车顶风扇与设备',
    description: '车顶盖板集成冷却风扇组、滤尘百叶、机车烟囱或电力受电弓与高压母线，勾勒顶部轮廓。',
    craftNote: '内燃机车烟囱支持点火冒烟，电力机车同位置则可安装单臂受电弓衔接接触网供电。',
  },
  {
    id: 'underbody',
    label: '转向架与风缸',
    description: '车体下方配备成对多轴转向架与轮对，中部悬挂大容量储风缸、油箱或主变压器。',
    craftNote: '在轨道上放置转向架并连接 Create 列车组装站点，即可将静态方块整体转化为可行驶列车实体。',
  },
  {
    id: 'track',
    label: '标准轨距铁轨',
    description: '模组内置标准轨距铁轨、护轮轨、米轨、无砟轨道与无枕轨道五种规制，轨枕与扣件按真车比例建模。',
    craftNote: '轨道可铺设直线、斜向与坡道区段，并与轨道绝缘节、信号机共同纳入车站联锁区段。',
  },
]

export interface SceneGalleryItem {
  id: string
  tag: string
  title: string
  alt: string
  avifSrc?: string
  avifSrcSet?: string
  webpSrc: string
  webpSrcSet: string
  fallbackSrc: string
  width: number
  height: number
}

function galleryScreenshot(
  id: string,
  tag: string,
  title: string,
  alt: string,
): SceneGalleryItem {
  const prefix = `/images/scene-${id}`
  const fullSize = `${prefix}-1920.webp`
  return {
    id,
    tag,
    title,
    alt,
    webpSrc: fullSize,
    webpSrcSet: `${prefix}-768.webp 768w, ${fullSize} 1920w`,
    fallbackSrc: fullSize,
    width: 1920,
    height: 1080,
  }
}

export const galleryScenes: SceneGalleryItem[] = [
  {
    id: 'crossing',
    tag: '01 · 街区道口',
    title: '平交道口与内燃本务',
    alt: '夕阳斜照下的 Minecraft 游戏实景：街边小楼与斑马线旁道口栏杆落下，一列蓝白涂装内燃机车正在架空接触网下方驶过平交道口',
    avifSrc: '/images/scene-crossing-1024.avif',
    avifSrcSet: '/images/scene-crossing-640.avif 640w, /images/scene-crossing-1024.avif 1024w',
    webpSrc: '/images/scene-crossing-1024.webp',
    webpSrcSet: '/images/scene-crossing-640.webp 640w, /images/scene-crossing-1024.webp 1024w',
    fallbackSrc: '/images/scene-crossing-1024.jpg',
    width: 1024,
    height: 576,
  },
  {
    id: 'sunset-ss3',
    tag: '02 · 暮色明洞',
    title: '夕阳明洞与韶山干线',
    alt: '夕阳逆光下的 Minecraft 游戏实景：浅绿配深红涂装的韶山电力机车升起单臂受电弓，牵引绿皮客车穿过山侧混凝土明洞与电气化接触网支柱',
    avifSrc: '/images/scene-sunset-ss3-1024.avif',
    avifSrcSet: '/images/scene-sunset-ss3-640.avif 640w, /images/scene-sunset-ss3-1024.avif 1024w',
    webpSrc: '/images/scene-sunset-ss3-1024.webp',
    webpSrcSet: '/images/scene-sunset-ss3-640.webp 640w, /images/scene-sunset-ss3-1024.webp 1024w',
    fallbackSrc: '/images/scene-sunset-ss3-1024.jpg',
    width: 1024,
    height: 576,
  },
  galleryScreenshot(
    'freight-yard', '03 · 货场特写', '货场里的东风机车',
    '夕阳下的 Minecraft 铁路货场，蓝白色东风机车正对镜头，右侧堆放集装箱。',
  ),
  galleryScreenshot(
    'platform', '04 · 站台会车', '列车停靠站台',
    '站台雨棚下，一台青色机车与对侧的蓝白机车隔着轨道相对。',
  ),
  galleryScreenshot(
    'mainline', '05 · 电气化正线', '门架下的蓝白机车',
    '蓝白色机车正面出现在格构式接触网门架下，背景是雪山。',
  ),
  galleryScreenshot(
    'sunset-express', '06 · 夕阳客运', '夕照下的绿皮列车',
    '暖橙色天空下，红绿机车牵引绿色客车从集装箱旁驶过。',
  ),
  galleryScreenshot(
    'station-detail', '07 · 站车细节', '车门与站台行李',
    '从站台看蓝白机车侧面和打开车门的绿皮客车，前景有行李和推车。',
  ),
  galleryScreenshot(
    'catenary', '08 · 接触网', '沿线格构硬横跨',
    '暮色下的低角度轨道实景，成排格构桁架横跨多条铁路。',
  ),
  galleryScreenshot(
    'passing', '09 · 干线会车', '东风与和谐同框',
    '蓝白色东风机车和红色和谐机车在接触网下车头相对。',
  ),
]

