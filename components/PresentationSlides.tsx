import React from 'react';
import { User, Bot, ShieldCheck, FileKey, Server, ArrowRight, GitMerge, Database, Globe, Cpu, AlertTriangle, Key, FileCheck, BookOpen, Router, GraduationCap, Briefcase, Workflow, Layers, Code, Scale, Activity, Rocket, Zap, Lock, Eye, CheckCircle } from 'lucide-react';
import { LatencyChart, AnchorChart } from './Charts';

// --- Layout Component ---
// Design Philosophy: "Clean Swiss" - High contrast, strong typography, ample whitespace.
// OPTIMIZATION: Reduced padding and border widths to prevent footer clipping.
const SlideLayout = ({ 
  title, 
  subtitle, 
  children, 
  footer,
  section 
}: { 
  title: string; 
  subtitle?: string; 
  children?: React.ReactNode; 
  footer?: string;
  section?: string;
}) => (
  <div className="w-full h-full flex flex-col p-8 bg-white text-slate-900 relative overflow-hidden border-[8px] border-slate-50 shadow-inner box-border">
    {/* Abstract Geometric Accent */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

    <header className="mb-4 relative z-10 flex justify-between items-end border-b border-slate-200 pb-4 flex-shrink-0">
      <div className="max-w-5xl">
        {section && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-1 bg-blue-600"></div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">{section}</p>
          </div>
        )}
        <h1 className="text-4xl font-bold text-slate-900 font-serif leading-tight tracking-tight">{title}</h1>
        {subtitle && <h2 className="text-lg text-slate-500 font-light mt-1 tracking-wide">{subtitle}</h2>}
      </div>
      <div className="opacity-10 text-slate-900">
        <ShieldCheck size={48} strokeWidth={1} />
      </div>
    </header>

    <main className="flex-grow relative z-10 flex flex-col justify-center overflow-hidden">
      {children}
    </main>

    <footer className="mt-auto pt-4 border-t border-slate-100 flex justify-between text-[10px] text-slate-400 uppercase tracking-widest font-medium flex-shrink-0">
      <span>{footer || "Interoperable Architecture for Digital Identity Delegation"}</span>
      <span>David Ricardo Saavedra Martinez</span>
    </footer>
  </div>
);

// --- 1. Title ---
export const Slide01_Title = () => (
  <div className="w-full h-full flex flex-col justify-center items-center bg-slate-900 text-white p-12 text-center relative overflow-hidden">
    {/* Ambient Background */}
    <div className="absolute inset-0">
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-blue-900/20 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-900/20 rounded-full blur-[150px]"></div>
    </div>

    <div className="relative z-10 w-full max-w-6xl flex flex-col h-full justify-between py-8">
      
      <div className="flex-grow flex flex-col justify-center items-center">
        <div className="mb-8 p-6 border border-slate-700 rounded-3xl bg-slate-800/30 backdrop-blur-sm shadow-2xl ring-1 ring-white/10">
          <ShieldCheck size={64} className="text-blue-400" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-[1.1] font-serif tracking-tight text-white">
          Interoperable Architecture for<br/>
          Digital Identity Delegation<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">for AI Agents</span>
        </h1>
        
        <div className="h-1 w-24 bg-slate-700 rounded-full mb-6"></div>

        <p className="text-xl text-slate-300 font-light tracking-wide">
          with Blockchain Integration
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 text-left border-t border-slate-800 pt-8">
        <div>
          <p className="text-xs text-blue-400 uppercase tracking-widest mb-1 font-bold">Researcher</p>
          <p className="text-lg font-semibold text-slate-100">David Ricardo Saavedra Martinez</p>
          <p className="text-slate-400 text-xs mt-1">Master in Systems Engineering and Computing</p>
        </div>
        <div className="text-center border-x border-slate-800">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-1 font-bold">Focus Area</p>
          <p className="text-lg font-semibold text-slate-100">Digital Identity & Cryptography</p>
          <p className="text-slate-400 text-xs mt-1">OIDC • SSI • Zero Knowledge</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-emerald-400 uppercase tracking-widest mb-1 font-bold">Institution</p>
          <p className="text-lg font-semibold text-slate-100">Universidad de los Andes</p>
          <p className="text-slate-400 text-xs mt-1">Colombia</p>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. Researcher Background ---
export const Slide02_Background = () => (
  <SlideLayout title="The Context" subtitle="Bridging Law, Engineering, and Global Perspectives" section="Introduction">
    <div className="grid grid-cols-2 gap-12 h-full items-center">
      <div className="space-y-8">
        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-700 group-hover:bg-blue-100 transition-colors"><Briefcase size={28} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Professional Driver</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Born from real-world friction in <span className="font-semibold text-blue-700">KYC</span> and <span className="font-semibold text-blue-700">AML</span> compliance. Addressing the gap between rigid regulations and fluid technical realities.
            </p>
          </div>
        </div>
        
        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-purple-50 rounded-xl text-purple-700 group-hover:bg-purple-100 transition-colors"><GraduationCap size={28} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Academic Journey</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Research conducted at <strong>Universidad de los Andes</strong> (Colombia) and expanded via exchange at <strong>Wuhan University</strong> (China).
            </p>
          </div>
        </div>

        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 group-hover:bg-emerald-100 transition-colors"><Scale size={28} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Interdisciplinary Lens</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Combining <strong>Law and Engineering</strong> to translate legal concepts like "Power of Attorney" into rigorous code.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl flex flex-col justify-center items-center text-center relative overflow-hidden text-white h-80">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <Globe size={56} className="text-blue-400 mb-4" strokeWidth={1} />
        <blockquote className="text-lg font-serif italic leading-loose">
          "Digital identity is not a universal problem, but a contextual reflection of how different societies balance innovation, control, and trust."
        </blockquote>
        <div className="mt-6 flex gap-4 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
          <span>East</span>
          <span className="text-slate-600">•</span>
          <span>West</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 3. The Hook ---
export const Slide03_Hook = () => (
  <SlideLayout title="The Agent Gap" subtitle="We are building autonomous agents on manual infrastructure" section="The Problem">
    <div className="grid grid-cols-12 gap-8 h-full items-center">
      <div className="col-span-5 space-y-6">
        <p className="text-2xl font-serif text-slate-800 leading-tight">
          Imagine an AI assistant negotiating a mortgage for you.
        </p>
        <div className="p-5 border-l-4 border-red-500 bg-red-50 rounded-r-xl">
          <h3 className="text-red-800 font-bold uppercase tracking-wide text-xs mb-2">Critical Failure</h3>
          <p className="text-lg text-red-900 italic font-serif">
            "How does the bank know this bot is actually <span className="underline decoration-red-400 decoration-2 underline-offset-4">authorized</span> by you?"
          </p>
        </div>
        <p className="text-slate-600 text-base leading-relaxed">
          Today, we hand over <strong>API Keys</strong> or <strong>Session Cookies</strong>. This is "God Mode" access—total, opaque, and hard to revoke.
        </p>
      </div>

      <div className="col-span-7 relative h-80 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center p-6 shadow-inner">
        {/* Visualization */}
        <div className="flex items-center justify-between w-full max-w-md relative">
          
          <div className="flex flex-col items-center z-10 group">
            <div className="w-20 h-20 bg-white border-4 border-slate-800 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <User size={40} className="text-slate-800" />
            </div>
            <span className="mt-3 font-bold text-slate-900 tracking-tight text-sm">Principal</span>
          </div>

          {/* Broken Link */}
          <div className="flex-1 relative mx-4 h-20 flex flex-col items-center justify-center">
             <div className="w-full border-t-4 border-dashed border-red-300 absolute top-1/2"></div>
             <div className="z-20 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold border border-red-200 flex items-center gap-2 shadow-sm">
               <AlertTriangle size={14} /> 
               <span>MISSING LINK</span>
             </div>
          </div>

          <div className="flex flex-col items-center z-10 group">
            <div className="w-20 h-20 bg-slate-800 border-4 border-slate-800 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <Bot size={40} className="text-white" />
            </div>
            <span className="mt-3 font-bold text-slate-900 tracking-tight text-sm">AI Agent</span>
          </div>
        </div>
        
        <div className="mt-8 text-slate-400 text-xs font-mono flex items-center gap-2">
          <Code size={14} />
          <span>Error: 403 Forbidden (Invalid Delegation)</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 4. State of the Art (Fed) ---
export const Slide04_StateArt_Fed = () => (
  <SlideLayout title="Silo 1: Federated Identity" subtitle="The Web 2.0 Standard (OAuth 2.0 & OIDC)" section="State of the Art">
    <div className="grid grid-cols-2 gap-12 h-full items-center">
      <div className="bg-blue-600 text-white p-10 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden shadow-2xl">
        <Globe className="absolute -right-12 -bottom-12 text-blue-500 opacity-50 w-72 h-72" strokeWidth={0.5} />
        <h3 className="text-2xl font-bold mb-6 relative z-10">Centralized & Federated</h3>
        <ul className="space-y-5 relative z-10 text-lg font-medium">
          <li className="flex items-center gap-4">
            <div className="bg-blue-500 p-2 rounded-full"><Server size={18} /></div>
            <span>Anchored in Identity Providers</span>
          </li>
          <li className="flex items-center gap-4">
            <div className="bg-blue-500 p-2 rounded-full"><CheckCircle size={18} /></div>
            <span>Excellent UX (SSO)</span>
          </li>
          <li className="flex items-center gap-4">
            <div className="bg-blue-500 p-2 rounded-full"><Lock size={18} /></div>
            <span>Mature Infrastructure (JWT)</span>
          </li>
        </ul>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-8 border-red-500">
          <h4 className="text-lg font-bold text-red-700 mb-2">The Flaw: Implicit Delegation</h4>
          <p className="text-slate-600 text-base leading-relaxed">
            Access tokens are "Bearer Tokens". If an agent holds the token, it <em>is</em> the user. There is no cryptographic distinction between "User acting" and "Agent acting for User".
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-8 border-orange-500">
          <h4 className="text-lg font-bold text-orange-700 mb-2">The Risk: Fragility</h4>
          <p className="text-slate-600 text-base leading-relaxed">
            Trust is entirely dependent on the Provider. If the IdP bans the user, the autonomous agent is instantly paralyzed.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 5. State of the Art (SSI) ---
export const Slide05_StateArt_SSI = () => (
  <SlideLayout title="Silo 2: Decentralized Identity" subtitle="Self-Sovereign Identity (SSI) & Blockchain" section="State of the Art">
    <div className="grid grid-cols-2 gap-12 h-full items-center">
      <div className="space-y-6 order-2">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-8 border-red-500">
          <h4 className="text-lg font-bold text-red-700 mb-2">The Flaw: The Wallet Trap</h4>
          <p className="text-slate-600 text-base leading-relaxed">
            SSI assumes a <strong>Human-in-the-Loop</strong> approving every interaction via a mobile wallet. It was not architected for high-frequency, autonomous machine-to-machine flows.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-8 border-orange-500">
          <h4 className="text-lg font-bold text-orange-700 mb-2">The Risk: Fragmentation</h4>
          <p className="text-slate-600 text-base leading-relaxed">
            Incompatible standards (Indy vs Ethereum vs DID Web) create deep silos that prevent agents from moving freely across digital ecosystems.
          </p>
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-10 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden shadow-2xl order-1">
        <Key className="absolute -right-12 -bottom-12 text-indigo-800 opacity-50 w-72 h-72" strokeWidth={0.5} />
        <h3 className="text-2xl font-bold mb-6 relative z-10">Decentralized (SSI)</h3>
        <ul className="space-y-5 relative z-10 text-lg font-medium">
          <li className="flex items-center gap-4">
            <div className="bg-indigo-800 p-2 rounded-full"><User size={18} /></div>
            <span>User Controls Identifiers (DIDs)</span>
          </li>
          <li className="flex items-center gap-4">
            <div className="bg-indigo-800 p-2 rounded-full"><FileCheck size={18} /></div>
            <span>Cryptographic Credentials (VCs)</span>
          </li>
          <li className="flex items-center gap-4">
            <div className="bg-indigo-800 p-2 rounded-full"><Database size={18} /></div>
            <span>Censorship Resistance</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 6. Problem Statement ---
export const Slide06_Problem = () => (
  <SlideLayout title="The Core Problem" subtitle="A missing semantic layer" section="Thesis">
    <div className="flex flex-col items-center justify-center h-full text-center max-w-5xl mx-auto">
      <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-snug mb-12">
        "How can we engineer a <span className="text-blue-600">verifiable</span>, <span className="text-purple-600">interoperable</span>, and <span className="text-emerald-600">auditable</span> architecture that supports secure delegation across heterogeneous environments?"
      </h3>
      
      <div className="grid grid-cols-3 gap-6 w-full">
        <div className="p-6 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-4 flex justify-center"><Globe size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Fragmented</h4>
          <p className="text-slate-500 text-sm">Web2 and Web3 do not speak the same language.</p>
        </div>
        <div className="p-6 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-4 flex justify-center"><Bot size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Human-Centric</h4>
          <p className="text-slate-500 text-sm">Protocols assume manual human approval.</p>
        </div>
        <div className="p-6 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-4 flex justify-center"><Scale size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Unaccountable</h4>
          <p className="text-slate-500 text-sm">No distinct audit trail for <em>who authorized whom</em>.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 7. Solution Overview ---
export const Slide07_Solution_Overview = () => (
  <SlideLayout title="The Proposed Framework" subtitle="A holistic architecture for agentic trust" section="Solution">
    <div className="grid grid-cols-2 gap-12 h-full items-center">
      <div>
        <p className="text-xl text-slate-800 font-light leading-relaxed mb-8">
          A unifying architecture capable of operating across diverse technological environments, accommodating both <strong className="text-blue-600">human actors</strong> and <strong className="text-purple-600">autonomous agents</strong> as first-class participants.
        </p>
        <div className="space-y-5">
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-3xl font-bold text-slate-200">01</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A New Theoretical Model</span>
              <span className="text-slate-500 text-sm">The Delegation Tetrahedron</span>
            </div>
          </div>
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-3xl font-bold text-slate-200">02</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A New Authorization Artifact</span>
              <span className="text-slate-500 text-sm">The Delegation Grant (DG)</span>
            </div>
          </div>
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="text-3xl font-bold text-slate-200">03</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A Unifying Logic Layer</span>
              <span className="text-slate-500 text-sm">Canonical Verification Context (CVC)</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-[80px] opacity-50"></div>
        <div className="w-72 h-72 bg-white rounded-full border-[16px] border-slate-50 shadow-2xl flex items-center justify-center relative z-10">
          <ShieldCheck size={80} className="text-slate-800" strokeWidth={1} />
          
          {/* Satellites */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-5 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Interoperable</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-5 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Verifiable</div>
          <div className="absolute left-0 top-1/2 -translate-x-5 -translate-y-1/2 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Auditable</div>
          <div className="absolute right-0 top-1/2 translate-x-5 -translate-y-1/2 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Delegable</div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 8. Tetrahedron ---
export const Slide08_Tetrahedron = () => (
  <SlideLayout title="The Delegation Tetrahedron" subtitle="Expanding the Trust Triangle" section="Conceptual Model">
    <div className="grid grid-cols-5 gap-8 h-full items-center">
      {/* Diagram Column - Height Constrained */}
      <div className="col-span-3 relative h-full flex items-center justify-center">
        <div className="relative w-full h-full max-h-[320px] max-w-sm mx-auto">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{overflow: 'visible'}} viewBox="0 0 384 400" preserveAspectRatio="xMidYMid meet">
            <path d="M 192 60 L 60 340 L 324 340 Z" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="6,6" />
            <line x1="192" y1="60" x2="192" y2="190" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          </svg>

          {/* Nodes - Positioned relative to the constrained container */}
          <div className="absolute top-[5%] left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
            <div className="w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center border border-slate-200">
              <User className="text-slate-700" size={28} />
            </div>
            <span className="font-bold mt-2 text-xs text-slate-900 uppercase">Principal</span>
          </div>

          <div className="absolute bottom-[5%] left-[10%] -translate-x-1/2 flex flex-col items-center z-10">
            <div className="w-12 h-12 bg-white shadow-md rounded-lg flex items-center justify-center border border-slate-200 text-slate-400">
              <FileKey size={24} />
            </div>
            <span className="text-[10px] font-bold mt-2 text-slate-400 uppercase">Issuer</span>
          </div>

          <div className="absolute bottom-[5%] right-[10%] translate-x-1/2 flex flex-col items-center z-10">
            <div className="w-12 h-12 bg-white shadow-md rounded-lg flex items-center justify-center border border-slate-200 text-slate-400">
              <ShieldCheck size={24} />
            </div>
            <span className="text-[10px] font-bold mt-2 text-slate-400 uppercase">Verifier</span>
          </div>

          {/* The Delegate Node */}
          <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-600 shadow-lg rounded-lg flex items-center justify-center border-4 border-white">
              <Bot className="text-white" size={32} />
            </div>
            <div className="mt-2 bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">
              The Delegate
            </div>
          </div>
        </div>
      </div>

      {/* Text Column - Spacing Optimized */}
      <div className="col-span-2 flex flex-col justify-center h-full space-y-6">
        <div className="border-l-4 border-blue-600 pl-6 py-1">
          <h3 className="text-lg font-bold text-slate-900 mb-2">Structural Expansion</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            The traditional "Trust Triangle" describes <span className="italic">Identity</span>. We introduce a fourth node to describe <span className="font-bold text-blue-600">Agency</span>.
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="flex gap-3 items-start">
            <div className="text-lg font-bold text-slate-300 leading-none mt-0.5">01</div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Explicit Authority</h4>
              <p className="text-xs text-slate-500 mt-1">Delegation is not an attribute; it is a signed relationship.</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-lg font-bold text-slate-300 leading-none mt-0.5">02</div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Active Agency</h4>
              <p className="text-xs text-slate-500 mt-1">The Delegate acts <em>for</em> the Principal but signs <em>as</em> itself.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 9. DG Concept ---
export const Slide09_DG_Concept = () => (
  <SlideLayout title="Innovation 1: Delegation Grant" subtitle="Ontological separation of Identity and Authority" section="Core Innovation">
    <div className="flex gap-12 h-full items-center">
      <div className="w-1/2">
        <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100 text-amber-900 shadow-sm">
          <div className="flex items-center gap-4 font-bold mb-4 text-xl">
            <BookOpen size={28} className="text-amber-600" />
            <span>The "Power of Attorney" Model</span>
          </div>
          <p className="leading-relaxed text-base font-serif text-amber-800/80">
            In law, a lawyer does not "become" their client. They possess a signed document (PoA) that grants them specific rights to act on the client's behalf. 
            <br/><br/>
            The <strong>Delegation Grant</strong> is the digital, cryptographic equivalent of this document.
          </p>
        </div>
      </div>
      <div className="w-1/2 space-y-6">
        <h3 className="text-2xl font-bold text-slate-900">Key Differentiators</h3>
        <ul className="space-y-5">
          <li className="flex items-start gap-5">
            <div className="bg-slate-100 p-3 rounded-xl text-slate-700"><FileKey size={20}/></div>
            <div>
              <span className="font-bold text-lg text-slate-800 block mb-1">Identity vs. Rights</span>
              <span className="text-slate-500 text-base">Credentials state <strong>facts</strong> ("Over 18"). DGs state <strong>rights</strong> ("Can sign contract").</span>
            </div>
          </li>
          <li className="flex items-start gap-5">
            <div className="bg-slate-100 p-3 rounded-xl text-slate-700"><ArrowRight size={20}/></div>
            <div>
              <span className="font-bold text-lg text-slate-800 block mb-1">Portability</span>
              <span className="text-slate-500 text-base">The DG is an artifact held by the agent, verifiable by any third party that trusts the Principal.</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 10. DG Structure ---
export const Slide10_DG_Structure = () => (
  <SlideLayout title="Structure of Authority" subtitle="The JSON Data Model Schema" section="Core Innovation">
    <div className="flex h-full items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-800">
        <div className="bg-slate-800/50 px-5 py-3 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-xs text-slate-400 font-mono tracking-wide">delegation_grant_schema.json</span>
        </div>
        
        <div className="p-8 overflow-y-auto font-mono text-sm text-slate-300 leading-relaxed">
          <div>{"{"}</div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"dg_id"</span>: <span className="text-emerald-400">"urn:uuid:..."</span>,</div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"issuer"</span>: <span className="text-blue-400">"did:web:principal"</span>, <span className="text-slate-600 text-xs ml-4">// Delegator</span></div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"subject"</span>: <span className="text-blue-400">"did:key:agent_007"</span>, <span className="text-slate-600 text-xs ml-4">// Delegate</span></div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"delegate_type"</span>: <span className="text-blue-400">"autonomous_agent"</span>,</div>
          
          <div className="pl-6 mt-3"><span className="text-purple-400">"scope"</span>: {"{"}</div>
          <div className="pl-12 text-amber-500 text-xs border-l-2 border-amber-500/30 ml-8 pl-3 mb-1 mt-1">Bounded Authority Definition</div>
          <div className="pl-12"><span className="text-purple-300">"actions"</span>: [<span className="text-emerald-300">"sign_doc"</span>, <span className="text-emerald-300">"transfer_funds"</span>],</div>
          <div className="pl-6">{"},"}</div>

          <div className="pl-6 mt-3"><span className="text-purple-400">"constraints"</span>: {"{"}</div>
          <div className="pl-12 text-amber-500 text-xs border-l-2 border-amber-500/30 ml-8 pl-3 mb-1 mt-1">Safety Limits</div>
          <div className="pl-12"><span className="text-purple-300">"max_delegation_depth"</span>: 2,</div>
          <div className="pl-12"><span className="text-purple-300">"exp"</span>: <span className="text-emerald-300">"2025-12-31T23:59:00Z"</span></div>
          <div className="pl-6">{"},"}</div>

          <div className="pl-6 mt-3"><span className="text-purple-400">"proof"</span>: <span className="text-slate-500">{"{ ... }"}</span></div>
          <div>{"}"}</div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 11. Monotonic Reduction ---
// OPTIMIZATION: Reduced margins and padding to prevent footer cutoff shown in screenshot.
export const Slide11_Monotonicity = () => (
  <SlideLayout title="The Invariant: Monotonic Reduction" subtitle="The mathematical guarantee of security" section="Theoretical Core">
    <div className="flex flex-col h-full justify-center items-center">
      <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm max-w-4xl w-full text-center mb-8">
        <div className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4 tracking-tight">
          Scope(DG<sub>i+1</sub>) ⊆ Scope(DG<sub>i</sub>)
        </div>
        <p className="text-xl text-slate-600 italic font-light">
          "An agent cannot delegate more authority than it possesses."
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-5xl items-center">
        <div className="flex flex-col items-center">
          <div className="w-40 h-40 rounded-full border-8 border-blue-500 bg-blue-50 flex items-center justify-center text-center p-4 relative z-30 shadow-xl">
            <div><p className="font-bold text-xl text-blue-900">DG 1</p><p className="text-xs text-slate-500 mt-2 font-medium">"All Accounts"</p></div>
          </div>
          <div className="mt-4 text-slate-300"><ArrowRight className="rotate-90" size={28} /></div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full border-8 border-purple-500 bg-purple-50 flex items-center justify-center text-center p-4 relative z-20 mt-4 shadow-lg opacity-90">
            <div><p className="font-bold text-lg text-purple-900">DG 2</p><p className="text-[10px] text-slate-500 mt-2 font-medium">"Checking Only"</p></div>
          </div>
          <div className="mt-4 text-slate-300"><ArrowRight className="rotate-90" size={28} /></div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full border-8 border-emerald-500 bg-emerald-50 flex items-center justify-center text-center p-4 relative z-10 mt-8 shadow-md opacity-80">
            <div><p className="font-bold text-base text-emerald-900">DG 3</p><p className="text-[10px] text-slate-500 mt-2 font-medium">"Read Balance"</p></div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 12. CVC Concept ---
export const Slide12_CVC_Concept = () => (
  <SlideLayout title="Innovation 2: CVC" subtitle="The Rosetta Stone of Digital Identity" section="Core Innovation">
    <div className="flex gap-16 h-full items-center">
      <div className="w-1/2 space-y-6">
        <h3 className="text-3xl font-serif font-bold text-slate-900">The Problem of Babel</h3>
        <p className="text-slate-600 text-lg leading-relaxed">
          Without normalization, Verifiers must write custom code for every protocol (N*M problem).
        </p>
        <div className="space-y-3 pl-5 border-l-4 border-slate-200 font-mono text-slate-500 text-sm">
          <p>if (OIDC) check 'sub'...</p>
          <p>if (DID) resolve Document...</p>
          <p>if (AnonCreds) check Schema...</p>
        </div>
        <p className="text-slate-900 text-base font-bold pt-2">
          This prevents scaling.
        </p>
      </div>
      
      <div className="w-1/2 flex flex-col items-center justify-center">
        <div className="p-10 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center w-72 h-72 relative ring-8 ring-slate-100">
          <div className="text-center">
            <GitMerge size={64} className="mx-auto mb-4 text-blue-400" strokeWidth={1.5} />
            <h4 className="text-2xl font-bold">CVC</h4>
            <p className="text-xs text-slate-400 mt-2 tracking-widest uppercase">Unified State</p>
          </div>
          {/* Satellites */}
          <div className="absolute -top-4 bg-white text-slate-900 px-4 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200">JWT</div>
          <div className="absolute -bottom-4 bg-white text-slate-900 px-4 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200">BBS+</div>
          <div className="absolute -left-4 bg-white text-slate-900 px-4 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200">SD-JWT</div>
          <div className="absolute -right-4 bg-white text-slate-900 px-4 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200">VC-LD</div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 13. CVC Structure ---
export const Slide13_CVC_Structure = () => (
  <SlideLayout title="Inside the CVC" subtitle="A normalized verification state" section="Core Innovation">
    <div className="grid grid-cols-12 gap-6 h-full items-center">
      {/* Inputs */}
      <div className="col-span-3 space-y-4">
        <div className="p-5 bg-white rounded-xl border-l-8 border-blue-500 shadow-md">
          <strong className="text-slate-900 block mb-1 text-sm">Input A</strong>
          <span className="text-slate-500 font-mono text-xs">OIDC4VP</span>
        </div>
        <div className="p-5 bg-white rounded-xl border-l-8 border-purple-500 shadow-md">
          <strong className="text-slate-900 block mb-1 text-sm">Input B</strong>
          <span className="text-slate-500 font-mono text-xs">SSI (VC-LD)</span>
        </div>
      </div>

      <div className="col-span-2 flex justify-center text-slate-300">
        <ArrowRight size={48} strokeWidth={1} />
      </div>

      {/* The CVC Engine */}
      <div className="col-span-7">
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-2xl border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 bg-blue-600 text-[10px] font-bold uppercase rounded-bl-2xl tracking-widest">Internal Object</div>
          <h3 className="font-mono text-lg text-blue-400 mb-4">Canonical Verification Context</h3>
          <ul className="space-y-3 font-mono text-sm">
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">I_issuer:</span> <span className="text-emerald-400">Resolved Identity</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">I_subject:</span> <span className="text-emerald-400">Resolved Identity</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">Credential:</span> <span className="text-amber-400">Normalized Claims</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400">Chain_Δ:</span> <span className="text-purple-400">[DG1, DG2...]</span>
            </li>
            <li className="flex justify-between pb-2">
              <span className="text-slate-400">Status_S:</span> <span className="text-blue-400">Revocation State</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 14. TG Concept ---
export const Slide14_TG_Concept = () => (
  <SlideLayout title="Innovation 3: Trust Gateway" subtitle="The Semantic Router" section="Core Innovation">
    <div className="flex flex-col h-full items-center justify-center text-center">
      
      <div className="w-full max-w-4xl mb-12">
        <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex flex-col items-center gap-5">
          <div className="bg-white p-5 rounded-full text-blue-600 shadow-lg">
            <Router size={48} strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900 mb-3">Origins: Layer 7 Routing</h4>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Just as a Network Router directs traffic based on packet headers without reading the body, the <strong>Trust Gateway</strong> routes identity data based on <strong>semantic profiles</strong>.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="p-6 bg-white shadow-lg rounded-2xl border-t-4 border-slate-300">
          <h4 className="text-lg font-bold text-slate-800">1. Detect</h4>
          <p className="text-slate-500 mt-2 text-sm">Is it a JWT? Is it JSON-LD? Is it OIDC4VP?</p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-2xl border-t-4 border-slate-500">
          <h4 className="text-lg font-bold text-slate-800">2. Route</h4>
          <p className="text-slate-500 mt-2 text-sm">Send to specific Protocol Adapter.</p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-2xl border-t-4 border-slate-700">
          <h4 className="text-lg font-bold text-slate-800">3. Normalize</h4>
          <p className="text-slate-500 mt-2 text-sm">Output a clean CVC for the engine.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 15. TG Routing ---
export const Slide15_TG_Routing = () => (
  <SlideLayout title="Dynamic Routing Logic" subtitle="How the Gateway handles heterogeneity" section="Core Innovation">
    <div className="flex h-full items-center justify-center">
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-2xl p-8 shadow-2xl overflow-hidden border border-slate-800">
        <div className="font-mono text-sm text-slate-300 space-y-5 leading-relaxed">
          <p className="text-slate-500"># Semantic Routing Algorithm</p>
          <p><span className="text-purple-400">function</span> <span className="text-blue-400">routeRequest</span>(input) {"{"}</p>
          <div className="pl-6 border-l-2 border-slate-700 ml-2">
            <p className="text-slate-500 mb-1">// Heuristic 1: Web Federation</p>
            <p><span className="text-purple-400">if</span> (input.has(<span className="text-emerald-400">"vp_token"</span>))</p>
            <p className="pl-6 mb-3"><span className="text-purple-400">return</span> <span className="text-amber-400">OIDC_Adapter</span>.normalize(input);</p>
            
            <p className="text-slate-500 mb-1">// Heuristic 2: Decentralized SSI</p>
            <p><span className="text-purple-400">else if</span> (input.proof.type == <span className="text-emerald-400">"BbsBlsSignature2020"</span>)</p>
            <p className="pl-6 mb-3"><span className="text-purple-400">return</span> <span className="text-amber-400">SSI_Adapter</span>.normalize(input);</p>
            
            <p className="text-slate-500 mb-1">// Heuristic 3: Delegation Token</p>
            <p><span className="text-purple-400">else if</span> (input.type == <span className="text-emerald-400">"sd-jwt"</span>)</p>
            <p className="pl-6"><span className="text-purple-400">return</span> <span className="text-amber-400">SDJWT_Adapter</span>.normalize(input);</p>
          </div>
          <p>{"}"}</p>
        </div>
        
        {/* Visual Polish */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-bl-full blur-3xl pointer-events-none"></div>
      </div>
    </div>
  </SlideLayout>
);

// --- 16. Architecture Layers ---
export const Slide16_Architecture = () => (
  <SlideLayout title="Layered Architecture" subtitle="Decoupling concerns for modularity" section="Proposed Framework">
    <div className="flex gap-12 h-full items-center">
      <div className="w-1/2 flex flex-col space-y-3">
        
        <div className="flex shadow-sm">
          <div className="w-16 bg-purple-600 text-white flex items-center justify-center font-bold rounded-l-lg text-xl">L3</div>
          <div className="flex-1 bg-purple-50 border border-purple-100 p-5 rounded-r-lg">
            <h4 className="font-bold text-purple-900 text-base">Trust Gateway</h4>
            <p className="text-xs text-purple-700 mt-1">Routing • Protocol Adapters • Normalization</p>
          </div>
        </div>

        <div className="flex transform scale-105 shadow-xl z-10">
          <div className="w-16 bg-blue-600 text-white flex items-center justify-center font-bold rounded-l-lg text-xl">L2</div>
          <div className="flex-1 bg-blue-50 border border-blue-100 p-5 rounded-r-lg">
            <h4 className="font-bold text-blue-900 text-base">Delegation & Policy Engine</h4>
            <p className="text-xs text-blue-700 mt-1">Chain Logic • Scope Validation • Revocation</p>
          </div>
        </div>

        <div className="flex shadow-sm">
          <div className="w-16 bg-emerald-600 text-white flex items-center justify-center font-bold rounded-l-lg text-xl">L1</div>
          <div className="flex-1 bg-emerald-50 border border-emerald-100 p-5 rounded-r-lg">
            <h4 className="font-bold text-emerald-900 text-base">Credential & Proof</h4>
            <p className="text-xs text-emerald-700 mt-1">Signature Verification (JWS, BBS+, EdDSA)</p>
          </div>
        </div>

        <div className="flex shadow-sm">
          <div className="w-16 bg-slate-600 text-white flex items-center justify-center font-bold rounded-l-lg text-xl">L0</div>
          <div className="flex-1 bg-slate-50 border border-slate-200 p-5 rounded-r-lg">
            <h4 className="font-bold text-slate-900 text-base">Trust Anchors</h4>
            <p className="text-xs text-slate-600 mt-1">DID Resolution • Key Management • Ledgers</p>
          </div>
        </div>

      </div>

      <div className="w-1/2 space-y-6">
        <h3 className="text-3xl font-serif font-bold text-slate-900">Why this matters?</h3>
        <p className="text-lg text-slate-600 leading-relaxed">
          Separating the transport layer from the verification logic allows us to:
        </p>
        <ul className="space-y-4">
          <li className="flex items-center gap-4">
            <div className="bg-slate-100 p-2 rounded-full"><Cpu size={18} /></div>
            <span className="text-base text-slate-800">Swap Cryptography without changing Policy.</span>
          </li>
          <li className="flex items-center gap-4">
            <div className="bg-slate-100 p-2 rounded-full"><Database size={18} /></div>
            <span className="text-base text-slate-800">Make Blockchain an optional "plug-in" (L0).</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 17. Dependencies ---
export const Slide17_Dependencies = () => (
  <SlideLayout title="Component Dependencies" subtitle="Flow of data and control" section="Proposed Framework">
    <div className="flex h-full items-center justify-center">
      <div className="relative w-full max-w-5xl h-full max-h-[450px] bg-slate-50/50 rounded-3xl border border-slate-100 p-6 flex items-center justify-center">
        
        {/* Central Engine */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white shadow-2xl border-4 border-blue-500 p-6 rounded-2xl z-20 w-64 text-center">
          <div className="mb-3 flex justify-center text-blue-600"><Cpu size={40} /></div>
          <h4 className="text-xl font-bold text-slate-900">Verification Engine</h4>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wide">L1 + L2 Logic</p>
        </div>

        {/* Gateway */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 bg-white shadow-lg border border-slate-200 p-4 rounded-2xl w-48 text-center">
          <div className="mb-2 flex justify-center text-purple-600"><Router size={28} /></div>
          <h4 className="font-bold text-slate-800 text-base">Trust Gateway</h4>
          <p className="text-xs text-slate-500 mt-1">L3 Input</p>
        </div>

        {/* Anchors */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white shadow-lg border border-slate-200 p-4 rounded-2xl w-48 text-center">
          <div className="mb-2 flex justify-center text-emerald-600"><Database size={28} /></div>
          <h4 className="font-bold text-slate-800 text-base">Trust Anchors</h4>
          <p className="text-xs text-slate-500 mt-1">L0 Resolution</p>
        </div>

        {/* Status */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white shadow-lg border border-slate-200 p-4 rounded-2xl w-48 text-center">
          <div className="mb-2 flex justify-center text-orange-600"><Activity size={28} /></div>
          <h4 className="font-bold text-slate-800 text-base">Status Service</h4>
          <p className="text-xs text-slate-500 mt-1">Revocation Check</p>
        </div>

        {/* VRO */}
        <div className="absolute top-1/2 right-10 -translate-y-1/2 bg-white shadow-lg border border-slate-200 p-4 rounded-2xl w-48 text-center">
          <div className="mb-2 flex justify-center text-slate-600"><FileCheck size={28} /></div>
          <h4 className="font-bold text-slate-800 text-base">VRO</h4>
          <p className="text-xs text-slate-500 mt-1">Final Output</p>
        </div>

        {/* Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Gateway to Engine */}
          <line x1="20%" y1="50%" x2="38%" y2="50%" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow)" />
          {/* Engine to VRO */}
          <line x1="62%" y1="50%" x2="80%" y2="50%" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow)" />
          {/* Engine to Status */}
          <line x1="50%" y1="38%" x2="50%" y2="22%" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow)" />
          {/* Engine to Anchors */}
          <line x1="50%" y1="62%" x2="50%" y2="78%" stroke="#cbd5e1" strokeWidth="3" markerEnd="url(#arrow)" />
          
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
            </marker>
          </defs>
        </svg>
      </div>
    </div>
  </SlideLayout>
);

// --- 18. Prototype ---
export const Slide18_Prototype = () => (
  <SlideLayout title="Implementation & Test" subtitle="Building the 'Hybrid Minimal Profile'" section="Methodology">
    <div className="grid grid-cols-2 gap-12 h-full items-center">
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3">The Tech Stack</h3>
        <ul className="space-y-5">
          <li className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-blue-600">Py</div>
            <div>
              <p className="font-bold text-slate-800 text-base">Python 3.x</p>
              <p className="text-xs text-slate-500">Core Logic & Deterministic Algorithms</p>
            </div>
          </li>
          <li className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-emerald-600">API</div>
            <div>
              <p className="font-bold text-slate-800 text-base">FastAPI</p>
              <p className="text-xs text-slate-500">Trust Gateway Endpoints</p>
            </div>
          </li>
          <li className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-slate-800">Key</div>
            <div>
              <p className="font-bold text-slate-800 text-base">Supported Primitives</p>
              <p className="text-xs text-slate-500">Ed25519 (Native) • BBS+ (Abstracted Interface)</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="space-y-6">
        <h3 className="text-3xl font-serif font-bold text-slate-900">Why "Hybrid Minimal"?</h3>
        <p className="text-lg text-slate-600 leading-relaxed">
          We didn't test <em>everything</em>. We tested the <strong>tension</strong> points to prove architecture viability.
        </p>
        <div className="space-y-3">
          <div className="p-4 border-l-4 border-purple-500 bg-purple-50/50 rounded-r-xl">
            <strong className="text-purple-900 block text-sm">VC-JWT (Web) vs VC-LD (SSI)</strong>
            <p className="text-xs text-purple-700 mt-1">Can they coexist in one verifier?</p>
          </div>
          <div className="p-4 border-l-4 border-blue-500 bg-blue-50/50 rounded-r-xl">
            <strong className="text-blue-900 block text-sm">Delegation Depth</strong>
            <p className="text-xs text-blue-700 mt-1">Does performance degrade linearly or exponentially?</p>
          </div>
          <div className="p-4 border-l-4 border-slate-500 bg-slate-100/50 rounded-r-xl">
            <strong className="text-slate-900 block text-sm">Optional Anchoring</strong>
            <p className="text-xs text-slate-700 mt-1">What is the real latency cost of blockchain integrity?</p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 19. Scenarios ---
export const Slide19_Scenarios = () => (
  <SlideLayout title="Test Scenarios" subtitle="From basic federation to adversarial chains" section="Methodology">
    <div className="grid grid-cols-5 gap-4 h-full pt-4">
      {/* S1 */}
      <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col hover:border-slate-300 transition-colors">
        <div className="text-3xl font-bold text-slate-200 mb-3">S1</div>
        <h4 className="font-bold text-slate-900 mb-2 text-base">Federated Web</h4>
        <p className="text-[10px] text-slate-500 flex-grow leading-relaxed">Standard OIDC4VP flow with VC-JWT.</p>
        <div className="mt-4 text-[8px] font-mono bg-slate-100 text-slate-500 p-1.5 rounded text-center uppercase tracking-widest">Baseline</div>
      </div>

      {/* S2 */}
      <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col hover:border-slate-300 transition-colors">
        <div className="text-3xl font-bold text-slate-200 mb-3">S2</div>
        <h4 className="font-bold text-slate-900 mb-2 text-base">SSI Native</h4>
        <p className="text-[10px] text-slate-500 flex-grow leading-relaxed">DID-based credentials (VC-LD) with StatusList2021.</p>
        <div className="mt-4 text-[8px] font-mono bg-slate-100 text-slate-500 p-1.5 rounded text-center uppercase tracking-widest">Format Check</div>
      </div>

      {/* S3 - Core */}
      <div className="p-6 bg-blue-600 rounded-xl shadow-xl flex flex-col transform scale-105 z-10">
        <div className="text-3xl font-bold text-blue-400 mb-3">S3</div>
        <h4 className="font-bold text-white mb-2 text-base">Hybrid Agent</h4>
        <p className="text-[10px] text-blue-100 flex-grow leading-relaxed">Human Principal → AI Agent. Cross-stack delegation.</p>
        <div className="mt-4 text-[8px] font-mono bg-blue-800 text-blue-200 p-1.5 rounded text-center uppercase tracking-widest font-bold">Core Thesis</div>
      </div>

      {/* S4 */}
      <div className="p-6 bg-white rounded-xl border-2 border-red-100 shadow-sm flex flex-col hover:border-red-300 transition-colors">
        <div className="text-3xl font-bold text-red-100 mb-3">S4</div>
        <h4 className="font-bold text-red-900 mb-2 text-base">Adversarial</h4>
        <p className="text-[10px] text-red-700 flex-grow leading-relaxed">Scope escalation, expired chains, signature tampering.</p>
        <div className="mt-4 text-[8px] font-mono bg-red-50 text-red-800 p-1.5 rounded text-center uppercase tracking-widest">Security</div>
      </div>

      {/* S5 */}
      <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col hover:border-slate-300 transition-colors">
        <div className="text-3xl font-bold text-slate-200 mb-3">S5</div>
        <h4 className="font-bold text-slate-900 mb-2 text-base">Anchored</h4>
        <p className="text-[10px] text-slate-500 flex-grow leading-relaxed">Delegation chains enforced via Blockchain immutability.</p>
        <div className="mt-4 text-[8px] font-mono bg-slate-100 text-slate-500 p-1.5 rounded text-center uppercase tracking-widest">Integrity</div>
      </div>
    </div>
  </SlideLayout>
);

// --- 20. Metrics (Perf) ---
export const Slide20_MetricsPerf = () => (
  <SlideLayout title="Empirical Results: Performance" subtitle="N=1,200 requests. Linear scalability confirmed." section="Validation">
    <div className="grid grid-cols-12 gap-12 h-full items-center">
      <div className="col-span-8 h-80 bg-white p-4 rounded-2xl border border-slate-100 shadow-lg">
        <LatencyChart />
      </div>

      <div className="col-span-4 space-y-6">
        <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
          <h3 className="text-4xl font-bold text-emerald-600 mb-1">~14ms</h3>
          <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Cost per Hop</p>
          <p className="text-xs text-emerald-700 mt-2 leading-relaxed">
            Verification time grows linearly with delegation depth. Predictable and scalable.
          </p>
        </div>

        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
          <h3 className="text-4xl font-bold text-slate-700 mb-1">2.68ms</h3>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Normalization Cost</p>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            The CVC overhead is constant and negligible, regardless of protocol complexity.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 21. Metrics (Anchor) ---
export const Slide21_MetricsAnchor = () => (
  <SlideLayout title="The Cost of Integrity" subtitle="To anchor or not to anchor?" section="Validation">
    <div className="grid grid-cols-12 gap-16 h-full items-center">
      <div className="col-span-5 space-y-8">
        <p className="text-xl font-serif text-slate-800 leading-relaxed">
          Blockchain integration provides <strong>tamper-evidence</strong> but comes at a latency cost. 
        </p>
        
        <div className="space-y-5">
          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-purple-800 uppercase tracking-wider">With Anchor</span>
              <span className="text-2xl font-bold text-purple-600">77.79ms</span>
            </div>
            <div className="w-full bg-purple-100 h-3 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full w-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Without Anchor</span>
              <span className="text-2xl font-bold text-slate-500">53.30ms</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <div className="bg-slate-400 h-full w-[68%]"></div>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500 italic">
          *Average end-to-end latency tested on local mock ledger.
        </p>
      </div>

      <div className="col-span-7 h-80 bg-white p-4 rounded-2xl border border-slate-100 shadow-lg">
        <AnchorChart />
      </div>
    </div>
  </SlideLayout>
);

// --- 22. Future Work (New) ---
export const Slide22_FutureWork = () => (
  <SlideLayout title="Future Work" subtitle="Roadmap for production readiness" section="Next Steps">
    <div className="grid grid-cols-3 gap-8 h-full pt-6">
      <div className="p-8 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-blue-300 transition-colors">
        <div className="mb-5 p-3 bg-white rounded-xl text-blue-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Database size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">Real Data Integration</h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          Validate the architecture with <strong>Live Profile Data</strong> and existing KYC credentials to prove robustness in noisy environments.
        </p>
      </div>

      <div className="p-8 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-purple-300 transition-colors">
        <div className="mb-5 p-3 bg-white rounded-xl text-purple-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Rocket size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">Mainnet Deployment</h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          Deploy delegation chain anchors to public ledgers (Ethereum/Polygon) to measure real-world <strong>Gas Costs</strong> and latency impact.
        </p>
      </div>

      <div className="p-8 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-emerald-300 transition-colors">
        <div className="mb-5 p-3 bg-white rounded-xl text-emerald-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Zap size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">Agent Services</h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          Develop an "Agent SDK" to allow AI providers (OpenAI, Anthropic) to natively sign <strong>Delegation Grants</strong> without friction.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- 23. Conclusion ---
export const Slide23_Conclusion = () => (
  <SlideLayout title="Conclusions" subtitle="Towards a verifiable agent economy" section="Summary">
    <div className="grid grid-cols-3 gap-8 h-full items-center">
      <div className="h-full bg-blue-50 p-8 rounded-2xl border border-blue-100 flex flex-col">
        <div className="mb-6 p-3 bg-blue-100 w-fit rounded-xl text-blue-700">
          <GitMerge size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">1. Unified Trust</h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          We proved that <strong>protocol independence</strong> is practical. The CVC abstraction allows OIDC and SSI to interoperate without degrading security.
        </p>
      </div>

      <div className="h-full bg-purple-50 p-8 rounded-2xl border border-purple-100 flex flex-col">
        <div className="mb-6 p-3 bg-purple-100 w-fit rounded-xl text-purple-700">
          <Bot size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">2. Sovereign Agency</h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          <strong>Delegation Grants</strong> provide the missing "Power of Attorney" for AI. Agents can now act with bounded, verifiable authority.
        </p>
      </div>

      <div className="h-full bg-emerald-50 p-8 rounded-2xl border border-emerald-100 flex flex-col">
        <div className="mb-6 p-3 bg-emerald-100 w-fit rounded-xl text-emerald-700">
          <Database size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">3. Pragmatic Integrity</h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          Blockchain is best used as an <strong>optional anchoring layer</strong> for audit trails, rather than a bottleneck for every transaction.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- 24. End ---
export const Slide24_End = () => (
  <div className="w-full h-full flex flex-col justify-center items-center bg-slate-900 text-white p-20 text-center relative overflow-hidden">
    {/* Background Gradient */}
    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
    
    {/* Ambient Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[100px]"></div>

    <div className="relative z-10">
      <div className="mb-10 inline-flex p-5 rounded-full bg-slate-800/50 border border-slate-700">
        <ShieldCheck size={64} className="text-slate-300" strokeWidth={1} />
      </div>

      <h2 className="text-6xl font-serif font-bold mb-10 tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">Thank You</h2>
      
      <div className="w-24 h-1 bg-blue-600 mx-auto mb-12 rounded-full"></div>

      <blockquote className="text-2xl text-slate-300 max-w-3xl mx-auto mb-16 font-serif italic leading-relaxed tracking-wide">
        "Guide me by your fidelity and teach me, <br/>
        for you are God my savior, <br/>
        for you I wait all the day long."
        <footer className="text-xs text-slate-500 mt-4 not-italic font-sans tracking-widest uppercase font-bold">- Psalm 25</footer>
      </blockquote>

      <div className="flex flex-col items-center justify-center text-slate-400 border-t border-slate-800 pt-8 w-full max-w-xl mx-auto">
        <p className="text-white font-bold text-lg tracking-wide">David Ricardo Saavedra Martinez</p>
        <p className="mt-1 text-base">Master in Systems Engineering and Computing</p>
        <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">Universidad de los Andes • Colombia</p>
      </div>
    </div>
  </div>
);