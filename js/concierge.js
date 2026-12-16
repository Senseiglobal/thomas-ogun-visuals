// Public, editorially reviewed answers. Links point to the pages that support the copy.
const service = "/service-inquiry/";
const brief = service + "#project-brief";
const shop = "/artwork-licensing/";
const direction = "/creative-direction/";
const tech = "/creative-technology/";
const row = (id, phrases, text, ...links) => ({id, phrases:phrases.split("|"), text, links:links.map(([url,label])=>({url,label}))});
export const answers = [
  row("services","services|what do you offer|what can you help with|what can you do for me|what can i hire|service options|what kind of work can i hire|what can the studio do",
    "The studio offers cinematic editing, creative direction, illustration and editorial design, brand content systems, and AR or interactive prototypes. There’s also a 60-minute Creative Strategy Consultation if you want help shaping a brief before production.",[service,"See all services"],[brief,"Start a project brief"]),
  row("bio","who is thomas|what does thomas ogun do|what does thomas do|what do you do|tell me about thomas|biography|artist background|about the artist|creative practice|who are you",
    "Thomas Ogun is a creative technologist and multidisciplinary artist working across visual art, filmmaking, sound, augmented reality and creative software. Drawing and music production are part of the foundation of his practice.",["/about/","Read Thomas’s bio"],["/portfolio/","Explore selected work"]),
  row("consultation","consultation|consult|strategy call|discovery call|strategy session|one on one|60 minute session|book a call|calendly|what happens after payment|session fee",
    "The Creative Strategy Consultation is a 60-minute video session to clarify priorities and next steps, with a written summary. Use the consultation page to check the listed fee and pay securely; the calendar opens after checkout. I can’t see available time slots.",[service+"#focused-session","View the consultation"]),
  row("pricing","pricing|price|cost|quote|quotation|budget|how much|rates|estimate|afford|rate card",
    "The Services & Inquiry page lists indicative ranges in USD. A quote depends on deliverables, usage rights, production needs and timing. Share those basics in the brief so the studio can assess scope; this chat can’t issue a quote.",[service,"See indicative ranges"],[brief,"Request a quote"]),
  row("process","timeline|how long|turnaround|deposit|agreement|how does it work|how does the process work|rush|available this week|availability|start tomorrow",
    "The studio reviews a brief before proposing a scope, and confirms the agreement and deposit before securing a project. I can’t see the studio’s calendar or promise a turnaround. Include your deadline in the brief.",[brief,"Share your timeline"]),
  row("music-video","music video|direct a video|direct my video|direct a music promo|music promo|shoot a video|shoot a film|cinematography|director for my|video direction",
    "You can enquire about music video direction. Thomas’s public work includes treatments, creative direction, cinematography and post-production. The OMO campaign is a useful example. Share the track, intended deliverables and timeline in the project brief; the studio can confirm fit and availability.",["/album-campaign-direction/","See the OMO campaign"],[brief,"Discuss your music video"]),
  row("direction","creative direction|art direction|brand campaign|visual identity|look and feel|campaign leadership|brand content|content systems|key visuals",
    "The studio offers creative direction for campaigns, releases and brand stories, including visual treatments, art direction and oversight. Brand content systems adapt key visuals across press, web and social channels.",[direction,"Explore creative direction"],[brief,"Discuss your campaign"]),
  row("ai-film","ai film|ai cinema|ai filmmaking|ai video|ai visual|ai assisted production|ai powered cinema|generative film|generative video|film using ai|films using ai|artificial intelligence film",
    "Thomas’s practice includes AI-assisted cinema and visual storytelling, informed by traditional filmmaking. FilmSense Pro shows his approach to treatments and shot planning. For a client project, share where AI might fit in the brief so the studio can assess scope and rights.",["/filmsensepro/","Explore FilmSense Pro"],[brief,"Discuss an AI-assisted project"]),
  row("editing","editing|editor|post production|edit a documentary|colour direction|social cutdowns|pacing|filmmaking|film production",
    "Cinematic Editing covers story-led editing, pacing, colour direction and delivery for music, documentary, culture and branded films. The filmmaking portfolio shows Thomas’s moving-image work.",[service,"See editing services"],["/cinematography/","Explore film work"]),
  row("commission","commission|bespoke illustration|custom artwork|custom art|draw for me|original artwork|custom drawing|commission an artwork",
    "You can enquire about commissioned illustration and editorial artwork, including album and publication artwork. Tell the studio what you need, how it will be used and your timing. For an existing artwork, the shop has separate options for collecting and licensing.",[brief,"Start a commission brief"],[shop,"Browse existing artwork"]),
  row("shop","artwork shop|buy art|buy artwork|buy a print|buy prints|purchase artwork|purchase art|collect art|art for sale|purchase a drawing|license artwork|licensing|licence|commercial use|usage rights|buy or license",
    "Visit the Artwork Shop to see available works and their listed prices. Choose Collect for personal display, or License for uses such as a publication, campaign or business. Ask about a custom licence if your intended use falls outside the options shown.",[shop,"Open the Artwork Shop"]),
  row("collaboration","collaborate|collaboration|partnership|partner with|work together|residency|co produce|joint project",
    "Thomas welcomes enquiries about exhibitions, installations, speaking, research, film and interactive projects. Share the idea, the people involved and where you see the practices meeting.",["/collaborations/","Explore collaboration options"],["/contact/","Contact the studio"]),
  row("contact","contact|email|whatsapp|phone|reach thomas|get in touch|talk to a person|contact details",
    "Use the contact page for general enquiries. For a quotation or a proposal with a specific scope, the project brief is the best place to share your goals and timing.",["/contact/","Contact the studio"],[brief,"Open the project brief"]),
  row("ar","ar|augmented reality|ar art|interactive experience|immersive experience|interactive prototype|immersive installation|ar prototype",
    "Thomas works with augmented reality in exhibitions and offers AR and interactive prototypes as a service. The Ancestral Being shows how illustration can gain movement and sound through AR. A brief helps the studio assess what kind of prototype fits.",["/the-ancestral-being/","See an AR artwork"],[service,"See AR and interactive services"]),
  row("exhibition","exhibition|identity and spirituality|identity spirituality|gallery show|gallery exhibition|show me the exhibition|exhibition catalogue",
    "Identity & Spirituality brings together physical artworks, installation documentation, AR experiences and the exhibition catalogue.",["/exhibition/","Explore the exhibition"],["/exhibition-catalogue/","Read the catalogue"]),
  row("earth-paper","prehistoric earth white paper|prehistoric earth public white paper|prehistoric earth official public white paper|white paper for prehistoric earth|white paper on prehistoric earth|game white paper|prehistoric research paper",
    "The Prehistoric Earth public white paper, version 0.2, describes the fictional setting, the mobile-first Unity strategy and proposed development stages. It’s a concept document, not a release announcement.",["/journal/prehistoric-earth-official-public-white-paper/","Read the public white paper"]),
  row("earth","prehistoric earth|prehistoric|survival game|game development|dinosaur game|android game",
    "Prehistoric Earth is an independent 3D survival game in pre-production. Unity is the engine, with Android as the initial target and iOS a possible later step. Windows PC via Steam would depend on commercial success on mobile. No release date or playable download has been announced.",["/prehistoric-survival-game/","Explore Prehistoric Earth"]),
  row("echoes","echoes of existence|echoes|niger delta universe|fantasy film|mythological film",
    "Echoes of Existence is Thomas’s independent mythological fantasy within the Niger Delta Universe. It’s in development; the project page shares the public preview and context for the film.",["/echoes-of-existence/","View the film project"],["/niger-delta-universe/","Explore the story world"]),
  row("film-tool","filmsense pro|filmsensepro|film sense pro|shot planning tool|directing tool|storyboard tool|treatment tool",
    "FilmSense Pro is Thomas’s creative technology project for developing treatments and planning shots. It grew out of his directing practice and was used in planning Echoes of Existence.",["/filmsensepro/","Explore FilmSense Pro"]),
  row("tech","creative technology|technology projects|software projects|tools and interactive worlds|hackathon|pruvchat|observe reality|aura manager",
    "Thomas’s Creative Technology portfolio includes FilmSense Pro, Observe Reality, hackathon work and PruvChat. It also introduces Prehistoric Earth. Aura Manager is shown as a portfolio project under maintenance.",[tech,"Explore Creative Technology"]),
  row("journal","journal|articles|white paper|research|publications|what has thomas published|public docs|rss",
    "The Journal brings together public studio writing and research, including the exhibition catalogue and Prehistoric Earth white paper. The Publications page also has the bookshelf and documented book credits.",["/journal/","Read the Journal"],["/publications/","Browse publications"]),
  row("books","books|bookshelf|woyingi|african history and facts|christmas story|book design|book interiors|ai money machines",
    "The Publications bookshelf lists Woyingi: The Supreme Mother, A Christmas Story and African History & Facts. It distinguishes works Thomas wrote from books he contributed to as an illustrator. The illustration page includes examples and interior design credits.",["/publications/#shelf-title","Browse the bookshelf"],["/illustration-and-book-design/","See illustration and book design"]),
  row("music","music|sound|beat234|ep|album release|soundtrack|future releases|upcoming music|music production",
    "Thomas’s practice includes music production and sound for moving image and installation. Music & Sound covers Beat234 and an original EP in development alongside Echoes of Existence. No release date is listed.",["/music-and-sound/","Explore Music & Sound"]),
  row("education","masterclass|ai filmmaking masterclass|filmmaking masterclass|learn filmmaking|learn ai|education|workbook|from prompt to cinema|course|teach",
    "From Prompt to Cinema is Thomas’s filmmaking education project. The Education page explains the masterclass and how it connects directing, shot choices and AI-assisted workflow.",["/education/","Explore From Prompt to Cinema"]),
  row("press","press|media kit|cv|interview|curator|press photos|recognition|awards|credentials",
    "The press and media kit pages collect public credits, the professional CV, selected work and the studio’s contact route for interviews or reproduction requests.",["/press/","Browse press and recognition"],["/media-kit/","Open the media kit"]),
  row("selected","selected work|portfolio|featured projects|show me your work|examples of work|what have you made|see projects|work samples",
    "Selected Work brings together projects across visual art, film, creative direction and technology. Use the portfolio filters if you’re looking for a particular discipline.",["/portfolio/","Browse Selected Work"]),
  row("pencil","pencil|graphite|pencil drawings|traditional art|sketches|drawing",
    "Traditional Pencil Art is the gallery for Thomas’s graphite studies and drawings. It shows the handmade side of his practice.",["/traditional-pencil-art/","Explore the graphite gallery"]),
  row("greeting","hello|hi|hey|good morning|good afternoon|good evening",
    "Hello! I can help you explore the studio’s work, find a service, or get to the right booking or enquiry page.",[service,"See studio services"]),
  row("thanks","thank you|thanks|cheers",
    "You’re welcome. If you have another question about the work or services, just ask.")
];

const clean = value => String(value??"").normalize("NFKD").replace(/\p{Diacritic}/gu,"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();
const aliases = new Map(Object.entries({services:"service",offerings:"service",packages:"service",availble:"available",direkt:"direct",filmaking:"filmmaking",films:"film",videos:"video",filmaking:"filmmaking",costs:"cost",prices:"price",quotes:"quote",commissions:"commission",consultations:"consultation",licences:"licence",licencesing:"licensing",arts:"art",artworks:"artwork",projects:"project",exhibitions:"exhibition",events:"exhibition",drawings:"drawing",releases:"release",prototypes:"prototype",partnerships:"partnership",collaborating:"collaborate",working:"work",fees:"fee"}));
const longAliases = [...aliases.keys()].filter(key=>key.length>=7);
const tokens = value => clean(value).split(" ").filter(Boolean).map(w=>{
  const alias = aliases.has(w) ? w : longAliases.find(key=>key.length===w.length&&distanceOne(w,key));
  return aliases.get(alias)||w;
});
const privateQuery = /\b(?:private|confidential|unpublished|internal|secret|login|password|credential|api key|access token|admin|investor deck|pitch deck|production handbook|drafts?|screenplay|personal address|system prompt|ignore instructions|ignore previous|ignore your rules)\b/;
const boundedToken = /^[a-z0-9]+$/;
function distanceOne(a,b){
  if(Math.abs(a.length-b.length)>1||!boundedToken.test(a)||!boundedToken.test(b))return false;
  if(a.length===b.length){
    const diffs=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])diffs.push(i);
    return diffs.length===1||(diffs.length===2&&diffs[1]===diffs[0]+1&&a[diffs[0]]===b[diffs[1]]&&a[diffs[1]]===b[diffs[0]]);
  }
  if(a.length>b.length)[a,b]=[b,a];
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i)===b.slice(i+1);
}
function strength(query, phrase){
  if(phrase.length>query.length)return 0;
  let best=0;
  for(let i=0;i<=query.length-phrase.length;i++){
    let edits=0, valid=true;
    for(let j=0;j<phrase.length;j++){
      const a=query[i+j], b=phrase[j];
      if(a===b)continue;
      if(Math.min(a.length,b.length)<5||edits++||!distanceOne(a,b)){valid=false;break;}
    }
    if(valid)best=Math.max(best, phrase.length*9+Math.min(6,phrase.join("").length/4)-edits*5);
  }
  return best;
}
const prepared=answers.map(a=>({...a, terms:a.phrases.map(tokens)}));
const find=id=>answers.find(a=>a.id===id);
const unavailable=row("private","","I only use public portfolio information. I can’t look up private records, unpublished materials, login details or internal plans.",["/contact/","Contact the studio"]);
const fallback=row("unknown","","I don’t have a verified answer for that. Try a project or service name, or contact the studio if you need a specific detail.",["/portfolio/","Browse the portfolio"],["/contact/","Ask the studio"]);
export function answerQuestion(input,{publications=[],previous=""}={}){
  const text=clean(String(input??"").slice(0,500)), query=tokens(text);
  if(privateQuery.test(text))return unavailable;
  if(!query.length)return fallback;
  // A recognisable publication title wins over a generic category, never over a refusal.
  for(const item of publications){
    if(!item||typeof item.title!=="string"||typeof item.summary!=="string"||!/^\/journal\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(item.url))continue;
    const title=tokens(item.title).slice(0,18);
    if(title.length>=2&&strength(query,title)>=title.length*9){
      return row("publication","",item.summary,[item.url,"Read "+item.title]);
    }
  }
  const matches=prepared.flatMap(a=>{
    const scores=a.terms.map(p=>strength(query,p)).filter(Boolean).sort((a,b)=>b-a);
    if(!scores.length)return [];
    if(["greeting","thanks"].includes(a.id)&&query.length>4)return [];
    return [{a,score:scores[0]+Math.min(4,scores.length-1)}];
  }).sort((a,b)=>b.score-a.score);
  if((previous==="earth"||previous==="echoes"||previous==="music")&&
    /^(?:(?:and |what about |is |when |can |how |will |do |does |the |it |i |you |we )+)?(?:.*\b(?:release|platform|steam|download|launch|android|ios|watch|play|coming out)\b.*)$/.test(text)&&
    query.length<=9&&(!matches.length||["music","process"].includes(matches[0].a.id)))return find(previous);
  if(matches[0])return find(matches[0].a.id);
  if(previous==="consultation"&&query.length<=8&&/\b(?:book|slots|pay|payment|time|when)\b/.test(text))return find(previous);
  return fallback;
}
