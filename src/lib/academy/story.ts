import { z } from "zod";
import manifest from "../../../public/academy-3d/manifest.json";

export const slugs = ["home","chennai","reception","classroom","graduation"] as const;
export const anchors = ["#academy-programmes","#academy-admissions","#academy-about","#academy-masterclasses","#academy-workshops","#academy-international","#academy-stories","#booking"] as const;
export const qualities = ["auto","low","high"] as const;
export const assetKinds = ["model","poster","video"] as const;
export type Slug = typeof slugs[number];
export type AssetKind = typeof assetKinds[number];
const copy = (limit:number) => z.string().trim().min(1).max(limit).regex(/^[^<>\p{Cc}]+$/u);
const cta = z.object({label: copy(25),href:z.enum(anchors)}).strict();
const asset = z.string().uuid().nullable();
export const storySchema = z.object({
  enabled:z.boolean(), skip:z.boolean(), desktop:z.enum(qualities), mobile:z.enum(qualities),
  desktopDuration:z.number().int().min(250).max(900), mobileDuration:z.number().int().min(150).max(500),
  fallback:z.enum(["posters","video"]), primary:cta, secondary:cta,
  scenes:z.array(z.object({
    slug:z.enum(slugs),title:copy(36),description:copy(155),
    start:z.number(),end:z.number(),model:asset,poster:asset,video:asset,
  }).strict()).length(5).refine(rows=>new Set(rows.map(r=>r.slug)).size===5 &&
    rows.every((r,i)=>r.start===i/5 && r.end===(i+1)/5),"Use five unique chapters in contiguous fifths."),
}).strict();
export type Story=z.infer<typeof storySchema>;
export type Chapter=Story["scenes"][number];
export const captions:Record<Slug,string>={
  home:"Your Journey Starts Here",
  chennai:"Heading to MAP Academy",
  reception:"Arriving at the Academy",
  classroom:"Learn and Master PMU",
  graduation:"Graduation & Transformation",
};
const descriptions:Record<Slug,string>={
  home:"Once you arrive at MAP Academy, you will learn more about permanent makeup — starting with your dream and first sketches.",
  chennai:"Carry your passion across Chennai as you head toward structured mentorship with practising clinical PMU educators.",
  reception:"Step into MAP Academy's dedicated blue-and-gold studio built for pigment science, safety and precision artistry.",
  classroom:"Hands-on training in brow mapping, microblading, colour theory and lip neutralisation brings theory to life.",
  graduation:"Celebrating convocation in cap and gown — stepping out as a certified, confident PMU artist ready for the world.",
};
export const defaults:Story={
  enabled:true,skip:true,desktop:"auto",mobile:"auto",desktopDuration:420,mobileDuration:280,
  fallback:"posters",
  primary:{label:"Explore Our Programmes",href:"#academy-programmes"},
  secondary:{label:"Register Now",href:"#academy-admissions"},
  scenes:slugs.map((slug,i)=>({
    slug,
    title: i === 4 ? "5. Graduation & Transformation" : `${i + 1}. ${captions[slug]}`,
    description:descriptions[slug],
    start:i/5,end:(i+1)/5,model:null,poster:null,video:null,
  })),
};
export function assetUrl(scene:Chapter,kind:AssetKind){
  const id=scene[kind];
  if(id)return "/api/academy-assets/"+id;
  return kind==="video"?undefined:manifest[kind==="model"?"models":"posters"][scene.slug];
}
export function chapterAt(progress:number){
  const scaled=Math.max(0,Math.min(1,progress))*5;
  const index=Math.min(4,Math.floor(scaled));
  return {index,local:scaled-index};
}
