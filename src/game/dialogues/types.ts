/** Một đoạn hội thoại nhập vai. turns: [tiếng Anh, tiếng Việt]; lượt chẵn (0, 2, 4…) là người kia nói, lượt lẻ là người học nói. */
export interface Dialogue { topic: string; title: string; turns: [string, string][] }
