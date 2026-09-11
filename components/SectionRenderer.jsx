"use client";
import dynamic from 'next/dynamic';

const components = {
  Hero: {
    A: dynamic(() => import('./sections/Hero/VariantA')),
    B: dynamic(() => import('./sections/Hero/VariantB')),
    C: dynamic(() => import('./sections/Hero/VariantC')),
    D: dynamic(() => import('./sections/Hero/VariantD')),
    E: dynamic(() => import('./sections/Hero/VariantE')),
    F: dynamic(() => import('./sections/Hero/VariantF')),
    G: dynamic(() => import('./sections/Hero/VariantG')),
    H: dynamic(() => import('./sections/Hero/VariantH')),
    I: dynamic(() => import('./sections/Hero/VariantI')),
    J: dynamic(() => import('./sections/Hero/VariantJ')),
    K: dynamic(() => import('./sections/Hero/VariantK')),
    L: dynamic(() => import('./sections/Hero/VariantL')),
    M: dynamic(() => import('./sections/Hero/VariantM')),
  },
  About: {
    A: dynamic(() => import('./sections/About/VariantA')),
    B: dynamic(() => import('./sections/About/VariantB')),
    C: dynamic(() => import('./sections/About/VariantC')),
    D: dynamic(() => import('./sections/About/VariantD')),
    E: dynamic(() => import('./sections/About/VariantE')),
    F: dynamic(() => import('./sections/About/VariantF')),
    G: dynamic(() => import('./sections/About/VariantG')),
    H: dynamic(() => import('./sections/About/VariantH')),
  },
  Services: {
    A: dynamic(() => import('./sections/Services/VariantA')),
    B: dynamic(() => import('./sections/Services/VariantB')),
    C: dynamic(() => import('./sections/Services/VariantC')),
    D: dynamic(() => import('./sections/Services/VariantD')),
    E: dynamic(() => import('./sections/Services/VariantE')),
    F: dynamic(() => import('./sections/Services/VariantF')),
    G: dynamic(() => import('./sections/Services/VariantG')),
    H: dynamic(() => import('./sections/Services/VariantH')),
    I: dynamic(() => import('./sections/Services/VariantI')),
    J: dynamic(() => import('./sections/Services/VariantJ')),
    K: dynamic(() => import('./sections/Services/VariantK')),
    L: dynamic(() => import('./sections/Services/VariantL')),
  },
  Gallery: {
    A: dynamic(() => import('./sections/Gallery/VariantA')),
    B: dynamic(() => import('./sections/Gallery/VariantB')),
    C: dynamic(() => import('./sections/Gallery/VariantC')),
    D: dynamic(() => import('./sections/Gallery/VariantD')),
    E: dynamic(() => import('./sections/Gallery/VariantE')),
    F: dynamic(() => import('./sections/Gallery/VariantF')),
    G: dynamic(() => import('./sections/Gallery/VariantG')),
  },
  Testimonials: {
    A: dynamic(() => import('./sections/Testimonials/VariantA')),
    B: dynamic(() => import('./sections/Testimonials/VariantB')),
    C: dynamic(() => import('./sections/Testimonials/VariantC')),
    D: dynamic(() => import('./sections/Testimonials/VariantD')),
    E: dynamic(() => import('./sections/Testimonials/VariantE')),
    F: dynamic(() => import('./sections/Testimonials/VariantF')),
    G: dynamic(() => import('./sections/Testimonials/VariantG')),
  },
  Contact: {
    A: dynamic(() => import('./sections/Contact/VariantA')),
    B: dynamic(() => import('./sections/Contact/VariantB')),
    C: dynamic(() => import('./sections/Contact/VariantC')),
    D: dynamic(() => import('./sections/Contact/VariantD')),
  },
  Cart: {
    A: dynamic(() => import('./sections/Cart/VariantA')),
  },
  Wishlist: {
    A: dynamic(() => import('./sections/Wishlist/VariantA')),
  },
  ProductDetail: {
    A: dynamic(() => import('./sections/ProductDetail/VariantA')),
  },
  Cta: {
    A: dynamic(() => import('./sections/Cta/VariantA')),
    B: dynamic(() => import('./sections/Cta/VariantB')),
    C: dynamic(() => import('./sections/Cta/VariantC')),
    D: dynamic(() => import('./sections/Cta/VariantD')),
    E: dynamic(() => import('./sections/Cta/VariantE')),
    F: dynamic(() => import('./sections/Cta/VariantF')),
    G: dynamic(() => import('./sections/Cta/VariantG')),
  },
  Products: {
    A: dynamic(() => import('./sections/Products/VariantA')),
    B: dynamic(() => import('./sections/Products/VariantB')),
    C: dynamic(() => import('./sections/Products/VariantC')),
    D: dynamic(() => import('./sections/Products/VariantD')),
    E: dynamic(() => import('./sections/Products/VariantE')),
    F: dynamic(() => import('./sections/Products/VariantF')),
    G: dynamic(() => import('./sections/Products/VariantG')),
    H: dynamic(() => import('./sections/Products/VariantH')),
    I: dynamic(() => import('./sections/Products/VariantI')),
    J: dynamic(() => import('./sections/Products/VariantJ')),
    K: dynamic(() => import('./sections/Products/VariantK')),
    L: dynamic(() => import('./sections/Products/VariantL')),
    M: dynamic(() => import('./sections/Products/VariantM')),
  },
  Navbar: {
    A: dynamic(() => import('./sections/Navbar/VariantA')),
    B: dynamic(() => import('./sections/Navbar/VariantB')),
    C: dynamic(() => import('./sections/Navbar/VariantC')),
  },
  Footer: {
    A: dynamic(() => import('./sections/Footer/VariantA')),
    D: dynamic(() => import('./sections/Footer/VariantD')),
    E: dynamic(() => import('./sections/Footer/VariantE')),
    F: dynamic(() => import('./sections/Footer/VariantF')),
    G: dynamic(() => import('./sections/Footer/VariantG')),
    H: dynamic(() => import('./sections/Footer/VariantH')),
    I: dynamic(() => import('./sections/Footer/VariantI')),
    J: dynamic(() => import('./sections/Footer/VariantJ')),
    K: dynamic(() => import('./sections/Footer/VariantK')),
    L: dynamic(() => import('./sections/Footer/VariantL')),
    M: dynamic(() => import('./sections/Footer/VariantM')),
  },
};

// Dynamic imports for Effects
const Particles = dynamic(() => import('./reactbits/Particles'), { ssr: false });
const SoftAurora = dynamic(() => import('./reactbits/SoftAurora'), { ssr: false });
const SplashCursor = dynamic(() => import('./reactbits/SplashCursor'), { ssr: false });

export default function SectionRenderer({ type, variant = 'A', data, themeColor }) {
  const ComponentType = type.charAt(0).toUpperCase() + type.slice(1);
  const Component = components[ComponentType]?.[variant];

  if (!Component) {
    return <div className="p-8 text-red-500">Section variant not found: {type} - {variant}</div>;
  }

  const hasBackground = data.backgroundEffect === 'particles' || data.backgroundEffect === 'aurora';
  const BackgroundEffect = data.backgroundEffect === 'particles' ? Particles : data.backgroundEffect === 'aurora' ? SoftAurora : null;

  const content = <Component key={`${variant}-${data.backgroundEffect}-${data.textEffect}-${data.buttonEffect}-${data.imageEffect}-${data.listEffect}`} data={data} themeColor={themeColor} />;

  // Stable section ID for CSS scoping
  const sectionId = `sec-${ComponentType}-${variant}`.toLowerCase();

  // Build injected CSS from customColors / customLayout
  let css = '';
  const c = data.customColors || {};

  if (c.background) {
    css += `#${sectionId} section, #${sectionId} > div > section { background: ${c.background} !important; }\n`;
    // Also override top-level dark/light bg divs
    css += `#${sectionId} > div > div[class*="bg-"] { background: ${c.background} !important; }\n`;
  }

  if (c.text) {
    css += `#${sectionId} p, #${sectionId} li, #${sectionId} label { color: ${c.text} !important; }\n`;
  }

  if (c.headingColor || c.text) {
    const hc = c.headingColor || c.text;
    if (hc.includes('gradient') || hc.includes('linear') || hc.includes('radial')) {
      css += `#${sectionId} h1,#${sectionId} h2,#${sectionId} h3,#${sectionId} h4 {
        background: ${hc} !important;
        -webkit-background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
        background-clip: text !important;
      }\n`;
    } else {
      css += `#${sectionId} h1,#${sectionId} h2,#${sectionId} h3,#${sectionId} h4 { color: ${hc} !important; }\n`;
    }
  }

  // Card background: targets explicit card-item class or direct children of grids
  if (c.cardBackground) {
    css += `
      #${sectionId} .card-item,
      #${sectionId} [class*="grid-cols-"] > div:not([class*="absolute"]):not([class*="relative z-"]) { 
        background: ${c.cardBackground} !important; 
        padding: 1.5rem !important;
      }
    \n`;
  }

  // Card shape (border-radius)
  if (c.cardBorderRadius) {
    css += `
      #${sectionId} .card-item,
      #${sectionId} [class*="grid-cols-"] > div:not([class*="absolute"]):not([class*="relative z-"]) { 
        border-radius: ${c.cardBorderRadius} !important; 
        overflow: hidden !important;
      }
    \n`;
  }

  // Card border color
  if (c.cardBorder) {
    css += `
      #${sectionId} .card-item,
      #${sectionId} [class*="grid-cols-"] > div:not([class*="absolute"]):not([class*="relative z-"]) { 
        border-color: ${c.cardBorder} !important; 
        border-width: 1px !important; 
        border-style: solid !important; 
      }
    \n`;
  }

  // Grid column override
  if (data.customLayout?.columns) {
    css += `@media (min-width: 768px) {
      #${sectionId} [class*="grid-cols"] { grid-template-columns: repeat(${data.customLayout.columns}, minmax(0, 1fr)) !important; }
    }\n`;
  }

  // Raw CSS injection (AI-generated or user-defined)
  // The AI uses SECTION_ID as a placeholder which gets replaced with the real scoped ID
  if (data.injectCSS) {
    css += data.injectCSS.replace(/SECTION_ID/g, `#${sectionId}`);
  }

  return (
    <div id={sectionId} className={`relative group/section ${hasBackground ? 'overflow-hidden' : ''}`}>
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      <div className="relative z-10">
        {content}
      </div>
      {BackgroundEffect && (
        <div className={`absolute inset-0 z-20 pointer-events-none ${data.backgroundEffect === 'particles' ? 'mix-blend-difference opacity-100' : 'mix-blend-screen opacity-50'}`}>
          <BackgroundEffect />
        </div>
      )}
      {data.cursorEffect === 'splash' && <div className="absolute inset-0 z-50 pointer-events-none"><SplashCursor /></div>}
    </div>
  );
}
