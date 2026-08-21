import dynamic from 'next/dynamic';

const components = {
  Hero: {
    A: dynamic(() => import('./sections/Hero/VariantA')),
    B: dynamic(() => import('./sections/Hero/VariantB')),
    C: dynamic(() => import('./sections/Hero/VariantC')),
  },
  About: {
    A: dynamic(() => import('./sections/About/VariantA')),
    B: dynamic(() => import('./sections/About/VariantB')),
    C: dynamic(() => import('./sections/About/VariantC')),
  },
  Services: {
    A: dynamic(() => import('./sections/Services/VariantA')),
    B: dynamic(() => import('./sections/Services/VariantB')),
    C: dynamic(() => import('./sections/Services/VariantC')),
  },
  Gallery: {
    A: dynamic(() => import('./sections/Gallery/VariantA')),
    B: dynamic(() => import('./sections/Gallery/VariantB')),
    C: dynamic(() => import('./sections/Gallery/VariantC')),
  },
  Testimonials: {
    A: dynamic(() => import('./sections/Testimonials/VariantA')),
    B: dynamic(() => import('./sections/Testimonials/VariantB')),
    C: dynamic(() => import('./sections/Testimonials/VariantC')),
  },
  Contact: {
    A: dynamic(() => import('./sections/Contact/VariantA')),
    B: dynamic(() => import('./sections/Contact/VariantB')),
    C: dynamic(() => import('./sections/Contact/VariantC')),
  },
  Cta: {
    A: dynamic(() => import('./sections/Cta/VariantA')),
    B: dynamic(() => import('./sections/Cta/VariantB')),
    C: dynamic(() => import('./sections/Cta/VariantC')),
  },
  products: {
    A: dynamic(() => import('./sections/Products/VariantA')),
    B: dynamic(() => import('./sections/Products/VariantB')),
    C: dynamic(() => import('./sections/Products/VariantC')),
  },
};

export default function SectionRenderer({ type, variant = 'A', data, themeColor }) {
  const ComponentType = type.charAt(0).toUpperCase() + type.slice(1);
  const TargetComponent = components[ComponentType]?.[variant];

  if (!TargetComponent) {
    return <div className="p-8 text-center text-red-500 bg-red-50">Component ${ComponentType} Variant ${variant} not found</div>;
  }

  return <TargetComponent data={data} themeColor={themeColor} />;
}
