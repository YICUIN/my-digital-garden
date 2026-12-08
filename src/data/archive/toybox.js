/**
 * 玩具箱档案：卡片摘要、详情章节和「开始玩」入口放在同一份数据里。
 * 构建产物在 public/toys/toybox.html，由同级 toybox 项目执行 npm run build 后覆盖。
 */
export const toyboxArchive = {
  id: 'toybox',
  eyebrow: 'ARCHIVE / TOY',
  version: '1.0.0',
  title: '玩具箱 · Toybox',
  subtitle: 'TOYBOX / PARTICLES · LIFE · SYNTH',
  description:
    '粒子沙盒、生命游戏和合成器，三个纯前端小玩具共用一块 canvas。没有框架，也没有 npm 依赖，构建后是一个可以离线双击打开的单文件。',
  tags: ['Canvas', 'WebAudio', '零依赖', '单文件'],

  visual: {
    variant: 'toybox',
    word: 'TOYBOX',
    caption: 'PARTICLES · LIFE · SYNTH / CANVAS 2D'
  },

  card: {
    title: '玩具箱 · Toybox',
    type: '玩具',
    note: '粒子沙盒、生命游戏和合成器，三个小玩具共用同一块 canvas。',
    tags: ['Canvas', 'WebAudio', '零依赖'],
    color: '#73d1cc'
  },

  // 档案页正文和页脚的「开始玩」都读这里；BASE_URL 让子路径部署也能找到产物。
  action: {
    label: '开始玩',
    href: `${import.meta.env.BASE_URL}toys/toybox.html`,
    newTab: true,
    hint: '在新标签页打开单文件版本，不需要安装任何东西'
  },

  meta: [
    { label: '类型', value: '三合一网页玩具' },
    { label: '技术', value: 'Canvas 2D / WebAudio' },
    { label: '构建', value: '零依赖单文件' },
    { label: '体积', value: '约 159 KB' },
    { label: '许可', value: 'MIT' }
  ],

  sections: [
    {
      id: 'overview',
      kicker: '01',
      title: '概览',
      lead: '一块画布，三个可以随手玩的小东西。',
      paragraphs: [
        '玩具箱是一个纯前端的玩具集合：粒子沙盒、生命游戏和合成器，共用同一块 canvas，用顶部标签切换。',
        '它没有框架、没有 npm 依赖，也没有引入打包器。开发时是多文件 ES module，交付时用自己写的构建脚本压成一个可以离线双击的 toybox.html。'
      ],
      points: [
        {
          title: '粒子沙盒',
          text: '把几千个粒子丢进力场，拖出吸引、排斥和爆炸，或者放几个黑洞看它们互相绕转。'
        },
        {
          title: '生命游戏',
          text: '康威生命游戏，鼠标直接涂抹细胞，年龄决定亮度，窗口缩放不会丢图案。'
        },
        {
          title: '合成器',
          text: '13 键复音合成器，带延迟回声和实时波形；第一次按键之后才有声音。'
        }
      ]
    },
    {
      id: 'particles',
      kicker: '02',
      title: '粒子沙盒',
      paragraphs: [
        '默认 6400 个粒子在力场里飞，鼠标左键吸引、右键排斥，滚轮加减粒子。粒子越多越吃性能，上限可以在面板里改到 100000。',
        '锚点可以单独设置周期、占空和力度，也能一键批量套用；预设里还有六边形点阵、向日葵螺旋、双螺旋臂和棋盘正负。'
      ],
      points: [
        {
          title: '黑洞',
          text: '最多同时 5 个，后放的会绕系统质心转，轨道衰减后合并；每吞 500 个粒子续 1 秒，寿命到点把粒子重新炸出来。'
        },
        {
          title: '光线',
          text: '按住左键定切入点，拖出方向后松手发射；光线会被锚点和黑洞弯折，存在 10 秒。'
        },
        {
          title: '湮灭与释放',
          text: '湮灭锚点朝随机方向射出紫色粒子，撞到普通粒子双方消失；释放锚点反过来，每秒往外吐普通粒子。'
        },
        {
          title: '配色',
          text: '霓虹、淡彩、雾色、冷月、余烬和自定义，只换颜色，不动物理。'
        }
      ]
    },
    {
      id: 'life',
      kicker: '03',
      title: '生命游戏',
      paragraphs: [
        '康威生命游戏。按住鼠标拖动就能涂抹细胞：点活细胞变死，点死细胞变活。',
        '细胞亮度按存活年龄渐变，暂停后可以单步、随机铺满或清空；速度 30–320ms 一帧。',
        '窗口尺寸变化时棋盘会保持居中，图案不会被裁掉。'
      ]
    },
    {
      id: 'synth',
      kicker: '04',
      title: '合成器',
      paragraphs: [
        '13 键复音合成器，白键从 C4 到 C5，黑键在中间。键盘 A S D F G H J K 弹白键，W E T Y U 弹黑键，也可以直接用鼠标点琴键。',
        '音色有正弦、三角、方波和锯齿，带延迟回声、音量和实时波形可视化。'
      ],
      note: {
        title: '浏览器限制',
        text: '音频必须由用户手势启动：第一次按键或点琴键之后才会出声。'
      }
    },
    {
      id: 'controls',
      kicker: '05',
      title: '操作',
      paragraphs: ['几个全局快捷键；更细的参数都在页面底部面板里。'],
      controls: {
        columns: ['按键', '作用'],
        rows: [
          ['1 / 2 / 3', '放置吸引 / 排斥 / 爆炸锚点，再按一次退出'],
          ['空格', '粒子沙盒：以屏幕中心爆炸；生命游戏：暂停 / 继续'],
          ['H', '隐藏 / 恢复所有界面，进入沉浸模式'],
          ['C', '光标隐身，点击和拖动仍然有效'],
          ['B / T', '黑洞模式 / 粒子坍缩成洞'],
          ['L', '光线模式'],
          ['X / N / P', '湮灭锚点 / 湮灭黑洞 / 释放锚点'],
          ['A S D F G H J K', '合成器白键'],
          ['W E T Y U', '合成器黑键'],
          ['Esc', '退出放置模式 / 取消选中']
        ]
      }
    },
    {
      id: 'tech',
      kicker: '06',
      title: '技术实现',
      paragraphs: [
        '整个项目零依赖：开发服务器和构建脚本都用 Node 内置模块写成，没有引入打包器。',
        '构建脚本从 src/main.js 出发，按 import 做拓扑排序，去掉 import / export，把 CSS 和合成后的脚本内联进 HTML，产出可以离线打开的 toybox.html。同样的源码重复构建结果逐字节一致。'
      ],
      points: [
        {
          title: '原生 Canvas 2D',
          text: '所有画面都画在一张 canvas 上，按 DPR 放大 backing store，玩具里直接用 CSS 像素坐标。'
        },
        {
          title: 'WebAudio',
          text: '合成器用振荡器、增益和延迟节点搭起来，没有采样文件。'
        },
        {
          title: '单文件交付',
          text: '样式和脚本全部内联，没有外部请求，双击就能玩。'
        }
      ]
    },
    {
      id: 'play',
      kicker: '07',
      title: '开始玩',
      paragraphs: [
        '点击页面顶部或页底的「开始玩」，会在新标签打开构建好的单文件版本；它已经随站点一起部署，不需要安装任何东西。',
        '建议用桌面浏览器；移动端能打开，但粒子沙盒和合成器的操作以键盘、鼠标为主。'
      ],
      steps: [
        '点「开始玩」，新标签打开玩具箱。',
        '用顶部标签切换粒子沙盒 / 生命游戏 / 合成器。',
        '按 H 可以隐藏所有界面，专心看画面；再按一次恢复。'
      ],
      note: {
        title: '声音',
        text: '合成器需要先按一下琴键或键盘，浏览器才允许出声。'
      }
    }
  ]
}
