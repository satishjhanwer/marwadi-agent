'use client';

import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NaniAvatar } from './NaniAvatar';

type QuickstartPreCallCardProps = {
  isLoading: boolean;
  error: string | null;
  onStartConversation: () => void;
};

export function QuickstartPreCallCard({
  isLoading,
  error,
  onStartConversation,
}: QuickstartPreCallCardProps) {
  return (
    <div className="mx-auto flex w-[min(92vw,26.25rem)] animate-fade-up flex-col items-center rounded-[20px] border border-border bg-card px-6 py-6 text-center shadow-[0_10px_24px_rgba(0,0,0,0.28)] sm:px-10">
      <NaniAvatar state="ambient" className="h-[min(42dvh,20rem)] w-full" />
      <h1 lang="mwr" className="mt-4 text-[28px] font-semibold leading-[1.4] text-foreground">
        धापू नानी री कहाणियां
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Rajasthani folk tales, told in Marwadi by Dhapu Nani. Talk to her in
        Marwadi, Hindi or English.
      </p>

      <Button
        onClick={onStartConversation}
        disabled={isLoading}
        className="mt-6 h-12 w-full rounded-lg text-base font-semibold"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Calling Nani...
          </>
        ) : (
          <>
            <span lang="mwr">कहाणी सुणो</span> · Start a story
          </>
        )}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">Uses your microphone.</p>
      {error && <p role="alert" className="mt-3 text-xs text-destructive">{error}</p>}
    </div>
  );
}
