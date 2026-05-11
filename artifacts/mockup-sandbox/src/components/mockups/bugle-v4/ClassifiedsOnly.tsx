import React, { useState } from 'react';
import './_group.css';

type Category = 'ALL' | 'SEEKING' | 'FOR SALE' | 'LOST & FOUND' | 'HELP WANTED' | 'PERSONALS';

interface Ad {
  id: string;
  category: Category;
  headline: string;
  content: string;
  reply: string;
}

const ADS: Ad[] = [
  { id: '#BUGLE-0001', category: 'SEEKING', headline: 'Fellow explorer of multiple universes.', content: 'Spider-Man fan. Reply with credentials.', reply: "REPLY from M.J.: I've seen enough universes for one lifetime, but I'm listening. — M.W." },
  { id: '#BUGLE-0002', category: 'SEEKING', headline: 'Gamer for co-op sessions.', content: 'Must not rage quit. Rift Runner experience preferred.', reply: "REPLY from n00b_slayer: I never rage quit. I just tactically disconnect. Send inv." },
  { id: '#BUGLE-0003', category: 'SEEKING', headline: 'Travel companion.', content: 'Passport required. No motion sickness.', reply: "REPLY from Tony: Have suit, will travel. Better be first class." },
  { id: '#BUGLE-0004', category: 'FOR SALE', headline: 'Hours of my time, sold to photography.', content: 'No returns.', reply: "REPLY from Peter: Tell me about it. J.J.J. still wants pictures." },
  { id: '#BUGLE-0005', category: 'FOR SALE', headline: 'Sketches of questionable quality.', content: 'Available on request.', reply: "REPLY from ArtCritic99: Questionable is my middle name. Let's see them." },
  { id: '#BUGLE-0006', category: 'LOST & FOUND', headline: 'Lost: Several evenings to One Piece.', content: 'Still ongoing.', reply: "REPLY from PirateKing: You haven't even reached the good part yet." },
  { id: '#BUGLE-0007', category: 'LOST & FOUND', headline: 'Lost: Sleep.', content: 'Last seen during a God of War marathon.', reply: "REPLY from Boy: Sleep is for the weak. We have gods to hunt." },
  { id: '#BUGLE-0008', category: 'HELP WANTED', headline: 'Seeking brave souls for Rift Runner simulation.', content: 'Must be able to jump.', reply: "REPLY from Jumper: I've been training my whole life for this." },
  { id: '#BUGLE-0009', category: 'PERSONALS', headline: 'Graphic designer seeks projects', content: 'Involving bold typography and vibrant color.', reply: "REPLY from J.J.J.: I WANT PICTURES OF SPIDER-MAN, NOT TYPOGRAPHY!" },
  { id: '#BUGLE-0010', category: 'PERSONALS', headline: 'Fan of Iron Man looking for someone', content: 'Who appreciates good engineering.', reply: "REPLY from StarkInd: Submit your resume to HR. We're hiring." },
  { id: '#BUGLE-0011', category: 'SEEKING', headline: 'Naruto marathon partner.', content: 'Must not spoil Shippuden.', reply: "REPLY from NinjaWay: Believe it! I'm in." },
  { id: '#BUGLE-0012', category: 'PERSONALS', headline: 'GOT fan, post-season-8.', content: 'Still processing. Emotional support appreciated.', reply: "REPLY from Jon: I don't want it." },
];

const CATEGORIES: Category[] = ['ALL', 'SEEKING', 'FOR SALE', 'LOST & FOUND', 'HELP WANTED', 'PERSONALS'];

const BADGE_COLORS: Record<string, string> = {
  'SEEKING': 'bg-blue-100 text-blue-800 border-blue-300',
  'FOR SALE': 'bg-green-100 text-green-800 border-green-300',
  'LOST & FOUND': 'bg-orange-100 text-orange-800 border-orange-300',
  'HELP WANTED': 'bg-red-100 text-red-800 border-red-300',
  'PERSONALS': 'bg-purple-100 text-purple-800 border-purple-300',
};

export function ClassifiedsOnly() {
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  const [activeReply, setActiveReply] = useState<Ad | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const filteredAds = activeCategory === 'ALL' 
    ? ADS 
    : ADS.filter(ad => ad.category === activeCategory);

  const handleCloseReply = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveReply(null);
      setIsClosing(false);
    }, 300);
  };

  const handleOpenReply = (ad: Ad) => {
    if (activeReply) {
      setIsClosing(true);
      setTimeout(() => {
        setIsClosing(false);
        setActiveReply(ad);
      }, 300);
    } else {
      setActiveReply(ad);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] font-playfair text-black selection:bg-black selection:text-white pb-12 overflow-x-hidden">
      {/* Header */}
      <header className="border-b-2 border-black py-2 px-4 sticky top-0 bg-[#F5F2EC] z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <h1 className="text-sm font-bold tracking-widest uppercase">The Daily Bugle — Classifieds Section D</h1>
          <div className="text-xs font-semibold">Vol. CXCIV, No. 42</div>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="border-b border-gray-300 bg-[#F5F2EC]/90 backdrop-blur-sm sticky top-[37px] z-10">
        <div className="max-w-6xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6 py-2 min-w-max">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold tracking-wider uppercase transition-colors px-1 py-1 border-b-2 ${
                  activeCategory === cat ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredAds.map((ad, idx) => (
            <div 
              key={`${ad.id}-${idx}`} 
              className="break-inside-avoid bg-white border border-[#999] p-3 shadow-sm hover:shadow-md transition-shadow relative group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${BADGE_COLORS[ad.category]}`}>
                  {ad.category}
                </span>
                <span className="text-[10px] text-gray-400 font-mono tracking-tighter">
                  {ad.id}
                </span>
              </div>
              
              <h3 className="text-sm font-bold leading-tight mb-1">
                {ad.headline}
              </h3>
              
              <p className="text-xs text-gray-700 leading-snug mb-3 line-clamp-3">
                {ad.content}
              </p>
              
              <div className="text-right border-t border-dashed border-gray-200 pt-2 mt-auto">
                <button 
                  onClick={() => handleOpenReply(ad)}
                  className="text-[10px] font-bold uppercase tracking-widest hover:underline hover:text-blue-600 transition-colors"
                >
                  Reply ↗
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Reply Drawer Overlay */}
      {activeReply && (
        <div 
          className="fixed inset-0 bg-black/10 backdrop-blur-[1px] z-40 transition-opacity"
          onClick={handleCloseReply}
        />
      )}

      {/* Reply Drawer */}
      {activeReply && (
        <div 
          className={`fixed top-0 right-0 h-full w-[320px] max-w-[85vw] z-50 p-4 sm:p-8 flex items-center justify-center ${
            isClosing ? 'animate-slide-out-right' : 'animate-slide-in-right'
          }`}
        >
          <div className="reply-paper w-full p-6 relative rotate-[-2deg] border border-[#d4cfc1]">
            <button 
              onClick={handleCloseReply}
              className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/5 text-gray-500 hover:text-black transition-colors"
            >
              ✕
            </button>
            
            <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-4 font-sans border-b border-gray-300 pb-2">
              RE: {activeReply.id}
            </div>
            
            <div className="text-sm sm:text-base italic leading-relaxed text-gray-800">
              "{activeReply.reply}"
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200 border-dashed text-right">
              <button 
                onClick={handleCloseReply}
                className="text-[10px] font-bold tracking-widest uppercase hover:underline"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}