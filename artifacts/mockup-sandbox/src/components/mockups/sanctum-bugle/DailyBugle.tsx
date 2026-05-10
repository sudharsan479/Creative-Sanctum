import React from "react";
import "./_group.css";

export function DailyBugle() {
  return (
    <div className="bugle-container w-full relative pb-20">
      {/* Red Banner */}
      <div className="bg-[#B91C1C] text-white text-center py-1 text-xs font-bold tracking-widest uppercase font-sans z-40 relative">
        Since 1962 — New York's Finest News Source
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-30 pt-6">
        {/* Header Section */}
        <header className="text-center mb-6">
          <div className="flex justify-between items-end border-b-2 border-black pb-2 mb-2">
            <div className="text-sm font-bold uppercase">Vol. CCXLVIII, No. 54</div>
            <div className="text-sm font-bold uppercase">New York, {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
            <div className="text-sm font-bold uppercase">Late City Edition</div>
          </div>
          
          <h1 className="masthead mt-4 mb-2">The Daily Bugle</h1>
          
          <div className="newspaper-divider" />
        </header>

        {/* Fold Line */}
        <div className="fold-line" />

        {/* Giant Headline */}
        <div className="mb-8 border-b-4 border-black pb-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase leading-tight mb-4">
            Designer By Day,<br />Multiverse Explorer By Night
          </h2>
          <h3 className="text-xl md:text-3xl italic text-gray-800">
            Exclusive Look Inside "The Sanctum" Reveals Extraordinary Secret Life
          </h3>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          
          {/* Left Column - 3 cols */}
          <div className="md:col-span-3 space-y-8">
            <article>
              <h4 className="text-2xl font-bold uppercase leading-none mb-2 border-b border-black pb-2">The Hobbies Report</h4>
              <p className="text-xs font-bold uppercase mb-3 text-gray-600">By Peter Parker, Staff Correspondent</p>
              
              <div className="photo-box">
                <div className="photo-inner h-32">
                  <div className="w-16 h-16 border-4 border-black rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-black rounded-full"></div>
                  </div>
                </div>
                <div className="photo-caption">Local lensman spotted capturing the city.</div>
              </div>
              
              <p className="dropcap text-lg leading-relaxed text-justify mb-4">
                Sources close to the designer report a suspicious amount of time spent holding a camera. Our investigations reveal a deep passion for <strong>Photography</strong>, capturing both the mundane and the extraordinary across the city.
              </p>
              <p className="text-lg leading-relaxed text-justify">
                But that's not all. Eyewitnesses claim to have seen the subject engaging in intensive <strong>Gaming</strong> sessions, embarking on epic <strong>Travels</strong> to unknown locales, and aggressively <strong>Sketching</strong> figures in local coffee shops. Is this the behavior of a normal citizen, or something more?
              </p>
            </article>

            <div className="border-t-2 border-black pt-4">
              <h4 className="text-xl font-bold uppercase mb-2">City Sights</h4>
              <p className="text-md italic leading-tight text-justify">
                "The sketches are uncanny," says one barista. "It's almost like they can see into other dimensions."
              </p>
            </div>
          </div>

          {/* Center Content - 6 cols */}
          <div className="md:col-span-6 space-y-8 border-x-0 md:border-x border-gray-300 md:px-6">
            <article>
              <h4 className="text-4xl font-black uppercase leading-none mb-3 text-center">Cinematic Obsessions Uncovered</h4>
              <div className="text-center text-sm font-bold uppercase mb-4 text-gray-600 border-y border-gray-300 py-1">Arts & Entertainment • Special Report</div>
              
              <div className="photo-box mb-6">
                <div className="photo-inner h-64 bg-[#111]">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '10px 10px' }}></div>
                  <div className="text-white text-6xl font-black transform -rotate-12">THWIP!</div>
                </div>
                <div className="photo-caption">Fig 1. Artist's rendition of the subject's favorite web-slinger.</div>
              </div>

              <div className="columns-1 md:columns-2 gap-6 text-lg leading-relaxed text-justify">
                <p className="dropcap mb-4">
                  We've intercepted a list of classified entertainment preferences from The Sanctum. Leading the charge is the masked menace himself, <strong>Spider-Man</strong>. Coincidence? I think not! Following closely behind is the billionaire playboy <strong>Iron Man</strong>.
                </p>
                <p className="mb-4">
                  The subject's tastes span across the globe, showing a suspicious affinity for Eastern animation, notably <strong>Naruto</strong> and <strong>One Piece</strong>. What secrets are they trying to learn from these ninja and pirate chronicles?
                </p>
                <p className="mb-4">
                  Further troubling is the obsession with <strong>Game of Thrones</strong> and the brutal mythology of <strong>God of War</strong>. We must ask ourselves: what is this designer preparing for?
                </p>
              </div>
            </article>

            <div className="border-4 border-black p-4 mt-8">
              <h5 className="text-2xl font-black uppercase text-center mb-2">Editorial: A Menace or a Masterpiece?</h5>
              <p className="text-justify text-lg italic">
                This newspaper has always stood for truth. And the truth is, this designer's portfolio is dangerously good. The clean lines, the bold choices—it's almost criminal. We demand to know who gave them the right to be this talented!
              </p>
            </div>
          </div>

          {/* Right Column - 3 cols */}
          <div className="md:col-span-3 space-y-8">
            <div className="classifieds bg-white">
              <h4 className="text-2xl font-black uppercase text-center mb-4 border-b-4 border-black pb-2 bg-black text-white py-1">Classifieds</h4>
              
              <div className="classified-item">
                <h5 className="font-bold text-xl uppercase mb-1">Help Wanted</h5>
                <p className="text-sm leading-snug">
                  <strong>RIFT RUNNER</strong> — Seeking brave multiverse explorers. Must be able to jump over obstacles and avoid interdimensional hazards. High scores rewarded. Inquire at The Sanctum.
                </p>
                <button className="mt-3 w-full border-2 border-black py-2 font-bold uppercase hover:bg-black hover:text-white transition-colors">
                  Play Now
                </button>
              </div>

              <div className="classified-item">
                <h5 className="font-bold text-xl uppercase mb-1">Lost & Found</h5>
                <p className="text-sm leading-snug">
                  Found: One web-shooter. Slightly used. Contact J. Jonah Jameson immediately.
                </p>
              </div>

              <div className="classified-item">
                <h5 className="font-bold text-xl uppercase mb-1">Services</h5>
                <p className="text-sm leading-snug">
                  <strong>Web Design & UX</strong> — Turning your terrible ideas into usable interfaces since 2018. Fast turnaround. No villains, please.
                </p>
              </div>
            </div>

            <article className="border-t-2 border-black pt-4">
              <h4 className="text-xl font-bold uppercase mb-2">Weather Report</h4>
              <p className="text-sm leading-snug">
                Cloudy with a 100% chance of creative breakthroughs. Highs in the upper 80s. Watch out for falling debris in Midtown.
              </p>
            </article>

            <div className="photo-box">
              <div className="photo-inner h-40">
                <div className="w-full h-full flex flex-col items-center justify-center border-[8px] border-double border-gray-400">
                  <div className="text-4xl font-black tracking-widest text-gray-400">AD</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t-4 border-black pt-4 text-center pb-8">
          <p className="font-bold uppercase text-sm">© {new Date().getFullYear()} The Daily Bugle. All rights reserved.</p>
          <p className="italic text-xs mt-1 text-gray-600">This is a parody design for portfolio purposes.</p>
        </footer>

      </div>
    </div>
  );
}
