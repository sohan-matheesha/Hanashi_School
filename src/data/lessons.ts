import type { Lesson } from '../types';

export const lessons: Lesson[] = [
    {
        id: 'hiragana-1',
        title: 'Hiragana Basics 1 (A-Ko)',
        title_sinhala: 'හිරගන මූලික 1 (අ - කො)',
        description: 'Learn the first 10 Hiragana characters.',
        type: 'hiragana',
        content: [
            { char: 'あ', romaji: 'a', sinhala_pronounce: 'අ', example_word: 'あい', example_reading: 'ai', example_meaning_sinhala: 'ආදරය' },
            { char: 'い', romaji: 'i', sinhala_pronounce: 'ඉ', example_word: 'いえ', example_reading: 'ie', example_meaning_sinhala: 'නිවස' },
            { char: 'う', romaji: 'u', sinhala_pronounce: 'උ', example_word: 'うえ', example_reading: 'ue', example_meaning_sinhala: 'උඩ' },
            { char: 'え', romaji: 'e', sinhala_pronounce: 'එ', example_word: 'え', example_reading: 'e', example_meaning_sinhala: 'පින්තූරය' },
            { char: 'お', romaji: 'o', sinhala_pronounce: 'ඔ', example_word: 'あおい', example_reading: 'aoi', example_meaning_sinhala: 'නිල්' },
            { char: 'か', romaji: 'ka', sinhala_pronounce: 'ක', example_word: 'かお', example_reading: 'kao', example_meaning_sinhala: 'මුහුණ' },
            { char: 'き', romaji: 'ki', sinhala_pronounce: 'කි', example_word: 'き', example_reading: 'ki', example_meaning_sinhala: 'ගස' },
            { char: 'く', romaji: 'ku', sinhala_pronounce: 'කු', example_word: 'くつ', example_reading: 'kutsu', example_meaning_sinhala: 'සපත්තු' },
            { char: 'け', romaji: 'ke', sinhala_pronounce: 'කෙ', example_word: 'いけ', example_reading: 'ike', example_meaning_sinhala: 'විල' },
            { char: 'こ', romaji: 'ko', sinhala_pronounce: 'කො', example_word: 'こえ', example_reading: 'koe', example_meaning_sinhala: 'කටහඬ' },
        ]
    },
    {
        id: 'katakana-1',
        title: 'Katakana Basics 1 (A-Ko)',
        title_sinhala: 'කතකන මූලික 1 (අ - කො)',
        description: 'Learn the first 10 Katakana characters used for foreign words.',
        type: 'katakana',
        content: [
            { char: 'ア', romaji: 'a', sinhala_pronounce: 'අ' },
            { char: 'イ', romaji: 'i', sinhala_pronounce: 'ඉ' },
            { char: 'ウ', romaji: 'u', sinhala_pronounce: 'උ' },
            { char: 'エ', romaji: 'e', sinhala_pronounce: 'එ' },
            { char: 'オ', romaji: 'o', sinhala_pronounce: 'ඔ' },
        ]
    },
    {
        id: 'kanji-1',
        title: 'Kanji Basics 1',
        title_sinhala: 'කන්ජි මූලික 1',
        description: 'Introduction to simple Kanji characters.',
        type: 'kanji',
        content: [
            { char: '日', romaji: 'nichi/hi', sinhala_pronounce: 'නිචි / හි', example_meaning_sinhala: 'සූර්යයා / දිනය' },
            { char: '月', romaji: 'getsu/tsuki', sinhala_pronounce: 'ගෙට්සු / සුකි', example_meaning_sinhala: 'සඳ / මාසය' },
            { char: '木', romaji: 'moku/ki', sinhala_pronounce: 'මොකු / කි', example_meaning_sinhala: 'ගස' }
        ]
    }
];
