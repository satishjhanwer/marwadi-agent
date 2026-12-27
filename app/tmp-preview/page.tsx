'use client';
import { useEffect, useState } from 'react';
import { NaniAvatar } from '@/components/NaniAvatar';
import { QuickstartConversationLayout } from '@/components/QuickstartConversationLayout';
import { QuickstartTranscriptPanel } from '@/components/QuickstartTranscriptPanel';
const vol = () => 0.22 + 0.2 * Math.sin(performance.now() / 90);
export default function P() {
  const [s, setS] = useState('');
  useEffect(() => setS(location.hash.slice(1) || 'all'), []);
  if (!s) return null;
  if (s === 'all') return <div className="grid grid-cols-2 gap-4 bg-background p-4">{(['talking', 'listening', 'analyzing', 'disconnected'] as const).map((x) => <NaniAvatar key={x} state={x} getVolume={x === 'talking' ? vol : undefined} className="h-[24rem]" />)}</div>;
  return <div className="bandhani flex h-dvh flex-col bg-background text-foreground"><QuickstartConversationLayout statusPanel={null} controls={<div className="h-16" />} onEndConversation={() => {}}
    visualizer={<div className="relative flex h-full min-h-0 w-full max-w-4xl items-center justify-center"><NaniAvatar state="talking" getVolume={vol} className="absolute inset-0" /></div>}
    transcriptPanel={<QuickstartTranscriptPanel agentUID="1" currentInProgressMessage={null} messageList={[{ uid: 1, turn_id: 1, text: 'एक राजा हो...' }]} />} /></div>;
}
