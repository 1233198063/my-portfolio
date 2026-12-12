import{u as k,j as e,L as y,b2 as N,d as T,E as $,S as A,G as b}from"./index-D2if6Bpy.js";import{P as E,a as m}from"./PageHeader-BNDko4P4.js";import{P as h}from"./defs-CcUNReFv.js";import{b as R}from"./dashboards-CiDHEWFx.js";import"./narratives-0YjgfZDa.js";import"./events-CMgScZlf.js";import"./useCatalog-CvxSr9Wf.js";import"./filters-CFnIo6N3.js";const S=`:root {\r
  --font-sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;\r
  --font-serif: Georgia, "Times New Roman", serif;\r
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
\r
  --ink: #20242c;\r
  --ink-2: #3f4651;\r
  /* muted and faint both reach WCAG AA (4.5 : 1) on paper, paper-2 and canvas, and on the tinted chip, selection and accent-soft backgrounds; faint is used for small text too. */\r
  --muted: #59606b;\r
  --faint: #646a73;\r
  --line: #e2e0d9;\r
  --line-soft: #eeece7;\r
  --paper: #ffffff;\r
  --paper-2: #faf9f7;\r
  --canvas: #f4f3ef;\r
  --overlay: rgba(18, 22, 28, .46);\r
\r
  --nav-bg: #171c25;\r
  --nav-ink: #aeb7c3;\r
  --nav-ink-strong: #f6f7f8;\r
  --nav-muted: #7e8998;\r
  --nav-line: #252c37;\r
\r
  --accent: #4f5bd5;\r
  --accent-ink: color-mix(in srgb, var(--accent) 82%, black);\r
  --accent-soft: color-mix(in srgb, var(--accent) 9%, var(--paper));\r
  --accent-line: color-mix(in srgb, var(--accent) 32%, var(--line));\r
  --on-accent: #ffffff;\r
\r
  --good: #1f6f55;\r
  --good-bg: #e6f3ec;\r
  --warn: #8a4f20;\r
  --warn-bg: #f8ebdc;\r
  --danger: #a33d35;\r
  --danger-bg: #fae8e5;\r
  --info: #34548f;\r
  --info-bg: #e8eef9;\r
  --neutral: #535d68;\r
  --neutral-bg: #eceff1;\r
\r
  --shadow-sm: 0 4px 12px rgba(35, 39, 47, .05);\r
  --shadow: 0 10px 28px rgba(35, 39, 47, .06);\r
  --shadow-lg: 0 24px 60px rgba(20, 24, 30, .2);\r
  --radius: 12px;\r
  --radius-sm: 8px;\r
  --focus: 0 0 0 3px color-mix(in srgb, var(--accent) 35%, transparent);\r
\r
  color-scheme: light;\r
  font-family: var(--font-sans);\r
  color: var(--ink);\r
  background: var(--canvas);\r
  font-synthesis: none;\r
  text-rendering: optimizeLegibility;\r
  -webkit-font-smoothing: antialiased;\r
}\r
\r
:root[data-theme="dark"] {\r
  --ink: #e7e9ee;\r
  --ink-2: #c9ced6;\r
  --muted: #a3aab5;\r
  --faint: #9098a5;\r
  --line: #2c333e;\r
  --line-soft: #252b35;\r
  --paper: #171b22;\r
  --paper-2: #1c212a;\r
  --canvas: #11141a;\r
  --overlay: rgba(0, 0, 0, .6);\r
\r
  --nav-bg: #0c0f14;\r
  --nav-line: #1d232c;\r
\r
  --accent-ink: color-mix(in srgb, var(--accent) 55%, white);\r
  --accent-soft: color-mix(in srgb, var(--accent) 18%, var(--paper));\r
  --accent-line: color-mix(in srgb, var(--accent) 45%, var(--line));\r
\r
  --good: #7fd1ad;\r
  --good-bg: #173328;\r
  --warn: #f0b77d;\r
  --warn-bg: #3a2a18;\r
  --danger: #f39a8e;\r
  --danger-bg: #3d1f1c;\r
  --info: #9db8f0;\r
  --info-bg: #1d2a42;\r
  --neutral: #b4bcc6;\r
  --neutral-bg: #262c35;\r
\r
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, .25);\r
  --shadow: 0 10px 28px rgba(0, 0, 0, .3);\r
  --shadow-lg: 0 24px 60px rgba(0, 0, 0, .55);\r
\r
  color-scheme: dark;\r
}\r
\r
* { box-sizing: border-box; }\r
\r
html, body { margin: 0; }\r
\r
body {\r
  min-width: 320px;\r
  min-height: 100vh;\r
  background: var(--canvas);\r
  color: var(--ink);\r
  font-size: 13px;\r
  line-height: 1.45;\r
}\r
\r
button, input, textarea, select { font: inherit; color: inherit; }\r
button, select, [role="tab"] { cursor: pointer; }\r
/* The tenant brand overrides --accent on .app. Tokens derived from it were already\r
   computed on :root, so re-derive them here or they stay the default brand colour. */\r
.app {\r
  --accent-ink: color-mix(in srgb, var(--accent) 82%, black);\r
  --accent-soft: color-mix(in srgb, var(--accent) 9%, var(--paper));\r
  --accent-line: color-mix(in srgb, var(--accent) 32%, var(--line));\r
  --focus: 0 0 0 3px color-mix(in srgb, var(--accent) 35%, transparent);\r
}\r
:root[data-theme="dark"] .app {\r
  --accent-ink: color-mix(in srgb, var(--accent) 55%, white);\r
  --accent-soft: color-mix(in srgb, var(--accent) 18%, var(--paper));\r
  --accent-line: color-mix(in srgb, var(--accent) 45%, var(--line));\r
}\r
\r
a { color: var(--accent-ink); }\r
\r
:focus-visible {\r
  outline: 2px solid var(--accent);\r
  outline-offset: 2px;\r
}\r
\r
.visually-hidden {\r
  position: absolute !important;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
.kicker {\r
  color: var(--accent-ink);\r
  font-size: 10.5px;\r
  font-weight: 800;\r
  letter-spacing: .12em;\r
  text-transform: uppercase;\r
}\r
\r
.serif { font-family: var(--font-serif); font-weight: 500; }\r
.mono { font-family: var(--font-mono); }\r
.muted { color: var(--muted); }\r
.num { font-variant-numeric: tabular-nums; }\r
\r
@media (prefers-reduced-motion: reduce) {\r
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }\r
}\r
`;function x(r){const i={};for(const n of r.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g))i[n[1]]=n[2].trim().replace(/\s+/g," ");return i}function g(r,i){const n=r.indexOf(`${i} {`);if(n<0)return"";const s=r.indexOf("{",n);let a=0;for(let t=s;t<r.length;t+=1)if(r[t]==="{"&&(a+=1),r[t]==="}"&&(a-=1,a===0))return r.slice(s+1,t);return""}function I(r){return{light:x(g(r,":root")),dark:x(g(r,':root[data-theme="dark"]'))}}const C=[{label:"Type",match:/^--font-/,note:"Three families: Inter (falling back to the system sans) for the product, a serif for page titles, a mono for ids, code and SQL."},{label:"Ink and surfaces",match:/^--(ink|ink-2|muted|faint|line|line-soft|paper|paper-2|canvas|overlay)$/,note:"Text from strongest to faintest, lines, and the three surface levels (canvas → paper → paper-2)."},{label:"Navigation",match:/^--nav-/,note:"The sidebar keeps its own dark palette in both themes."},{label:"Accent",match:/^--(accent|accent-ink|accent-soft|accent-line|on-accent|focus)$/,note:"One brand colour per workspace (from its config); the ink, soft and line variants are mixed from it, so a new brand needs no new tokens."},{label:"Status",match:/^--(good|warn|danger|info|neutral)(-bg)?$/,note:"Each status is a text colour and a background meant to be used together; the contrast table checks every pair."},{label:"Elevation and shape",match:/^--(shadow|shadow-sm|shadow-lg|radius|radius-sm)$/,note:"Three shadows and two radii for every raised surface."}];function v(r){const i=r.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(i){const s=i[1].length===3?i[1].split("").map(a=>a+a).join(""):i[1];return[0,2,4].map(a=>parseInt(s.slice(a,a+2),16))}const n=r.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return n?[Number(n[1]),Number(n[2]),Number(n[3])]:null}function j([r,i,n]){const s=a=>{const t=a/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*s(r)+.7152*s(i)+.0722*s(n)}function F(r,i){const n=r?v(r):null,s=i?v(i):null;if(!n||!s)return null;const[a,t]=[j(n),j(s)].sort((c,o)=>o-c);return(a+.05)/(t+.05)}const w=["metric","timeseries","breakdown","ranking","table","funnel","statusboard"],f=[{id:"default",label:"Default",note:"The card as the dashboard shows it, computed from this workspace’s data."},{id:"loading",label:"Loading",note:"A skeleton the size of the content, announced to screen readers."},{id:"empty",label:"Empty",note:"No rows in the window: a sentence, not a blank chart."},{id:"error",label:"Error",note:"The data service failed: the message and a retry."},{id:"long",label:"Long content",note:"The same result with 3× longer names, 10,000× larger numbers and 30 rows."},{id:"locked",label:"No permission",note:"The card reads a field above the viewer’s role (I10): neutral, no retry."}],L=" and a name much longer than the card was drawn for";function O(r){const i=r.columns.filter(t=>t.role!=="measure"&&t.format==="text").map(t=>t.key),n=r.columns.filter(t=>t.role==="measure").map(t=>t.key),s=(t,c)=>({value:t.value===null?null:t.value*1e4,cells:Object.fromEntries(Object.entries(t.cells).map(([o,l])=>i.includes(o)?[o,{...l,label:`${l.label}${L}${c?` ${c+1}`:""}`,value:typeof l.value=="string"?`${l.value}${c?`-${c}`:""}`:l.value}]:n.includes(o)&&typeof l.value=="number"?[o,{...l,value:l.value*1e4}]:[o,l]))}),a=i.length&&r.spec.dimensions[0]!=="date"?Array.from({length:30},(t,c)=>s(r.rows[c%r.rows.length],Math.floor(c/r.rows.length))):r.rows.map(t=>s(t,0));return{...r,rows:a,totalRows:a.length}}function D({card:r,run:i,state:n,lockedMessage:s}){const a=n==="loading"?{data:void 0,isError:!1,error:null,isFetching:!0,refetch:()=>{}}:n==="error"?{data:void 0,isError:!0,error:new b("Data service unavailable (simulated outage)",503),isFetching:!1,refetch:()=>{}}:n==="locked"?{data:void 0,isError:!0,error:new b(s,403),isFetching:!1,refetch:()=>{}}:{data:n==="empty"?{...i,rows:[],totalRows:0}:n==="long"?O(i):i,isError:!1,error:null,isFetching:!1,refetch:()=>{}};return e.jsx(R,{card:r,spec:r.spec,result:a,queried:!0,flash:!1,renders:0})}function M(){const{tenant:r,api:i,publishedConfig:n}=k(),s=n.objects.account.fields.find(o=>o.key===n.valueField),a=s?`${N({...s,minRole:s.minRole??"lead"},"agent")}.`:"This card reads a field above your role.",t=T({queryKey:["t",r,"design-samples",n.version],queryFn:async()=>{const{defs:o}=await i.dashboards.library(),l=w.flatMap(d=>{const u=o.find(p=>p.primitive===d&&p.spec.dimensions.length>0)??o.find(p=>p.primitive===d);return u?[u]:[]});return Promise.all(l.map(async d=>({card:{id:`design-${d.id}`,defId:d.id,primitive:d.primitive,title:d.title,spec:d.spec,layout:{x:0,y:0,w:3,h:4}},run:await i.query.execute(d.spec)})))},staleTime:1/0});if(t.isError)return e.jsx($,{error:t.error,onRetry:()=>t.refetch()});if(!t.data)return e.jsx(A,{rows:6,label:"Computing sample cards"});const c=w.filter(o=>!t.data.some(l=>l.card.primitive===o));return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"design-matrix-scroll",role:"region","aria-label":"Card states",tabIndex:0,children:e.jsxs("table",{className:"design-matrix",children:[e.jsx("caption",{className:"visually-hidden",children:"Every card renderer in every state"}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Renderer"}),f.map(o=>e.jsx("th",{scope:"col",title:o.note,children:o.label},o.id))]})}),e.jsxs("tbody",{children:[t.data.map(({card:o,run:l})=>e.jsxs("tr",{"data-primitive":o.primitive,children:[e.jsxs("th",{scope:"row",children:[e.jsx("strong",{children:h[o.primitive].label}),e.jsx("span",{children:h[o.primitive].rule})]}),f.map(d=>e.jsx("td",{"data-state":d.id,children:e.jsx("div",{className:"design-cell",children:e.jsx(D,{card:o,run:l,state:d.id,lockedMessage:a})})},d.id))]},o.id)),e.jsxs("tr",{"data-primitive":"narrative",children:[e.jsxs("th",{scope:"row",children:[e.jsx("strong",{children:h.narrative.label}),e.jsx("span",{children:h.narrative.rule})]}),e.jsxs("td",{colSpan:f.length,className:"design-narrative-note",children:["A narrative is text from an AI run, not a chart, so its states are the run’s: building the prompt, the model writing, a recorded answer, no recording for this input, or an answer the check rejected. Each one is shown in the card itself; open the"," ",e.jsx(y,{to:`/${r}/dashboards/dash_renewal_risk`,children:"Renewal risk"})," dashboard to see one."]})]})]})]})}),e.jsxs("ul",{className:"design-state-notes",children:[f.map(o=>e.jsxs("li",{children:[e.jsx("b",{children:o.label}),": ",o.note]},o.id)),c.length?e.jsxs("li",{children:["This workspace’s library has no ",c.map(o=>h[o].label.toLowerCase()).join(" or ")," card (its fields allow none), so that row is not shown."]}):null]})]})}function P({name:r,value:i}){return/^(#|rgb|color-mix|hsl)/.test(i)?e.jsx("span",{className:"design-swatch",style:{background:`var(${r})`},"aria-hidden":"true"}):null}function z({light:r,dark:i}){return e.jsx(e.Fragment,{children:C.map(n=>{const s=Object.keys(r).filter(a=>n.match.test(a));return s.length?e.jsxs("section",{className:"design-token-group","aria-label":`${n.label} tokens`,children:[e.jsx("h3",{children:n.label}),e.jsx("p",{className:"design-note",children:n.note}),e.jsx("div",{className:"table-scroll",children:e.jsxs("table",{className:"table design-tokens",children:[e.jsxs("caption",{className:"visually-hidden",children:[n.label," tokens"]}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Token"}),e.jsx("th",{scope:"col",children:"Light"}),e.jsx("th",{scope:"col",children:"Dark"})]})}),e.jsx("tbody",{children:s.map(a=>e.jsxs("tr",{children:[e.jsxs("th",{scope:"row",children:[e.jsx(P,{name:a,value:r[a]}),e.jsx("code",{children:a})]}),e.jsx("td",{children:e.jsx("code",{children:r[a]})}),e.jsx("td",{children:e.jsx("code",{children:i[a]??"same"})})]},a))})]})})]},n.label):null})})}const G=[["--ink","--paper","Body text"],["--ink-2","--paper","Secondary text"],["--muted","--paper","Muted text"],["--muted","--canvas","Muted text on the page background"],["--faint","--paper","Faint (icons, placeholders, rules)"],["--good","--good-bg","Good chip"],["--warn","--warn-bg","Warning chip"],["--danger","--danger-bg","Danger chip"],["--info","--info-bg","Info chip"],["--neutral","--neutral-bg","Neutral chip"],["--nav-ink","--nav-bg","Navigation text"]];function W({light:r,dark:i}){const n=(s,a)=>s[a]??r[a];return e.jsx("div",{className:"table-scroll",children:e.jsxs("table",{className:"table design-tokens",children:[e.jsx("caption",{className:"visually-hidden",children:"Contrast of text tokens on their backgrounds"}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Pair"}),e.jsx("th",{scope:"col",className:"align-right",children:"Light"}),e.jsx("th",{scope:"col",className:"align-right",children:"Dark"})]})}),e.jsx("tbody",{children:G.map(([s,a,t])=>e.jsxs("tr",{"data-pair":`${s} on ${a}`,children:[e.jsxs("th",{scope:"row",children:[t,e.jsxs("span",{className:"design-pair",children:[e.jsx("code",{children:s})," on ",e.jsx("code",{children:a})]})]}),[r,i].map((c,o)=>{const l=F(n(c,s),n(c,a));return e.jsxs("td",{className:"align-right num",children:[l===null?"derived":`${l.toFixed(1)} : 1`,l!==null?e.jsx("span",{className:`design-aa ${l>=4.5?"is-pass":l>=3?"is-large":"is-fail"}`,children:l>=4.5?"AA":l>=3?"AA large":"below AA"}):null]},o)})]},`${s}${a}`))})]})})}function J(){const{tenant:r,publishedConfig:i}=k(),{light:n,dark:s}=I(S);return e.jsxs("div",{className:"page design-page",children:[e.jsx(E,{kicker:e.jsxs(e.Fragment,{children:[e.jsx(y,{to:`/${r}/dashboards/library`,children:"Card library"})," · how cards look and why"]}),title:"Design system",description:"The model decides what a card shows, never how it looks. Renderers and tokens decide that, and every renderer handles every state, not only the happy path."}),e.jsx(m,{title:"Where a card’s look comes from",kicker:"The model returns data, not design",children:e.jsxs("ol",{className:"design-flow",children:[e.jsxs("li",{children:[e.jsx("b",{children:"The model returns a spec"}),": metric, dimensions, filters, time range, grain, sort and limit. The contract has no colour, size, layout or chart type in it, so there is nothing for a prompt injection to restyle."]}),e.jsxs("li",{children:[e.jsx("b",{children:"The spec is checked"})," against the workspace’s catalog, then ",e.jsx("code",{children:"isLegal"})," decides which renderers may draw it (the table below)."]}),e.jsxs("li",{children:[e.jsx("b",{children:"A renderer draws it"}),": one of eight typed components, loaded on demand. It owns structure, states, number formats, chart choice and accessibility."]}),e.jsxs("li",{children:[e.jsx("b",{children:"Tokens style it"}),": every colour, radius, shadow and font is a CSS variable from ",e.jsx("code",{children:"styles/tokens.css"}),", with a dark theme and the workspace’s brand accent (",i.brand.accent,") applied on top."]})]})}),e.jsxs(m,{title:"Which data gets which chart",kicker:"Decided by rules, not by the model",children:[e.jsx("div",{className:"table-scroll",children:e.jsxs("table",{className:"table design-tokens",children:[e.jsx("caption",{className:"visually-hidden",children:"Renderer rules"}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Renderer"}),e.jsx("th",{scope:"col",children:"Draws"})]})}),e.jsx("tbody",{children:Object.keys(h).map(a=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:h[a].label}),e.jsx("td",{children:h[a].rule})]},a))})]})}),e.jsx("p",{className:"design-note",children:"Trends are lines and composition is bars. A time series draws at most four lines (the largest; a caption says how many smaller ones are left out), and each series keeps its colour when a filter removes others. There are no pie charts: a dozen slices cannot be compared."})]}),e.jsx(m,{title:"Every renderer in every state",kicker:"Real cards from this workspace’s library, drawn by the dashboard’s own card view",children:e.jsx(M,{})}),e.jsx(m,{title:"Tokens",kicker:"Read from styles/tokens.css when the site was built",children:e.jsx(z,{light:n,dark:s})}),e.jsxs(m,{title:"Contrast",kicker:"Computed from the token values · WCAG 2 AA is 4.5 : 1 for text, 3 : 1 for large text",children:[e.jsx(W,{light:n,dark:s}),e.jsx("p",{className:"design-note",children:"Values built with color-mix (accent tints) depend on the brand colour and are marked derived. Faint is for icons, placeholders and rules, not for text people must read."})]})]})}export{J as default};
