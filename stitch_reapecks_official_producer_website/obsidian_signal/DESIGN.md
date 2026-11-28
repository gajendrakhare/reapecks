---
name: Obsidian Signal
colors:
  surface: '#13131a'
  surface-dim: '#13131a'
  surface-bright: '#393841'
  surface-container-lowest: '#0e0e15'
  surface-container-low: '#1b1b22'
  surface-container: '#1f1f26'
  surface-container-high: '#2a2931'
  surface-container-highest: '#34343c'
  on-surface: '#e4e1ec'
  on-surface-variant: '#cfc2d7'
  inverse-surface: '#e4e1ec'
  inverse-on-surface: '#303038'
  outline: '#988ca0'
  outline-variant: '#4c4354'
  surface-tint: '#dcb8ff'
  primary: '#dcb8ff'
  on-primary: '#480081'
  primary-container: '#8a2be2'
  on-primary-container: '#eed9ff'
  inverse-primary: '#8422dc'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00724e'
  on-tertiary-container: '#6dfabc'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#efdbff'
  primary-fixed-dim: '#dcb8ff'
  on-primary-fixed: '#2c0051'
  on-primary-fixed-variant: '#6700b5'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#13131a'
  on-background: '#e4e1ec'
  surface-variant: '#34343c'
typography:
  headline-xl:
    fontFamily: Syne
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Syne
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Syne
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Syne
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Space Grotesk
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.06em
  label-md:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Space Mono
    fontSize: 10px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.12em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system bridges the hyper-kinetic energy of festival-stage EDM with the meticulous precision of Hollywood cinematic sound design. Created for the portfolio of electronic music producer and media composer Reapecks, the aesthetic channels hardware rack synthesizers, high-end studio DAW consoles, and late-night cyberpunk studio sessions. 

The visual style blends **Dark Studio Glassmorphism** with **Technical High-Contrast Minimalism**. Translucent frosted surfaces float over deep, atmospheric abyss canvases, accented by sharp neon signals (electric purple, cyber cyan, and sonic emerald). Tactile audio hardware cues—VU-meter gradients, glowing bypass toggles, precise decibel tick marks, and razor-sharp spectral displays—are translated into an ultra-modern digital interface.

The interface evokes technical mastery, immersive sonic power, and uncompromising production value, commanding the attention of record label A&Rs, film music supervisors, and game directors alike.

## Colors

The palette is rooted in an abyss-grade void to simulate pro-audio monitor interfaces in darkened studio control rooms, letting neon signal layers function as functional telemetry and focal points.

- **Primary (`#8A2BE2` - Electric Violet)**: Signals high-energy creative core states, active track playheads, hero CTAs, and featured record releases.
- **Secondary (`#00F0FF` - Cyber Cyan)**: Represents technical precision, audio frequencies, timecode counters, synthesis parameters, and active waveform scrubbers.
- **Tertiary (`#10B981` - Sonic Emerald)**: Channels broadcast hardware readiness, active bus channels, input gain safety, and dynamic licensing status indicators.
- **Neutral (`#0B0B12` - Deep Abyss)**: Serves as the canvas base. Elevated surfaces utilize an obsidian tinted layer (`#13131F`) to maintain low-noise, deep-space visual hierarchy.

### Application Rules
- Treat neon accents as luminescence against dark metal: use saturated values strictly for data-bearing signals, playback telemetry, and focal interactions. Never wash large background panels in flat bright fills.
- Use cyber cyan for precision numerical data (BPM, LUFS, SMPTE timecodes) and violet for emotive, artistic brand states.
- Ambient glows must always use soft alpha falloffs (`rgba(138, 43, 226, 0.15)` to `rgba(0, 240, 255, 0.15)`) to mimic the backlighting of physical studio gear.

## Typography

The typographic hierarchy establishes tension between the kinetic, wide-set forms of Syne, the futuristic utility of Space Grotesk, and the hardware telemetry precision of Space Mono.

- **Syne (Headlines)**: Delivers expressive club poster drama and cinematic scoring title scale. Headlines feature tight letter-spacing and substantial weight to ground page layouts with visual mass.
- **Space Grotesk (Body)**: Provides high-clarity reading performance for release tracklists, project briefs, client credits, and gear breakdowns without sacrificing its technological edge.
- **Space Mono (Labels & Audio Metadata)**: Reserved for audio player readouts, SMPTE timecodes, BPM indicators, master track technical specs, and utility tags. Always uppercase for small tracking labels to evoke pro rackmount faceplates.

## Layout & Spacing

The layout is structured around a 12-column fluid grid on desktop, scaling to 6 columns on tablet, and 4 columns on mobile. The system respects audio workflow ergonomics: broad horizontal viewports for arrangement timelines and waveform visualizers, juxtaposed with modular vertical racks for track details, mixer parameters, and credentials.

- **Desktop (>= 1280px)**: 12-column fluid grid, 24px gutters, 48px canvas margin. Max content container is constrained to 1440px to ensure ultra-wide screens preserve focal cohesion.
- **Tablet (768px - 1279px)**: 6-column fluid grid, 20px gutters, 32px canvas margin. Multi-column rack items reflow into stacked twin-column modules.
- **Mobile (< 768px)**: 4-column fluid grid, 16px gutters, 20px outer margin. Waveforms condense to single-track overviews; metadata collapses below media covers.

Spacers follow a rhythmic binary baseline: micro padding (`space-xs`, `space-sm`) enforces tight hardware panel density within audio player modules, while macro padding (`space-lg`, `space-xl`) isolates major showcase releases and cinematic showreels.

## Elevation & Depth

Visual depth is achieved through **Dark Glassmorphic Layering** and **Luminescent Studio Backlighting**, rather than conventional drop shadows.

- **Base Layer (Abyss `0B0B12`)**: The ground plane representing ambient control room darkness.
- **Rack Surface Layer (Obsidian `13131F` with 60% Opacity + 16px Backdrop Blur)**: Floating hardware container style. Outlined with a hairline border (`1px solid rgba(255, 255, 255, 0.08)`).
- **Active / Interactive Layer (Studio Frosted Glass)**: Translucent surface (`rgba(25, 25, 42, 0.75)` + 24px backdrop blur) accompanied by an inner light refraction highlight (`inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`).
- **Neon Halos**: Floating interactive modules (e.g., persistent dock media player, play triggers) cast an ultra-diffused atmospheric glow:
  - Electric Violet Glow: `0 8px 32px -4px rgba(138, 43, 226, 0.35)`
  - Cyber Cyan Glow: `0 8px 32px -4px rgba(0, 240, 255, 0.3)`
  - Sonic Emerald Glow: `0 0 16px 0 rgba(16, 185, 129, 0.4)`
- **Depth Hierarchy**: Depth is communicated via brightness and blur strength: background modules sit deeper in dark opacity, while foreground elements elevate by increasing surface glass transparency and border luminosity.

## Shapes

The design uses a **Soft Architectural (`1`)** shape language. This creates a machined hardware aesthetic: corners are slightly eased to avoid the harshness of raw 90-degree cuts while preserving the industrial feel of modern pro-audio chassis, digital synthesis plugins, and rackmount modules.

- **Standard Containers & Modules (`rounded-md`, 0.25rem)**: Used for audio rack panels, transport buttons, EQ cells, and cue cards.
- **Elevated Modals & Media Displays (`rounded-lg`, 0.5rem)**: Used for showcase media player sleeves, visualizer wrappers, and contact panels.
- **Interactive Badges & Scrubbers (`rounded-full`)**: Waveform scrubber handles, mute/solo toggle rings, and streaming platform badges adopt pure pill contours to contrast against the architectural rack structure.

## Components

### Persistent Master Audio Player
- Fixed docked container along the screen bottom, glassmorphic obsidian background (`rgba(19, 19, 31, 0.85)` + 20px blur) with a 1px top border tinted in cyber cyan at 20% opacity.
- **Transport Controls**: Center-aligned. Play/Pause button is a 48px circle with an electric violet fill, cyber cyan hover ring, and soft neon bloom.
- **Interactive Waveform**: High-density SVG canvas rendering vertical spectral peaks. Played region renders in electric violet to cyber cyan gradient; unplayed region remains muted slate (`rgba(255, 255, 255, 0.2)`). Includes a hover playhead needle with real-time timecode tooltip in `label-sm`.
- **Metadata Cluster**: Left-aligned track artwork with 4px border radius, accompanied by track title (`headline-sm`), media license tags, and BPM/Key readouts (`label-md`).

### Buttons & Hardware Toggles
- **Primary Action**: Electric violet solid surface with bold text (`label-md`). Upon hover, trigger a cyber cyan outer glow and a subtle 1px upward translation.
- **Secondary / Ghost**: Obsidian surface with 1px border (`rgba(255, 255, 255, 0.15)`), text in off-white (`#F3F4F6`). Hover shifts border to cyber cyan and background to `rgba(0, 240, 255, 0.08)`.
- **Bypass / Solo / Cue Buttons**: Compact hardware-style toggle buttons. Inactive: dark carbon texture with dim monospaced label. Active: illuminated sonic emerald or cyber cyan backlight with intense text luminance.

### Cards (Releases & Film Cue Modules)
- Dark translucent glass enclosure with hairline borders.
- Hovering initiates an inward neon edge sweep and reveals an overlayed quick-listen action button.
- Embedded track index with monospaced track counts, audio stem availability pills, and genre classification tags.

### Sliders & Rotary Knobs (Virtual Gear Controls)
- **Stem Volume & Filter Sliders**: 4px track width in dark slate. The filled track glows in cyber cyan. Draggable knob has a circular machined look with a centered indicator notch.
- **VU Meters**: Segmented decibel bars shifting progressively from sonic emerald (nominal) to cyber cyan (hot) to electric violet (clipping peak).

### Input Fields
- Recessed obsidian surface (`rgba(11, 11, 18, 0.8)`) with inset shadow to denote depth.
- Border shifts from subtle border gray to cyber cyan upon focus, accompanied by a faint cyan focus bloom.
- Placeholder text set in `body-sm` using muted metallic gray (`#6B7280`).