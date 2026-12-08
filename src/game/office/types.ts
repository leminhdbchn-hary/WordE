/** [tình huống (vi), câu đúng (en), nghĩa (vi), người kia nói trước (en), cách nói cộc lốc/kém lịch sự (en)] */
export type OfficeLine = [string, string, string, string, string]
/** Một tình huống công sở: 4 câu với 4 ý định khác nhau. can = mục tiêu "can-do" theo CEFR. */
export interface OfficeGroup { topic: string; can: string; lines: OfficeLine[] }
