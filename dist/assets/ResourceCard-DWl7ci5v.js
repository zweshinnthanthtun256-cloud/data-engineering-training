import{D as r,j as e,R as s,B as n,h as b,k as j}from"./index-DsQ_h4OS.js";import{B as i}from"./book-open-DknG4TzW.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=r("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=r("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=r("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=r("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=r("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=r("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]),l={Free:{tone:"emerald",label:"Free"},"Free Trial":{tone:"amber",label:"Free Trial"},Paid:{tone:"rose",label:"Paid"}},y={Documentation:c,Course:g,Workshop:f,Practice:x,Book:i,Video:i,GitHub:x,Certification:j};function m({type:a}){const t=y[a]??c;return e.jsx(t,{className:"h-4 w-4","aria-hidden":!0})}function v({resource:a,className:t}){const d=l[a.cost]??l.Free;return e.jsxs("article",{className:b("card card-hover flex h-full flex-col p-4 sm:p-5",t),children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx(n,{tone:d.tone,children:d.label}),e.jsx(n,{tone:"slate",children:a.type}),e.jsx(n,{tone:"slate",children:a.level})]}),e.jsxs("div",{className:"mt-3 flex items-start gap-2.5",children:[e.jsx("span",{className:"grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-500 dark:text-brand-300",children:e.jsx(m,{type:a.type})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("h3",{className:"text-[15px] font-bold leading-snug text-body",children:e.jsx(s,{text:a.name})}),e.jsx("p",{className:"mt-0.5 text-xs text-muted",children:a.provider})]})]}),e.jsx("p",{className:"mm mt-2.5 text-sm leading-relaxed text-muted",children:e.jsx(s,{text:a.description})}),a.learn.length>0&&e.jsx("ul",{className:"mt-3 space-y-1.5",children:a.learn.map((h,p)=>e.jsxs("li",{className:"flex gap-2 text-xs leading-relaxed text-muted",children:[e.jsx("span",{className:"mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand-400","aria-hidden":!0}),e.jsx("span",{children:e.jsx(s,{text:h})})]},p))}),a.note&&e.jsxs("div",{className:"mt-3 flex gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-2.5 text-xs leading-relaxed text-amber-800 dark:text-amber-200/90",children:[e.jsx(k,{className:"mt-0.5 h-3.5 w-3.5 shrink-0","aria-hidden":!0}),e.jsx("span",{className:"mm",children:e.jsx(s,{text:a.note})})]}),e.jsx("div",{className:"mt-auto pt-4",children:e.jsxs("a",{href:a.url,target:"_blank",rel:"noopener noreferrer",className:"inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-elevated px-3 py-2 text-xs font-semibold text-body transition hover:border-brand-400/60 hover:text-brand-400",children:["အရင်းအမြစ်ဖွင့်ရန်",e.jsx(o,{className:"h-3.5 w-3.5","aria-hidden":!0})]})})]})}function M({resource:a}){const t=l[a.cost]??l.Free;return e.jsxs("a",{href:a.url,target:"_blank",rel:"noopener noreferrer",className:"group flex items-start gap-3 rounded-xl border border-line bg-elevated/50 p-3.5 transition hover:border-brand-400/50 hover:bg-elevated",children:[e.jsx("span",{className:"grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-brand-500/20 bg-brand-500/10 text-brand-500 dark:text-brand-300",children:e.jsx(m,{type:a.type})}),e.jsxs("span",{className:"min-w-0 flex-1",children:[e.jsxs("span",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsx("span",{className:"text-sm font-semibold leading-snug text-body group-hover:text-brand-400",children:e.jsx(s,{text:a.name})}),e.jsx(n,{tone:t.tone,className:"px-2 py-0 text-[10px]",children:t.label})]}),e.jsxs("span",{className:"mt-0.5 block text-xs text-muted",children:[a.provider," · ",a.type," · ",a.level]}),e.jsx("span",{className:"mm mt-1 block text-xs leading-relaxed text-muted line-clamp-2",children:e.jsx(s,{text:a.description})})]}),e.jsx(o,{className:"mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:text-brand-400","aria-hidden":!0})]})}export{x as C,o as E,c as F,g as G,k as I,M as R,f as W,v as a};
