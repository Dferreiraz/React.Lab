import React from 'react';

export function SectionTitle({
  title,
  subtitle,
  centered = true,
  className = '',
}) {
  return (
    <div className={`mb-12 flex flex-col gap-3 ${centered ? 'items-center text-center' : ''} ${className}`}>
      {subtitle && (
        <span className="text-[#1D4ED8] font-semibold uppercase tracking-[1.5px] text-sm flex items-center gap-4 before:content-[''] before:inline-block before:w-8 before:h-0.5 before:bg-[#0D9488] before:rounded-sm after:content-[''] after:inline-block after:w-8 after:h-0.5 after:bg-[#0D9488] after:rounded-sm">
          {subtitle}
        </span>
      )}
      <h2 className="text-[#0F172A] max-w-[600px] font-so-heading text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.2]">{title}</h2>
      {centered && <div className="hidden"></div>}
    </div>
  );
}
