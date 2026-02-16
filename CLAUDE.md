# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Remotion video project** - a React-based video creation framework. The project renders programmatic videos using React components.

## Commands

```bash
# Install dependencies
npm install

# Start preview server (recommended for development)
npm run dev

# Build the project
npm run build

# Render video
npx remotion render

# Upgrade Remotion
npm run upgrade

# Lint and type check
npm run lint
```

## Architecture

- **Entry Point**: `src/index.ts` - mounts the Remotion app
- **Root Component**: `src/Root.tsx` - defines all `<Composition>` components
- **Video Components**: `src/Composition.tsx` - contains the actual video content to render
- **Configuration**: `remotion.config.ts` - Remotion settings (video format, webpack config for Tailwind)

## Key Concepts

1. **Composition**: A video composition defined in `Root.tsx` with properties:
   - `id`: Unique identifier
   - `component`: React component to render
   - `durationInFrames`: Video length in frames
   - `fps`: Frames per second
   - `width` / `height`: Video resolution

2. **Tailwind CSS**: Enabled via `@remotion/tailwind-v4`, configured in `remotion.config.ts`

3. **Current Settings**:
   - Resolution: 1280x720 (720p)
   - FPS: 30
   - Duration: 60 frames (2 seconds)
   - Output format: JPEG

## Dependencies

- `@remotion/cli` / `remotion` v4.0.422
- `@remotion/tailwind-v4` v4.0.422
- React 19.2.3
- Tailwind CSS 4.0.0
