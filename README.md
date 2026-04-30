# Artisian Treats - Premium Chocolate Hampers Website

A premium, aesthetic chocolate brand website for B2B showcasing with a luxury look and feel.

## 🎨 Design Features

### Color Palette
- **Dark Brown**: #2C1810 - Primary brand color
- **Cream**: #F5F0E8 - Background and light elements
- **Gold**: #C9A962 - Accent and highlights
- **Medium Brown**: #4A2C2A - Secondary elements

### Typography
- **Headings**: Cormorant Garamond (Elegant serif)
- **Body**: Inter (Modern sans-serif)

### Visual Elements
- Large product images (75% of card space)
- Smooth hover effects with zoom and shadow
- Rounded corners and soft shadows
- Clean layout with generous whitespace
- Minimal text, maximum visual focus

## 📁 Project Structure

```
├── index.html          # Homepage with featured products and hampers
├── collection.html     # Full chocolate collection page
├── hampers.html        # Luxury hampers showcase page
├── who-we-serve.html   # B2B services page
├── contact.html        # Contact information page
├── styles.css          # Complete styling with luxury theme
├── script.js           # Modal, WhatsApp, and interaction functionality
└── README.md           # Project documentation
```

## 🚀 Features

### Core Functionality
- **Product Modal**: Click any product card to view details in a centered popup
- **Hamper Modal**: Click any hamper card to view details in a centered popup
- **WhatsApp Integration**: Direct enquiry button in modal with pre-filled message
- **Smooth Animations**: Fade-in effects and parallax scrolling
- **Responsive Design**: Works on all device sizes
- **Keyboard Accessible**: Full keyboard navigation support
- **Mobile Menu**: Hamburger menu for mobile navigation

### Pages

#### Homepage (index.html)
1. **Hero**: Brand introduction with "Premium Chocolate Hampers for Every Occasion" tagline
   - "Explore Hampers" button
   - "Enquire on WhatsApp" button
2. **Featured Hampers**: 3 large banner-style cards showcasing premium hampers
3. **Featured Chocolates**: 3 cards with large images showcasing signature chocolates
4. **Who We Serve**: Corporate Gifting, Weddings & Events, Bulk Orders
5. **CTA**: "Start Your Custom Order" with WhatsApp button

#### Collection Page (collection.html)
1. **Page Header**: Elegant header with title and subtitle
2. **Products Section**: 6 chocolate products with large images
3. **CTA Section**: WhatsApp enquiry button

#### Hampers Page (hampers.html)
1. **Page Header**: Elegant header with title and subtitle
2. **Corporate Hampers**: 2 banner-style cards
3. **Festive Hampers**: 2 banner-style cards
4. **Custom Hampers**: 2 banner-style cards
5. **CTA Section**: WhatsApp enquiry button

#### Who We Serve Page (who-we-serve.html)
1. **Page Header**: Elegant header with title and subtitle
2. **Corporate Gifting**: Image and description
3. **Weddings & Events**: Image and description
4. **Bulk Orders**: Image and description
5. **Custom Orders**: Image and description
6. **CTA Section**: WhatsApp enquiry button

#### Contact Page (contact.html)
1. **Contact Header**: Title and subtitle
2. **Contact Details**: Phone, email, location
3. **CTA Section**: WhatsApp enquiry button

### Product Cards
- Large hero images (75% of card)
- Minimal product information (name + 1-line description)
- Hover overlay with "View Details" text
- Click anywhere on card to open modal

### Hamper Cards (Banner-Style)
- Very large images (dominant focus)
- Text overlay at bottom with gradient
- Hamper name and elegant tagline
- Hover overlay with "View Details" text
- Smooth zoom effect on hover

### Modal Popup
- Large product/hamper image (dominant)
- Bold, elegant product/hamper name
- Short description
- CTA button: "Enquire on WhatsApp"
- Close with X button, clicking outside, or Escape key

## 📱 WhatsApp Integration

Each product/hamper modal includes a WhatsApp enquiry button that:
- Opens WhatsApp with a pre-filled message
- Message format: "Hi, I'm interested in [Product Name] from Artisian Treats. Please share details."
- Simple, direct, and professional

## 🎯 B2B Focus

This is NOT an e-commerce site. It's a visual catalog designed to:
- Showcase premium chocolate collections
- Encourage corporate enquiries
- Facilitate bulk order discussions
- Support custom branding requests

## 🛠️ Customization

### To update WhatsApp number:
Edit `script.js` and change the `phoneNumber` variable:
```javascript
const phoneNumber = 'YOUR_BUSINESS_NUMBER';
```

### To add more products:
Add new product cards in the `product-grid` section of `collection.html`:
```html
<div class="product-card" 
     data-product="Product Name" 
     data-description="Short one-line description" 
     data-image="image-url">
    <img src="image-url" alt="Product Name">
    <h3>Product Name</h3>
    <p>Short one-line description</p>
</div>
```

### To add more hampers:
Add new hamper cards in the `hampers-grid` sections of `hampers.html`:
```html
<div class="hamper-card" 
     data-hamper="Hamper Name" 
     data-description="Detailed hamper description." 
     data-image="image-url">
    <div class="hamper-image">
        <img src="image-url" alt="Hamper Name">
        <div class="hamper-overlay">
            <span>View Details</span>
        </div>
    </div>
    <div class="hamper-content">
        <h3 class="hamper-name">Hamper Name</h3>
        <p class="hamper-tagline">Elegant tagline</p>
    </div>
</div>
```

## 📦 Deployment

Simply upload all files to any web hosting service:
- Netlify
- Vercel
- GitHub Pages
- Traditional web hosting

No build process required - pure HTML, CSS, and JavaScript.

## 🎨 Design Principles

1. **Visual First**: Images dominate the layout (75% of cards)
2. **Minimal Text**: Only essential information
3. **Luxury Feel**: Dark brown, cream, and gold palette
4. **Smooth Interactions**: Elegant hover effects and modal transitions
5. **Clear CTA**: WhatsApp buttons encourage enquiries
6. **Premium Gifting**: Hampers feel exclusive and high-end

## 📄 License

© 2024 Artisian Treats. All rights reserved.

---

*Crafted for Gifting Excellence*
