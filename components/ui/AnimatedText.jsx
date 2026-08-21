"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const ShinyText = dynamic(() => import('../reactbits/ShinyText'), { ssr: false });
const SplitText = dynamic(() => import('../reactbits/SplitText'), { ssr: false });

export default function AnimatedText({ text, effect, className, style }) {
  if (effect === 'shiny') {
    return <ShinyText text={text} className={className} disabled={false} speed={3} />;
  }
  if (effect === 'split') {
    return (
      <div className={className} style={style}>
        <SplitText 
          text={text} 
          delay={50} 
          animationFrom={{opacity:0, transform: 'translate3d(0,50px,0)'}} 
          animationTo={{opacity:1, transform: 'translate3d(0,0,0)'}} 
          easing="easeOutCubic" 
          threshold={0.2} 
          rootMargin="-50px" 
        />
      </div>
    );
  }
  
  // Default plain text
  return <span className={className} style={style}>{text}</span>;
}
