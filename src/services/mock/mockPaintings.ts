import type { ImageAsset } from '@/types/chat';

function toDataUri(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function paintingSvg(title: string, caption: string, accent: string, mountain: string, branch: string) {
  return `
  <svg width="1200" height="900" viewBox="0 0 1200 900" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="900" fill="#F6F2EC"/>
    <rect x="32" y="32" width="1136" height="836" rx="28" fill="#FBF9F4" stroke="#DAD2C7" stroke-width="4"/>
    <ellipse cx="240" cy="180" rx="160" ry="80" fill="${accent}" fill-opacity="0.12"/>
    <ellipse cx="920" cy="180" rx="130" ry="60" fill="#D8E3DD" fill-opacity="0.28"/>
    <path d="M150 660C250 500 380 470 480 570C560 650 630 640 700 560C800 445 930 430 1040 630" stroke="#8A948D" stroke-opacity="0.33" stroke-width="82" stroke-linecap="round"/>
    <path d="M90 700C210 555 360 530 470 630C570 720 655 715 760 610C860 500 1010 510 1110 680" stroke="${mountain}" stroke-opacity="0.82" stroke-width="20" stroke-linecap="round"/>
    <path d="M882 256C874 366 852 468 820 586" stroke="${branch}" stroke-width="10" stroke-linecap="round"/>
    <path d="M756 384C798 372 826 380 850 408" stroke="${branch}" stroke-width="8" stroke-linecap="round"/>
    <path d="M720 468C770 456 808 470 844 514" stroke="${branch}" stroke-width="8" stroke-linecap="round"/>
    <path d="M680 560C734 548 792 568 838 620" stroke="${branch}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="772" cy="398" r="18" fill="${accent}" fill-opacity="0.45"/>
    <circle cx="742" cy="478" r="16" fill="#A6B7AA" fill-opacity="0.55"/>
    <circle cx="716" cy="566" r="20" fill="#D4B7A6" fill-opacity="0.55"/>
    <path d="M200 246C302 228 382 198 470 140" stroke="#536066" stroke-width="11" stroke-linecap="round" opacity="0.55"/>
    <path d="M204 246C246 302 292 344 340 376" stroke="#536066" stroke-width="7" stroke-linecap="round" opacity="0.42"/>
    <text x="118" y="134" fill="#2F3D45" font-size="42" font-family="STKaiti, KaiTi, serif">${title}</text>
    <text x="118" y="186" fill="#59676F" font-size="24" font-family="STSong, SimSun, serif">${caption}</text>
    <text x="936" y="810" fill="#7B6E63" font-size="28" font-family="STKaiti, KaiTi, serif">静墨陪伴 · demo</text>
  </svg>`;
}

export const mockPaintings: ImageAsset[] = [
  {
    id: 'ink-1',
    title: '山岚轻起',
    description: '留白较多的山岚与花枝，适合情绪慢慢平稳下来的时刻。',
    promptHint: '情绪趋于平复，适合更安静的山水留白画面。',
    imageUrl: toDataUri(
      paintingSvg('山岚轻起', '愿你在低声的风里，把紧绷慢慢放下。', '#C7D8E2', '#5F6B72', '#4A5B60'),
    ),
  },
  {
    id: 'ink-2',
    title: '溪声入梦',
    description: '较温润的青灰设色与远山层次，适合作为被理解后的陪伴感画面。',
    promptHint: '适合在对话有安慰感时出现，更偏向温柔陪伴。',
    imageUrl: toDataUri(
      paintingSvg('溪声入梦', '不急着得到答案，先让心有一处可停。', '#D7E3DA', '#6E7C76', '#51625A'),
    ),
  },
  {
    id: 'ink-3',
    title: '疏影栖心',
    description: '淡暖灰与浅墨结合的画面，带一点枝影与收束感。',
    promptHint: '适合在情绪复杂但已被接住时出现。',
    imageUrl: toDataUri(
      paintingSvg('疏影栖心', '你不需要马上变得坚强，可以先安静地待一会儿。', '#E6D7CB', '#68737A', '#516066'),
    ),
  },
];
