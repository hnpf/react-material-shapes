# React M3e Shapes

A lightweight React component library featuring 35 Material 3 expressive shapes, rendered as SVG.

## Install

```bash
pnpm add react-material-shapes
```

## Usage

```tsx
import { MaterialShapes } from "react-material-shapes";

<MaterialShape shape="cookie-6" size={120} />
```

## Props

| Prop | Type | Default |
|---|---|---|
| `shape` | `MaterialShapeName` | Required |
| `size` | `number` | `84` |
| `className` | `string` | Tailwind classes |
| `imageSrc` | `string` | `undefined` |
| `imageAlt` | `string` | Shape name |

## Available exports

- `MaterialShape` - Shape component
- `MaterialShapeShowcase` - Grid showcasing all shapes
- `MATERIAL_SHAPE_PATHS` - SVG path definitions
- `MATERIAL_SHAPE_LIST` - Shape IDs and labels
- `MaterialShapeName` - Shape name type
- `MaterialShapeProps` - Component props interface

## Styling

Shapes use `currentColor` for their fill, which makes them compatible with CSS text colors and Tailwind utilities

```tsx
<MaterialShape
  shape="heart"
  size={96}
  className="text-pink-500"
/>
```

## License

MIT
