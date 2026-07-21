export interface MoodOption {
  id: string;
  label: string;
  iconType: 'sad' | 'neutral' | 'curious';
  bgClass: string;
  textClass: string;
}

export interface StickyNoteItem {
  id: string;
  text: string;
  rotation: string;
  top: string;
  left: string;
}

export interface ScrapbookPage {
  pageNumber: number;
  totalPages: number;
  memoryId: string;
  title: string;
  bodyText: string;
  imageUrl: string;
  dateStr: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'gloves' | 'gallery' | 'laugh' | 'shield' | 'ekg';
  completed: boolean;
  isCurrent?: boolean;
}

export interface ProcessingStep {
  id: string;
  label: string;
  status: 'complete' | 'loading' | 'pending';
}

export interface TimelineEntry {
  id: string;
  dayLabel: string;
  description: string;
  iconType: 'helmet' | 'friends' | 'photos' | 'warning' | 'heart';
  isHighlighted?: boolean;
}

export interface InboxMessage {
  id: string;
  sender: string;
  time: string;
  subject: string;
  preview: string;
  fullBody?: string;
  isUnread?: boolean;
  isStar?: boolean;
  avatarIcon?: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'angry',
    label: 'Still angry',
    iconType: 'sad',
    bgClass: 'bg-[#47523f] text-[#ede5d8] hover:bg-[#3d4736]',
    textClass: 'text-[#ede5d8]',
  },
  {
    id: 'better',
    label: 'A little better',
    iconType: 'neutral',
    bgClass: 'bg-[#e2d6c1] text-[#332e29] hover:bg-[#d7c7af]',
    textClass: 'text-[#332e29]',
  },
  {
    id: 'curious',
    label: 'Just curious',
    iconType: 'curious',
    bgClass: 'bg-[#c6cbba] text-[#2b3327] hover:bg-[#b8c0ab]',
    textClass: 'text-[#2b3327]',
  },
];

export const STICKY_NOTES: StickyNoteItem[] = [
  {
    id: 'note-1',
    text: 'I miss our conversations.',
    rotation: '-rotate-3',
    top: '18%',
    left: '8%',
  },
  {
    id: 'note-2',
    text: 'I know I hurt you.',
    rotation: 'rotate-6',
    top: '12%',
    left: '68%',
  },
  {
    id: 'note-3',
    text: 'You mean a lot to me.',
    rotation: '-rotate-6',
    top: '60%',
    left: '6%',
  },
  {
    id: 'note-4',
    text: "I've been thinking a lot",
    rotation: 'rotate-4',
    top: '55%',
    left: '70%',
  },
  {
    id: 'note-5',
    text: "I'm really sorry.",
    rotation: '-rotate-2',
    top: '78%',
    left: '42%',
  },
];

export const SCRAPBOOK_PAGES: ScrapbookPage[] = [
  {
    pageNumber: 4,
    totalPages: 8,
    memoryId: 'MEMORY #04',
    title: 'That evening walk ♡',
    bodyText: 'One of my favorite memories with you. We talked about everything and nothing.',
    imageUrl: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80',
    dateStr: 'Golden Hour Memories',
  },
  {
    pageNumber: 1,
    totalPages: 8,
    memoryId: 'MEMORY #01',
    title: 'The day we met ♡',
    bodyText: 'Everything started with a simple hello that changed everything.',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    dateStr: 'First Chapter',
  },
  {
    pageNumber: 2,
    totalPages: 8,
    memoryId: 'MEMORY #02',
    title: 'Late night laughter ♡',
    bodyText: 'Staying up until 3 AM talking about life, dreams, and stupid jokes.',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
    dateStr: 'Midnight Magic',
  },
  {
    pageNumber: 3,
    totalPages: 8,
    memoryId: 'MEMORY #03',
    title: 'Shared coffee & silence ♡',
    bodyText: 'When no words were needed because just being near each other was enough.',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    dateStr: 'Peaceful Moments',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Friendship Started',
    subtitle: 'The beginning of something special',
    iconName: 'gloves',
    completed: true,
  },
  {
    id: 'ach-2',
    title: 'Countless Memories',
    subtitle: 'So many good times together',
    iconName: 'gallery',
    completed: true,
  },
  {
    id: 'ach-3',
    title: 'Made You Laugh',
    subtitle: '(I hope) a lot of times',
    iconName: 'laugh',
    completed: true,
  },
  {
    id: 'ach-4',
    title: 'Messed Up',
    subtitle: "I'm not proud of this",
    iconName: 'shield',
    completed: true,
  },
  {
    id: 'ach-5',
    title: 'Apologized',
    subtitle: 'Current Mission',
    iconName: 'ekg',
    completed: false,
    isCurrent: true,
  },
];

export const PROCESSING_STEPS: ProcessingStep[] = [
  { id: 'step-1', label: 'Remembering memories...', status: 'complete' },
  { id: 'step-2', label: 'Thinking...', status: 'complete' },
  { id: 'step-3', label: 'Finding the right words...', status: 'loading' },
  { id: 'step-4', label: 'Done.', status: 'pending' },
];

export const TIMELINE_LOGS: TimelineEntry[] = [
  {
    id: 'log-1',
    dayLabel: 'Day 1',
    description: 'Met an amazing person.',
    iconType: 'helmet',
  },
  {
    id: 'log-2',
    dayLabel: 'Day 120',
    description: 'Became more than just friends.',
    iconType: 'friends',
  },
  {
    id: 'log-3',
    dayLabel: 'Day 480',
    description: 'Made countless memories.',
    iconType: 'photos',
  },
  {
    id: 'log-4',
    dayLabel: 'Day ???',
    description: "Said/did something I shouldn't have.",
    iconType: 'warning',
  },
  {
    id: 'log-5',
    dayLabel: 'Today',
    description: 'Trying to make it right.',
    iconType: 'heart',
    isHighlighted: true,
  },
];

export const INBOX_MESSAGES: InboxMessage[] = [
  {
    id: 'msg-1',
    sender: 'Me',
    time: '10:32 AM',
    subject: "Something I should've said",
    preview: 'I wanted to write this because you deserve a real, honest apology...',
    fullBody: 'Dear friend,\n\nI have been reflecting deeply on everything. I regret how things went between us, and I want to apologize sincerely. You mean a lot to me, and I hope we can find our way back to being good.',
    isUnread: true,
    isStar: true,
  },
  {
    id: 'msg-2',
    sender: 'Orders',
    time: 'Yesterday',
    subject: 'Daily reminder: Be better',
    preview: 'Never take special people for granted.',
    isUnread: false,
  },
  {
    id: 'msg-3',
    sender: 'Memories Dept.',
    time: 'Yesterday',
    subject: 'Photos attached',
    preview: '540 memories archived safely.',
    isUnread: false,
  },
  {
    id: 'msg-4',
    sender: 'Support Unit',
    time: 'Friday',
    subject: "We're always here",
    preview: 'Taking responsibility is the first step.',
    isUnread: false,
  },
  {
    id: 'msg-5',
    sender: 'System',
    time: 'Friday',
    subject: "You're not alone",
    preview: 'Healing takes patience and care.',
    isUnread: false,
  },
];

export const PASSWORD_SECRET = 'sorry';
export const PASSWORD_HINT = 'It starts with S and has 5 letters.';
