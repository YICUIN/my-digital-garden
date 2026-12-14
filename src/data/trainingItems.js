/**
 * 大模型训练卡片数据：目前只做展示，不接详情页，避免出现空链接。
 * 后续要接专题页时，在这里补 to 字段并扩展组件即可。
 */
export const trainingItems = [
  {
    id: 'sft',
    index: '01',
    title: 'SFT',
    lines: ['数据构造 / 对话模板', 'loss mask', '训练配方'],
    note: '监督微调 · 整理中'
  },
  {
    id: 'qat',
    index: '02',
    title: 'QAT',
    lines: ['伪量化 / 校准', '精度 · 显存 · 吞吐', '导出与验证'],
    note: '量化感知训练 · 整理中'
  },
  {
    id: 'evaluation',
    index: '03',
    title: 'Evaluation',
    lines: ['基准 / 回归集', 'badcase 分析', '人工评估'],
    note: '评测闭环 · 整理中'
  },
  {
    id: 'data',
    index: '04',
    title: 'Data',
    lines: ['清洗 / 去重', '配比 / 合成数据', '质量控制'],
    note: '数据管线 · 整理中'
  }
]
