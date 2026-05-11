import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import { Download, Mail, Phone, MapPin, ArrowRight, ExternalLink } from 'lucide-react';

export default function UBCStoryScroll() {
  return (
    <FlowArt aria-label="UBC Builder Showcase">
      {/* 01 - HERO */}
      <FlowSection aria-label="Building Legacies" style={{ backgroundColor: '#0a0a0a', color: '#fff' }}>
        <div className="flex justify-between items-start w-full">
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">01 — Welcome</p>
          <div className="flex gap-4">
            <span className="text-[10px] opacity-40 hover:opacity-100 transition-opacity cursor-pointer">IG</span>
            <span className="text-[10px] opacity-40 hover:opacity-100 transition-opacity cursor-pointer">LI</span>
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/10" />
        <div className="relative">
          <h1 className="text-[clamp(3.5rem,10vw,12rem)] font-bold leading-[0.85] uppercase tracking-tighter">
            Building<br />
            Legacies<br />
            Since 2014
          </h1>
          <div className="absolute right-0 bottom-0 max-w-[300px] hidden lg:block">
             <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop" 
              alt="Architecture" 
              className="rounded-lg grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
          </div>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/10" />
        <div className="mt-auto flex flex-col md:flex-row justify-between items-end gap-8">
          <p className="max-w-[50ch] text-[clamp(1rem,2vw,1.5rem)] font-normal leading-relaxed opacity-80">
            Crafting timeless architectural masterpieces across Mangalore. We don't just build structures; we create enduring environments.
          </p>
          <button className="flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-zinc-200 transition-colors">
            <Download className="w-4 h-4" />
            Download Brochure
          </button>
        </div>
      </FlowSection>

      {/* 02 - STUDIO */}
      <FlowSection aria-label="Our Studio" style={{ backgroundColor: '#1a1a1a', color: '#fff' }}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">02 — The Studio</p>
        <hr className="my-[2vw] border-none border-t border-white/10" />
        <div>
          <h2 className="text-[clamp(3.5rem,10vw,12rem)] font-bold leading-[0.85] uppercase tracking-tighter">
            Architectural<br />
            Integrity
          </h2>
        </div>
        <hr className="my-[2vw] border-none border-t border-white/10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[4vw]">
          <p className="text-[clamp(1rem,1.8vw,1.4rem)] font-normal leading-relaxed opacity-70">
            Commitment to quality and structural integrity is at the heart of everything we do. Our meticulous approach ensures every detail reflects our dedication to excellence.
          </p>
          <div className="relative aspect-video overflow-hidden rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" 
              alt="Office Studio" 
              className="object-cover w-full h-full grayscale"
            />
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-[4vw]">
          <div className="flex-1 min-w-[200px]">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-zinc-500">Vision</p>
            <p className="text-lg">Crafting experiences through modern functionality and timeless elegance.</p>
          </div>
          <div className="flex-1 min-w-[200px]">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-zinc-500">Legacy</p>
            <p className="text-lg">10+ Years of excellence and 20+ landmark projects completed.</p>
          </div>
        </div>
      </FlowSection>

      {/* 03 - ONGOING */}
      <FlowSection aria-label="Ongoing Developments" style={{ backgroundColor: '#f4f4f5', color: '#000' }}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">03 — Ongoing</p>
        <hr className="my-[2vw] border-none border-t border-black/10" />
        <h2 className="text-[clamp(3.5rem,10vw,12rem)] font-bold leading-[0.85] uppercase tracking-tighter">
          Future<br />
          Landmarks
        </h2>
        <hr className="my-[2vw] border-none border-t border-black/10" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "EVELYN JOHN'S", loc: "BEJAI NEW ROAD", progress: "40%", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" },
            { title: "SERENE", loc: "BOLAR, MANGALORE", progress: "25%", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop" },
            { title: "KANKANADY TOWER", loc: "KANKANADY", progress: "10%", img: "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?q=80&w=1000&auto=format&fit=crop" }
          ].map((proj, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-sm">
                <img src={proj.img} alt={proj.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
                <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-xs font-bold">{proj.progress}</div>
              </div>
              <h4 className="font-bold text-xl mb-1">{proj.title}</h4>
              <p className="text-sm opacity-50 uppercase tracking-widest">{proj.loc}</p>
            </div>
          ))}
        </div>
      </FlowSection>

      {/* 04 - COMPLETED */}
      <FlowSection aria-label="Completed Works" style={{ backgroundColor: '#000', color: '#fff' }}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">04 — Completed</p>
        <hr className="my-[2vw] border-none border-t border-white/10" />
        <div className="flex flex-col lg:flex-row gap-[4vw] items-center">
          <h2 className="text-[clamp(3.5rem,8vw,10rem)] font-bold leading-[0.85] uppercase tracking-tighter flex-1">
            Works of<br />
            Excellence
          </h2>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="relative aspect-square">
              <img src="https://images.unsplash.com/photo-1493397665643-30235513d399?q=80&w=1000&auto=format&fit=crop" alt="Lotus Park" className="w-full h-full object-cover grayscale opacity-60" />
              <div className="absolute bottom-4 left-4">
                <p className="text-xs font-bold text-white/50">2020</p>
                <p className="text-sm font-bold">UBC LOTUS PARK</p>
              </div>
            </div>
            <div className="relative aspect-square">
              <img src="https://images.unsplash.com/photo-1449156001533-cb39c85244f6?q=80&w=1000&auto=format&fit=crop" alt="Square" className="w-full h-full object-cover grayscale opacity-60" />
              <div className="absolute bottom-4 left-4">
                <p className="text-xs font-bold text-white/50">2018</p>
                <p className="text-sm font-bold">UBC SQUARE</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-auto pt-8 border-t border-white/10 flex justify-between items-center">
          <p className="text-sm opacity-40 uppercase tracking-widest">More than 20+ architectural masterpieces</p>
          <button className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Projects <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </FlowSection>

      {/* 05 - CONTACT */}
      <FlowSection aria-label="Join Us" style={{ backgroundColor: '#fff', color: '#000' }}>
        <div className="flex justify-between items-start">
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">05 — Connect</p>
          <img src="https://ubcbuilder.com/logo.png" alt="UBC Logo" className="h-8 grayscale brightness-0 invert" />
        </div>
        <hr className="my-[2vw] border-none border-t border-black/10" />
        <h2 className="text-[clamp(3.5rem,10vw,12rem)] font-bold leading-[0.85] uppercase tracking-tighter">
          Let's Build<br />
          The Future.
        </h2>
        <hr className="my-[2vw] border-none border-t border-black/10" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-8">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-40">Inquiries</h4>
            <a href="mailto:info@ubcbuilder.com" className="text-2xl font-medium hover:underline block mb-2">info@ubcbuilder.com</a>
            <p className="text-xl">0824 411 2755</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-40">Office</h4>
            <p className="text-lg leading-relaxed">
              3rd floor, Solapur - Mangalore Hwy,<br />
              Kankanady, Mangalore,<br />
              Karnataka 575004
            </p>
          </div>
          <div className="flex flex-col justify-between">
             <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-40">Follow</h4>
                <div className="flex gap-6">
                  <span className="font-bold border-b-2 border-black cursor-pointer">INSTAGRAM</span>
                  <span className="font-bold border-b-2 border-black cursor-pointer">LINKEDIN</span>
                </div>
             </div>
             <p className="text-[10px] opacity-30 mt-12 uppercase tracking-widest">
               © 2026 UBC Builder. All Rights Reserved.
             </p>
          </div>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
