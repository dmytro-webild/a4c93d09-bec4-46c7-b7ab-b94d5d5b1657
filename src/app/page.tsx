"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Invigorate Systems"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Invigorate Systems: Modernizing IT Infrastructure"
      description="Expert systems integration, ecommerce solutions, and robust IT infrastructure to scale your digital transformation."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160270.jpg?_wi=1",
          imageAlt: "it infrastructure server room",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-monitoring-server-room-doing-checkup_482257-112977.jpg?_wi=1",
          imageAlt: "ecommerce cloud processing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/back-shot-streamer-man-playing-powerful-computer-shooter-video-game-tournament-talking-with-multiple-players-into-headphones_482257-559.jpg?_wi=1",
          imageAlt: "system integration concept",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-glowing-red-shield-with-lightning-bolt-icon-cybersecurity-protection_84443-91345.jpg?_wi=1",
          imageAlt: "cybersecurity systems protection",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-office-workplace-with-table-chair-locker_1170-1956.jpg?_wi=1",
          imageAlt: "modern corporate office interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-traffic-light-trails-road_1359-716.jpg",
          imageAlt: "global digital network map",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Why Choose Us"
      description="We specialize in driving operational efficiency through tailored IT systems, seamless cloud migration, and powerful ecommerce integration."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "200+",
          title: "Successful Integrations",
        },
        {
          value: "99.9%",
          title: "Uptime Guaranteed",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/colleagues-working-together-project_23-2149286123.jpg"
      imageAlt="it team collaboration office"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Infrastructure Setup",
          description: "High-availability server infrastructure tailored to your operational needs.",
          tag: "Core Service",
          imageSrc: "http://img.b2bpic.net/free-photo/advanced-server-hub-managing-large-datasets-artificial-intelligence-training_482257-124451.jpg",
        },
        {
          id: "2",
          title: "Cloud Analytics",
          description: "Harness real-time data insights with our robust cloud computing platform.",
          tag: "Cloud",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-business-workspace-with-device-showing-data-analytics-infographics_482257-116612.jpg",
        },
        {
          id: "3",
          title: "System Integration",
          description: "Unify your disparate software platforms into one cohesive ecosystem.",
          tag: "Integration",
          imageSrc: "http://img.b2bpic.net/free-photo/orange-symbol-sharing-icon_53876-14841.jpg",
        },
      ]}
      title="Our IT Services"
      description="Comprehensive IT solutions for modern enterprises."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "40%",
          title: "Average Speed Gain",
          description: "System optimization metrics",
          imageSrc: "http://img.b2bpic.net/free-photo/graphic-concept-with-blocks-arrow_23-2148950370.jpg",
        },
        {
          id: "2",
          value: "2.5x",
          title: "Workflow Throughput",
          description: "Automated processing power",
          imageSrc: "http://img.b2bpic.net/free-photo/data-analysis-summary-results-graph-chart-word-graphic_53876-124020.jpg",
        },
        {
          id: "3",
          value: "500+",
          title: "Server Nodes Managed",
          description: "Robust network management",
          imageSrc: "http://img.b2bpic.net/free-photo/looking-up-metallic-steps-escalator-minimalist-public-transport-background_169016-72757.jpg",
        },
      ]}
      title="Performance at Scale"
      description="Key statistics defining our track record."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          title: "Essential",
          price: "$1,999",
          period: "/mo",
          features: [
            "Infrastructure Audit",
            "Basic Monitoring",
            "Email Support",
          ],
          button: {
            text: "Select Basic",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-technology-background-concept_1194-617406.jpg",
          imageAlt: "abstract technology background concept",
        },
        {
          id: "pro",
          title: "Advanced",
          price: "$3,999",
          period: "/mo",
          features: [
            "Full Migration",
            "24/7 Monitoring",
            "Priority Support",
          ],
          button: {
            text: "Select Pro",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160270.jpg?_wi=2",
          imageAlt: "abstract technology background concept",
        },
        {
          id: "enterprise",
          title: "Enterprise",
          price: "Custom",
          period: "/yr",
          features: [
            "Full Infrastructure",
            "Dedicated Team",
            "Custom SLA",
          ],
          button: {
            text: "Contact Sales",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-monitoring-server-room-doing-checkup_482257-112977.jpg?_wi=2",
          imageAlt: "abstract technology background concept",
        },
      ]}
      title="Transparent Pricing"
      description="Choose a plan that fits your business scaling phase."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          date: "Jan 2024",
          title: "CTO, TechCorp",
          quote: "Invigorate Systems transformed our entire cloud infrastructure within weeks.",
          tag: "Cloud",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-happy-cute-africanamerican-girl-smiling-pleased-showing-thumbsup-approval-lik_1258-149049.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160270.jpg?_wi=3",
          imageAlt: "business client headshot professional",
        },
        {
          id: "2",
          name: "Sarah Smith",
          date: "Feb 2024",
          title: "Manager, GrowthCo",
          quote: "Seamless integration, professional team. Highly recommend them.",
          tag: "Services",
          avatarSrc: "http://img.b2bpic.net/free-photo/businessman-celebrating-his-success-after-presenting-project-proposal-his-multiethnic-partners_181624-33367.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/system-administrator-monitoring-server-room-doing-checkup_482257-112977.jpg?_wi=3",
          imageAlt: "business client headshot professional",
        },
        {
          id: "3",
          name: "Michael Chen",
          date: "Mar 2024",
          title: "Founder, Labs",
          quote: "Our infrastructure is now 3x more robust than ever.",
          tag: "Ops",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-attractive-emotional-girl-business-style-clothes-plain-white-background-office-audience_78826-2259.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/back-shot-streamer-man-playing-powerful-computer-shooter-video-game-tournament-talking-with-multiple-players-into-headphones_482257-559.jpg?_wi=2",
          imageAlt: "business client headshot professional",
        },
        {
          id: "4",
          name: "Elena Rodriguez",
          date: "Apr 2024",
          title: "VP Ops, Scale",
          quote: "Professional support team that understands complex requirements.",
          tag: "Support",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-beautiful-cheerful-businesswoman-drinking-coffee-smiling-workplace-office_176420-6974.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-glowing-red-shield-with-lightning-bolt-icon-cybersecurity-protection_84443-91345.jpg?_wi=2",
          imageAlt: "business client headshot professional",
        },
        {
          id: "5",
          name: "David Kim",
          date: "May 2024",
          title: "Lead Engineer, Core",
          quote: "Best system integration partner we've had in 10 years.",
          tag: "Infrastructure",
          avatarSrc: "http://img.b2bpic.net/free-photo/businessman-shows-his-finger-up_329181-9112.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-office-workplace-with-table-chair-locker_1170-1956.jpg?_wi=2",
          imageAlt: "business client headshot professional",
        },
      ]}
      title="Client Success"
      description="Hear from leaders who modernized their IT with us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How long does a migration take?",
          content: "Depending on complexity, migrations typically range from 2 weeks to 3 months.",
        },
        {
          id: "2",
          title: "Do you offer SLA support?",
          content: "Yes, our enterprise tiers include comprehensive service level agreements and support.",
        },
        {
          id: "3",
          title: "Can you integrate older software?",
          content: "We have specialized bridge middleware tools to integrate legacy software into modern ecosystems.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=65gbku"
      title="Frequently Asked"
      description="Got questions about our process? We have answers."
      faqsAnimation="slide-up"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Let's Get In Touch"
      description="Ready to modernize your systems? Reach out to us today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/interior-modern-building-with-glass-windows-white-atmosphere_181624-8808.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Services",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Invigorate Systems."
      bottomRightText="All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
