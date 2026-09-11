"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const variants = {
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
};

export default function SiteFooter({ data, currentSlug = '' }) {
  // Extract global business info from sections
  let businessName = 'My Business';
  let tagline = 'We deliver excellence.';
  let phone = '+1 (555) 123-4567';
  let email = 'contact@example.com';
  let address = '123 Business Avenue, Suite 100, New York, NY 10001';

  if (data?.pages) {
    data.pages.forEach(page => {
      page.sections.forEach(section => {
        if (section.type === 'hero' && section.data) {
          if (section.data.business_name) businessName = section.data.business_name;
          if (section.data.tagline) tagline = section.data.tagline;
        }
        if (section.type === 'contact' && section.data) {
          if (section.data.contact_phone) phone = section.data.contact_phone;
          if (section.data.contact_email) email = section.data.contact_email;
          if (section.data.address) address = section.data.address;
        }
      });
    });
  }

  // Override with global settings if they exist
  if (data?.global_phone) phone = data.global_phone;
  if (data?.global_email) email = data.global_email;
  if (data?.global_address) address = data.global_address;

  const themeColor = data?.theme_color || '#3b82f6';
  const variant = data?.footerVariant || 'A';
  
  const Component = variants[variant] || variants.A;

  return (
    <Component 
      businessName={businessName}
      tagline={tagline}
      phone={phone}
      email={email}
      address={address}
      themeColor={themeColor}
      data={data}
      currentSlug={currentSlug}
    />
  );
}
