import { evernightArchive } from './archive/evernight'
import { toyboxArchive } from './archive/toybox'

/**
 * 归档卡片数据。
 * - 普通条目只有展示字段，卡片保持纯展示；
 * - 带 to 的条目会整块变成可点击链接，进入站内详情页；
 * - 带 href 的条目直接打开独立页面（例如构建好的单文件小游戏）；
 * - 游戏和玩具卡片复用档案里的 card 摘要，避免首页与详情页各写一套介绍。
 */
export const resources = [
  {
    id: evernightArchive.id,
    ...evernightArchive.card,
    to: `/archive/${evernightArchive.id}`,
    detailLabel: '查看游戏档案'
  },
  {
    id: toyboxArchive.id,
    ...toyboxArchive.card,
    to: `/archive/${toyboxArchive.id}`,
    detailLabel: '查看玩具档案'
  },
  {
    id: 'sft-notes',
    title: 'SFT 训练笔记',
    type: '训练',
    note: '数据配比、对话模板、loss mask、训练与评测。',
    tags: ['SFT', '训练'],
    color: '#9de5aa'
  },
  {
    id: 'qat-notes',
    title: 'QAT 实验记录',
    type: '训练',
    note: '伪量化、校准、精度 / 显存 / 吞吐的权衡。',
    tags: ['QAT', '量化'],
    color: '#8fb7ff'
  },
  {
    id: 'eval-badcase',
    title: '评测与 badcase',
    type: '训练',
    note: '回归集、自动评测和失败案例分析。',
    tags: ['Eval', '分析'],
    color: '#f5b66f'
  },
  {
    id: 'data-pipeline',
    title: '数据管线',
    type: '训练',
    note: '清洗、去重、配比、合成数据与版本管理。',
    tags: ['Data', '管线'],
    color: '#bca6f4'
  },
  {
    title: 'Vue 3 Composition API',
    type: '技术',
    note: '重新梳理状态、组合式函数和组件边界。',
    tags: ['Vue', '工程化'],
    color: '#7dd3a7'
  },
  {
    title: 'Nuxt Content',
    type: '技术',
    note: '把 Markdown 变成可维护的个人内容库。',
    tags: ['Nuxt', '内容'],
    color: '#8fb7ff'
  },
  {
    title: '设计灵感收集',
    type: '图片',
    note: '界面、排版和交互细节的私人参考板。',
    tags: ['视觉', '收藏'],
    color: '#f5b66f'
  },
  {
    title: '独立游戏清单',
    type: '游戏',
    note: '玩过、想玩，以及值得回味的作品。',
    tags: ['游戏', '记录'],
    color: '#e6a5c8'
  },
  {
    title: 'TypeScript 进阶',
    type: '技术',
    note: '泛型、类型体操与真实项目里的类型设计。',
    tags: ['TypeScript', '工程化'],
    color: '#bca6f4'
  },
  {
    title: '开发者工具箱',
    type: '资源',
    note: '日常使用的插件、工具、命令与模板。',
    tags: ['效率', '工具'],
    color: '#73d1cc'
  }
]
