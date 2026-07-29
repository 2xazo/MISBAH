# مِسباح | MISBAH

Saudi e-commerce experience for carefully selected prayer beads (*misbah / subha*) — **تفاصيل تحمل معنى**.

MISBAH is a premium Arabic RTL storefront with product browsing, favorites, a shopping bag, gift packaging options, and a local rule-based expert system that helps customers choose beads by material, size, count, budget, and gift occasion.

---

## Project overview

MISBAH combines a luxury product catalog with guided shopping assistance. Customers can explore amber, yusr, mastic, natural stone, wood, luxury, gift, and daily-use collections, save favorites, build a bag, and ask the built-in prayer-bead expert for clear answers without any external AI API.

The project is a client-side React application. Catalog data, expert rules, and recommendations live in the repository; cart, favorites, and expert session state persist in LocalStorage.

---

## Main features

- Premium Arabic RTL storefront for Saudi prayer beads
- Product catalog with filters, categories, and detailed product pages
- Favorites and shopping bag with LocalStorage persistence
- Gift packaging options and checkout demo flow (no real payments)
- Rule-based **خبير السبحة** expert system with 60 predefined Q&A rules
- Suggested questions, recommendation helpers, and a question library
- Light / dark theme support
- Responsive layout for desktop and mobile

### Pages

| Path | Page |
|------|------|
| `/` | Home |
| `/products` | All products |
| `/products/:id` | Product details |
| `/expert` | Prayer bead expert |
| `/questions` | Question library |
| `/favorites` | Favorites |
| `/bag` | Shopping bag |
| `/checkout` | Checkout (demo) |
| `/about` | About |
| `/contact` | Contact |

---

## Business Model overview

Business Model Canvas for MISBAH:

![MISBAH Business Model Canvas](docs/business-model-canvas.png)

### Value proposition

- Premium Saudi prayer bead shopping experience
- Carefully selected products and materials
- Rule-based expert system with clear, reliable answers
- Personalized product recommendations and gift guidance
- Detailed information about materials, sizes, and bead counts
- Transparent product details and pricing
- Luxury gift packaging and options across budgets

### Customer segments

- Prayer bead collectors and daily-use buyers
- Gift shoppers
- Saudi customers interested in traditional products
- Younger buyers seeking modern designs and older buyers preferring classic styles
- Luxury-focused customers

### Channels

- MISBAH e-commerce website
- Social platforms: Instagram, TikTok, Snapchat, and X

### Customer relationships

- Personalized support
- Direct and honest feedback

### Revenue streams

- Direct sales of prayer beads
- Luxury and limited-edition products
- Gift packaging fees
- Customized prayer bead orders
- Personalized gift boxes

### Key activities

- Selecting and sourcing prayer beads
- Managing product inventory
- Maintaining the e-commerce website
- Developing the rule-based expert system
- Updating the 60 predefined questions and answers
- Creating product recommendation rules

### Key resources

- E-commerce website
- Rule-based matching system
- Database of 60 questions and answers
- Product catalog and physical inventory

### Key partners

- Prayer bead manufacturers and artisans
- Material and gemstone suppliers
- Gift packaging suppliers
- Shipping and delivery companies
- Electronic payment providers
- Product photographers
- Website hosting providers
- Saudi heritage and lifestyle influencers
- Maintenance and repair specialists
- Local gift and luxury product stores

### Cost structure

- Purchasing prayer beads and raw materials
- Website development and ongoing maintenance
- Hosting and domain costs
- Professional product photography
- Packaging materials
- Shipping and delivery expenses

---

## Technologies used

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4**
- **React Router**
- **Framer Motion**
- **Radix UI** primitives
- **Lucide React** icons
- **LocalStorage** for cart, favorites, and expert session state

Expert engine (local only, no external API):

- Rules: `src/data/expertRules.ts`
- Matcher: `src/utils/ruleMatcher.ts`
- Suggested questions: `src/data/suggestedQuestions.ts`
- Recommendations: `src/utils/recommendations.ts`

---

## Installation and running

### Requirements

- Node.js 18+ (recommended: current LTS)
- npm

### Setup

```bash
git clone https://github.com/2xazo/MISBAH.git
cd MISBAH
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

### Other scripts

```bash
npm run lint
```

---

## Environment variables

No environment variables are required to install or run MISBAH today. The app uses local product data and LocalStorage only.

If you add integrations later, copy the example file and fill in placeholder values:

```bash
cp .env.example .env
```

Example placeholders (not used by the current codebase):

```env
VITE_APP_NAME=MISBAH
VITE_CONTACT_EMAIL=your-email@example.com
VITE_WHATSAPP_NUMBER=966500000000
```

Never commit real `.env` files, API keys, passwords, or tokens.

---

## Project structure

```text
MISBAH/
├── docs/
│   └── business-model-canvas.png
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── types/
│   └── utils/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── vite.config.ts
```

---

## License

Private / educational project — all rights reserved unless otherwise stated.
