
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  Globe,
  AtSign,
  Menu,
  X,
} from "lucide-react";
import imgFrame231 from "@/imports/Home/5e7bee56cd8bef0071b553d9d4ee3873c9cf4f9c.png";

const ACCENT = "#FFA500";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#f2f2f2]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 h-20 flex items-center justify-between">
        <a href="/" className="font-bold leading-none text-[24px]">
          <span className="text-[#5b5b5b]">mahe</span>
          <span style={{ color: ACCENT }}>ux.</span>
        </a>

        <nav className="hidden md:flex items-center gap-5 text-[#5b5b5b] font-medium text-[18px]">
          <a href="/#what-i-do" className="hover:text-[#1e1e1e] transition-colors">What I Do</a>
          <a href="/website-audit" className="hover:text-[#1e1e1e] transition-colors">Website Audits</a>
          <a href="/#about" className="hover:text-[#1e1e1e] transition-colors">About Me</a>
          <a href="/#testimonials" className="hover:text-[#1e1e1e] transition-colors">Testimonials</a>
        </nav>

        <a href="mailto:hello@maheux.me" className="hidden md:flex items-center gap-2 bg-[#1e1e1e] text-white rounded-full px-8 py-3 font-medium text-[16px] hover:bg-[#303030] transition-colors">
          Contact Me <ArrowUpRight size={18} />
        </a>

        <button
          className="md:hidden p-2 text-[#1e1e1e]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#f2f2f2] px-6 py-6 flex flex-col gap-5">
          <a href="/#what-i-do" onClick={() => setOpen(false)} className="text-[#5b5b5b] font-medium text-[18px]">What I Do</a>
          <a href="/website-audit" onClick={() => setOpen(false)} className="text-[#5b5b5b] font-medium text-[18px]">Website Audits</a>
          <a href="/#about" onClick={() => setOpen(false)} className="text-[#5b5b5b] font-medium text-[18px]">About Me</a>
          <a href="/#testimonials" onClick={() => setOpen(false)} className="text-[#5b5b5b] font-medium text-[18px]">Testimonials</a>
          <a href="mailto:hello@maheux.me" className="flex items-center gap-2 bg-[#1e1e1e] text-white rounded-full px-8 py-3 font-medium self-start">
            Contact Me <ArrowUpRight size={18} />
          </a>
        </div>
      )}
    </header>
  );
}

export function Reviews() {
  return (
    <section id="testimonials" className="bg-[#f2f2f2] flex justify-center px-6 md:px-20 py-[100px]">
      <div className="bg-white rounded-[20px] px-8 md:px-16 py-12 max-w-3xl w-full flex flex-col gap-6">
        <div className="w-12 h-12 shrink-0 flex items-center justify-center">
          <svg width="39" height="29" viewBox="0 0 39 28.5" fill="none">
            <path
              d="M0 28.5V17.625C0 12.5063 1.3875 8.4375 4.1625 5.4188C6.9375 2.4 10.725 0.5625 15.525 0L17.55 3.675C14.925 4.2375 12.825 5.4 11.25 7.1625C9.675 8.925 8.8125 11.1 8.6625 13.6875H15.525V28.5H0ZM21.45 28.5V17.625C21.45 12.5063 22.8375 8.4375 25.6125 5.4188C28.3875 2.4 32.175 0.5625 36.975 0L39 3.675C36.375 4.2375 34.275 5.4 32.7 7.1625C31.125 8.925 30.2625 11.1 30.1125 13.6875H36.975V28.5H21.45Z"
              fill={ACCENT}
            />
          </svg>
        </div>

        <p className="text-[#5b5b5b] text-[18px] font-medium leading-[1.5] tracking-[0.09px]">
          Maheshika has some great skills in{" "}
          <span style={{ color: ACCENT }}>web design</span>
          . She built our company's website from the ground up after some simple requirements that we sent to her about our goals for the website. She leveraged her very advanced knowledge of Wordpress to deliver a very good website for us. I strongly recommend Maheshika for any web or graphics work that you may have.
        </p>

        <div className="flex flex-col gap-1">
          <p className="font-bold text-[18px] text-[#1e1e1e]">Terence Joubert</p>
          <p className="text-[#5b5b5b] text-[16px] font-medium">CEO, Pond Consulting</p>
        </div>
      </div>
    </section>
  );
}

export function BehindTheScreens() {
  return (
    <section id="about" className="bg-white px-6 md:px-20 py-[100px]">
      <div className="max-w-[1280px] mx-auto">
        <div className="bg-[#303030] rounded-[20px] flex flex-col lg:flex-row gap-12 items-center px-8 md:px-16 py-12">
          <div className="lg:w-[628px] shrink-0 flex flex-col gap-12 justify-end">
            <div className="flex flex-col gap-3">
              <p style={{ color: ACCENT }} className="font-semibold text-[18px] tracking-[0.09px]">
                Behind The Screens
              </p>
              <h2 className="font-bold text-[40px] md:text-[48px] leading-[1.1] tracking-[-0.96px] text-white capitalize">
                I'm Maheshika. I like making digital things make sense.
              </h2>
            </div>
            <p className="text-[#e2e2e2] text-[18px] leading-[1.5] tracking-[0.09px]">
              I'm a UI/UX and web designer who enjoys turning ideas, requirements, and problems into clear digital experiences. I care about both sides of design: how something feels and how well it works.
            </p>
          </div>

          <div className="flex-1 w-full min-w-0">
            <div className="rounded-[20px] overflow-hidden w-full h-[300px] md:h-[487px]">
              <img
                src={imgFrame231}
                alt="Maheshika"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterCTA() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-[#303030] flex flex-col items-center gap-12 text-center px-6 md:px-20 py-[100px]">
      <div className="max-w-[1280px] w-full mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-8 w-full">
          <a href="/" className="font-bold text-[32px] leading-none">
            <span className="text-[#F2F2F2]">mahe</span>
            <span style={{ color: ACCENT }}>ux.</span>
          </a>

          <div className="flex flex-col gap-4 items-center">
            <h2 className="font-bold text-[40px] md:text-[48px] leading-[1.1] tracking-[-0.96px] text-white capitalize max-w-2xl">
              Have a problem worth solving?
            </h2>
            <p className="text-[18px] leading-[1.5] max-w-xl text-[#e2e2e2]">
              Whether you're starting with an idea, redesigning an existing product, or building a new website, I'd love to hear what you're working on.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <a href="https://cal.com/maheshikabandara/15min" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#fdfdfd] text-[#1e1e1e] rounded-full px-8 py-4 font-medium text-[20px] hover:bg-white transition-colors">
              Let's Work Together <ArrowUpRight size={22} />
            </a>

            <div className="flex gap-6">
              <a href="https://wa.me/94707170906" target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]" aria-label="WhatsApp">
                <MessageCircle size={24} strokeWidth={1.5} />
              </a>
              <a href="https://dribbble.com/maheshikabandara" target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]" aria-label="Dribbble">
                <Globe size={24} strokeWidth={1.5} />
              </a>
              <a href="mailto:hello@maheux.me" className="text-[#F2F2F2]" aria-label="Email">
                <AtSign size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-[#F2F2F2] text-[16px] font-medium">
        <span>Based in Sri Lanka</span>
        {time && <span>Local Time &nbsp; {time}</span>}
      </div>
    </section>
  );
}
