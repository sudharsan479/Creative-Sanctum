import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, ChevronDown, ChevronUp } from 'lucide-react';
import "./_group.css";

type Letter = {
  id: string;
  author: string;
  location?: string;
  subject: string;
  content: string;
  isEditorsPick?: boolean;
  isMemo?: boolean;
};

const LETTERS: Letter[] = [
  {
    id: "l1",
    author: "M. Watson",
    location: "Queens",
    subject: "RE: The Photographer Among Us",
    content: "I am writing to defend the seemingly disparate interests of our local creative, Sudharsan. Photography, gaming, and travel are not separate hobbies; they are facets of the same lens! He captures the world through a camera, explores digital realms with a controller, and travels to bridge the two. To dismiss this as mere 'frivolity' is to misunderstand the modern artist entirely."
  },
  {
    id: "l2",
    author: "J.J. Jameson",
    location: "Editor Emeritus",
    subject: "MENACE! Spider-Man Sympathizer Found in Our Midst",
    isEditorsPick: true,
    content: "I couldn't believe my eyes when I read last week's profile. This so-called 'graphic designer' lists SPIDER-MAN and IRON MAN as favorite inspirations?! One is a masked vigilante who brings nothing but chaos to our streets, and the other is a billionaire egomaniac in a tin suit! This paper used to stand for TRUTH, not superhero propaganda! We need pictures of the TRUTH, not web-slinging hooligans! Wake up, readers!"
  },
  {
    id: "l3",
    author: "T. Stark",
    location: "Malibu CA",
    subject: "Cultural Appreciation or Hidden Agenda?",
    content: "Look, I get it. The kid likes Naruto and One Piece. Who doesn't appreciate a good underdog story about a loud-mouthed ninja or a rubber pirate? But let's be real here: the sheer volume of episodes is a red flag. Is he actually working, or just marathon-watching anime while his rendering software is running? I mean, I'm all for multitasking (J.A.R.V.I.S. does most of my heavy lifting anyway), but someone needs to check his screen time."
  },
  {
    id: "l4",
    author: "A Reader Who Prefers to Remain Anonymous",
    location: "",
    subject: "The Violence of His Entertainment Choices",
    content: "To the Editor: I am deeply concerned by the media diet of the subject featured in your recent spread. Game of Thrones? God of War? These are tales of unfathomable violence, betrayal, and patricide. What kind of design work is being fueled by such grim, bloody narratives? I fear for the color palettes we might expect from his upcoming projects. Expect a lot of crimson red and ash gray, mark my words."
  },
  {
    id: "l5",
    author: "Classified Ad Department",
    subject: "GAME ALERT: Seeking Multiverse Testers. See enclosed simulation.",
    isMemo: true,
    content: "INTERNAL MEMO: DO NOT PUBLISH.\n\nWe have received intercepted data regarding a 'Rift Runner' simulation. The subject appears to have constructed a digital training ground masking as a mini-game. All available personnel are requested to test this application immediately. Be warned: temporal anomalies may occur during play. Proceed with caution."
  }
];

export function OpinionPage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [votes, setVotes] = useState<Record<string, { up: number, down: number }>>(
    LETTERS.reduce((acc, letter) => {
      acc[letter.id] = { up: Math.floor(Math.random() * 50) + 10, down: Math.floor(Math.random() * 10) };
      return acc;
    }, {} as Record<string, { up: number, down: number }>)
  );

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleVote = (id: string, type: 'up' | 'down') => {
    setVotes(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [type]: prev[id][type] + 1
      }
    }));
  };

  return (
    <div className="bugle-v2-wrapper min-h-screen w-full flex justify-center py-12 px-4 md:px-8">
      <div className="max-w-3xl w-full flex flex-col gap-10">
        
        {/* Masthead */}
        <header className="text-center border-b-[3px] border-double border-[#111] pb-6 mb-4">
          <h1 className="font-serif text-5xl md:text-6xl font-black uppercase tracking-tight mb-3">
            The Daily Bugle
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px bg-[#111] flex-1 max-w-[100px]" />
            <h2 className="font-serif text-xl md:text-2xl font-bold tracking-widest uppercase">
              Opinion & Letters
            </h2>
            <div className="h-px bg-[#111] flex-1 max-w-[100px]" />
          </div>
          <p className="mt-4 text-sm font-mono uppercase tracking-widest text-[#555]">
            The Voice of New York's Finest Readers — Unfiltered, Unverified, Unpaid
          </p>
        </header>

        {/* Letters Stack */}
        <div className="flex flex-col gap-8">
          {LETTERS.map((letter) => {
            const isExpanded = expanded[letter.id];
            
            if (letter.isMemo) {
              return (
                <div key={letter.id} className="memo-card p-6 md:p-8 flex flex-col font-mono">
                  <div className="flex justify-between items-start mb-4 border-b border-[#885522]/30 pb-4">
                    <div>
                      <div className="font-bold text-[#553311]">FROM: {letter.author}</div>
                      <div className="text-sm mt-1 text-[#664422]">SUBJECT: {letter.subject}</div>
                    </div>
                  </div>
                  <div className="text-[#332211] leading-relaxed whitespace-pre-line">
                    {letter.content}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button className="bg-[#111] text-[#D4B896] px-4 py-2 text-sm font-bold uppercase hover:bg-[#333] transition-colors">
                      [ ACCESS TERMINAL ]
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div key={letter.id} className="letter-card p-6 md:p-8">
                {letter.isEditorsPick && (
                  <div className="editors-pick">EDITOR'S PICK</div>
                )}
                <div className="stamp">RECEIVED</div>
                
                <div className="flex flex-col gap-2 mb-6 pr-20 border-b border-[#ddd] pb-4">
                  <div className="font-mono text-xs text-[#666] uppercase">
                    From: <span className="font-bold text-[#111]">{letter.author}</span> {letter.location && `• ${letter.location}`}
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold leading-tight mt-1">
                    {letter.subject}
                  </h3>
                </div>

                <div className={`font-serif text-lg leading-relaxed text-[#333] italic ${!isExpanded && 'line-clamp-2'}`}>
                  {letter.content}
                </div>

                {!isExpanded && (
                  <button 
                    onClick={() => toggleExpand(letter.id)}
                    className="mt-4 text-sm font-bold uppercase tracking-widest text-[#C5221F] hover:text-[#901715] flex items-center gap-1 transition-colors"
                  >
                    Read Full Letter <ChevronDown size={16} />
                  </button>
                )}

                {isExpanded && (
                  <div className="mt-8 pt-6 border-t border-[#eee] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <button 
                      onClick={() => toggleExpand(letter.id)}
                      className="text-sm font-bold uppercase tracking-widest text-[#555] hover:text-[#111] flex items-center gap-1 transition-colors"
                    >
                      Collapse Letter <ChevronUp size={16} />
                    </button>
                    
                    <div className="flex items-center gap-4 bg-[#F5F0EB] px-4 py-2 rounded-full border border-[#ddd]">
                      <button 
                        onClick={() => handleVote(letter.id, 'up')}
                        className="flex items-center gap-2 text-sm font-bold text-[#444] hover:text-[#111] transition-colors"
                      >
                        <ThumbsUp size={16} /> {votes[letter.id].up} Agree
                      </button>
                      <div className="w-px h-4 bg-[#ccc]" />
                      <button 
                        onClick={() => handleVote(letter.id, 'down')}
                        className="flex items-center gap-2 text-sm font-bold text-[#444] hover:text-[#C5221F] transition-colors"
                      >
                        <ThumbsDown size={16} /> {votes[letter.id].down} Disagree
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
