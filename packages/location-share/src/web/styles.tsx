'use client';

// The few rules inline styles can't express: hover, focus rings and press. React 19 hoists
// this <style> into the document head once, however many components render it.
const CSS = `
.ls-row:hover,.ls-row:focus-visible{background:var(--ls-hover)}
.ls-btn{transition:transform 120ms cubic-bezier(.25,.1,.25,1),opacity 120ms}
.ls-btn:active:not(:disabled){transform:scale(.96)}
.ls-btn:disabled{cursor:default}
.ls-row:focus-visible,.ls-btn:focus-visible,.ls-ruler:focus-visible{outline:2px solid var(--ls-accent,#2f6bff);outline-offset:2px}
.ls-input::placeholder{color:var(--ls-faint)}
@media (pointer:coarse){.ls-input{font-size:16px!important}}
@media (prefers-reduced-motion:reduce){.ls-btn{transition:none}}
`;

export function Styles() {
  return (
    <style href="tabcn-location-share" precedence="default">
      {CSS}
    </style>
  );
}
