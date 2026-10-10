import type { ProductDetail } from '../types';

export const arcaProduct: ProductDetail = {
  id: 'arca',
  name: 'Arca',
  tagline: 'Private, On-Device Speech to Text & Meeting Intelligence',
  description: 'Built for professionals handling confidential dialogues—therapists, legal practitioners, and journalists. Arca runs transcription locally with multi-speaker diarization and encrypted local storage, ensuring audio never leaves your device.',
  category: 'Flagship AI Product',
  badge: 'In-House Product',
  iconPath: '/images/arca/app-icon-opt.jpg',
  primaryScreenshotPath: '/images/arca/screenshot-offline-opt.png',
  appStoreUrl: 'https://apps.apple.com/tr/app/arca-offline-voice-to-text/id6758560420',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.sametsahin.sottovoce',
  previewScreenshots: [
    '/images/arca/screenshot-offline-opt.png',
    '/images/arca/screenshot-speakers-opt.png',
    '/images/arca/screenshot-import-opt.png',
    '/images/arca/screenshot-privacy-opt.png'
  ],
  techStack: [
    'Flutter',
    'On-Device AI',
    'Sherpa ONNX & Whisper',
    'Speaker Diarization',
    'Local Encryption'
  ],
  highlights: [
    '100% On-device processing',
    'Zero cloud data leakage',
    'Multi-speaker identification',
    'Encrypted offline storage'
  ],
  features: [
    {
      id: 'offline-stt',
      title: 'Local Speech-to-Text',
      description: 'Continuous offline transcription powered by optimized neural models on-device.',
      badge: '100% Offline'
    },
    {
      id: 'speaker-diarization',
      title: 'Speaker Diarization',
      description: 'Identifies and separates multiple voices for structured meeting notes and interviews.',
      badge: 'Multi-Speaker'
    },
    {
      id: 'confidentiality',
      title: 'Strict Confidentiality',
      description: 'Designed specifically for regulated workflows where cloud streaming is unacceptable.',
      badge: 'Zero Account'
    },
    {
      id: 'file-import',
      title: 'Voice Memos & Video',
      description: 'Import existing audio recordings or transcribe directly from microphone sessions.',
      badge: 'Audio / Video'
    }
  ]
};
