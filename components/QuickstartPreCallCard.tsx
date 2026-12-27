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
    <div className="mx-auto flex w-full max-w-6xl animate-fade-up flex-col items-center gap-4 pt-10 text-center lg:flex-row-reverse lg:gap-12 lg:text-left">
      <NaniAvatar state="ambient" className="h-[min(44dvh,24rem)] w-full lg:h-[min(72dvh,38rem)] lg:flex-1" />

      <div className="flex w-full max-w-md flex-col items-center lg:max-w-none lg:flex-1 lg:items-start">
        <h1 lang="mwr" className="gold-text font-display text-[clamp(2rem,9.5vw,5.25rem)] lg:text-[clamp(4rem,7vw,5.25rem)] leading-[1.3]">
          धापू नानी <br className="hidden lg:block" />
          री कहाणियां
        </h1>
        <p className="mt-2 max-w-md text-base leading-7 text-foreground/85 lg:text-lg">
          Rajasthani folk tales, told in Marwadi by Dhapu Nani. Talk to her in
          Marwadi, Hindi or English.
        </p>

        <Button
          onClick={onStartConversation}
          disabled={isLoading}
          className="lamp-button mt-6 h-14 w-full rounded-full px-10 text-lg font-semibold sm:w-auto"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Calling Nani...
            </>
          ) : (
            <>
              <span lang="mwr">कहाणी सुणो</span> · Start a story
            </>
          )}
        </Button>
        <p className="mt-3 text-xs text-foreground/75">Uses your microphone.</p>
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
