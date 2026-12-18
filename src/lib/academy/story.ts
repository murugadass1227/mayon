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
  home:"The Dream",chennai:"The Journey",reception:"Enter MAP Academy",
  classroom:"Learn and Master",graduation:"Transformation",
};
const descriptions:Record<Slug,string>={
  home:"In a quiet corner of Chennai, a student fills her notebook with sketches and imagines a future in Permanent Makeup.",
  chennai:"She carries those sketches across Chennai, ready to learn from practising artists.",
  reception:"At MAP Academy, she finds a place to study colour, facial aesthetics and the art of Permanent Makeup.",
  classroom:"She watches her mentor, takes notes and practises. Fellowship programmes and professional masterclasses bring theory to life.",
  graduation:"Your Professional Journey Starts Here.",
};
export const defaults:Story={
  enabled:true,skip:true,desktop:"auto",mobile:"auto",desktopDuration:550,mobileDuration:300,
  fallback:"posters",
  primary:{label:"Explore Our Programmes",href:"#academy-programmes"},
  secondary:{label:"Register Now",href:"#academy-admissions"},
  scenes:slugs.map((slug,i)=>({slug,title:slug==="graduation"?"Learn. Master. Transform.":captions[slug],
    description:descriptions[slug],start:i/5,end:(i+1)/5,model:null,poster:null,video:null})),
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
