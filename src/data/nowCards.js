/**
 * 近期状态卡片的数据源。
 *
 * `date` 使用 YYYY-MM-DD 格式，保证组件可以按字符串直接进行时间倒序排序。
 * 新增卡片时只需要补充一条完整对象，无须修改 NowCard 组件中的交互逻辑。
 */
export const nowCards = [
  {
    id: 'llm-training-2026',
    date: '2026-12-14',
    label: 'CURRENT FOCUS',
    title: 'SFT 数据、QAT 实验和评测闭环。',
    description: '从数据配比、对话模板到量化感知训练，记录能复现的流程和踩过的坑。',
    focus: 'SFT / QAT / Evaluation',
    accent: '#9de5aa'
  },
  {
    id: 'frontend-to-llm',
    date: '2026-12-01',
    label: 'BACKGROUND',
    title: '从 Vue 前端，转向大模型训练。',
    description: '前端经验留下来做训练工具、实验看板和结果可视化。',
    focus: 'Frontend → LLM',
    accent: '#8fb7ff'
  }
]
