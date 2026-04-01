# PulseFy Design System v2.0
> Inspirado no tema **Skyroket** · Light Mode Warm · Brand Vermelho PulseFy

---

## 1. PALETA DE CORES

### Backgrounds (Warm Palette — Skyroket Authentic)

| Token CSS | Valor HEX / RGB | Uso |
|-----------|-----------------|-----|
| `--color-bg-primary` | `#F7FDF8` | Body geral |
| `--color-bg-warm` | `#FDF9F7` | Cards e painéis principais |
| `--color-bg-secondary` | `#FAF7F6` | Superfícies secundárias |
| `--color-bg-tertiary` | `#F5F1EF` | Input backgrounds |
| `--color-surface-card` | `#FFFFFF` | Cards com borda |
| `--color-surface-dark` | `#000000` | Seções dark (Feature) |

### Brand — Vermelho PulseFy

| Token CSS | Valor | Uso |
|-----------|-------|-----|
| `--color-brand-primary` | `#E8192C` | CTAs, destaques |
| `--color-brand-hover` | `#C9121F` | Hover de botões |
| `--color-brand-pressed` | `#A60E18` | Active/Pressed |
| `--color-brand-disabled` | `#F5A3AA` | Estado desativado |
| `--color-brand-subtle` | `rgba(232,25,44,0.08)` | Backgrounds de badge |
| `--color-brand-glow` | `rgba(232,25,44,0.18)` | Sombra/glow |

### Acento — Laranja Skyroket (Secundário)

| Token CSS | Valor | Uso |
|-----------|-------|-----|
| `--color-accent-primary` | `#E3652A` · `rgb(227,101,42)` | Highlights secundários |
| `--color-accent-hover` | `#CC5520` | Hover |
| `--color-accent-subtle` | `rgba(227,101,42,0.10)` | Fundos suaves |
| `--color-accent-border` | `rgba(227,101,42,0.20)` | Bordas de cards accent |

### Texto (Dark Warm — Skyroket)

| Token CSS | Valor | Uso |
|-----------|-------|-----|
| `--color-text-heading` | `#332B27` · `rgb(51,43,39)` | Headings h1–h4 |
| `--color-text-body` | `rgba(52,43,39,0.80)` | Corpo de texto |
| `--color-text-caption` | `rgba(52,43,39,0.65)` | Captions, nav links |
| `--color-text-muted` | `rgba(52,43,39,0.45)` | Placeholders |
| `--color-text-disabled` | `rgba(52,43,39,0.30)` | Texto desativado |
| `--color-text-inverse` | `#FFFFFF` | Texto em fundos escuros |
| `--color-text-dark-head` | `#FDF9F7` | Headings em seções dark |
| `--color-text-dark-body` | `#ABA8A6` · `rgb(171,168,166)` | Body em seções dark |

### Borders (Skyroket)

| Token CSS | Valor | Uso |
|-----------|-------|-----|
| `--color-border-subtle` | `rgb(234,228,225)` · `#EAE4E1` | Borders padrão |
| `--color-border-default` | `rgba(52,43,39,0.12)` | Divisores |
| `--color-border-strong` | `rgba(52,43,39,0.22)` | Borders enfatizados |
| `--color-border-dark` | `rgba(255,255,255,0.06)` | Borders em dark section |

### Status

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-success` | `#16A34A` | Sucesso |
| `--color-warning` | `#D97706` | Alerta |
| `--color-error` | `#DC2626` | Erro |
| `--color-info` | `#0284C7` | Informação |

---

## 2. TIPOGRAFIA

### Famílias de Fonte (Skyroket Authentic)

```
Display / Headlines:  Geist            → font-weight: 400, 500, 600, 700, 800
Body / UI Text:       Inter Tight      → font-weight: 400, 500, 700
UI / Labels:          Inter            → font-weight: 400, 500, 600, 700
Código / Mono:        JetBrains Mono   → font-weight: 400, 500
```

**Google Fonts CDN:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Inter+Tight:ital,wght@0,400;0,500;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Tokens CSS

```css
--font-display: 'Geist', 'Inter', system-ui, sans-serif;
--font-body:    'Inter Tight', 'Inter', system-ui, sans-serif;
--font-ui:      'Inter', system-ui, sans-serif;
--font-mono:    'JetBrains Mono', monospace;
```

### Escala de Tamanhos

| Token | Valor | Equivalente |
|-------|-------|-------------|
| `--text-xs` | `11px` | Caption micro |
| `--text-sm` | `13px` | Caption / label |
| `--text-base` | `15px` | Body padrão (Skyroket nav) |
| `--text-md` | `17px` | Body maior |
| `--text-lg` | `20px` | Subheading |
| `--text-xl` | `24px` | H4 |
| `--text-2xl` | `32px` | H3 |
| `--text-3xl` | `40px` | H2 |
| `--text-4xl` | `52px` | H1 |
| `--text-5xl` | `64px` | Display |
| `--text-6xl` | `80px` | Hero Giant |

### Presets Semânticos (Skyroket Reference)

| Preset | Font | Size | Weight | Letter-spacing | Use |
|--------|------|------|--------|----------------|-----|
| **Display Hero** | Geist | 64–80px | 700–800 | -0.03em | Hero H1 |
| **H1** | Geist | 52px | 700 | -0.02em | Page titles |
| **H2** | Geist | 40px | 600–700 | -0.02em | Section titles |
| **H3** | Geist | 32px | 600 | -0.01em | Subsections |
| **H4** | Inter Tight | 24px | 600 | 0 | Card titles |
| **Body Large** | Inter Tight | 17px | 400 | 0 | Descritivos hero |
| **Body** | Inter Tight | 15px | 400 | 0 | Texto geral |
| **Caption / Badge** | Inter | 13px | 500 | +0.02em | Badges, labels |
| **Nav Link** | Inter Display | 15px | 500 | 0 | Menu links |

---

## 3. GRADIENTES

```css
/* Badges e pills — Light Mode */
--gradient-badge-light: linear-gradient(96deg, rgb(250,247,246) 0%, rgb(255,255,255) 100%);

/* Badges — Dark Section */
--gradient-badge-dark: linear-gradient(96deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 100%);

/* Cards com acento quente */
--gradient-card-warm: linear-gradient(90deg, rgb(250,250,250) 0%, rgb(253,249,247) 100%);

/* Painel de work/steps */
--gradient-work-panel: linear-gradient(180deg, rgb(255,255,255) 0%, rgb(253,249,247) 100%);

/* Hero glow sutil */
--gradient-hero: radial-gradient(ellipse 80% 60% at 50% 120%, rgba(232,25,44,0.10) 0%, transparent 70%);

/* Botão CTA principal */
--gradient-cta-btn: linear-gradient(135deg, #E8192C 0%, #C9121F 100%);

/* Seção dark */
--gradient-dark-section: linear-gradient(135deg, #000000 0%, #0D0D0D 100%);
```

---

## 4. ESPAÇAMENTO (Base 4px)

```css
--spacing-1:  4px   --spacing-2:  8px   --spacing-3:  12px
--spacing-4:  16px  --spacing-5:  20px  --spacing-6:  24px
--spacing-8:  32px  --spacing-10: 40px  --spacing-12: 48px
--spacing-16: 64px  --spacing-20: 80px  --spacing-24: 96px
--spacing-32: 128px
```

---

## 5. BORDER RADIUS

| Token | Valor | Uso |
|-------|-------|-----|
| `--radius-sm` | `6px` | Inputs pequenos |
| `--radius-md` | `10px` | Inputs padrão |
| `--radius-lg` | `12px` | **Botões** (Skyroket padrão) |
| `--radius-xl` | `16px` | **Cards** (Skyroket padrão) |
| `--radius-2xl` | `24px` | Modais |
| `--radius-full` | `9999px` | **Badges/Pills** (Skyroket padrão) |

---

## 6. SOMBRAS

```css
/* Botão padrão Skyroket */
--shadow-btn: 
  0px 2.5px 3.6px rgba(0,0,0,0.02),
  0px 4.6px 5.8px rgba(0,0,0,0.03),
  0px 5.25px 4.32px rgba(0,0,0,0.01),
  0px 6px 8px rgba(0,0,0,0.03),
  0px 9px 14px rgba(0,0,0,0.06),
  inset 0px 4px 4px rgba(255,255,255,0.16);

/* Cards */
--shadow-sm:
  0px 2.5px 3.6px rgba(0,0,0,0.02),
  0px 4.6px 5.8px rgba(0,0,0,0.03),
  0px 5.25px 4.32px rgba(0,0,0,0.01);

--shadow-md:  0px 4px 16px rgba(0,0,0,0.06), 0px 2px 4px rgba(0,0,0,0.04);
--shadow-lg:  0px 8px 32px rgba(0,0,0,0.10), 0px 2px 8px rgba(0,0,0,0.05);
--shadow-xl:  0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.06);

/* Brand glows */
--shadow-brand:  0 0 24px rgba(232,25,44,0.20);
--shadow-accent: 0 0 24px rgba(227,101,42,0.20);
```

---

## 7. MOTION

```css
--ease-out:         cubic-bezier(0, 0, 0.2, 1);       /* Padrão */
--ease-bounce:      cubic-bezier(0.34, 1.56, 0.64, 1); /* Elástico */
--ease-smooth:      cubic-bezier(0.25, 0.1, 0.25, 1);  /* Suave */

--duration-fast:    150ms;   /* Hover, feedback */
--duration-default: 250ms;   /* Transições UI */
--duration-slow:    400ms;   /* Animações de entrada */
--duration-slower:  600ms;   /* Scroll animations */
```

**Scroll Animations (IntersectionObserver):**
- `data-animate="fade-up"` → `opacity: 0; transform: translateY(20px)` → visible
- `data-animate="fade-in"` → `opacity: 0` → visible
- `data-animate="blur-in"` → `opacity: 0; filter: blur(10px)` → visible

---

## 8. COMPONENTES

### Badge / Pill (Skyroket Pattern)

```html
<div class="badge badge-light">Faster Sales</div>
<div class="badge badge-dark">Features</div>
```

```css
.badge {
  padding: 6px 16px;
  border-radius: var(--radius-full);
  font-family: var(--font-ui);
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: var(--ls-wider);
  border: 1px solid;
}

/* Light variant */
.badge-light {
  background: var(--gradient-badge-light);
  border-color: var(--color-border-subtle);
  color: var(--color-text-caption);
  box-shadow: var(--shadow-sm);
}

/* Dark section variant */
.badge-dark {
  background: var(--gradient-badge-dark);
  border-color: var(--color-border-dark);
  color: var(--color-text-dark-head);
  box-shadow: inset 0 4px 4px rgba(255,255,255,0.05);
}
```

### Botão Principal CTA (Skyroket Pattern)

```html
<a class="btn btn-primary" href="#">
  Get 14 days free trial
  <span class="btn-arrow">→</span>
</a>
```

```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  background: var(--gradient-cta-btn);
  color: #FFFFFF;
  font-family: var(--font-ui);
  font-size: var(--text-base);
  font-weight: 500;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(153,153,153,0.4);
  box-shadow: var(--shadow-btn);
  text-decoration: none;
  transition: all var(--duration-default) var(--ease-out);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #C9121F 0%, #A60E18 100%);
  transform: translateY(-1px);
  box-shadow: var(--shadow-btn), var(--shadow-brand);
}
```

### Botão Secundário (Skyroket Pattern)

```html
<a class="btn btn-secondary" href="#">Get Started</a>
```

```css
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--gradient-badge-light);
  color: var(--color-text-heading);
  font-family: var(--font-ui);
  font-size: var(--text-base);
  font-weight: 500;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  transition: all var(--duration-default) var(--ease-out);
}
```

### Card de Feature (Light — Skyroket Pattern)

```html
<div class="feature-card">
  <div class="feature-card__icon">
    <img src="icon.svg" alt="Icon" />
  </div>
  <div class="feature-card__text">
    <p class="feature-card__title">Prioritize high-values</p>
    <p class="feature-card__desc">Description text here.</p>
  </div>
</div>
```

```css
.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  background: var(--gradient-card-warm);
  border-left: 0.75px solid var(--color-accent-border);
}

.feature-card__title {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-heading);
}

.feature-card__desc {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-text-caption);
  line-height: var(--lh-loose);
  margin-top: 4px;
}
```

### Card de Feature (Dark Section — Skyroket Pattern)

```html
<div class="feature-card-dark">
  <div class="feature-card-dark__media"></div>
  <div class="feature-card-dark__text">
    <p class="feature-card-dark__title">Precision lead ranking</p>
    <p class="feature-card-dark__desc">Description text here.</p>
  </div>
</div>
```

```css
.feature-card-dark {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--radius-xl);
  padding: 32px;
  color: var(--color-text-dark-head);
}

.feature-card-dark__title {
  font-family: var(--font-body);
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--color-text-dark-head);
}

.feature-card-dark__desc {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--color-text-dark-body);
  line-height: var(--lh-loose);
}
```

### Navbar (Skyroket Pattern)

```html
<nav class="navbar">
  <div class="navbar__logo">Brand</div>
  <ul class="navbar__links">
    <li><a href="#">Product</a></li>
    <li><a href="#">Pricing</a></li>
    <li><a href="#">Blog</a></li>
  </ul>
  <a class="btn btn-secondary" href="#">Get Started</a>
</nav>
```

---

## 9. SEÇÕES DE LAYOUT

### Hero Section

```css
.section-hero {
  padding: 120px var(--container-padding-desktop) 80px;
  background: var(--color-bg-primary);
  background-image: var(--gradient-hero);
  text-align: center;
}

.hero-headline {
  font-family: var(--font-display);
  font-size: clamp(40px, 6vw, 80px);
  font-weight: 700;
  letter-spacing: var(--ls-tight);
  color: var(--color-text-heading);
}

.hero-accent {
  color: var(--color-accent-primary); /* #E3652A — linha de acento */
}

.hero-body {
  font-family: var(--font-body);
  font-size: var(--text-md);
  color: var(--color-text-caption);
  max-width: 560px;
  margin: 0 auto;
  line-height: var(--lh-loose);
}
```

### Feature Section (Dark)

```css
.section-features {
  background: var(--color-surface-dark);
  padding: 80px var(--container-padding-desktop);
}

.section-features h2 {
  color: var(--color-text-dark-head);
}

.section-features p {
  color: var(--color-text-dark-body);
}
```

### Work/Steps Panel

```css
.work-panel {
  background: var(--gradient-work-panel);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
}
```

---

## 10. TOKENS DE ARQUIVO

### Importação no HTML

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="style.css">
```

### Uso no CSS

```css
/* Exemplo de uso direto */
.meu-componente {
  background: var(--color-bg-warm);
  color: var(--color-text-heading);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-xl);
  font-family: var(--font-display);
  box-shadow: var(--shadow-sm);
  transition: all var(--duration-default) var(--ease-out);
}
```

---

## 11. REFERÊNCIAS DE CORES NATIVAS

> Valores RGB diretos do HTML do tema Skyroket para referência:

```
BG Body:          rgb(247, 253, 248)   ≈ #F7FDF8
BG Card Warm:     rgb(253, 249, 247)   = #FDF9F7
BG Card Light:    rgb(250, 247, 246)   = #FAF7F6
BG Card Alt:      rgb(250, 250, 250)   = #FAFAFA
Text Heading:     rgb(51, 43, 39)      = #332B27
Text Caption:     rgba(52, 43, 39, 0.65)
Text Dark Muted:  rgb(171, 168, 166)   = #ABA8A6
Text Dark Head:   rgb(253, 249, 247)   = #FDF9F7
Accent Orange:    rgb(227, 101, 42)    = #E3652A
Border Light:     rgb(234, 228, 225)   = #EAE4E1
Border Dark:      rgba(255,255,255,0.06)
```

---

*PulseFy Design System v2.0 — Tokens extraídos do tema Skyroket (Framer)*
