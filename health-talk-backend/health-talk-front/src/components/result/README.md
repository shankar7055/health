# HealthResultBox Component

A visually appealing, dark-themed result box component designed specifically for Health AI dashboards. This component provides a comprehensive way to display AI-generated health analysis results with proper styling, animations, and user interactions.

## Features

- **Dark Theme**: Beautiful dark gradient background with proper contrast
- **Responsive Design**: Fully responsive and mobile-friendly
- **Smooth Animations**: Framer Motion animations for enhanced UX
- **Copy Functionality**: One-click copy of entire result
- **Icon Integration**: Contextual icons for different section types
- **Confidence Indicator**: Visual confidence percentage display
- **TypeScript Support**: Full type safety with comprehensive interfaces

## Usage

```tsx
import { HealthResultBox } from "@/components/result/HealthResultBox";
import { HealthResult } from "@/types/health";

const result: HealthResult = {
  query: "I've been experiencing chest pain",
  summary: "Based on your symptoms, this could indicate...",
  confidence: 87,
  sections: [
    {
      title: "Symptoms",
      content: ["Chest pain", "Shortness of breath"],
      type: "symptoms"
    },
    {
      title: "Recommendations", 
      content: "Seek immediate medical attention...",
      type: "recommendations"
    }
  ]
};

<HealthResultBox result={result} />
```

## Props

### HealthResultBoxProps

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `result` | `HealthResult` | ✅ | The health analysis result data |
| `className` | `string` | ❌ | Additional CSS classes |

### HealthResult

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `query` | `string` | ✅ | The user's health query |
| `summary` | `string` | ✅ | AI-generated summary |
| `sections` | `HealthSection[]` | ✅ | Array of result sections |
| `timestamp` | `Date` | ❌ | When the analysis was performed |
| `confidence` | `number` | ❌ | AI confidence percentage (0-100) |

### HealthSection

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `title` | `string` | ✅ | Section title |
| `content` | `string \| string[]` | ✅ | Section content (text or array of items) |
| `icon` | `React.ReactNode` | ❌ | Custom icon for the section |
| `type` | `'symptoms' \| 'causes' \| 'recommendations' \| 'general'` | ❌ | Section type for default icons |

## Section Types & Icons

- **symptoms**: Activity icon (pulse/heartbeat)
- **causes**: AlertTriangle icon (warning)
- **recommendations**: Lightbulb icon (ideas)
- **general**: Heart icon (health)

## Styling

The component uses Tailwind CSS with a dark theme:

- **Background**: Dark gradient (gray-900 to gray-800)
- **Borders**: Subtle gray borders with hover effects
- **Text**: White/light gray for contrast
- **Accents**: Emerald/teal colors for health theme
- **Shadows**: Subtle shadows with hover enhancements

## Demo

Visit `/health-demo` to see the component in action with sample data.

## Accessibility

- Proper semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators

## Browser Support

- Modern browsers with CSS Grid support
- ES6+ features (async/await for clipboard API)
- Framer Motion for animations
