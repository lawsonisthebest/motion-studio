// Deterministic SVG scene engine. No network, no browser clock, no dependencies.
export const STYLES=[
  {
    "id": "kandovo-v4",
    "name": "Kandovo V4",
    "family": "Fintech",
    "bg": "#0D111C",
    "panel": "#181F2D",
    "accent": "#6081FF",
    "ink": "#F5F7FF",
    "muted": "#9BA8BF",
    "visual": "panel",
    "headline": "Automation, refined.",
    "description": "Approved premium dark fintech: faint grid, soft blue glow, rounded realistic panels, generous negative space.",
    "motion": "Spring panel reveals, deliberate graph draws, toggles, sequenced rows.",
    "sound": "Soft clicks, restrained whooshes, confirmations.",
    "avoid": "Stick figures, repeated charts, dense dashboards, huge glow."
  },
  {
    "id": "clean-2d",
    "name": "Clean 2D",
    "family": "Illustration",
    "bg": "#F3F6F9",
    "panel": "#FFFFFF",
    "accent": "#2458EC",
    "ink": "#162136",
    "muted": "#65748B",
    "visual": "orbit",
    "headline": "Make it simple.",
    "description": "Flat vector diagrams, expressive geometric icons, clean editorial spacing.",
    "motion": "Path draws, shape morphs, staggered diagrams.",
    "sound": "Light taps and pops.",
    "avoid": "Generic stock icons, crowded labels."
  },
  {
    "id": "mono-line",
    "name": "Black & White",
    "family": "Illustration",
    "bg": "#0B0B0C",
    "panel": "#1A1A1C",
    "accent": "#FFFFFF",
    "ink": "#FFFFFF",
    "muted": "#A3A3A3",
    "visual": "line",
    "headline": "Less is more.",
    "description": "High-contrast monochrome line art and bold typography.",
    "motion": "Stroke reveals, mask wipes, rhythmic transformations.",
    "sound": "Dry clicks, quiet paper swishes.",
    "avoid": "Gratuitous colors, weak contrast."
  },
  {
    "id": "cinematic-3d",
    "name": "Cinematic 3D",
    "family": "3D",
    "bg": "#090D17",
    "panel": "#1A2234",
    "accent": "#6D92FF",
    "ink": "#F4F7FF",
    "muted": "#8FA2C0",
    "visual": "mesh",
    "headline": "Built for depth.",
    "description": "Dark studio lighting, dimensional product forms, premium materials.",
    "motion": "Slow camera orbit, easing, mesh rotation, rim lighting.",
    "sound": "Low soft impacts, air movement.",
    "avoid": "Unmotivated spinning, exaggerated lens flares."
  },
  {
    "id": "clay-3d",
    "name": "Soft Clay 3D",
    "family": "3D",
    "bg": "#E8E7FA",
    "panel": "#F8F5FF",
    "accent": "#7955D8",
    "ink": "#2B214A",
    "muted": "#695E89",
    "visual": "clay",
    "headline": "Playfully simple.",
    "description": "Soft pastel materials, rounded forms, diffuse lighting.",
    "motion": "Gentle overshoot, playful rotations, squash and stretch.",
    "sound": "Soft tactile pops.",
    "avoid": "Plastic glare, frenetic movement."
  },
  {
    "id": "luxury-editorial",
    "name": "Luxury Editorial",
    "family": "Brand",
    "bg": "#171510",
    "panel": "#27231D",
    "accent": "#C5A472",
    "ink": "#F3EBDB",
    "muted": "#B4A896",
    "visual": "editorial",
    "headline": "Considered detail.",
    "description": "Warm black, elegant serif headlines, muted gold and macro product framing.",
    "motion": "Slow masked reveals, delicate camera drift.",
    "sound": "Quiet fabric swishes, soft tonal accents.",
    "avoid": "Cheap gold gradients, busy layouts."
  },
  {
    "id": "product-studio",
    "name": "Product Studio",
    "family": "Commerce",
    "bg": "#F6F2EB",
    "panel": "#FFFFFF",
    "accent": "#B06941",
    "ink": "#25221F",
    "muted": "#82736A",
    "visual": "product",
    "headline": "Meet your upgrade.",
    "description": "Neutral studio backdrop, warm shadows, hero product and one benefit.",
    "motion": "Product lift, detail reveal, feature callouts.",
    "sound": "Tactile clicks, subtle soft impacts.",
    "avoid": "Invented product features, cluttered badges."
  },
  {
    "id": "ugc-social",
    "name": "UGC Social",
    "family": "Commerce",
    "bg": "#F7F2E9",
    "panel": "#FFFFFF",
    "accent": "#E56C43",
    "ink": "#29201C",
    "muted": "#7C6B61",
    "visual": "ugc",
    "headline": "Here\u2019s the difference.",
    "description": "Phone-first authentic creator framing, captions, simple proof and demo.",
    "motion": "Cut on speech, simple punch-ins, text pop.",
    "sound": "Natural room tone, restrained clicks.",
    "avoid": "Fake testimonials, synthetic lifestyle presented as real."
  },
  {
    "id": "kinetic-type",
    "name": "Kinetic Typography",
    "family": "Social",
    "bg": "#101010",
    "panel": "#252525",
    "accent": "#D7FF49",
    "ink": "#FFFFFF",
    "muted": "#B7B7B7",
    "visual": "type",
    "headline": "Make it move.",
    "description": "Typography is the visual; bold hierarchy, black with punchy lime.",
    "motion": "Word grouping, mask reveals, directional type.",
    "sound": "Rhythmic soft impacts.",
    "avoid": "Word salad, unreadable one-frame text."
  },
  {
    "id": "tech-glass",
    "name": "Tech Glass",
    "family": "Fintech",
    "bg": "#111A2B",
    "panel": "#263750",
    "accent": "#78E5E5",
    "ink": "#F2FCFF",
    "muted": "#A5BDC9",
    "visual": "glass",
    "headline": "Clarity in motion.",
    "description": "Layered translucent panels, restrained cyan, subtle reflections.",
    "motion": "Depth parallax, gentle panel swaps.",
    "sound": "Glass taps, airy sweeps.",
    "avoid": "Heavy blur, excessive transparency."
  },
  {
    "id": "data-editorial",
    "name": "Data Editorial",
    "family": "Education",
    "bg": "#F7F5F0",
    "panel": "#FFFFFF",
    "accent": "#C44B35",
    "ink": "#202A33",
    "muted": "#707D84",
    "visual": "data",
    "headline": "See the pattern.",
    "description": "Editorial charts, precise annotation, honest data storytelling.",
    "motion": "Bar grows, highlight sequence, axis reveal.",
    "sound": "Quiet ticks.",
    "avoid": "Misleading scales, fabricated statistics."
  },
  {
    "id": "whiteboard",
    "name": "Whiteboard Sketch",
    "family": "Education",
    "bg": "#FBF8EF",
    "panel": "#FFFDF7",
    "accent": "#D44F3C",
    "ink": "#272522",
    "muted": "#807A6C",
    "visual": "sketch",
    "headline": "Draw the idea.",
    "description": "Warm paper, hand-drawn feeling, marker strokes and sparse diagrams.",
    "motion": "Draw-on paths, underline sweeps.",
    "sound": "Pencil texture, marker taps.",
    "avoid": "Messy handwriting, dense paragraphs."
  },
  {
    "id": "retro-terminal",
    "name": "Retro Terminal",
    "family": "Tech",
    "bg": "#0A1510",
    "panel": "#11251B",
    "accent": "#77E79C",
    "ink": "#D3FDE1",
    "muted": "#76AA88",
    "visual": "terminal",
    "headline": "System online.",
    "description": "Monospace typography, restrained terminal graphics, scan texture.",
    "motion": "Cursor reveals, command flow, waveform.",
    "sound": "Soft electronic ticks.",
    "avoid": "Unreadable glitches, fake hacking claims."
  },
  {
    "id": "comic-pop",
    "name": "Comic Pop",
    "family": "Social",
    "bg": "#FCE4A2",
    "panel": "#FFF9E7",
    "accent": "#E8434B",
    "ink": "#272020",
    "muted": "#72543B",
    "visual": "comic",
    "headline": "Big little moments.",
    "description": "Bold graphic panels, halftone texture, playful primary color accents.",
    "motion": "Panel wipes, elastic shapes, selective impact frames.",
    "sound": "Cartoon pops, gentle thumps.",
    "avoid": "Constant shake, excessive exclamation marks."
  },
  {
    "id": "nature-calm",
    "name": "Nature Calm",
    "family": "Brand",
    "bg": "#E8EFE5",
    "panel": "#F6F8F1",
    "accent": "#46775D",
    "ink": "#253E32",
    "muted": "#708577",
    "visual": "nature",
    "headline": "Find your rhythm.",
    "description": "Organic shapes, botanical green, soft ambient gradients and breathing room.",
    "motion": "Slow leaf arcs, layered drift, dissolve.",
    "sound": "Soft air, natural textures.",
    "avoid": "Fake sustainability claims, harsh cuts."
  },
  {
    "id": "sport-energy",
    "name": "Sport Energy",
    "family": "Social",
    "bg": "#171820",
    "panel": "#272A36",
    "accent": "#FF633A",
    "ink": "#F9F8F4",
    "muted": "#A9A9B5",
    "visual": "sport",
    "headline": "Move with purpose.",
    "description": "Athletic editorial graphics, bold diagonal cuts, high contrast.",
    "motion": "Directional wipes, speed ramps, decisive impacts.",
    "sound": "Tight percussive accents.",
    "avoid": "Chaotic motion, unsafe strobing."
  },
  {
    "id": "isometric",
    "name": "Isometric Systems",
    "family": "Tech",
    "bg": "#EAF1FF",
    "panel": "#FFFFFF",
    "accent": "#466DDC",
    "ink": "#1E2E50",
    "muted": "#667B9E",
    "visual": "iso",
    "headline": "Everything connects.",
    "description": "Isometric blocks and connected systems, clear technical diagrams.",
    "motion": "Sequential assembly, route tracing.",
    "sound": "Precise connection ticks.",
    "avoid": "Unexplained nodes, visual overload."
  },
  {
    "id": "paper-cut",
    "name": "Paper Cutout",
    "family": "Illustration",
    "bg": "#F5E4D3",
    "panel": "#FFF4E8",
    "accent": "#BE5D5B",
    "ink": "#3D2B38",
    "muted": "#887076",
    "visual": "paper",
    "headline": "A little different.",
    "description": "Layered cut-paper silhouettes, textured warm palette and soft offset shadows.",
    "motion": "Layer slides, cutout morphs, stop-motion-inspired timing.",
    "sound": "Paper flicks, soft taps.",
    "avoid": "Overly rough jitter, muddy colors."
  },
  {
    "id": "film-noir",
    "name": "Film Noir",
    "family": "Cinematic",
    "bg": "#111113",
    "panel": "#28282B",
    "accent": "#E9E5DC",
    "ink": "#FFFFFF",
    "muted": "#A6A6A8",
    "visual": "noir",
    "headline": "Light and shadow.",
    "description": "Hard monochrome lighting, architectural silhouettes, cinematic framing.",
    "motion": "Slow tracking and shutter wipes.",
    "sound": "Low cinematic hits.",
    "avoid": "Crushed unreadable blacks."
  },
  {
    "id": "neon-arcade",
    "name": "Neon Arcade",
    "family": "Gaming",
    "bg": "#140D28",
    "panel": "#261C48",
    "accent": "#FF57C7",
    "ink": "#F5E9FF",
    "muted": "#AFA1CC",
    "visual": "arcade",
    "headline": "Level up.",
    "description": "Electric magenta, pixel geometry, arcade-inspired motion.",
    "motion": "Grid movement and pixel reveals.",
    "sound": "Short digital beeps.",
    "avoid": "Rapid strobing."
  },
  {
    "id": "bauhaus",
    "name": "Bauhaus Geometry",
    "family": "Illustration",
    "bg": "#F3E9D7",
    "panel": "#E4D8BE",
    "accent": "#D74732",
    "ink": "#202527",
    "muted": "#655D50",
    "visual": "bauhaus",
    "headline": "Form follows function.",
    "description": "Primary geometric shapes, asymmetric modernist poster composition.",
    "motion": "Shape choreography and linear wipes.",
    "sound": "Dry percussion.",
    "avoid": "Decorative clutter."
  },
  {
    "id": "anime-speed",
    "name": "Anime Speed",
    "family": "Illustration",
    "bg": "#EFEAF2",
    "panel": "#DAD3ED",
    "accent": "#D34176",
    "ink": "#211D38",
    "muted": "#655477",
    "visual": "speed",
    "headline": "Move with purpose.",
    "description": "Graphic speed lines, decisive silhouettes and punchy graphic cuts.",
    "motion": "Smear frames and directional sweeps.",
    "sound": "Short air swishes.",
    "avoid": "Copying protected character designs."
  },
  {
    "id": "documentary",
    "name": "Documentary Titles",
    "family": "Cinematic",
    "bg": "#1D2629",
    "panel": "#303C40",
    "accent": "#E6B96C",
    "ink": "#F4F2EA",
    "muted": "#B8C5C6",
    "visual": "documentary",
    "headline": "Every detail matters.",
    "description": "Grounded cinematic title cards, restrained overlays and real footage.",
    "motion": "Slow pans and measured lower thirds.",
    "sound": "Subtle ambient sound.",
    "avoid": "Fabricated footage or claims."
  },
  {
    "id": "lofi-collage",
    "name": "Lo-fi Collage",
    "family": "Craft",
    "bg": "#F2E8D5",
    "panel": "#E5CDBB",
    "accent": "#586D86",
    "ink": "#302D37",
    "muted": "#79675F",
    "visual": "collage",
    "headline": "Made by hand.",
    "description": "Layered editorial cutouts, muted paper colors and uneven edges.",
    "motion": "Tactile stagger and paper shifts.",
    "sound": "Paper rustle and clicks.",
    "avoid": "Unlicensed magazine imagery."
  },
  {
    "id": "pixel-world",
    "name": "Pixel World",
    "family": "Gaming",
    "bg": "#172B36",
    "panel": "#234453",
    "accent": "#E9C56B",
    "ink": "#F1F2DE",
    "muted": "#91AEB5",
    "visual": "pixel",
    "headline": "Small world, big ideas.",
    "description": "Crisp pixel blocks and nostalgic game environments.",
    "motion": "Stepped movement at deliberate cadence.",
    "sound": "Original retro bleeps.",
    "avoid": "Blurry interpolation."
  },
  {
    "id": "liquid-abstract",
    "name": "Liquid Abstract",
    "family": "Abstract",
    "bg": "#161533",
    "panel": "#242344",
    "accent": "#92EAD7",
    "ink": "#F5F2FF",
    "muted": "#B6B0D8",
    "visual": "liquid",
    "headline": "Change is fluid.",
    "description": "Fluid abstract shapes, soft gradient color and spacious layouts.",
    "motion": "Continuous shape morphs.",
    "sound": "Airy swells.",
    "avoid": "Noisy gradients."
  },
  {
    "id": "architectural",
    "name": "Architectural Lines",
    "family": "Education",
    "bg": "#F4F4EF",
    "panel": "#E2E5DE",
    "accent": "#216B68",
    "ink": "#202D30",
    "muted": "#667C7A",
    "visual": "architecture",
    "headline": "Designed to connect.",
    "description": "Architectural line work, measured diagrams and precise grids.",
    "motion": "Drafting strokes and layer reveals.",
    "sound": "Soft pencil ticks.",
    "avoid": "Tiny labels."
  },
  {
    "id": "cosmic",
    "name": "Cosmic Cinematic",
    "family": "Cinematic",
    "bg": "#090E26",
    "panel": "#17213D",
    "accent": "#A899FF",
    "ink": "#F4F0FF",
    "muted": "#9EABD0",
    "visual": "cosmic",
    "headline": "Beyond the familiar.",
    "description": "Orbital bodies, dark space, subtle depth and celestial lighting.",
    "motion": "Slow orbital camera and parallax.",
    "sound": "Low airy swells.",
    "avoid": "Chaotic star fields."
  },
  {
    "id": "editorial-magazine",
    "name": "Magazine Motion",
    "family": "Brand",
    "bg": "#F5F0E6",
    "panel": "#E7E0D3",
    "accent": "#A82E39",
    "ink": "#24262A",
    "muted": "#68615D",
    "visual": "magazine",
    "headline": "A different perspective.",
    "description": "Typographic editorial grids, strong red accents and contrasting crop frames.",
    "motion": "Page wipes and editorial reveals.",
    "sound": "Paper taps.",
    "avoid": "Overlong text."
  },
  {
    "id": "music-visualizer",
    "name": "Audio Reactive",
    "family": "Music",
    "bg": "#11131C",
    "panel": "#22263B",
    "accent": "#83E3F0",
    "ink": "#F3F8FD",
    "muted": "#A7B6CE",
    "visual": "wave",
    "headline": "Feel the rhythm.",
    "description": "Waveforms and responsive graphic rhythm; use measured audio amplitudes when available.",
    "motion": "Deterministic beat-driven shapes.",
    "sound": "Use original or licensed audio.",
    "avoid": "Pretending demo motion is real audio analysis."
  }
];
export const getStyle=(id)=>STYLES.find(s=>s.id===id)||STYLES[0];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=v=>1-Math.pow(1-clamp(v),3);
const rect=(x,y,w,h,fill,rx=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const circle=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line=(x,y,x2,y2,stroke,w=3,extra='')=>`<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const path=(d,fill,stroke='none',w=3,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const txt=(x,y,v,size,color,extra='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${extra}>${esc(v)}</text>`;
const group=(v,extra='')=>`<g ${extra}>${v}</g>`;
const poly=(pts,fill,extra='')=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
function wrap(s,limit=23){const out=[];let a='';for(const w of String(s).split(/\s+/)){if(a&&a.length+w.length+1>limit){out.push(a);a=w;}else a+=(a?' ':'')+w;}if(a)out.push(a);return out;}
// Perspective projection of actual 3D vertices, painter sorted faces, Lambert-like shading.
function mesh(s,t,soft=false){let v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],faces=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]];let a=t*0.66+.6,b=.43;let r=v.map(([x,y,z])=>{let X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);return [X,y*Math.cos(b)-Z*Math.sin(b),y*Math.sin(b)+Z*Math.cos(b)]});let proj=([x,y,z])=>[540+x*900/(6-z),960+y*900/(6-z)];return `<ellipse cx="540" cy="1260" rx="240" ry="35" fill="#000" opacity=".17"/>`+faces.map((f,i)=>({f,i,z:f.reduce((a,k)=>a+r[k][2],0)/4})).sort((a,b)=>a.z-b.z).map(({f,i})=>{let [A,B,C]=f.map(k=>r[k]),u=B.map((v,k)=>v-A[k]),v=C.map((v,k)=>v-A[k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n),lit=clamp(.5+(.3*n[0]-.5*n[1]+.7*n[2])/len*.5);let rgb=(soft?s.accent:s.accent).slice(1).match(/../g).map(x=>parseInt(x,16));let c=`rgb(${rgb.map(x=>Math.round(x*(.45+.55*lit)+ (soft?45:14))).join(',')})`;return poly(f.map(k=>proj(r[k])),c,`stroke="${s.ink}" stroke-opacity="${soft?.12:.35}" stroke-width="${soft?6:2}" stroke-linejoin="round"`)}).join('')+(soft?circle(795,730,65,s.accent,`opacity=".4"`):circle(800,720,70,'url(#halo)'));}
function drawVisual(s,kind,t,p,scene){const {panel,accent,ink,muted,bg}=s;const outline=`stroke="${muted}" stroke-opacity=".25" stroke-width="2"`;const panelBox=(x=120,y=660,w=840,h=570)=>rect(x,y,w,h,panel,38,outline+' filter="url(#shadow)"');const label=(x,y,v,n=28)=>txt(x,y,v,n,muted,'font-weight="500"');const chart=()=>{let d='M190 1095 L265 1060 L340 1080 L415 990 L490 1010 L565 945 L640 965 L715 885 L790 912 L890 835';return [850,930,1010,1090].map(y=>line(190,y,890,y,muted,1,'opacity=".2"')).join('')+path(d+' L890 1120 L190 1120 Z','url(#area)')+path(d,'none',accent,7,`pathLength="1" stroke-dasharray="${p} 1"`);};
 switch(kind){
 case 'panel': return panelBox()+label(185,745,scene.label||'OVERVIEW')+txt(185,850,scene.metric||'Ready to go',60,ink,'font-weight="700"')+chart()+circle(892,720,12,accent)+label(190,1175,scene.detail||'Illustrative interface');
 case 'orbit': return circle(540,960,245,'none',`stroke="${accent}" stroke-width="3" stroke-dasharray="10 16"`)+circle(540,960,124,accent)+txt(540,986,'01',76,'#FFFFFF','text-anchor="middle" font-weight="800"')+[0,1,2].map(i=>{let a=t*.65+i*Math.PI*2/3;return circle(540+245*Math.cos(a),960+245*Math.sin(a),66,panel,`stroke="${accent}" stroke-width="5"`)+circle(540+245*Math.cos(a),960+245*Math.sin(a),18,accent)}).join('');
 case 'line': return circle(540,955,250,'none',`stroke="${ink}" stroke-width="4"`)+path('M540 760 V955 L700 1045','none',ink,12,`pathLength="1" stroke-dasharray="${p} 1"`)+circle(540,955,15,ink)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{let a=i*Math.PI/6;return line(540+215*Math.cos(a),955+215*Math.sin(a),540+235*Math.cos(a),955+235*Math.sin(a),ink,4)}).join('');
 case 'mesh': return mesh(s,t);
 case 'clay': return mesh(s,t,true)+circle(290,1200,82,'url(#orb)')+circle(780,1150,92,'url(#orb)');
 case 'editorial': return rect(220,650,640,670,panel,2,`stroke="${accent}" stroke-width="2"`)+rect(255,685,570,600,'url(#wash)',0)+path('M360 1180 L430 780 L650 780 L720 1180Z',accent)+rect(480,720,120,70,ink,3)+txt(540,1235,'THE COLLECTION',30,ink,'text-anchor="middle" letter-spacing="7"');
 case 'product': return `<ellipse cx="540" cy="1280" rx="290" ry="60" fill="${muted}" opacity=".14"/>`+rect(300,780,480,480,panel,100,'filter="url(#shadow)"')+rect(340,820,400,400,'url(#wash)',85)+circle(540,1020,115,accent)+circle(540,1020,70,panel)+line(540,925,540,1000,ink,10)+label(410,1335,'PRODUCT PLACEHOLDER');
 case 'ugc': return rect(275,655,530,680,ink,66)+rect(298,682,484,625,panel,48)+circle(540,885,97,accent,'opacity=".25"')+circle(540,880,65,muted)+path('M385 1090Q540 905 695 1090V1150H385Z',accent)+rect(360,1160,360,55,bg,20)+txt(540,1197,'Demo placeholder',25,ink,'text-anchor="middle"');
 case 'type': return group(txt(540,925,scene.word1||'BIG',180,accent,'font-weight="900" text-anchor="middle"')+txt(540,1090,scene.word2||'IDEAS',130,ink,'font-weight="900" text-anchor="middle"')+rect(240,1140,600*p,18,accent,4),`transform="translate(0 ${35*(1-p)})"`);
 case 'glass': return group(rect(200,700,680,460,panel,46,'opacity=".6" '+outline)+rect(150,770,680,460,panel,46,'opacity=".84" '+outline)+label(205,855,'LIVE WORKSPACE')+circle(480,1000,120,'url(#halo)')+circle(480,1000,85,'none',`stroke="${accent}" stroke-width="8" stroke-dasharray="${p*530} 530" transform="rotate(-90 480 1000)"`)+txt(480,1022,'SYNC',36,ink,'text-anchor="middle" font-weight="700"'),`transform="translate(${10*Math.sin(t)} 0)"`);
 case 'data': return panelBox()+label(190,745,'ILLUSTRATIVE DATA')+[.35,.63,.46,.82,.70].map((v,i)=>rect(215+i*140,1130-v*350*p,90,v*350*p,i===3?accent:muted,9,`opacity="${i===3?1:.5}"`)).join('')+line(180,1130,900,1130,muted,2)+label(185,1190,'Sample categories A–E');
 case 'sketch': return path('M180 1000 Q350 800 540 960 T900 845','none',ink,7,`pathLength="1" stroke-dasharray="${p} 1"`)+circle(540,960,100,'none',`stroke="${accent}" stroke-width="7" stroke-dasharray="18 9"`)+path('M735 810 L900 845 L830 930','none',accent,8)+txt(540,1135,'A clearer path',40,ink,'font-style="italic" text-anchor="middle"');
 case 'terminal': return panelBox()+label(190,745,'●  LOCAL SESSION')+['> initialize workflow','> load assets','> render scene','> done'].map((v,i)=>txt(190,855+i*90,v,40,i===3?accent:ink,`font-family="monospace" opacity="${clamp(p*5-i)}"`)).join('')+rect(190,1160,30,8,accent,0,`opacity="${Math.sin(t*6)>0?1:.3}"`);
 case 'comic': return poly([[210,710],[880,660],[840,1250],[170,1290]],panel,`stroke="${ink}" stroke-width="10"`)+poly(Array.from({length:24},(_,i)=>{let a=i*Math.PI/12,r=i%2?170:285;return [540+Math.cos(a)*r,965+Math.sin(a)*r]}),accent)+txt(540,1000,'WOW',110,ink,'font-weight="900" text-anchor="middle"');
 case 'nature': return [0,1,2,3,4].map(i=>group(path('M540 1280 Q360 900 540 690 Q760 900 540 1280Z',i%2?muted:accent,'none',0,`opacity="${.28+i*.14}"`),`transform="rotate(${(i-2)*28+Math.sin(t+i)*3} 540 1280)"`)).join('')+circle(540,1265,60,panel);
 case 'sport': return poly([[130,1150],[400,700],[940,700],[670,1150]],accent)+poly([[200,1250],[470,800],[980,800],[710,1250]],panel)+group(txt(540,1030,'GO',180,ink,'font-weight="900" text-anchor="middle"')+line(260,1100,760,1100,accent,12),`transform="translate(${(1-p)*160} 0)"`);
 case 'iso': return [[320,850],[665,850],[492,1080]].map(([x,y],i)=>group(poly([[x,y-80],[x+145,y],[x,y+80],[x-145,y]],accent)+poly([[x-145,y],[x,y+80],[x,y+180],[x-145,y+100]],muted)+poly([[x,y+80],[x+145,y],[x+145,y+100],[x,y+180]],panel),`opacity="${clamp(p*3-i*.45)}"`)).join('');
 case 'paper': return [0,1,2,3].map(i=>group(path('M160 1140 Q340 680 540 970 Q780 700 920 1140 L920 1240 L160 1240Z',i%2?panel:accent),`transform="translate(0 ${i*35+Math.sin(t+i)*12})" opacity="${.6+i*.1}" filter="url(#shadow)"`)).join('')+circle(790,800,65,accent);

 case 'noir': return rect(120,670,840,620,panel,4)+poly([[160,1250],[600,710],[780,710],[450,1250]],accent,'opacity=".8"')+rect(650,785,110,465,bg)+rect(780,920,100,330,bg)+circle(300,870,95,ink,'opacity=".35"');
 case 'arcade': return [0,1,2,3,4,5,6].map(i=>line(140+i*130,1250,540+(i-3)*27,820,accent,3,'opacity=".4"')).join('')+[0,1,2,3,4].map(i=>line(140,850+i*i*24,940,850+i*i*24,accent,3,'opacity=".3"')).join('')+group(rect(390,845,300,210,accent,0)+rect(435,885,210,110,panel)+rect(470,925,55,35,ink)+rect(555,925,55,35,ink),`transform="translate(0 ${Math.sin(t*3)*24})"`);
 case 'bauhaus': return group(rect(170,760,320,320,accent)+circle(700,930,190,'#E6AF39')+poly([[340,1235],[540,890],[750,1235]],ink)+rect(190,1190,175,45,'#245CA0'),`transform="rotate(${(1-p)*-12} 540 960)"`);
 case 'speed': return Array.from({length:24},(_,i)=>{let a=i*Math.PI/12;return line(540+Math.cos(a)*450,960+Math.sin(a)*450,540+Math.cos(a)*(200+60*Math.sin(t*4+i)),960+Math.sin(a)*(200+60*Math.sin(t*4+i)),muted,4,'opacity=".45"')}).join('')+poly([[330,1060],[560,745],[730,805],[630,985],[800,1010],[480,1210],[550,1050]],accent);
 case 'documentary': return rect(120,720,840,540,panel,8)+poly([[120,1200],[350,900],[540,1130],[780,805],[960,1100],[960,1260],[120,1260]],muted,'opacity=".35"')+circle(720,830,70,accent)+rect(155,1160,6,58,accent)+txt(180,1200,scene.detail||'A story in motion',35,ink);
 case 'collage': return group(rect(230,690,520,530,panel,3,'filter="url(#shadow)"')+rect(350,760,400,480,ink,3)+circle(550,950,150,accent)+rect(390,1110,310,36,bg),`transform="rotate(${5*Math.sin(t)} 540 960)"`)+group(rect(170,1080,350,110,accent,2)+txt(345,1145,'FIELD NOTES',29,bg,'text-anchor="middle" font-weight="700"'),`transform="rotate(-8 345 1135)"`);
 case 'pixel': return Array.from({length:11},(_,i)=>rect(155+i*70,1150-((i*7)%4)*35,70,180+((i*7)%4)*35,panel)).join('')+group(rect(465,840,150,150,accent)+rect(500,870,25,25,ink)+rect(555,870,25,25,ink)+rect(500,940,80,15,ink),`transform="translate(${Math.round(Math.sin(t*2)*4)*25} 0)"`)+rect(210,720,90,40,muted)+rect(760,800,120,40,muted);
 case 'liquid': return group(path('M260 940 C190 690 480 720 590 790 S940 830 810 1080 S460 1300 260 940Z','url(#wash)')+path('M290 1040 C380 750 730 750 790 980 S620 1280 410 1150Z',accent,'none',0,'opacity=".65"'),`transform="rotate(${Math.sin(t)*18} 540 960)"`)+circle(740,770,75,'url(#orb)');
 case 'architecture': return [0,1,2,3,4,5,6].map(i=>line(200+i*110,710,200+i*110,1230,muted,1,'opacity=".35"')).join('')+path('M210 1170 V930 L540 735 L870 930 V1170 H210 M540 735 V1170 M210 930 H870 M375 1170 V1000 H495 V1170 M630 1030 H770 V1120 H630Z','none',accent,6,`pathLength="1" stroke-dasharray="${p} 1"`);
 case 'cosmic': return [140,240,345].map((v,i)=>`<ellipse cx="540" cy="960" rx="${v}" ry="${v*.43}" fill="none" stroke="${muted}" opacity=".5" stroke-width="2" transform="rotate(-20 540 960)"/>`).join('')+circle(540,960,145,'url(#orb)')+[0,1,2].map(i=>{let a=t*.45+i*2.2,r=140+i*103;return circle(540+r*Math.cos(a),960+r*.43*Math.sin(a),24+i*8,i===1?ink:accent)}).join('');
 case 'magazine': return rect(160,700,760,540,panel,2)+rect(200,740,355,450,ink)+rect(580,740,300,200,accent)+[0,1,2,3].map(i=>rect(580,985+i*43,(i===3?150:285)*p,9,muted)).join('')+txt(375,980,'01',135,bg,'text-anchor="middle" font-weight="900"');
 case 'wave': return Array.from({length:45},(_,i)=>{let a=20+Math.abs(Math.sin(i*.37+t*3)*Math.cos(i*.14-t))*210*p;return rect(150+i*17.5,960-a,10,a*2,accent,5,`opacity="${.4+.6*Math.sin(Math.PI*i/45)}"`)}).join('')+line(150,960,930,960,ink,2,'opacity=".3"');
 case 'title': return group(txt(540,950,scene.detail||'A new perspective',64,ink,'text-anchor="middle" font-weight="700"')+rect(390,1010,300*p,7,accent,3),`transform="translate(0 ${24*(1-p)})"`);
 case 'quote': return txt(180,865,'“',185,accent)+wrap(scene.detail||'Make room for new ideas.',24).slice(0,4).map((v,i)=>txt(540,925+i*62,v,46,ink,'text-anchor="middle" font-style="italic"')).join('');
 case 'compare': return rect(160,760,350,410,panel,30,outline)+rect(570,760,350,410,panel,30,outline)+circle(335,930,70,muted)+circle(745,930,70,accent)+txt(335,1100,scene.left||'Before',42,ink,'text-anchor="middle"')+txt(745,1100,scene.right||'After',42,ink,'text-anchor="middle"');
 case 'cta': return circle(540,950,135,accent)+txt(540,993,'→',124,bg,'text-anchor="middle" font-weight="700"')+rect(250,1170,580,90,panel,45,outline)+txt(540,1230,scene.detail||'Learn more',42,ink,'text-anchor="middle" font-weight="600"');
 case 'steps': return panelBox()+label(190,745,scene.label||'WORKFLOW')+(scene.steps||['Prepare','Process','Complete']).slice(0,3).map((v,i)=>group(rect(185,800+i*125,710,90,bg,20)+circle(235,845+i*125,15,accent)+txt(280,860+i*125,v,40,ink),`opacity="${clamp(p*3-i*.45)}"`)).join('');
 default:return panelBox()+circle(540,960,135,accent)+txt(540,990,'01',72,bg,'text-anchor="middle"');
 }}
export function frameSVG({style='clean-2d',scene={},time=1,duration=4,brand='MOTION STUDIO',index=0,total=1,progress=0,width=1080,height=1920,layout='auto',showProgress=false}={}){const s=getStyle(style),p=ease(time/.65),out=ease((duration-time)/.35),a=Math.min(p,out),kind=scene.visual==='auto'||!scene.visual?s.visual:scene.visual;let font=s.visual==='editorial'?'Georgia,serif':s.visual==='terminal'?'monospace':'Arial,Helvetica,sans-serif';let lines=wrap(scene.caption||s.headline,21),fontSize=lines.some(l=>l.length>20)?66:78;if(lines.length>3)fontSize=54;fontSize=Math.min(fontSize,Math.floor(810/Math.max(1,...lines.map(l=>l.length*.60))));const heading=lines.map((l,i)=>txt(540,390+i*(fontSize+13),l,fontSize,i===lines.length-1?s.accent:s.ink,'font-weight="700" text-anchor="middle"')).join('');const wide=width/height>1.15,square=!wide&&width/height>.8;const preferred=['mesh','clay','cosmic','product','nature','paper','liquid','documentary','noir'].includes(kind)?'visual-first':['type','magazine','bauhaus','comic','speed','sport'].includes(kind)?'editorial':'stacked';const chosen=scene.layout&&scene.layout!=='auto'?scene.layout:layout!=='auto'?layout:wide?'split':preferred;const isSplit=chosen==='split'||(chosen==='auto'&&wide);const boxW=wide?1920:square?1080:1080,boxH=wide?1080:square?1080:1920;const headlineTransform=isSplit&&wide?'translate(-20 -15) scale(.85)':square?'translate(0 -205)':wide?'translate(420 -240)':'translate(0 0)';const visualTransform=isSplit&&wide?'translate(850 -335) scale(.85)':square?'translate(120 -140) scale(.78)':wide?'translate(535 -220) scale(.78)':chosen==='visual-first'?'translate(0 -230)':chosen==='editorial'?'translate(40 30) scale(.92)':chosen==='compact'?'translate(110 200) scale(.8)':'translate(0 0)';const header=chosen==='editorial'&&!wide&&!square?group(heading,'transform="translate(-60 30) scale(.9)"'):chosen==='visual-first'&&!wide&&!square?group(heading,'transform="translate(0 980)"'):group(heading,`transform="${headlineTransform}"`);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${boxW} ${boxH}" width="100%" height="100%" font-family="${font}"><defs><radialGradient id="halo"><stop stop-color="${s.accent}" stop-opacity=".42"/><stop offset="1" stop-color="${s.accent}" stop-opacity="0"/></radialGradient><linearGradient id="area" x2="0" y2="1"><stop stop-color="${s.accent}" stop-opacity=".18"/><stop offset="1" stop-color="${s.accent}" stop-opacity="0"/></linearGradient><linearGradient id="wash" x2="1" y2="1"><stop stop-color="${s.panel}"/><stop offset="1" stop-color="${s.accent}" stop-opacity=".35"/></linearGradient><radialGradient id="orb" cx=".3" cy=".25"><stop stop-color="${s.ink}"/><stop offset="1" stop-color="${s.accent}"/></radialGradient><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="${s.muted}" stroke-opacity=".08" stroke-width="1"/></pattern><filter id="shadow" x="-35%" y="-35%" width="170%" height="190%"><feDropShadow dx="0" dy="20" stdDeviation="24" flood-color="#000" flood-opacity=".18"/></filter></defs>${rect(0,0,boxW,boxH,s.bg)}${['panel','glass','mesh','terminal','iso'].includes(s.visual)?rect(0,0,boxW,boxH,'url(#grid)')+circle(540,860,720,'url(#halo)','opacity=".28"'):''}${brand?txt(boxW/2,wide||square?60:205,brand,26,s.muted,'text-anchor="middle" letter-spacing="4" font-weight="600"'):''}${group((scene.caption===''?'':header)+group(scene.media?'':drawVisual(s,kind,time,p,scene),`transform="${visualTransform}"`),`opacity="${a}" transform="translate(0 ${28*(1-p)})"`)}${scene.disclosure?wrap(scene.disclosure,44).map((l,i)=>txt(boxW/2,(wide||square?960:1470)+i*34,l,25,s.ink,'text-anchor="middle"')).join(''):''}${showProgress?rect(105,boxH-80,boxW-210,4,s.muted,2,'opacity=".25"')+rect(105,boxH-80,(boxW-210)*clamp(progress),4,s.accent,2):''}</svg>`;}
