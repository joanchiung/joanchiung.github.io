// Home page copy (bilingual). Layout is fixed; both languages share HomePage.astro and pull text from here.
import type { Locale } from './ui';

interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  name: string;
  nameLatin: string; // '' = hide the Latin subname
  roleLine: string;
  whyLine: string[]; // one line per element, joined with <br />
  trackCaption: string;
  ghost: string[]; // decorative text behind the hero
  projectEyebrow: string;
  workEyebrow: string;
  workMore: string;
  resumeEyebrow: string;
  resumeMeta: string;
  resumeView: string;
}

export const home: Record<Locale, HomeCopy> = {
  zh: {
    metaTitle: '張瓊文 Joan Chang — 前端工程師',
    metaDescription: '前端工程師，有 11 年品牌與 UX/UI 設計資歷。做流程複雜的企業系統介面，從流程規劃、設計到前端實作。',
    name: '張瓊文',
    nameLatin: 'Joan Chang',
    roleLine: '前端工程師 × UI/UX 設計｜企業級系統介面',
    whyLine: ['擅長把模糊、沒定義好的需求', '拆成可執行的方案'],
    trackCaption: '從流程規劃、介面設計到前端實作 —— 銀行級託管系統、Design System、和 AI 協作開發的小工具。',
    ghost: ['Frontend', 'Engineer'],
    projectEyebrow: '作品',
    workEyebrow: '文章',
    workMore: '全部文章 →',
    resumeEyebrow: '履歷',
    resumeMeta: '前端工程師 × UI/UX 設計 · React / Next.js / TypeScript · 企業級系統介面',
    resumeView: '線上看',
  },
  en: {
    metaTitle: 'Joan Chang — Frontend Engineer',
    metaDescription:
      'Frontend engineer with 11 years in brand and UX/UI design. Building interfaces for complex enterprise systems, from flow to design to code.',
    name: 'Joan Chang',
    nameLatin: '',
    roleLine: 'Frontend Engineer × UI/UX — interfaces for enterprise systems',
    whyLine: ['I break vague, half-defined requirements', 'into a plan a team can ship'],
    trackCaption:
      'From flow to design to code — a bank-grade custody platform, design systems, and small tools built with AI.',
    ghost: ['Frontend', 'Engineer'],
    projectEyebrow: 'Work',
    workEyebrow: 'Writing',
    workMore: 'All writing →',
    resumeEyebrow: 'Resume',
    resumeMeta: 'Frontend Engineer × UI/UX · React / Next.js / TypeScript · enterprise systems',
    resumeView: 'View online',
  },
};
