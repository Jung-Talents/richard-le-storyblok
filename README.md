This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## 📋 Homepage CMS Migration

**🚀 The homepage is now integrated with Storyblok CMS for content management!**

For complete setup, testing, and troubleshooting guides, see [HOMEPAGE_STORYBLOK_MIGRATION.md](HOMEPAGE_STORYBLOK_MIGRATION.md).

**Quick Summary:**

- ✅ Visual Editor enabled for real-time content updates
- ✅ English homepage migrated and tested
- 🚧 Vietnamese version in progress

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

# Coding Standard - MUST READ

Our project follows a feature-based structure to improve scalability and maintainability:

```bash
src/
|-- components/         # Reusable components
|-- pages/              # Page components (route views)
|-- page-sections/      # Components for specific sections of pages
|   |-- homepage/       # Sections for the homepage example
|       |-- HomepageIntroduction.tsx
|       |-- HomepageItemsSlice.tsx
|       |-- ProductShowcase.tsx
|   |-- productpage/    # Sections for the product page example
|       |-- ProductDetails.tsx
|       |-- ProductReviews.tsx
|       |-- RelatedProducts.tsx
|-- hooks/              # Custom hooks
|-- contexts/           # Context providers
|-- utils/              # Utility functions
|-- services/           # External API requests
|-- constants/          # Constant values (e.g., config variables)
|-- interfaces/         # Type definitions and interfaces
|-- App.js              # Main app component
|-- index.js            # Entry point
```

### Key Folders

#### Key Folders Description

- **components/**: # Contains reusable, self-contained components shared across different pages. These are generally smaller UI elements (e.g., buttons, cards) that can be combined in various contexts.

- **pages/**: Page components representing entire views or routes (e.g., HomePage, ProductPage). They structure and compose sections and elements from page-sections/ and components/ to build the full page layout.

- **page-sections/**: Stores components for specific sections of pages, such as HomepageIntroduction or ProductDetails. Each page type (e.g., homepage, productpage) has a dedicated folder here to organize page-specific sections.

- **hooks/**: Custom hooks that encapsulate reusable logic, such as data fetching or state management. These are independent hooks, reusable across different parts of the app.

- **contexts/**: Context providers and associated hooks for managing global state, such as user authentication or theme preferences.

- **utils/**: A collection of utility functions or helper modules for common tasks (e.g., data formatting, input validation).

- **services/**: Handles external API requests and data fetching logic, centralizing network calls for better maintainability.

- **constants/**: Stores constant values and configuration settings, such as API endpoints or static values, used throughout the app.

- **interfaces/**: Type definitions and interfaces (TypeScript) providing a single source of truth for data structure and types, ensuring consistency across components.

## 🛠️ Coding Standards

**NOTE**: This project uses TypeScript with TSX for all components. Every JSX file name must be `.tsx` and other files must be `.ts`

### Naming Conventions

- Use **PascalCase** for component names (e.g., `NavBar`).
- Use **camelCase** for function and variable names (e.g., `handleClick`).
- **Constants**: Use **CONSTANT_CASE** for constants, e.g., `MAX_ITEMS`.

### File Naming

- Name component files to match the component name (e.g., `NavBar.js`).
- **Styles**: Since you're using Tailwind CSS, style files are not necessary, but if additional CSS is required, place them in the same directory as the component file (e.g., NavBar.module.css).

### JSX Structure

- Use semantic HTML tags whenever possible (e.g., `<header>`, `<section>`).
- **Tailwind CSS**: Use Tailwind CSS classes for styling. Avoid inline styles whenever possible.
  **Conditional Classes**: Use Tailwind’s utility classes in combination with TypeScript conditional expressions for dynamic styling:

```typescript
<div className={`${isActive ? "bg-blue-500" : "bg-gray-200"} p-4 rounded-md`}>
  ...
</div>
```

### Props and State

- **Minimal State**: Keep the state minimal and colocate it in the highest relevant component.
- **Type Safety**:
  - **Define Interfaces in Separate Files**: Place all TypeScript interfaces and types for props in a dedicated `src/interfaces` directory to keep components clean and ensure reusability. Name each interface file according to the component it describes (e.g., `ButtonProps.ts` for a `Button` component).
  - **Import and Use**: Import the interface into the component where it’s applied. This approach enforces type-checking, making components more reliable and easier to debug.

#### Example of Type-Safe Props with Separate Interface Files

1. **Define the Interface** in `src/interfaces`:

   ```typescript
   // src/interfaces/ButtonProps.ts
   export interface ButtonProps {
     onClick: () => void;
     label: string;
     disabled?: boolean;
   }
   ```

2. **Use the Interface in Your Component:**

   ```typescript
   // src/components/Button.tsx
   import React from "react";
   import { ButtonProps } from "../interfaces/ButtonProps";

   const Button: React.FC<ButtonProps> = ({
     onClick,
     label,
     disabled = false,
   }) => (
     <button
       onClick={onClick}
       disabled={disabled}
       className={`p-2 rounded ${disabled ? "bg-gray-500" : "bg-blue-500"}`}
     >
       {label}
     </button>
   );

   export default Button;
   ```

### Naming Custom Colors and Styles

##### Color Names:

- Always give custom colors descriptive names that reflect their intended purpose or shade.
- For example, use `primary` for the main color, `secondary` for accents, and specific descriptive names like `C0392B` or `2ECC71`.

#### Using Custom Colors:

- Use class names that are defined in `tailwind.config.js`, such as `text-BFBFBF` or `bg-primary`, instead of inline hex codes.
  file.

#### Good example:

```
<div className="text-primary bg-gray75">
  This text uses the custom primary color and a gray75 background color.
</div>
```

#### Bad example:

```
<div className="text-[#2C3E50] bg-[#BFBFBF]">
  Avoid using hex values directly. Instead, define them in `tailwind.config.js` for consistency.
</div>
```
