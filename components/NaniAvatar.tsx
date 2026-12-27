'use client';

import { useEffect, useRef } from 'react';
import type { AgentVisualizerState } from 'agora-agent-uikit';

type NaniAvatarProps = {
  state: AgentVisualizerState;
  /** Current loudness of Nani's audio, 0 to 1. Read every frame to move her mouth. */
  getVolume?: () => number;
  className?: string;
};

const CAPTIONS: Partial<Record<AgentVisualizerState, [marwadi: string, english: string]>> = {
  joining: ['नानी आवै है...', 'Nani is on her way'],
  'not-joined': ['नानी आवै है...', 'Nani is on her way'],
  listening: ['नानी सुणै है', 'Nani is listening'],
  analyzing: ['नानी सोचै है...', 'Nani is thinking'],
  talking: ['नानी कहाणी सुणावै है', 'Nani is telling the story'],
  disconnected: ['नानी सूं बात टूटगी', 'Disconnected'],
};

const STORY_SHAPES = ['👑', '🐪', '🦚', '🐘', '🏰', '🦁'];
const STARS = [[105, 215], [128, 160], [165, 122], [205, 78], [262, 62], [300, 92], [372, 200], [388, 250], [92, 270], [350, 172]];

export function NaniAvatar({ state, getVolume, className = '' }: NaniAvatarProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Lip sync: write the smoothed loudness to a CSS variable, without re-rendering.
  useEffect(() => {
    if (!getVolume) return;
    let frame = 0;
    let mouth = 0;
    const tick = () => {
      const target = Math.min(1, getVolume() * 2.2);
      mouth += (target - mouth) * (target > mouth ? 0.5 : 0.25);
      rootRef.current?.style.setProperty('--mouth', mouth.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [getVolume]);

  const caption = CAPTIONS[state];

  return (
    <div ref={rootRef} data-state={state} className={`nani flex flex-col items-center ${className}`}>
      <div className="relative min-h-0 w-full flex-1">
        <svg viewBox="40 0 400 470" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="nani-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#141d4d" />
              <stop offset=".6" stopColor="#3b3f8f" />
              <stop offset="1" stopColor="#b8577a" />
            </linearGradient>
            <radialGradient id="nani-glow">
              <stop offset="0" stopColor="#ffc65c" stopOpacity=".75" />
              <stop offset="1" stopColor="#ffc65c" stopOpacity="0" />
            </radialGradient>
            <pattern id="nani-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="1.8" fill="#ffe3a6" />
              <circle cx="16" cy="16" r="1.8" fill="#fff" />
            </pattern>
            <clipPath id="nani-arch">
              <path d="M60 460V190Q60 150 90 140Q95 100 135 95Q150 55 195 55Q215 25 240 15Q265 25 285 55Q330 55 345 95Q385 100 390 140Q420 150 420 190V460Z" />
            </clipPath>
          </defs>

          <g clipPath="url(#nani-arch)">
            <rect x="40" width="400" height="470" fill="url(#nani-sky)" />
            {STARS.map(([x, y], i) => (
              <circle key={x} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} fill="#fff" className="nani-star" style={{ animationDelay: `${i * 0.4}s` }} />
            ))}
            <circle cx="345" cy="135" r="24" fill="#ffeec2" />
            <circle cx="336" cy="129" r="4" fill="#efd79d" />
            <circle cx="352" cy="143" r="3" fill="#efd79d" />
            {/* Fort on the hill, then dunes. */}
            <path d="M60 345L95 318V288H104V280H112V288H122V268H130V260H140V268H148V300H300V282H310V272H320V282H332V262H342V254H352V262H362V290H378V312L420 340V470H60Z" fill="#2b2a66" />
            <path d="M60 372Q140 330 240 362T420 350V470H60Z" fill="#a04a63" />
            <path d="M60 402Q170 365 270 396T420 388V470H60Z" fill="#7d3555" />

            <circle cx="112" cy="400" r="95" fill="url(#nani-glow)" className="nani-glow" />

            <g className="nani-body">
              {/* Shawl, blouse and skirt. */}
              <path d="M240 190C185 200 160 260 145 300C125 350 112 400 108 470H372C368 400 355 350 335 300C320 260 295 200 240 190Z" fill="#c2185b" />
              <path d="M240 190C185 200 160 260 145 300C125 350 112 400 108 470H372C368 400 355 350 335 300C320 260 295 200 240 190Z" fill="url(#nani-dots)" />
              <path d="M192 288Q240 262 288 288L304 430H176Z" fill="#137a70" />
              <path d="M112 470Q115 405 240 402T368 470Z" fill="#f08a1d" />
              <path d="M116 450Q135 415 240 413T364 450" fill="none" stroke="#ffe3a6" strokeWidth="5" strokeDasharray="3 7" strokeLinecap="round" />
              <path d="M222 240H258V278Q240 292 222 278Z" fill="#a9683f" />
              <path d="M206 278Q240 322 274 278" fill="none" stroke="#fbc94a" strokeWidth="6" strokeDasharray="1 8" strokeLinecap="round" />
              <circle cx="240" cy="306" r="8" fill="#fbc94a" />
              <circle cx="240" cy="306" r="3.5" fill="#c2185b" />

              {/* Resting arm. */}
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M190 308L166 372" stroke="#0f655d" strokeWidth="32" />
                <path d="M166 376L216 408" stroke="#c98556" strokeWidth="21" />
                <path d="M178 370L170 388M187 375L179 393" stroke="#fff4dc" strokeWidth="5" />
              </g>
              <ellipse cx="222" cy="411" rx="17" ry="12" fill="#c98556" />

              {/* Storytelling arm: the forearm lifts from her lap when she talks. */}
              <path d="M290 308L316 372" stroke="#0f655d" strokeWidth="32" strokeLinecap="round" />
              <g className="nani-forearm">
                <g className="nani-gesture">
                  <path d="M316 374L268 402" stroke="#c98556" strokeWidth="21" strokeLinecap="round" />
                  <path d="M296 374L306 392M287 379L297 397" stroke="#fff4dc" strokeWidth="5" strokeLinecap="round" />
                  <g stroke="#c98556" strokeWidth="8" strokeLinecap="round">
                    <path d="M260 407L238 409M260 405L238 418M262 409L245 426M264 399L254 387" />
                  </g>
                  <circle cx="261" cy="406" r="13" fill="#c98556" />
                </g>
              </g>
            </g>

            <g className="nani-head">
              <path d="M240 88C162 88 146 160 154 226C158 262 176 284 196 292H284C304 284 322 262 326 226C334 160 318 88 240 88Z" fill="#c2185b" />
              <path d="M240 88C162 88 146 160 154 226C158 262 176 284 196 292H284C304 284 322 262 326 226C334 160 318 88 240 88Z" fill="url(#nani-dots)" />
              <path d="M240 116C188 116 178 165 180 205C182 245 208 274 240 274S298 245 300 205C302 165 292 116 240 116Z" fill="#8e1144" stroke="#fbc94a" strokeWidth="6" />
              <path d="M240 122C196 122 186 165 187 200H293C294 165 284 122 240 122Z" fill="#e9e9f0" />
              <path d="M240 140C214 152 188 160 188 202C188 242 212 267 240 267S292 242 292 202C292 160 266 152 240 140Z" fill="#c98556" />
              <path d="M240 122V141" stroke="#c9c9d6" strokeWidth="2" />
              {/* Borla (forehead ornament), bindi and earrings. */}
              <circle cx="240" cy="146" r="8" fill="#fbc94a" />
              <circle cx="240" cy="146" r="3" fill="#c2185b" />
              <circle cx="240" cy="169" r="4.500" fill="#c2185b" />
              <g fill="#fbc94a">
                <circle cx="187" cy="222" r="5" /><path d="M179 229H195L187 243Z" />
                <circle cx="293" cy="222" r="5" /><path d="M285 229H301L293 243Z" />
              </g>
              {/* Wrinkles and cheeks. */}
              <g fill="none" stroke="#a9683f" strokeWidth="2" strokeLinecap="round">
                <path d="M212 163Q222 159 230 162M250 162Q258 159 268 163M196 186L201 189M196 195L201 194M284 186L279 189M284 195L279 194M213 219Q208 230 213 241M267 219Q272 230 267 241" />
              </g>
              <g fill="#e07a5f" opacity=".45"><circle cx="207" cy="216" r="11" /><circle cx="273" cy="216" r="11" /></g>

              <g className="nani-brows" fill="none" stroke="#dcdce6" strokeWidth="5" strokeLinecap="round">
                <path d="M207 176Q217 169 228 175M252 175Q263 169 273 176" />
              </g>
              <g className="nani-eyes">
                <ellipse cx="218" cy="193" rx="10" ry="8" fill="#fff" />
                <ellipse cx="262" cy="193" rx="10" ry="8" fill="#fff" />
                <g className="nani-pupils">
                  <circle cx="218" cy="193" r="5.500" fill="#3b2418" /><circle cx="262" cy="193" r="5.500" fill="#3b2418" />
                  <circle cx="220" cy="191" r="1.700" fill="#fff" /><circle cx="264" cy="191" r="1.700" fill="#fff" />
                </g>
              </g>
              <g fill="none" stroke="#fbc94a" strokeWidth="2.500">
                <circle cx="218" cy="193" r="17" /><circle cx="262" cy="193" r="17" /><path d="M235 191Q240 187 245 191" />
              </g>
              <path d="M239 198Q231 215 240 217T247 212" fill="none" stroke="#a9683f" strokeWidth="2.500" strokeLinecap="round" />
              <circle cx="250" cy="217" r="6" fill="none" stroke="#fbc94a" strokeWidth="2" />

              <path className="nani-smile" d="M223 233Q240 247 257 233" fill="none" stroke="#7a2f2a" strokeWidth="3.500" strokeLinecap="round" />
              <g className="nani-mouth">
                <ellipse cx="240" cy="239" rx="15" ry="12" fill="#5a1720" stroke="#a5443f" strokeWidth="3" />
                <path d="M229 232Q240 228 251 232L249 235H231Z" fill="#fff" />
                <ellipse cx="240" cy="246" rx="8" ry="4" fill="#d9626b" />
              </g>
            </g>

            {/* Diya (oil lamp). */}
            <path className="nani-flame" d="M112 372C124 390 122 404 112 404S100 390 112 372Z" fill="#ffb52e" />
            <path className="nani-flame" d="M112 385C118 394 117 403 112 403S106 394 112 385Z" fill="#fff3c4" />
            <path d="M82 404H142Q138 432 112 432T82 404Z" fill="#a4491f" />
            <path d="M82 405H142" stroke="#fbc94a" strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* Carved window frame. */}
          <path d="M60 460V190Q60 150 90 140Q95 100 135 95Q150 55 195 55Q215 25 240 15Q265 25 285 55Q330 55 345 95Q385 100 390 140Q420 150 420 190V460Z" fill="none" stroke="#f9a02a" strokeWidth="10" strokeLinejoin="round" />
          <path d="M60 460V190Q60 150 90 140Q95 100 135 95Q150 55 195 55Q215 25 240 15Q265 25 285 55Q330 55 345 95Q385 100 390 140Q420 150 420 190V460Z" fill="none" stroke="#fff4dc" strokeWidth="2.500" strokeDasharray="1 9" strokeLinecap="round" />
        </svg>

        {/* Shadow-puppet shapes that rise from the lamp while she talks. */}
        <div className="nani-shapes" aria-hidden="true">
          {STORY_SHAPES.map((shape, i) => (
            <span key={shape} style={{ animationDelay: `${i * 1.5}s`, left: `${i % 2 ? 83 : 17}%` }}>{shape}</span>
          ))}
        </div>
      </div>
      {caption && (
        <p className="shrink-0 pt-3 text-center">
          <span lang="mwr" className="block text-lg font-semibold text-foreground">{caption[0]}</span>
          <span className="text-xs text-muted-foreground">{caption[1]}</span>
        </p>
      )}
    </div>
  );
}
