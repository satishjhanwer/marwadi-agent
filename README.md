# धापू नानी री कहाणियां (Dhapu Nani's folk tales)

Talk to Dhapu, a Marwadi-speaking nani from Jodhpur, and listen to Rajasthani folk tales in your browser with a live transcript. Built with Next.js and Gemini Live 1 (`models/gemini-live-1`) on Agora Conversational AI Engine, from the `agora-gemini-mllm-nextjs` recipe.

![Start screen: Dhapu Nani in a Rajasthani arch at night, beside the title and a Start a story button](docs/images/nani-cover.webp)

[Watch the demo video](https://github.com/satishjhanwer/marwadi-agent/releases/download/demo-video/dhapu-nani-demo.mp4) (1:47, with sound): a real call where Nani tells the fox and grapes story.

## Prerequisites

- Node.js 26+ and [pnpm](https://pnpm.io/)
- An Agora project with an App ID and App Certificate ([Agora Console](https://console.agora.io/))
- A Google API key with access to the Gemini Live models

## Setup

```bash
git clone https://github.com/satishjhanwer/marwadi-agent.git
cd marwadi-agent
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Fill in `.env.local` before starting, then open the Local URL Next.js prints.

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_AGORA_APP_ID` | Agora App ID |
| `NEXT_AGORA_APP_CERTIFICATE` | Agora App Certificate (server-side only) |
| `GOOGLE_API_KEY` | Google API key (server-side only) |

With the Agora CLI, `agora init <name> --recipe agora-gemini-mllm-nextjs` fills in the Agora values. Add `GOOGLE_API_KEY` yourself.

## How it works

- The browser joins an Agora RTC channel and gets its token from `/api/generate-agora-token`.
- `/api/invite-agent` starts the agent on Gemini Live 1 in that channel through the `agora-agents` SDK. Nani greets you first.
- The animated Nani (`components/NaniAvatar.tsx`) moves her mouth with the live audio level and changes pose when she talks, listens or thinks.
- Transcripts, connection status and errors arrive over Agora RTM.
- `/api/stop-conversation` stops the agent.

Dhapu's prompt, job and greeting are in `lib/agent-persona.ts`; switch `JOB` there to change what she does. The voice (`Aoede`) and model settings are in `app/api/invite-agent/route.ts`. The app only talks: it saves no stories or conversations.

## Models

The app always uses the default model and shows no model controls. `/api/invite-agent` still accepts these models:

| Model | Model ID | SDK class | Thinking level | Notes |
|---|---|---|---|---|
| **Gemini Live 1** (default) | `models/gemini-live-1` | `GeminiLive` | Optional | |
| Gemini Live Duplex 1 | `models/gemini-live-duplex-1` | `GeminiLiveDuplex` | Optional | Full-duplex. English (en-US) only, so it does not suit Marwadi. Server VAD only, no conversation history or text input, prebuilt voices only. |
| Gemini 4 Live | `gemini-4-live` | `GeminiLive` | Optional | |
| Gemini 3.8 Live | `models/gemini-3.8-live` | `GeminiLive` | Not supported | A thinking level returns 400. |
| Gemini 3.8 Extended Thinking | `models/gemini-3.8-live-extended-thinking` | `GeminiLive` | Optional | |

Gemini Live Duplex 1 and Gemini Live 1 need `agora-agents` 2.20.0 or later. The SDK also supports `gemini-4-live-translate` for speech translation; this demo is conversational and does not offer it.

Send the choice in the `model` field. The route reads the Gemini Live 1 and Live Duplex 1 IDs from the SDK constants (`GeminiLiveModels.Live1`, `GeminiLiveDuplexModels.LiveDuplex1`). Gemini Live Duplex 1 uses the SDK's separate `GeminiLiveDuplex` vendor (`gemini_duplex`) and the recipe sends none of the unsupported settings. The default is `DEFAULT_MODEL` in `lib/gemini-live-models.ts`.

`thinking_level` (`low`, `medium` or `high`) is optional and omitted by the app, so the model default applies. `components/ModelSelect.tsx` and `components/ThinkingLevelChoice.tsx` are kept but not rendered.

## Verify

```bash
pnpm run lint
pnpm run typecheck
pnpm run verify:api
pnpm run build
```

`pnpm run verify` runs these plus `pnpm run doctor`, which needs `.env.local`. `verify:api` mocks the session start and never calls Agora or Google.

With real credentials, `node --import tsx scripts/live-gemini-smoke.ts` starts a live agent, confirms it is running and stops it. This incurs usage.

## Deploy

Set the three environment variables above on your host. See [AGENTS.md](./AGENTS.md) and the [recipe contract](./docs/ai/RECIPE.md) for details. Licensed under [MIT](./LICENSE).
