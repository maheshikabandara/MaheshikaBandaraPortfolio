
import {
  ArrowUpRight,
  Check,
  Eye,
  MessageCircle,
  Smartphone,
  FileText,
} from "lucide-react";

import {
  Navbar,
  Reviews,
  BehindTheScreens,
  FooterCTA,
} from "./components/SharedLayout";

const ACCENT = "#FFA500";

function Hero() {
  return (
    <section className="relative bg-white overflow-hidden px-6 md:px-20 py-[120px] text-center">
      {/* Homepage-style grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right,#f2f2f2 1px,transparent 1px),linear-gradient(to bottom,#f2f2f2 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-7">
        <p style={{ color: ACCENT }} className="font-semibold text-[18px]">
          WEBSITE AUDITS
        </p>

        <h1 className="font-bold text-[44px] md:text-[64px] leading-[1.1] tracking-[-1.44px] text-[#1e1e1e] capitalize">
          Is Your Website Helping Your Business Grow?
        </h1>

        <p className="text-[#5b5b5b] text-[18px] leading-[1.5] max-w-2xl">
          Your website might be losing visitors without you knowing why.
          I'll help you understand what's working, what's confusing,
          and what you can improve.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#free-review"
            className="flex items-center justify-center gap-2 bg-[#1e1e1e] text-white rounded-full px-8 py-4 font-medium text-[18px] hover:bg-[#303030] transition-colors"
          >
            Get a Free Website Audit <ArrowUpRight size={20} />
          </a>

          <a
            href="#packages"
            className="flex items-center justify-center border border-[#1e1e1e] text-[#1e1e1e] rounded-full px-8 py-4 font-medium text-[18px] hover:bg-[#f2f2f2] transition-colors"
          >
            Explore Audit Packages
          </a>
        </div>

        <p className="text-[#9a9a9a] text-[15px]">
          Simple, practical feedback. No technical knowledge needed.
        </p>
      </div>
    </section>
  );
}

function HowItHelps() {
  const benefits = [
    {
      icon: <Eye size={30} strokeWidth={1.5} />,
      title: "Make a Better First Impression",
      desc: "See whether visitors can quickly understand what your business offers.",
    },
    {
      icon: <MessageCircle size={30} strokeWidth={1.5} />,
      title: "Make Your Message Clearer",
      desc: "Find out if your content explains your services and gives visitors a reason to choose you.",
    },
    {
      icon: <Smartphone size={30} strokeWidth={1.5} />,
      title: "Improve the Experience",
      desc: "Discover things that make your website difficult to browse, especially on mobile.",
    },
    {
      icon: <FileText size={30} strokeWidth={1.5} />,
      title: "Know What to Improve",
      desc: "Get practical suggestions to make your website clearer and more effective.",
    },
  ];

  return (
    <section
      id="how-it-helps"
      className="bg-white px-6 md:px-20 py-[100px]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-end mb-16">
          <div className="lg:w-[560px] shrink-0">
            <p
              style={{ color: ACCENT }}
              className="font-semibold text-[18px] mb-3"
            >
              How the Audit Helps
            </p>

            <h2 className="font-bold text-[40px] md:text-[48px] leading-[1.1] tracking-[-0.96px] text-[#1e1e1e] capitalize">
              Small Improvements Can Make a Big Difference.
            </h2>
          </div>

          <p className="flex-1 text-[#5b5b5b] text-[18px] leading-[1.5]">
            A good website should make it easy for people to understand
            your business and take the next step. I'll help you see
            where your website can do better.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="border border-[#ddd] rounded-[12px] p-8 flex flex-col gap-12 min-h-[220px] justify-between"
            >
              <div className="text-[#5b5b5b]">{item.icon}</div>

              <div className="flex flex-col gap-3">
                <h3 className="font-semibold text-[24px] text-[#1e1e1e]">
                  {item.title}
                </h3>
                <p className="text-[#5b5b5b] text-[18px] leading-[1.5]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuditPackages() {
  const freeFeatures = [
    "First impression of your website",
    "How clearly you explain your business",
    "Your main button and next steps",
    "Basic mobile review",
    "3 practical improvement suggestions",
  ];

  const paidFeatures = [
    "How easy your website is to use",
    "Navigation and page content",
    "Visual design and consistency",
    "Mobile experience",
    "Actionable recommendations",
  ];

  return (
    <section
      id="packages"
      className="bg-[#f7f7f7] px-6 md:px-20 py-[100px]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            style={{ color: ACCENT }}
            className="font-semibold text-[18px] mb-3"
          >
            Audit Packages
          </p>

          <h2 className="font-bold text-[40px] md:text-[48px] leading-[1.1] tracking-[-0.96px] text-[#1e1e1e] capitalize">
            Choose the Right Review for Your Website.
          </h2>

          <p className="text-[#5b5b5b] text-[18px] leading-[1.5] mt-5">
            Start with a free homepage review or get a more detailed
            look at your entire website.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          {/* Free Package */}
          <div
            id="free-review"
            className="bg-white border border-[#ddd] rounded-[16px] p-8 md:p-10 flex flex-col"
          >
            <p className="text-[#5b5b5b] font-semibold text-[16px]">
              Free
            </p>

            <h3 className="font-bold text-[28px] text-[#1e1e1e] mt-3">
              Homepage Quick Review
            </h3>

            <p className="font-bold text-[40px] text-[#1e1e1e] mt-4">
              $0
            </p>

            <p className="text-[#5b5b5b] text-[17px] leading-[1.5] mt-3">
              A focused review of your homepage, delivered through
              a short Loom video.
            </p>

            <div className="h-px bg-[#e5e5e5] my-8" />

            <div className="flex flex-col gap-5 mb-10">
              {freeFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="text-[#5b5b5b] shrink-0 mt-1"
                  />
                  <p className="text-[#5b5b5b] text-[16px] leading-[1.5]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* Free package delivery */}
            <div className="border-t border-[#e5e5e5] pt-5 mb-8">
              <p className="text-[#1e1e1e] font-semibold text-[16px]">
                Your delivery includes:
              </p>
              <p className="text-[#5b5b5b] text-[16px] mt-3">
                Loom video (5–8 min)
              </p>
            </div>

            <a
              href="mailto:hello@maheux.me?subject=Free%20Homepage%20Review"
              className="mt-auto flex items-center justify-center gap-2 bg-[#1e1e1e] text-white rounded-full px-6 py-4 font-medium text-[17px] hover:bg-[#303030] transition-colors"
            >
              Request a Free Review <ArrowUpRight size={20} />
            </a>
          </div>

          {/* Paid Package */}
          <div className="bg-[#303030] border border-[#303030] rounded-[16px] p-8 md:p-10 flex flex-col relative">
            <span
              style={{ backgroundColor: ACCENT }}
              className="absolute top-0 right-8 -translate-y-1/2 rounded-full px-5 py-2 text-[#1e1e1e] text-[13px] font-bold"
            >
              IN-DEPTH REVIEW
            </span>

            <p className="text-[#d0d0d0] font-semibold text-[16px]">
              In-depth
            </p>

            <h3 className="font-bold text-[28px] text-white mt-3">
              Complete Website Audit
            </h3>

            <p className="font-bold text-[40px] text-white mt-4">
              $49
              <span className="text-[16px] font-medium text-[#d0d0d0]">
                {" "}/ starting price
              </span>
            </p>

            <p className="text-[#e2e2e2] text-[17px] leading-[1.5] mt-3">
              A detailed review of up to 5 key pages, with
              personalized recommendations.
            </p>

            <div className="h-px bg-[#555] my-8" />

            <div className="flex flex-col gap-5 mb-10">
              {paidFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check
                    size={20}
                    style={{ color: ACCENT }}
                    className="shrink-0 mt-1"
                  />
                  <p className="text-[#e2e2e2] text-[16px] leading-[1.5]">
                    {feature}
                  </p>
                </div>
              ))}

              {/* Paid package delivery */}
              <div className="border-t border-[#555] pt-5 mt-2">
                <p className="text-white font-semibold text-[16px]">
                  Your delivery includes:
                </p>
                <p className="text-[#e2e2e2] text-[16px] mt-3">
                  Personalized Loom video + PDF report
                </p>
              </div>
            </div>

            <a
              href="mailto:hello@maheux.me?subject=Complete%20Website%20Audit%20Enquiry"
              className="mt-auto flex items-center justify-center gap-2 bg-white text-[#1e1e1e] rounded-full px-6 py-4 font-medium text-[17px] hover:bg-[#f2f2f2] transition-colors"
            >
              Get a Website Audit <ArrowUpRight size={20} />
            </a>
          </div>

        </div>

        <p className="text-center text-[#777] text-[15px] mt-8">
          The paid audit starts at $49. Final pricing is confirmed
          based on your website and requirements.
        </p>
      </div>
    </section>
  );
}

export default function WebsiteAuditPage() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Navbar />
      <Hero />
      <HowItHelps />
      <AuditPackages />
      <Reviews />
      <BehindTheScreens />
      <FooterCTA />
    </div>
  );
}
