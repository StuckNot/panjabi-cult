# Panjabi Cult — Developer Guardrails

This file documents critical conventions, known pitfalls, and architectural contracts for the Panjabi Cult Next.js project. **Read this before making any structural changes.**

---

## 0. Import Path Rules

Relative imports must reflect the actual directory depth of the file doing the importing.

| File location | To reach `context/` or `types/` | To reach `lib/` |
|---|---|---|
| `components/*.tsx` | `../context/` | `../lib/` |
| `app/shop/[category]/page.tsx` | `../../../context/` | `../../../lib/` |
| `app/product/[slug]/page.tsx` | `../../../context/` | `../../../lib/` |

> [!CAUTION]
> Components live one level deep (`components/`). Importing with `../../` from inside `components/` goes **above the project root** and will throw `Module not found`. Always use `../` from `components/`.

---

## 1. Theme System (CRITICAL)

### Contract: `ThemeProvider.attribute` must always match the CSS selector

`next-themes` applies a class or attribute to the `<html>` tag based on the `attribute` prop passed to `<ThemeProvider>`.

| `attribute` prop | What gets injected on `<html>` | Required CSS selector |
|---|---|---|
| `"class"` | `class="dark"` | `.dark { ... }` |
| `"data-theme"` | `data-theme="dark"` | `[data-theme='dark'] { ... }` |

**This project uses `attribute="class"` and `.dark` in `globals.css`. Never change one without changing the other.**

```tsx
// ✅ Correct — layout.tsx
<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
```

```css
/* ✅ Correct — globals.css */
.dark {
  --color-concrete-dark: #111111;
  --color-off-white: #F7F7F7;
}
```

> [!CAUTION]
> Every time `layout.tsx` is refactored, verify the `attribute` prop on `<ThemeProvider>` remains `"class"`. This was silently broken twice during layout restructuring.

---

## 2. Tailwind v4 — Theme Variables

### Do NOT use `@theme inline`

Tailwind v4 processes the `@theme` block at build time. Using the `inline` keyword causes it to override default utility classes, breaking standard Tailwind classes like `bg-white`, `text-black`, etc.

```css
/* ❌ Breaks standard Tailwind utilities */
@theme inline { ... }

/* ✅ Correct */
@theme { ... }
```

### CSS custom properties inside `@theme` cannot be dynamic

Tailwind v4 resolves `@theme` tokens at **compile time**, not runtime. This means you cannot point a `@theme` token directly to a CSS variable and expect it to update when the `.dark` class toggles.

```css
/* ❌ Does not work for theme switching — resolved once at compile time */
@theme {
  --color-concrete-dark: var(--bg-primary);
}

/* ✅ Correct — override the token directly in .dark */
@theme {
  --color-concrete-dark: #F7F7F7;  /* light mode default */
}
.dark {
  --color-concrete-dark: #111111;  /* overrides at runtime */
}
```

---

## 3. Global Layout Structure

`<Navbar />` and `<Footer />` are rendered globally inside `app/layout.tsx`. **Do not re-render them inside individual page files.**

```
app/layout.tsx
  └── ThemeProvider
        ├── Navbar          ← rendered once globally
        ├── {children}      ← page content goes here
        └── Footer          ← rendered once globally
```

> [!WARNING]
> When creating new pages (e.g., PLP, PDP, Journal), do **not** import or render `<Navbar />` or `<Footer />` inside the page component. They are already inherited from the root layout.

---

## 4. Next.js Image Component (`next/image`)

Every `<Image>` using the `fill` prop **must** have a `sizes` prop to avoid performance warnings and oversized image downloads.

```tsx
/* ✅ Hero image (50% of desktop viewport) */
<Image fill priority sizes="(max-width: 768px) 100vw, 50vw" />

/* ✅ Product grid (3-column at desktop) */
<Image fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
```

> [!TIP]
> If an image is detected as the **Largest Contentful Paint (LCP)**, add `loading="eager"` or `priority` to ensure it is fetched immediately.

---

## 5. Mock Service Layer → Supabase Contract

The data layer in `lib/data.ts` uses mock functions that structurally mirror the future Supabase query signatures.

```ts
// Current mock signature
export async function getProductsByCategory(categorySlug: string): Promise<Product[]>

// Future Supabase replacement — same signature, same return type
export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const { data } = await supabase.from('products').select('*').eq('category_slug', categorySlug);
  return data ?? [];
}
```

> [!IMPORTANT]
> When replacing mocks with Supabase, only modify the **function body** in `lib/data.ts`. All page components, types, and UI remain untouched.

---

## 6. Dynamic Route Params (Next.js 15+)

In Next.js 15+, route `params` are a **Promise** and must be awaited before use.

```tsx
/* ✅ Correct */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
}

/* ❌ Old Next.js 13/14 pattern — breaks in Next.js 15+ */
export default function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;
}
```

---

## 7. `allowedDevOrigins` for Network Testing

If accessing the dev server from a device on the local network (e.g., a phone or tablet at `192.168.x.x`), Next.js blocks HMR websocket connections by default.

The origin is already configured in `next.config.ts`:

```ts
allowedDevOrigins: ['192.168.87.12'],
```

> [!NOTE]
> If the network IP changes (e.g., after a router restart), update this value and restart the dev server to restore live reload on the external device.
