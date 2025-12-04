# Mister Bnine Restaurant Website

A premium, modern restaurant website built with Next.js 14, featuring a luxurious black and gold theme for a wood-fire pizza restaurant and gourmet burgers.

## Features

- **Elegant Design**: Black and gold color scheme with premium aesthetics
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Modern Tech Stack**: Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS
- **SEO Optimized**: Proper metadata and semantic HTML structure
- **Fast Performance**: Static generation for optimal loading speeds
- **Image Optimization**: Next.js Image component for optimized image delivery
- **WhatsApp Integration**: Direct ordering through WhatsApp
- **Interactive Menu**: Filterable menu with categories and detailed item cards
- **Gallery**: Beautiful image gallery showcasing restaurant and dishes
- **Google Maps**: Embedded location map for easy navigation

## Pages

1. **Home Page** (`/`)
   - Hero section with compelling call-to-action
   - Featured menu items
   - Restaurant ambiance showcase
   - Service highlights

2. **Menu Page** (`/menu`)
   - Structured sections: Pizza, Pâtes, Salades, Sandwiches, Boissons, Jus, Milkshake, Detox, Crêpes, Glaces
   - Interactive category filters
   - Detailed item cards with images, prices, and descriptions
   - Featured item badges

3. **Gallery Page** (`/gallery`)
   - Grid layout showcasing restaurant interior, wood-fire oven, and dishes
   - Hover effects with category labels
   - Responsive image grid

4. **About Page** (`/about`)
   - Restaurant story and philosophy
   - Wood-oven cooking tradition
   - Quality ingredients commitment
   - Core values and team passion

5. **Contact Page** (`/contact`)
   - Contact information (address, phone, email, hours)
   - WhatsApp ordering instructions
   - Embedded Google Maps
   - Direct contact buttons

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (body), Playfair Display (display)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Image Optimization**: Next.js Image component

## Color Palette

- **Primary Gold**: #D4AF37
- **Gold Light**: #E5C158
- **Gold Dark**: #B8941F
- **Black**: #000000
- **Background Dark**: #0A0A0A
- **White**: #FFFFFF

## Project Structure

```
/app
  /components        # Reusable components (Navbar, Footer, etc.)
  /menu             # Menu page
  /gallery          # Gallery page
  /about            # About page
  /contact          # Contact page
  layout.tsx        # Root layout with Navbar and Footer
  page.tsx          # Home page
  globals.css       # Global styles

/data
  menu.ts           # Menu items data structure

/types
  menu.ts           # TypeScript type definitions

/public/images      # Static images (if needed)
```

## Getting Started

### Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Customization

### Update Restaurant Information

1. **Contact Details**: Edit `app/components/Footer.tsx` and `app/contact/page.tsx`
2. **Phone Number**: Update the WhatsApp number in `app/components/WhatsAppButton.tsx`
3. **Menu Items**: Modify `data/menu.ts` to add/edit menu items
4. **Gallery Images**: Update the `galleryImages` array in `app/gallery/page.tsx`

### Add New Menu Items

Edit `data/menu.ts`:

```typescript
{
  id: 'unique-id',
  name: 'Item Name',
  price: 99,
  description: 'Item description',
  image: 'https://image-url.com/image.jpg',
  category: 'Pizza', // or other category
  featured: true, // optional
  vegetarian: true, // optional
  spicy: true, // optional
}
```

### Change Colors

Edit `tailwind.config.ts` to modify the gold color:

```typescript
colors: {
  gold: {
    DEFAULT: '#D4AF37',
    light: '#E5C158',
    dark: '#B8941F',
  },
}
```

## Key Components

- **Navbar**: Sticky navigation with smooth scroll behavior
- **Footer**: Comprehensive footer with links and contact info
- **WhatsAppButton**: Fixed floating button and inline button variants
- **MenuCard**: Reusable card component for menu items
- **SectionTitle**: Consistent section headers throughout the site
- **LoadingSpinner**: Loading state component

## Best Practices

- Server Components by default for better performance
- Client Components only when needed (interactive elements)
- Image optimization using Next.js Image component
- Semantic HTML for accessibility
- Mobile-first responsive design
- SEO-friendly metadata on all pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is created for Mister Bnine Restaurant.

---

Built with Next.js and Tailwind CSS
