import type { PortfolioItem } from '../types';

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'arca',
    name: 'Arca',
    description: 'A privacy-first AI speech-to-text and meeting intelligence mobile application running 100% on-device. Built for therapists, legal practitioners, and journalists with real-time speaker diarization and zero cloud dependency.',
    techStack: ['Flutter', 'On-Device AI', 'Sherpa ONNX & Whisper', 'Speaker Diarization'],
    metric: '100% Offline • Zero Cloud Leakage',
    type: 'product'
  },
  {
    id: 'flambu',
    name: 'Flambu',
    description: 'A peer-to-peer rental marketplace built from scratch for iOS and Android. Designed to power a sharing economy platform connecting users who want to lend and borrow items within their communities.',
    techStack: ['Flutter', 'Blockchain', 'Firebase'],
    type: 'collaboration'
  }
];
