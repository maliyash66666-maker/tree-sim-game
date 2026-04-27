# Design Brief: Tree Simulation Game

## Direction
Organic, playful, warm. Nature-themed interactive game with immersive sky-to-earth gradient backdrop. Earthy tones with golden-warm accents for growth rewards.

## Tone & Aesthetic
Warm, grounded, vital. Playful yet polished. Emphasizes organic growth, natural cycles, and collection joy.

## Color Palette

| Name | OKLCH | Usage |
|------|-------|-------|
| Sky Blue | `0.75 0.08 223` | Canvas top gradient, background |
| Forest Green | `0.5 0.13 142` | Primary interactions, tree visual |
| Earth Ochre | `0.72 0.12 74` | Secondary stats, soil visual |
| Golden Warm | `0.68 0.16 72` | Accent, rewards, coins, growth milestones |
| Neutral Cream | `0.98 0.01 70` | Cards, foreground text |
| Forest Night | `0.12 0.04 142` | Dark mode background |

## Typography
- **Display**: Bricolage Grotesque (playful, warm, distinctive)
- **Body**: Figtree (approachable, clear, readable at all sizes)
- **Mono**: System monospace (stats, counters)

## Structural Zones

| Zone | Surface | Purpose |
|------|---------|---------|
| Header | `bg-primary/10` with `border-b` | Game title, level display, weather icon |
| Game Canvas | `gradient-sky-earth` full-viewport | Sky-to-ground gradient, centered tree, growth stage display |
| Stats Panel | `bg-card` with subtle shadow | Water, Soil, Points display in warm earth cards |
| Inventory | `bg-secondary/10` | Fruits, Coins live counters |
| Animals | `bg-muted/30` gallery | Collection of owned animals, floating effect |
| Action Buttons | Forest green primary, ochre secondary | Plant, Water, Fertilize, Shop interactions |
| Footer | `bg-muted/20` with `border-t` | Feedback zone for toasts and notifications |

## Shape & Depth
- Border radius: `0.75rem` default, `0.5rem` for compact elements, `full` for badges/pills
- Shadows: Subtle elevation via `shadow-sm`, accent glow via `glow-accent` utility on reward elements
- Layers: Canvas → stats overlay → HUD elements → toasts/notifications

## Motion & Animation
- **Tree Growth**: Smooth 3-stage progression with fade-in animation (`fade-in` 0.4s)
- **Floating**: `float-gentle` 3s infinite on animal collection items
- **Pulse**: `pulse-warm` 2s on reward moments (coins, fruits gained)
- **Interactions**: `transition-smooth` 0.3s on all interactive elements (buttons, stats, UI state)
- **Weather**: Particle effects overlay subtle animation (rain shimmer, heat distortion)

## Components & Patterns
- Buttons: Rounded, solid fill with hover lift + `transition-smooth`
- Cards: Warm backgrounds with soft shadows, minimal borders
- Stats Bars: Gradient fill from secondary to accent, responsive width
- Weather Icon: Corner overlay with high z-index, animated opacity
- Animals: Grid gallery with `float-gentle` animation, hover reveals detail

## Constraints
- Avoid harsh edges — all interactions have radius
- No alerts — only toasts for feedback (success, info, warning)
- Tree grows in viewport center — layout is canvas-centric
- Colors stay vibrant but not garish — muted chroma prevents oversaturation
- Dark mode supports night gameplay aesthetic

## Signature Detail
Immersive sky-to-earth gradient that creates depth perspective. Tree grows in 3 animated stages with visual scale progression. Animals float gently in collection display. Reward moments pulse with golden warmth, creating joyful feedback without jarring transitions.
