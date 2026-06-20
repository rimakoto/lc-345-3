export interface Word {
  id: number;
  word: string;
  meaning: string;
  example: string;
  tags: string[];
}

export const words: Word[] = [
  {
    id: 1,
    word: "ephemeral",
    meaning: "adj. 短暂的，瞬息的；朝生暮死的",
    example: "The ephemeral beauty of cherry blossoms reminds us to cherish every fleeting moment in life.",
    tags: ["GRE词汇", "形容词", "高级词汇", "自然"]
  },
  {
    id: 2,
    word: "ubiquitous",
    meaning: "adj. 无处不在的，普遍存在的",
    example: "Smartphones have become ubiquitous in modern society, connecting people across vast distances instantly.",
    tags: ["GRE词汇", "形容词", "科技", "高频词"]
  },
  {
    id: 3,
    word: "serendipity",
    meaning: "n. 意外发现美好事物的机缘，幸遇",
    example: "Finding that rare book in a small shop was pure serendipity - I hadn't even been looking for it.",
    tags: ["GRE词汇", "名词", "高级词汇", "情感"]
  },
  {
    id: 4,
    word: "resilient",
    meaning: "adj. 有韧性的；能迅速恢复的",
    example: "Children are remarkably resilient, often bouncing back from adversity faster than adults expect.",
    tags: ["考研词汇", "形容词", "性格", "高频词"]
  },
  {
    id: 5,
    word: "eloquent",
    meaning: "adj. 雄辩的，口才流利的；有说服力的",
    example: "The lawyer delivered an eloquent closing argument that moved the entire courtroom to tears.",
    tags: ["GRE词汇", "形容词", "能力", "高级词汇"]
  },
  {
    id: 6,
    word: "meticulous",
    meaning: "adj. 一丝不苟的，极其仔细的",
    example: "Her meticulous attention to detail made the research paper stand out among hundreds of submissions.",
    tags: ["考研词汇", "形容词", "性格", "工作"]
  },
  {
    id: 7,
    word: "paradox",
    meaning: "n. 悖论，矛盾的人或事物",
    example: "It's a paradox that the more technology connects us, the more isolated many people feel.",
    tags: ["GRE词汇", "名词", "逻辑", "高级词汇"]
  },
  {
    id: 8,
    word: "pragmatic",
    meaning: "adj. 务实的，实用主义的",
    example: "Instead of grand theories, we need a pragmatic approach that solves real problems right now.",
    tags: ["考研词汇", "形容词", "思维", "商务"]
  },
  {
    id: 9,
    word: "ambiguous",
    meaning: "adj. 模棱两可的，含糊不清的",
    example: "The politician's ambiguous statement left everyone wondering what the new policy actually meant.",
    tags: ["四级词汇", "形容词", "沟通", "高频词"]
  },
  {
    id: 10,
    word: "tenacious",
    meaning: "adj. 坚韧不拔的，顽强的；执着的",
    example: "His tenacious spirit allowed him to overcome countless obstacles on the path to success.",
    tags: ["GRE词汇", "形容词", "性格", "品质"]
  },
  {
    id: 11,
    word: "nuance",
    meaning: "n. 细微差别，微妙之处",
    example: "Understanding the cultural nuances of a language takes far more than just memorizing vocabulary.",
    tags: ["GRE词汇", "名词", "文化", "高级词汇"]
  },
  {
    id: 12,
    word: "alleviate",
    meaning: "v. 减轻，缓和（痛苦、问题等）",
    example: "The new medicine helped alleviate her symptoms, though it couldn't cure the underlying condition.",
    tags: ["考研词汇", "动词", "医疗", "高频词"]
  },
  {
    id: 13,
    word: "profound",
    meaning: "adj. 深刻的，深远的；渊博的",
    example: "The pandemic had a profound impact on how people think about work, family, and community.",
    tags: ["考研词汇", "形容词", "程度", "高级词汇"]
  },
  {
    id: 14,
    word: "diligent",
    meaning: "adj. 勤奋的，勤勉的",
    example: "She was a diligent student who spent hours every evening reviewing notes and practicing problems.",
    tags: ["四级词汇", "形容词", "性格", "学习"]
  },
  {
    id: 15,
    word: "innovative",
    meaning: "adj. 创新的，革新的",
    example: "The company's innovative approach to sustainable packaging set a new standard for the industry.",
    tags: ["四级词汇", "形容词", "科技", "商务", "高频词"]
  },
  {
    id: 16,
    word: "candid",
    meaning: "adj. 坦率的，直言不讳的",
    example: "I appreciate your candid feedback - it helps me improve in ways that polite praise never could.",
    tags: ["GRE词汇", "形容词", "性格", "沟通"]
  },
  {
    id: 17,
    word: "deteriorate",
    meaning: "v. 恶化，变坏；退化",
    example: "Without proper maintenance, the old building continued to deteriorate with each passing winter.",
    tags: ["考研词汇", "动词", "状态", "高级词汇"]
  },
  {
    id: 18,
    word: "jubilant",
    meaning: "adj. 欢欣鼓舞的，喜气洋洋的",
    example: "The team was jubilant after scoring the winning goal in the final seconds of the championship.",
    tags: ["GRE词汇", "形容词", "情感", "高级词汇"]
  },
  {
    id: 19,
    word: "pragmatism",
    meaning: "n. 实用主义，务实态度",
    example: "In times of crisis, pragmatism often serves us better than sticking rigidly to abstract principles.",
    tags: ["GRE词汇", "名词", "思维", "高级词汇"]
  },
  {
    id: 20,
    word: "versatile",
    meaning: "adj. 多才多艺的；多用途的",
    example: "As a versatile actor, he could seamlessly transition from comedic roles to dramatic performances.",
    tags: ["考研词汇", "形容词", "能力", "高频词"]
  },
  {
    id: 21,
    word: "tranquil",
    meaning: "adj. 宁静的，平静的",
    example: "The tranquil lake at dawn reflected the mountains perfectly, creating a scene of breathtaking beauty.",
    tags: ["GRE词汇", "形容词", "环境", "自然"]
  },
  {
    id: 22,
    word: "benevolent",
    meaning: "adj. 仁慈的，乐善好施的",
    example: "The benevolent donor anonymously funded scholarships for hundreds of underprivileged students.",
    tags: ["GRE词汇", "形容词", "性格", "品质"]
  },
  {
    id: 23,
    word: "dilate",
    meaning: "v. 扩大，膨胀；详述",
    example: "In dark environments, the pupils of your eyes dilate automatically to let in more light.",
    tags: ["GRE词汇", "动词", "生理", "高级词汇"]
  },
  {
    id: 24,
    word: "nostalgia",
    meaning: "n. 怀旧，乡愁，对往事的怀念",
    example: "Hearing that old song filled her with warm nostalgia for the summer vacations of her childhood.",
    tags: ["考研词汇", "名词", "情感", "生活"]
  },
  {
    id: 25,
    word: "scrutinize",
    meaning: "v. 仔细检查，细致审查",
    example: "Before signing the contract, he hired a lawyer to scrutinize every clause and condition carefully.",
    tags: ["GRE词汇", "动词", "商务", "高级词汇"]
  },
  {
    id: 26,
    word: "courteous",
    meaning: "adj. 有礼貌的，谦恭的",
    example: "Being courteous to everyone, regardless of their status, is a sign of genuine character and class.",
    tags: ["四级词汇", "形容词", "礼仪", "性格"]
  },
  {
    id: 27,
    word: "fluctuate",
    meaning: "v. 波动，起伏，不稳定",
    example: "Stock prices fluctuate daily based on market sentiment, economic data, and global news events.",
    tags: ["考研词汇", "动词", "经济", "高频词"]
  },
  {
    id: 28,
    word: "exuberant",
    meaning: "adj. 兴高采烈的，充满活力的",
    example: "The children were exuberant on the last day of school, running and laughing without a care in the world.",
    tags: ["GRE词汇", "形容词", "情感", "性格"]
  },
  {
    id: 29,
    word: "prudent",
    meaning: "adj. 谨慎的，明智的，有远见的",
    example: "It's prudent to save a portion of your income each month for unexpected emergencies.",
    tags: ["GRE词汇", "形容词", "思维", "理财"]
  },
  {
    id: 30,
    word: "vibrant",
    meaning: "adj. 充满活力的；鲜艳的；明亮的",
    example: "The vibrant market was filled with colorful fruits, lively music, and animated conversations.",
    tags: ["四级词汇", "形容词", "场景", "高频词"]
  }
];

export const getAllTags = (): string[] => {
  const tagSet = new Set<string>();
  words.forEach(word => word.tags.forEach(tag => tagSet.add(tag)));
  return Array.from(tagSet).sort();
};
