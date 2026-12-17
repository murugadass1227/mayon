import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { InsideMayonSection } from "@/components/sections/InsideMayonSection";
import { TreatmentsOverviewSection } from "@/components/sections/TreatmentsOverviewSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { AllTreatmentsSection } from "@/components/sections/AllTreatmentsSection";
import { BlogPreviewSection } from "@/components/sections/BlogPreviewSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import {
  buildPageMetadata,
  getHomeSections,
  getPublishedBlogPosts,
  getPublishedClinicVideos,
  getPublishedFaqs,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/");
}

export default async function HomePage() {
  const [settings, sections, videos, testimonials, blogPosts, faqs] = await Promise.all([
    getSiteSettings(),
    getHomeSections(),
    getPublishedClinicVideos(),
    getPublishedTestimonials(),
    getPublishedBlogPosts(),
    getPublishedFaqs(),
  ]);

  return (
    <>
      {sections.hero ? <HeroSection section={sections.hero} /> : null}
      {sections.credibility_stats ? (
        <CredibilitySection section={sections.credibility_stats} />
      ) : null}
      {sections.marquee ? <MarqueeSection section={sections.marquee} /> : null}
      {sections.why_choose_us ? <WhyChooseSection section={sections.why_choose_us} /> : null}
      {sections.inside_mayon ? (
        <InsideMayonSection section={sections.inside_mayon} videos={videos} />
      ) : null}
      {sections.treatments_overview ? (
        <TreatmentsOverviewSection section={sections.treatments_overview} settings={settings} />
      ) : null}
      {sections.testimonials_header ? (
        <TestimonialsSection
          section={sections.testimonials_header}
          testimonials={testimonials}
        />
      ) : null}
      {sections.booking_section ? (
        <BookingSection
          section={sections.booking_section}
          settings={settings}
          sourcePage="/"
        />
      ) : null}
      {sections.all_treatments_header ? (
        <AllTreatmentsSection section={sections.all_treatments_header} />
      ) : null}
      {sections.blog_header ? (
        <BlogPreviewSection section={sections.blog_header} posts={blogPosts} />
      ) : null}
      {sections.faq_header ? <FaqSection section={sections.faq_header} faqs={faqs} /> : null}
      {sections.final_cta ? <FinalCtaSection section={sections.final_cta} /> : null}
    </>
  );
}
