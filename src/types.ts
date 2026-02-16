export interface User {
    id: string;
    name: string;
    email: string;
    level: number;
    xp: number;
    streak: number;
}

export interface Character {
    char: string;
    romaji: string;
    sinhala_pronounce: string;
    example_word?: string;
    example_reading?: string;
    example_meaning_sinhala?: string;
}

export interface Lesson {
    id: string;
    title: string;
    title_sinhala: string;
    description: string;
    type: 'hiragana' | 'katakana' | 'kanji' | 'vocab' | 'grammar';
    content: Character[];
}
