export const pipeline = [
  { code: 'SOURCE', title: '资料检索' },
  { code: 'VERIFY', title: '来源核验' },
  { code: 'STRUCTURE', title: '结构化编码' },
  { code: 'GEO', title: '空间坐标' },
  { code: 'ANALYZE', title: '数据分析' },
  { code: 'VISUALIZE', title: '可视化' },
  { code: 'ARCHIVE', title: '数字活化' },
] as const
