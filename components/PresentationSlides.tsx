import React, { useState } from 'react';
import { User, Bot, ShieldCheck, FileKey, Server, ArrowRight, GitMerge, Database, Globe, Cpu, AlertTriangle, Key, FileCheck, BookOpen, Router, GraduationCap, Briefcase, Workflow, Layers, Code, Scale, Activity, Rocket, Zap, Lock, Eye, CheckCircle, Fingerprint, TrendingDown, XCircle, Info, ChevronRight, Building2, Wallet, Coins, FileText } from 'lucide-react';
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
  <div 
    className="w-full h-full flex flex-col bg-white text-slate-900 relative overflow-hidden box-border slide-layout-container" 
    style={{ 
      width: '100%', 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      minHeight: '100%',
      maxHeight: '100%'
    }}
  >
      {/* Abstract Geometric Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

      <header className="px-10 pt-10 pb-4 relative z-10 flex justify-between items-end border-b border-slate-200" style={{ flexShrink: 0 }}>
        <div className="max-w-6xl">
          {section && (
            <div className="flex items-center gap-2 mb-1.5 animate-fade-in-left">
              <div className="w-10 h-1 bg-blue-600"></div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">{section}</p>
            </div>
          )}
          <h1 className="text-5xl font-bold text-slate-900 font-serif leading-tight tracking-tight animate-fade-in-left">{title}</h1>
          {subtitle && <h2 className="text-xl text-slate-500 font-light mt-1.5 tracking-wide animate-fade-in-left stagger-1">{subtitle}</h2>}
        </div>
        <div className="opacity-10 text-slate-900 animate-fade-in-scale">
          <ShieldCheck size={60} strokeWidth={1} />
        </div>
      </header>

      <main className="relative z-10 flex flex-col px-10" style={{ flex: '1 1 0%', minHeight: 0, maxHeight: '100%', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: '100%', overflow: 'auto' }}>
          {children}
        </div>
      </main>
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

    <div className="relative z-10 w-full max-w-7xl flex flex-col h-full justify-between py-8">
      
      <div className="flex-grow flex flex-col justify-center items-center">
        <div className="mb-12 p-7 border border-slate-700 rounded-3xl bg-slate-800/30 backdrop-blur-sm shadow-2xl ring-1 ring-white/10">
          <ShieldCheck size={80} className="text-blue-400" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-7 leading-[1.1] font-serif tracking-tight text-white">
          Interoperable Architecture for<br/>
          Digital Identity Delegation<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">for AI Agents</span>
        </h1>
        
        <div className="h-1.5 w-36 bg-slate-700 rounded-full mb-7"></div>

        <p className="text-2xl text-slate-300 font-light tracking-wide">
          with Blockchain Integration
        </p>
      </div>

      <div className="grid grid-cols-3 gap-12 text-left border-t border-slate-800 pt-8">
        <div>
          <p className="text-sm text-blue-400 uppercase tracking-widest mb-2 font-bold">Researcher</p>
          <p className="text-4xl font-semibold text-slate-100">David Ricardo Saavedra Martinez</p>
          <p className="text-slate-400 text-base mt-3">Master in Systems Engineering and Computing</p>
        </div>
        <div className="text-center border-x border-slate-800 px-5">
          <p className="text-sm text-indigo-400 uppercase tracking-widest mb-2 font-bold">Focus Area</p>
          <p className="text-4xl font-semibold text-slate-100">Digital Identity & Cryptography</p>
          <p className="text-slate-400 text-base mt-3">OIDC • SSI • Zero Knowledge</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-emerald-400 uppercase tracking-widest mb-2 font-bold">Institution</p>
          <p className="text-4xl font-semibold text-slate-100">Universidad de los Andes</p>
          <p className="text-slate-400 text-base mt-3">Colombia</p>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. Researcher Background ---
export const Slide02_Background = () => (
  <SlideLayout title="The Context" subtitle="Bridging Law, Engineering, and Global Perspectives" section="Introduction">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-700 group-hover:bg-blue-100 transition-colors flex-shrink-0"><Briefcase size={32} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Professional Driver</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Born from real-world friction in <span className="font-semibold text-blue-700">KYC</span> and <span className="font-semibold text-blue-700">AML</span> compliance. Addressing the gap between rigid regulations and fluid technical realities.
            </p>
          </div>
        </div>
        
        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-purple-50 rounded-xl text-purple-700 group-hover:bg-purple-100 transition-colors flex-shrink-0"><GraduationCap size={32} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Academic Journey</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Research conducted at <strong>Universidad de los Andes</strong> (Colombia) and expanded via exchange at <strong>Wuhan University</strong> (China).
            </p>
          </div>
        </div>

        <div className="flex gap-5 items-start group">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 group-hover:bg-emerald-100 transition-colors flex-shrink-0"><Scale size={32} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Interdisciplinary Lens</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              Combining <strong>Law and Engineering</strong> to translate legal concepts like "Power of Attorney" into rigorous code.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl flex flex-col justify-center items-center text-center relative overflow-hidden text-white h-full hover-lift cursor-pointer">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <Globe size={64} className="text-blue-400 mb-5 hover-icon" strokeWidth={1} />
        <blockquote className="text-xl font-serif italic leading-loose px-3">
          "Digital identity is not a universal problem, but a contextual reflection of how different societies balance innovation, control, and trust."
        </blockquote>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-slate-300">Western: Fragmented ecosystems, multiple actors</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span className="text-slate-300">Eastern: Centralized platforms (WeChat, Alipay)</span>
          </div>
        </div>
        <div className="mt-5 flex gap-4 text-xs font-bold tracking-widest text-slate-400 uppercase">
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
      <div className="col-span-5 space-y-5">
        <p className="text-2xl font-serif text-slate-800 leading-tight">
          Imagine an AI assistant negotiating a mortgage for you.
        </p>
        <div className="p-5 border-l-4 border-red-500 bg-red-50 rounded-r-xl hover-border cursor-pointer">
          <h3 className="text-red-800 font-bold uppercase tracking-wide text-xs mb-2">Critical Failure</h3>
          <p className="text-lg text-red-900 italic font-serif">
            "How does the bank know this bot is actually <span className="underline decoration-red-400 decoration-2 underline-offset-4">authorized</span> by you?"
          </p>
        </div>
        <p className="text-slate-600 text-base leading-relaxed">
          Today, we hand over <strong>API Keys</strong> or <strong>Session Cookies</strong>. This is "God Mode" access—total, opaque, and hard to revoke.
        </p>
      </div>

      <div className="col-span-7 relative h-full bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center p-6 shadow-inner">
        {/* Visualization */}
        <div className="flex items-center justify-between w-full max-w-lg relative">
          
          <div className="flex flex-col items-center z-10 group">
            <div className="w-20 h-20 bg-white border-4 border-slate-800 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <User size={40} className="text-slate-800" />
            </div>
            <span className="mt-2 font-bold text-slate-900 tracking-tight text-sm">Principal</span>
          </div>

          {/* Broken Link */}
          <div className="flex-1 relative mx-3 h-20 flex flex-col items-center justify-center">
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
            <span className="mt-2 font-bold text-slate-900 tracking-tight text-sm">AI Agent</span>
          </div>
        </div>
        
        <div className="mt-6 text-slate-400 text-xs font-mono flex items-center gap-2">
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
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="bg-blue-600 text-white p-8 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden shadow-2xl hover-lift cursor-pointer">
        <Globe className="absolute -right-10 -bottom-10 text-blue-500 opacity-50 w-80 h-80 hover-icon" strokeWidth={0.5} />
        <h3 className="text-2xl font-bold mb-5 relative z-10">Centralized & Federated</h3>
        <ul className="space-y-4 relative z-10 text-lg font-medium">
          <li className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-full"><Server size={18} /></div>
            <span>Anchored in Identity Providers</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-full"><CheckCircle size={18} /></div>
            <span>Excellent UX (SSO)</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-full"><Lock size={18} /></div>
            <span>Mature Infrastructure (JWT)</span>
          </li>
        </ul>
      </div>

      <div className="space-y-5">
        <div className="bg-white p-5 rounded-xl shadow-lg border-l-8 border-red-500 hover-border cursor-pointer">
          <h4 className="text-lg font-bold text-red-700 mb-2">The Flaw: Implicit Delegation</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Access tokens are "Bearer Tokens". If an agent holds the token, it <em>is</em> the user. There is no cryptographic distinction between "User acting" and "Agent acting for User".
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-lg border-l-8 border-orange-500 hover-border cursor-pointer">
          <h4 className="text-lg font-bold text-orange-700 mb-2">The Risk: Fragility</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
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
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-5 order-2">
        <div className="bg-white p-5 rounded-xl shadow-lg border-l-8 border-red-500 hover-border cursor-pointer">
          <h4 className="text-lg font-bold text-red-700 mb-2">The Flaw: The Wallet Trap</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            SSI assumes a <strong>Human-in-the-Loop</strong> approving every interaction via a mobile wallet. It was not architected for high-frequency, autonomous machine-to-machine flows.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-lg border-l-8 border-orange-500 hover-border cursor-pointer">
          <h4 className="text-lg font-bold text-orange-700 mb-2">The Risk: Fragmentation</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Incompatible standards (Indy vs Ethereum vs DID Web) create deep silos that prevent agents from moving freely across digital ecosystems.
          </p>
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-8 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden shadow-2xl order-1 hover-lift cursor-pointer">
        <Key className="absolute -right-10 -bottom-10 text-indigo-800 opacity-50 w-80 h-80 hover-icon" strokeWidth={0.5} />
        <h3 className="text-2xl font-bold mb-5 relative z-10">Decentralized (SSI)</h3>
        <ul className="space-y-4 relative z-10 text-lg font-medium">
          <li className="flex items-center gap-3">
            <div className="bg-indigo-800 p-2 rounded-full"><User size={18} /></div>
            <span>User Controls Identifiers (DIDs)</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="bg-indigo-800 p-2 rounded-full"><FileCheck size={18} /></div>
            <span>Cryptographic Credentials (VCs)</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="bg-indigo-800 p-2 rounded-full"><Database size={18} /></div>
            <span>Censorship Resistance</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 5.5. Privacy & Security Mechanisms ---
export const Slide05_5_PrivacySecurity = () => (
  <SlideLayout title="Privacy-Enhancing Mechanisms" subtitle="Zero-Knowledge Proofs and Selective Disclosure" section="State of the Art">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-indigo-50 p-6 rounded-2xl border-l-4 border-indigo-600 hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-indigo-900 mb-3 flex items-center gap-3">
            <Eye size={28} className="text-indigo-600 hover-icon" />
            Zero-Knowledge Proofs (ZKPs)
          </h3>
          <p className="text-sm text-indigo-800 leading-relaxed mb-3">
            Prove statements without revealing underlying data. Enables privacy-preserving verification.
          </p>
          <div className="space-y-2 text-xs text-indigo-700 font-mono bg-white/50 p-3 rounded">
            <div>• zk-SNARKs: Constant-size proofs</div>
            <div>• zk-STARKs: Post-quantum security</div>
            <div>• Bulletproofs: Range proofs</div>
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-2xl border-l-4 border-purple-600 hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-purple-900 mb-3 flex items-center gap-3">
            <Fingerprint size={28} className="text-purple-600 hover-icon" />
            Selective Disclosure
          </h3>
          <p className="text-sm text-purple-800 leading-relaxed mb-3">
            Reveal only the minimum information required for verification.
          </p>
          <div className="space-y-2 text-xs text-purple-700">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-purple-600" />
              <span>SD-JWT: Individual claim salting</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-purple-600" />
              <span>BBS+: Unlinkable multi-message signatures</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-purple-600" />
              <span>AnonCreds: CL signatures with accumulators</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-2xl h-full flex flex-col justify-center relative overflow-hidden hover-lift cursor-pointer">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-bl-full blur-3xl"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <ShieldCheck size={32} className="text-blue-400" />
            Security Guarantees
          </h3>
          <ul className="space-y-4 text-base">
            <li className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded-full mt-0.5 flex-shrink-0"><Lock size={16} /></div>
              <div>
                <strong className="block mb-1">Authenticity & Integrity</strong>
                <span className="text-slate-300 text-sm">Cryptographically signed, tamper-evident artifacts</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded-full mt-0.5 flex-shrink-0"><TrendingDown size={16} /></div>
              <div>
                <strong className="block mb-1">Bounded Authority</strong>
                <span className="text-slate-300 text-sm">Delegation scope can only narrow, never expand</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded-full mt-0.5 flex-shrink-0"><Eye size={16} /></div>
              <div>
                <strong className="block mb-1">Data Minimization</strong>
                <span className="text-slate-300 text-sm">Reveal only what's necessary for verification</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-blue-500 p-2 rounded-full mt-0.5 flex-shrink-0"><FileCheck size={16} /></div>
              <div>
                <strong className="block mb-1">Correlation Resistance</strong>
                <span className="text-slate-300 text-sm">Multiple presentations cannot be linked</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 6. Problem Statement ---
export const Slide06_Problem = () => (
  <SlideLayout title="The Core Problem" subtitle="A missing semantic layer" section="Thesis">
    <div className="flex flex-col items-center justify-center h-full text-center max-w-6xl mx-auto px-4 py-4">
      <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-snug mb-10">
        "How can we engineer a <span className="text-blue-600">verifiable</span>, <span className="text-purple-600">interoperable</span>, and <span className="text-emerald-600">auditable</span> architecture that supports secure delegation across heterogeneous environments?"
      </h3>
      
      <div className="grid grid-cols-3 gap-6 w-full">
        <div className="p-5 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-3 flex justify-center"><Globe size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Fragmented</h4>
          <p className="text-slate-500 text-xs">Web2 and Web3 do not speak the same language.</p>
        </div>
        <div className="p-5 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-3 flex justify-center"><Bot size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Human-Centric</h4>
          <p className="text-slate-500 text-xs">Protocols assume manual human approval.</p>
        </div>
        <div className="p-5 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-3 flex justify-center"><Scale size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Unaccountable</h4>
          <p className="text-slate-500 text-xs">No distinct audit trail for <em>who authorized whom</em>.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 7. Solution Overview ---
export const Slide07_Solution_Overview = () => (
  <SlideLayout title="The Proposed Framework" subtitle="A holistic architecture for agentic trust" section="Solution">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div>
        <p className="text-lg text-slate-800 font-light leading-relaxed mb-6">
          A unifying architecture capable of operating across diverse technological environments, accommodating both <strong className="text-blue-600">human actors</strong> and <strong className="text-purple-600">autonomous agents</strong> as first-class participants.
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100 hover-lift cursor-pointer">
            <div className="text-3xl font-bold text-slate-200">01</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A New Theoretical Model</span>
              <span className="text-slate-500 text-xs">The Delegation Tetrahedron</span>
            </div>
          </div>
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100 hover-lift cursor-pointer">
            <div className="text-3xl font-bold text-slate-200">02</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A New Authorization Artifact</span>
              <span className="text-slate-500 text-xs">The Delegation Grant (DG)</span>
            </div>
          </div>
          <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-xl border border-slate-100 hover-lift cursor-pointer">
            <div className="text-3xl font-bold text-slate-200">03</div>
            <div>
              <span className="font-bold text-slate-900 text-base block">A Unifying Logic Layer</span>
              <span className="text-slate-500 text-xs">Canonical Verification Context (CVC)</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-[80px] opacity-50"></div>
        <div className="w-64 h-64 bg-white rounded-full border-[12px] border-slate-50 shadow-2xl flex items-center justify-center relative z-10">
          <ShieldCheck size={72} className="text-slate-800" strokeWidth={1} />
          
          {/* Satellites */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Interoperable</div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Verifiable</div>
          <div className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Auditable</div>
          <div className="absolute right-0 top-1/2 translate-x-4 -translate-y-1/2 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">Delegable</div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 8. Tetrahedron ---
export const Slide08_Tetrahedron = () => {
  const [currentStep, setCurrentStep] = useState(0); // 0 = Triangle, 1 = Tetrahedron

  return (
    <SlideLayout title="The Delegation Tetrahedron" subtitle="Expanding the Trust Triangle" section="Conceptual Model">
      <div className="grid grid-cols-5 gap-8 h-full py-4">
        {/* Diagram Column with Stepper */}
        <div className="col-span-3 relative h-full flex flex-col items-center justify-center">
          {/* Stepper Controls */}
          <div className="w-full max-w-2xl mb-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentStep(0)}
              className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                currentStep === 0
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Traditional Triangle
            </button>
            <ChevronRight className="text-slate-400" size={20} />
            <button
              onClick={() => setCurrentStep(1)}
              className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                currentStep === 1
                  ? 'bg-purple-600 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Delegation Tetrahedron
            </button>
          </div>

          {/* Diagram Container - Specific container for highlighting */}
          <div className="relative w-full max-w-2xl mx-auto flex items-center justify-center bg-white rounded-2xl border-2 border-slate-200 shadow-lg p-8 hover-lift focusable" style={{ minHeight: '500px' }}>
            {/* Traditional Trust Triangle */}
            {currentStep === 0 && (
              <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: '450px' }}>
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
                  {/* Triangle outline */}
                  <path d="M 200 100 L 100 320 L 300 320 Z" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6,6" />
                  {/* Connecting lines */}
                  <line x1="200" y1="100" x2="100" y2="320" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="200" y1="100" x2="300" y2="320" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="100" y1="320" x2="300" y2="320" stroke="#94a3b8" strokeWidth="2" />
                </svg>

                {/* Top Vertex: Identity Holder */}
                <div className="absolute top-[8%] left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl rounded-full flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <User className="text-white" size={48} />
                  </div>
                  <div className="mt-3 bg-blue-600 text-white px-4 py-1.5 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Identity Holder</span>
                  </div>
                </div>

                {/* Bottom Left: Issuer */}
                <div className="absolute bottom-[12%] left-[18%] -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-400 to-slate-500 shadow-lg rounded-lg flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <FileKey className="text-white" size={40} />
                  </div>
                  <div className="mt-2 bg-slate-600 text-white px-3 py-1 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Issuer</span>
                  </div>
                </div>

                {/* Bottom Right: Verifier */}
                <div className="absolute bottom-[12%] right-[18%] translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg rounded-lg flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <ShieldCheck className="text-white" size={40} />
                  </div>
                  <div className="mt-2 bg-emerald-600 text-white px-3 py-1 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Verifier</span>
                  </div>
                </div>
              </div>
            )}

            {/* Delegation Tetrahedron */}
            {currentStep === 1 && (
              <div className="relative w-full h-full flex items-center justify-center transition-all duration-500" style={{ minHeight: '450px' }}>
                {/* Central 3D Tetrahedron Shape */}
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <svg className="w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
                    {/* Base triangle (bottom) */}
                    <path d="M 200 320 L 100 280 L 300 280 Z" fill="#3B82F6" fillOpacity="0.2" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" />
                    {/* Left face */}
                    <path d="M 200 120 L 100 280 L 200 320 Z" fill="#3B82F6" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" />
                    {/* Right face */}
                    <path d="M 200 120 L 300 280 L 200 320 Z" fill="#3B82F6" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" />
                    {/* Front face */}
                    <path d="M 200 120 L 100 280 L 300 280 Z" fill="#3B82F6" fillOpacity="0.1" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" />
                  </svg>
                </div>

                {/* Top Vertex: Identity Holder */}
                <div className="absolute top-[10%] left-1/2 -translate-x-1/2 flex flex-col items-center z-30">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl rounded-full flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <User className="text-white" size={48} />
                  </div>
                  <div className="mt-3 bg-blue-600 text-white px-4 py-1.5 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Identity Holder</span>
                  </div>
                </div>

                {/* Left Vertex: Issuer */}
                <div className="absolute top-[55%] left-[15%] -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-400 to-slate-500 shadow-lg rounded-lg flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <FileKey className="text-white" size={40} />
                  </div>
                  <div className="mt-2 bg-slate-600 text-white px-3 py-1 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Issuer</span>
                  </div>
                </div>

                {/* Right Vertex: Delegate */}
                <div className="absolute top-[55%] right-[15%] translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg rounded-lg flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <Bot className="text-white" size={40} />
                  </div>
                  <div className="mt-2 bg-purple-600 text-white px-3 py-1 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Delegate</span>
                  </div>
                </div>

                {/* Bottom Vertex: Verifier */}
                <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg rounded-lg flex items-center justify-center border-4 border-white transform hover:scale-110 transition-transform">
                    <ShieldCheck className="text-white" size={40} />
                  </div>
                  <div className="mt-2 bg-emerald-600 text-white px-3 py-1 rounded-lg shadow-md">
                    <span className="font-bold text-xs uppercase tracking-wide">Verifier</span>
                  </div>
                </div>

                {/* Connecting Lines - Edges of Tetrahedron */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ overflow: 'visible' }}>
                  {/* Top to Left */}
                  <line x1="50%" y1="22%" x2="20%" y2="58%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                  {/* Top to Right */}
                  <line x1="50%" y1="22%" x2="80%" y2="58%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                  {/* Top to Bottom */}
                  <line x1="50%" y1="22%" x2="50%" y2="88%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                  {/* Left to Right (base) */}
                  <line x1="20%" y1="58%" x2="80%" y2="58%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                  {/* Left to Bottom */}
                  <line x1="20%" y1="58%" x2="50%" y2="88%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                  {/* Right to Bottom */}
                  <line x1="80%" y1="58%" x2="50%" y2="88%" stroke="#3B82F6" strokeWidth="2" strokeDasharray="3,3" opacity="0.5" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Text Column - Spacing Optimized */}
        <div className="col-span-2 flex flex-col justify-center h-full space-y-5 py-4">
          <div className="border-l-4 border-blue-600 pl-5 py-1">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Structural Expansion</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {currentStep === 0 ? (
                <>The traditional "Trust Triangle" describes <span className="italic">Identity</span> relationships between Holder, Issuer, and Verifier.</>
              ) : (
                <>We introduce a fourth node to describe <span className="font-bold text-blue-600">Agency</span> through the Delegate.</>
              )}
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <div className="text-lg font-bold text-slate-300 leading-none mt-0.5 flex-shrink-0">01</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Explicit Authority</h4>
                <p className="text-xs text-slate-500 mt-1">Delegation is not an attribute; it is a signed relationship.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="text-lg font-bold text-slate-300 leading-none mt-0.5 flex-shrink-0">02</div>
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
};

// --- 9. DG Concept ---
export const Slide09_DG_Concept = () => (
  <SlideLayout title="Innovation 1: Delegation Grant" subtitle="Ontological separation of Identity and Authority" section="Core Innovation">
    <div className="flex gap-16 h-full items-center">
      <div className="w-1/2">
        <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100 text-amber-900 shadow-sm hover-lift">
          <div className="flex items-center gap-4 font-bold mb-4 text-xl">
            <BookOpen size={32} className="text-amber-600" />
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
        <h3 className="text-3xl font-bold text-slate-900">Key Differentiators</h3>
        <ul className="space-y-5">
          <li className="flex items-start gap-5 hover-lift">
            <div className="bg-slate-100 p-3 rounded-xl text-slate-700 flex-shrink-0"><FileKey size={24}/></div>
            <div>
              <span className="font-bold text-lg text-slate-800 block mb-1">Identity vs. Rights</span>
              <span className="text-slate-500 text-base">Credentials state <strong>facts</strong> ("Over 18"). DGs state <strong>rights</strong> ("Can sign contract").</span>
            </div>
          </li>
          <li className="flex items-start gap-5 hover-lift">
            <div className="bg-slate-100 p-3 rounded-xl text-slate-700 flex-shrink-0"><ArrowRight size={24}/></div>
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
    <div className="flex h-full items-center px-4">
      <div className="w-full max-w-3xl bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-800" style={{ maxHeight: '100%' }}>
        <div className="bg-slate-800/50 px-5 py-3 flex items-center justify-between border-b border-slate-700 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-sm text-slate-400 font-mono tracking-wide">delegation_grant_schema.json</span>
        </div>
        
        <div className="p-8 overflow-y-auto font-mono text-sm text-slate-300 leading-relaxed flex-grow min-h-0">
          <div>{"{"}</div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"dg_id"</span>: <span className="text-emerald-400">"urn:uuid:..."</span>,</div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"issuer"</span>: <span className="text-blue-400">"did:web:principal"</span>, <span className="text-slate-600 text-sm ml-4">// Delegator</span></div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"subject"</span>: <span className="text-blue-400">"did:key:agent_007"</span>, <span className="text-slate-600 text-sm ml-4">// Delegate</span></div>
          <div className="pl-6 group hover:bg-white/5 rounded transition-colors"><span className="text-purple-400">"delegate_type"</span>: <span className="text-blue-400">"autonomous_agent"</span>,</div>
          
          <div className="pl-6 mt-5"><span className="text-purple-400">"scope"</span>: {"{"}</div>
          <div className="pl-12 text-amber-500 text-sm border-l-2 border-amber-500/30 ml-8 pl-3 mb-1 mt-5">Bounded Authority Definition</div>
          <div className="pl-12"><span className="text-purple-300">"actions"</span>: [<span className="text-emerald-300">"sign_doc"</span>, <span className="text-emerald-300">"transfer_funds"</span>],</div>
          <div className="pl-6">{"},"}</div>

          <div className="pl-6 mt-5"><span className="text-purple-400">"constraints"</span>: {"{"}</div>
          <div className="pl-12 text-amber-500 text-sm border-l-2 border-amber-500/30 ml-8 pl-3 mb-1 mt-5">Safety Limits</div>
          <div className="pl-12"><span className="text-purple-300">"max_delegation_depth"</span>: 2,</div>
          <div className="pl-12"><span className="text-purple-300">"exp"</span>: <span className="text-emerald-300">"2025-12-31T23:59:00Z"</span></div>
          <div className="pl-6">{"},"}</div>

          <div className="pl-6 mt-5"><span className="text-purple-400">"proof"</span>: <span className="text-slate-500">{"{ ... }"}</span></div>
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
    <div className="flex flex-col h-full items-center justify-center px-4 py-4" style={{ height: '100%', width: '100%' }}>
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm max-w-5xl w-full text-center mb-6">
        <div className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-3 tracking-tight">
          Scope(DG<sub>i+1</sub>) ⊆ Scope(DG<sub>i</sub>)
        </div>
        <p className="text-lg text-slate-600 italic font-light">
          "An agent cannot delegate more authority than it possesses."
        </p>
      </div>

      <div className="grid grid-cols-3 gap-5 w-full max-w-5xl items-center">
        <div className="flex flex-col items-center">
          <div className="w-36 h-36 rounded-full border-6 border-blue-500 bg-blue-50 flex items-center justify-center text-center p-3 relative z-30 shadow-xl">
            <div><p className="font-bold text-lg text-blue-900">DG 1</p><p className="text-xs text-slate-500 mt-1 font-medium">"All Accounts"</p></div>
          </div>
          <div className="mt-3 text-slate-300"><ArrowRight className="rotate-90" size={28} /></div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full border-6 border-purple-500 bg-purple-50 flex items-center justify-center text-center p-3 relative z-20 mt-4 shadow-lg opacity-90">
            <div><p className="font-bold text-base text-purple-900">DG 2</p><p className="text-xs text-slate-500 mt-1 font-medium">"Checking Only"</p></div>
          </div>
          <div className="mt-3 text-slate-300"><ArrowRight className="rotate-90" size={28} /></div>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full border-6 border-emerald-500 bg-emerald-50 flex items-center justify-center text-center p-3 relative z-10 mt-6 shadow-md opacity-80">
            <div><p className="font-bold text-sm text-emerald-900">DG 3</p><p className="text-xs text-slate-500 mt-1 font-medium">"Read Balance"</p></div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 12. CVC Concept ---
export const Slide12_CVC_Concept = () => (
  <SlideLayout title="Innovation 2: CVC" subtitle="The Rosetta Stone of Digital Identity" section="Core Innovation">
    <div className="flex gap-8 h-full py-4">
      <div className="w-1/2 flex flex-col justify-center space-y-4 pr-4">
        <h3 className="text-3xl font-serif font-bold text-slate-900">The Problem of Babel</h3>
        <p className="text-slate-600 text-base leading-relaxed">
          Without normalization, Verifiers must write custom code for every protocol (N*M problem).
        </p>
        <div className="space-y-2 pl-4 border-l-4 border-slate-200 font-mono text-slate-500 text-xs">
          <p>if (OIDC) check 'sub'...</p>
          <p>if (DID) resolve Document...</p>
          <p>if (AnonCreds) check Schema...</p>
        </div>
        <p className="text-slate-900 text-sm font-bold pt-1">
          This prevents scaling.
        </p>
      </div>
      
      <div className="w-1/2 flex flex-col items-center justify-center relative" style={{ overflow: 'visible' }}>
        <div className="p-8 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center w-64 h-64 relative ring-6 ring-slate-100" style={{ margin: '2rem' }}>
          <div className="text-center">
            <GitMerge size={56} className="mx-auto mb-3 text-blue-400" strokeWidth={1.5} />
            <h4 className="text-3xl font-bold">CVC</h4>
            <p className="text-xs text-slate-400 mt-1 tracking-widest uppercase">Unified State</p>
          </div>
          {/* Satellites */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200 whitespace-nowrap">JWT</div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200 whitespace-nowrap">BBS+</div>
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200 whitespace-nowrap">SD-JWT</div>
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-xl border border-slate-200 whitespace-nowrap">VC-LD</div>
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
        <div className="p-5 bg-white rounded-xl border-l-8 border-blue-500 shadow-md hover-border cursor-pointer">
          <strong className="text-slate-900 block mb-1 text-sm">Input A</strong>
          <span className="text-slate-500 font-mono text-xs">OIDC4VP</span>
        </div>
        <div className="p-5 bg-white rounded-xl border-l-8 border-purple-500 shadow-md hover-border cursor-pointer">
          <strong className="text-slate-900 block mb-1 text-sm">Input B</strong>
          <span className="text-slate-500 font-mono text-xs">SSI (VC-LD)</span>
        </div>
      </div>

      <div className="col-span-2 flex justify-center text-slate-300">
        <ArrowRight size={48} strokeWidth={1} />
      </div>

      {/* The CVC Engine */}
      <div className="col-span-7">
        <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-2xl border border-slate-800 relative overflow-hidden hover-lift cursor-pointer">
          <div className="absolute top-0 right-0 p-2 bg-blue-600 text-[10px] font-bold uppercase rounded-bl-2xl tracking-widest">Internal Object</div>
          <h3 className="font-mono text-base text-blue-400 mb-3">Canonical Verification Context</h3>
          <ul className="space-y-2 font-mono text-xs">
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">I_issuer:</span> <span className="text-emerald-400">Resolved Identity</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">I_subject:</span> <span className="text-emerald-400">Resolved Identity</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">Credential:</span> <span className="text-amber-400">Normalized Claims</span>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span className="text-slate-400">Chain_Δ:</span> <span className="text-purple-400">[DG1, DG2...]</span>
            </li>
            <li className="flex justify-between pb-1.5">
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
    <div className="flex flex-col h-full items-center justify-center text-center px-4 py-4" style={{ height: '100%', width: '100%' }}>
      
      <div className="w-full max-w-5xl mb-6">
        <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex flex-col items-center gap-5">
          <div className="bg-white p-5 rounded-full text-blue-600 shadow-lg">
            <Router size={48} strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-2xl font-bold text-slate-900 mb-2">Origins: Layer 7 Routing</h4>
            <p className="text-base text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Just as a Network Router directs traffic based on packet headers without reading the body, the <strong>Trust Gateway</strong> routes identity data based on <strong>semantic profiles</strong>.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 w-full max-w-5xl">
        <div className="p-5 bg-white shadow-lg rounded-2xl border-t-4 border-slate-300">
          <h4 className="text-lg font-bold text-slate-800">1. Detect</h4>
          <p className="text-slate-500 mt-2 text-xs">Is it a JWT? Is it JSON-LD? Is it OIDC4VP?</p>
        </div>
        <div className="p-5 bg-white shadow-lg rounded-2xl border-t-4 border-slate-500">
          <h4 className="text-lg font-bold text-slate-800">2. Route</h4>
          <p className="text-slate-500 mt-2 text-xs">Send to specific Protocol Adapter.</p>
        </div>
        <div className="p-5 bg-white shadow-lg rounded-2xl border-t-4 border-slate-700">
          <h4 className="text-lg font-bold text-slate-800">3. Normalize</h4>
          <p className="text-slate-500 mt-2 text-xs">Output a clean CVC for the engine.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 15. TG Routing ---
export const Slide15_TG_Routing = () => (
  <SlideLayout title="Dynamic Routing Logic" subtitle="How the Gateway handles heterogeneity" section="Core Innovation">
    <div className="flex h-full items-center px-4">
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-2xl p-6 shadow-2xl overflow-hidden border border-slate-800">
        <div className="font-mono text-base text-slate-300 space-y-4 leading-relaxed">
          <p className="text-slate-500"># Semantic Routing Algorithm</p>
          <p><span className="text-purple-400">function</span> <span className="text-blue-400">routeRequest</span>(input) {"{"}</p>
          <div className="pl-5 border-l-2 border-slate-700 ml-2">
            <p className="text-slate-500 mb-1">// Heuristic 1: Web Federation</p>
            <p><span className="text-purple-400">if</span> (input.has(<span className="text-emerald-400">"vp_token"</span>))</p>
            <p className="pl-5 mb-2"><span className="text-purple-400">return</span> <span className="text-amber-400">OIDC_Adapter</span>.normalize(input);</p>
            
            <p className="text-slate-500 mb-1">// Heuristic 2: Decentralized SSI</p>
            <p><span className="text-purple-400">else if</span> (input.proof.type == <span className="text-emerald-400">"BbsBlsSignature2020"</span>)</p>
            <p className="pl-5 mb-2"><span className="text-purple-400">return</span> <span className="text-amber-400">SSI_Adapter</span>.normalize(input);</p>
            
            <p className="text-slate-500 mb-1">// Heuristic 3: Delegation Token</p>
            <p><span className="text-purple-400">else if</span> (input.type == <span className="text-emerald-400">"sd-jwt"</span>)</p>
            <p className="pl-5"><span className="text-purple-400">return</span> <span className="text-amber-400">SDJWT_Adapter</span>.normalize(input);</p>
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
    <div className="flex gap-10 h-full items-center">
      <div className="w-1/2 flex flex-col space-y-3">
        
        <div className="flex shadow-sm">
          <div className="w-16 bg-purple-600 text-white flex items-center justify-center font-bold rounded-l-lg text-lg">L3</div>
          <div className="flex-1 bg-purple-50 border border-purple-100 p-4 rounded-r-lg">
            <h4 className="font-bold text-purple-900 text-base">Trust Gateway</h4>
            <p className="text-xs text-purple-700 mt-1">Routing • Protocol Adapters • Normalization</p>
          </div>
        </div>

        <div className="flex transform scale-105 shadow-xl z-10">
          <div className="w-16 bg-blue-600 text-white flex items-center justify-center font-bold rounded-l-lg text-lg">L2</div>
          <div className="flex-1 bg-blue-50 border border-blue-100 p-4 rounded-r-lg">
            <h4 className="font-bold text-blue-900 text-base">Delegation & Policy Engine</h4>
            <p className="text-xs text-blue-700 mt-1">Chain Logic • Scope Validation • Revocation</p>
          </div>
        </div>

        <div className="flex shadow-sm">
          <div className="w-16 bg-emerald-600 text-white flex items-center justify-center font-bold rounded-l-lg text-lg">L1</div>
          <div className="flex-1 bg-emerald-50 border border-emerald-100 p-4 rounded-r-lg">
            <h4 className="font-bold text-emerald-900 text-base">Credential & Proof</h4>
            <p className="text-xs text-emerald-700 mt-1">Signature Verification (JWS, BBS+, EdDSA)</p>
          </div>
        </div>

        <div className="flex shadow-sm">
          <div className="w-16 bg-slate-600 text-white flex items-center justify-center font-bold rounded-l-lg text-lg">L0</div>
          <div className="flex-1 bg-slate-50 border border-slate-200 p-4 rounded-r-lg">
            <h4 className="font-bold text-slate-900 text-base">Trust Anchors</h4>
            <p className="text-xs text-slate-600 mt-1">DID Resolution • Key Management • Ledgers</p>
          </div>
        </div>

      </div>

      <div className="w-1/2 space-y-5">
        <h3 className="text-3xl font-serif font-bold text-slate-900">Why this matters?</h3>
        <p className="text-base text-slate-600 leading-relaxed">
          Separating the transport layer from the verification logic allows us to:
        </p>
        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <div className="bg-slate-100 p-2 rounded-full"><Cpu size={18} /></div>
            <span className="text-sm text-slate-800">Swap Cryptography without changing Policy.</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="bg-slate-100 p-2 rounded-full"><Database size={18} /></div>
            <span className="text-sm text-slate-800">Make Blockchain an optional "plug-in" (L0).</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 17. Dependencies ---
export const Slide17_Dependencies = () => (
  <SlideLayout title="Component Dependencies" subtitle="Flow of data and control" section="Proposed Framework">
    <div className="flex h-full items-center justify-center px-8">
      {/* Diagram Container - Specific container for highlighting */}
      <div className="relative w-full max-w-6xl bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-8 hover-lift focusable">
        
        {/* Grid Layout - Simplified with CSS Grid */}
        <div className="grid grid-cols-5 grid-rows-3 gap-6 h-full" style={{ minHeight: '500px' }}>
          
          {/* Row 1: Status Service (top right) */}
          <div className="col-start-4 col-end-6 row-start-1 row-end-2 flex items-center justify-center">
            <div className="bg-white shadow-lg border-2 border-orange-200 p-5 rounded-xl w-full max-w-[200px] text-center transform hover:scale-105 transition-transform">
              <div className="mb-2 flex justify-center text-orange-600"><Activity size={40} /></div>
              <h4 className="font-bold text-slate-800 text-lg mb-1">Status Service</h4>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Revocation Check</p>
              <p className="text-xs text-slate-400 mt-1">Status verification</p>
            </div>
          </div>

          {/* Row 2: Trust Gateway, Verification Engine, VRO */}
          <div className="col-start-1 col-end-2 row-start-2 row-end-3 flex items-center justify-center">
            <div className="bg-white shadow-lg border-2 border-purple-200 p-5 rounded-xl w-full max-w-[200px] text-center transform hover:scale-105 transition-transform">
              <div className="mb-2 flex justify-center text-purple-600"><Router size={40} /></div>
              <h4 className="font-bold text-slate-800 text-lg mb-1">Trust Gateway</h4>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">L3 Input</p>
              <p className="text-xs text-slate-400 mt-1">Protocol normalization</p>
            </div>
          </div>

          <div className="col-start-2 col-end-4 row-start-2 row-end-3 flex items-center justify-center">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-2xl border-4 border-blue-500 p-6 rounded-2xl w-full max-w-[280px] text-center transform hover:scale-105 transition-transform">
              <div className="mb-3 flex justify-center text-blue-600"><Cpu size={56} /></div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Verification Engine</h4>
              <p className="text-sm text-slate-600 font-semibold uppercase tracking-wide">L1 + L2 Logic</p>
              <p className="text-xs text-slate-500 mt-2">Core verification logic</p>
            </div>
          </div>

          <div className="col-start-4 col-end-6 row-start-2 row-end-3 flex items-center justify-center">
            <div className="bg-white shadow-lg border-2 border-slate-200 p-5 rounded-xl w-full max-w-[200px] text-center transform hover:scale-105 transition-transform">
              <div className="mb-2 flex justify-center text-slate-600"><FileCheck size={40} /></div>
              <h4 className="font-bold text-slate-800 text-lg mb-1">VRO</h4>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Final Output</p>
              <p className="text-xs text-slate-400 mt-1">Verification result</p>
            </div>
          </div>

          {/* Row 3: Trust Anchors (bottom right) */}
          <div className="col-start-4 col-end-6 row-start-3 row-end-4 flex items-center justify-center">
            <div className="bg-white shadow-lg border-2 border-emerald-200 p-5 rounded-xl w-full max-w-[200px] text-center transform hover:scale-105 transition-transform">
              <div className="mb-2 flex justify-center text-emerald-600"><Database size={40} /></div>
              <h4 className="font-bold text-slate-800 text-lg mb-1">Trust Anchors</h4>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">L0 Resolution</p>
              <p className="text-xs text-slate-400 mt-1">DID & key resolution</p>
            </div>
          </div>

          {/* Connecting Lines - SVG overlay connecting component edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
            <defs>
              <marker id="arrowhead-deps-grid" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#64748b" />
              </marker>
              <marker id="arrowhead-blue-deps-grid" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#2563eb" />
              </marker>
            </defs>
            
            {/* Trust Gateway (right edge ~18%) → Verification Engine (left edge ~28%) - solid blue */}
            <line 
              x1="18%" 
              y1="50%" 
              x2="28%" 
              y2="50%" 
              stroke="#2563eb" 
              strokeWidth="3" 
              markerEnd="url(#arrowhead-blue-deps-grid)"
              opacity="0.9"
            />
            
            {/* Verification Engine (right edge ~52%) → VRO (left edge ~62%) - solid blue */}
            <line 
              x1="52%" 
              y1="50%" 
              x2="62%" 
              y2="50%" 
              stroke="#2563eb" 
              strokeWidth="3" 
              markerEnd="url(#arrowhead-blue-deps-grid)"
              opacity="0.9"
            />
            
            {/* Verification Engine (top-right edge ~48% x, ~38% y) → Status Service (bottom-left edge ~70% x, ~25% y) - dashed gray */}
            <line 
              x1="48%" 
              y1="38%" 
              x2="70%" 
              y2="25%" 
              stroke="#64748b" 
              strokeWidth="2.5" 
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead-deps-grid)"
              opacity="0.8"
            />
            
            {/* Verification Engine (bottom-right edge ~48% x, ~62% y) → Trust Anchors (top-left edge ~70% x, ~75% y) - dashed gray */}
            <line 
              x1="48%" 
              y1="62%" 
              x2="70%" 
              y2="75%" 
              stroke="#64748b" 
              strokeWidth="2.5" 
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead-deps-grid)"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 17.5. Verification Pipeline (Part 1: Steps 1-3) ---
export const Slide17_5_VerificationPipeline_Part1 = () => (
  <SlideLayout title="Deterministic Verification Pipeline" subtitle="Steps 1-3: Foundation & Authentication" section="Proposed Framework">
    <div className="flex flex-col h-full items-center justify-center px-4 py-4">
      <div className="w-full max-w-6xl">
        {/* Overview of all 7 steps */}
        <div className="grid grid-cols-7 gap-3 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step, idx) => (
            <div key={step} className="flex flex-col items-center relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                idx < 3 ? 'bg-blue-600 text-white' :
                'bg-slate-200 text-slate-400'
              }`}>
                {step}
              </div>
              {idx < 6 && (
                <ArrowRight className="absolute top-6 left-full text-slate-300" size={16} style={{ marginLeft: '4px' }} />
              )}
            </div>
          ))}
        </div>

        {/* Detailed steps 1-3 */}
        <div className="space-y-5">
          <div className="p-6 bg-blue-50 rounded-xl border-l-4 border-blue-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-blue-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><FileCheck size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">1. Structural Validation</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Guarantees canonical CVC integrity before cryptographic operations. This isolates structural errors from trust-related failures.</p>
            </div>
          </div>

          <div className="p-6 bg-purple-50 rounded-xl border-l-4 border-purple-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-purple-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><Key size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">2. Credential Verification</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Consolidates all proof mechanisms (JWS, LD-Proof, SD-JWT, ZKP) under a uniform interface. Each credential is checked for issuer authenticity, proof integrity, and temporal validity.</p>
            </div>
          </div>

          <div className="p-6 bg-indigo-50 rounded-xl border-l-4 border-indigo-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-indigo-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><Fingerprint size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">3. Presenter Binding</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Ensures the active subject (human or agent) controls the cryptographic key referenced in the credential or Delegation Grant. This step closes the possession gap and enforces accountability.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-100 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-900 flex items-center gap-2">
            <ArrowRight size={16} className="text-blue-700" />
            <strong>Continue to Steps 4-7:</strong> Delegation Chain, Status, Policy, and VRO Generation
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 17.6. Verification Pipeline (Part 2: Steps 4-7) ---
export const Slide17_6_VerificationPipeline_Part2 = () => (
  <SlideLayout title="Deterministic Verification Pipeline" subtitle="Steps 4-7: Delegation, Status & Output" section="Proposed Framework">
    <div className="flex flex-col h-full items-center justify-center px-4 py-4">
      <div className="w-full max-w-6xl">
        {/* Overview of all 7 steps */}
        <div className="grid grid-cols-7 gap-3 mb-8">
          {[1, 2, 3, 4, 5, 6, 7].map((step, idx) => (
            <div key={step} className="flex flex-col items-center relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                idx >= 3 ? 'bg-emerald-600 text-white' :
                'bg-slate-200 text-slate-400'
              }`}>
                {step}
              </div>
              {idx < 6 && (
                <ArrowRight className="absolute top-6 left-full text-slate-300" size={16} style={{ marginLeft: '4px' }} />
              )}
            </div>
          ))}
        </div>

        {/* Detailed steps 4-7 */}
        <div className="space-y-5">
          <div className="p-6 bg-amber-50 rounded-xl border-l-4 border-amber-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-amber-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><GitMerge size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">4. Delegation Chain Evaluation</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Validates bounded, acyclic propagation of authority along delegation chain. Optional blockchain anchoring adds tamper-evident ordering mechanism without exposing DG contents.</p>
            </div>
          </div>

          <div className="p-6 bg-orange-50 rounded-xl border-l-4 border-orange-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-orange-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><Activity size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">5. Status & Freshness</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Synchronizes credential and DG revocation state, ensuring that cached data comply with freshness constraints defined by policy P. Checks StatusList2021, accumulators, or introspection endpoints.</p>
            </div>
          </div>

          <div className="p-6 bg-red-50 rounded-xl border-l-4 border-red-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-red-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><ShieldCheck size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">6. Policy Enforcement</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Contextual rules such as assurance levels, trusted issuers, scope limits, and maximum chain depth are enforced deterministically. Policy P defines what is acceptable.</p>
            </div>
          </div>

          <div className="p-6 bg-emerald-50 rounded-xl border-l-4 border-emerald-600 flex items-start gap-4 shadow-sm hover-border cursor-pointer">
            <div className="bg-emerald-600 text-white p-3 rounded-lg flex-shrink-0 hover-icon"><FileCheck size={24} /></div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">7. Signed Verification Record</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Produces a portable, cryptographically signed Verification Result Object (VRO) serving as immutable evidence of verification outcome. This artifact integrates seamlessly with audit trails.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-slate-100 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-700 flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-600" />
            <strong>Fail-Closed Semantics:</strong> Any unresolved or unverifiable element results in explicit failure. No silent bypasses.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 18. Prototype ---
export const Slide18_Prototype = () => (
  <SlideLayout title="Implementation & Test" subtitle="Building the 'Hybrid Minimal Profile'" section="Methodology">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-2">The Tech Stack</h3>
        <ul className="space-y-5">
          <li className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-blue-600">Py</div>
            <div>
              <p className="font-bold text-slate-800 text-base">Python 3.x</p>
              <p className="text-xs text-slate-500">Core Logic & Deterministic Algorithms</p>
            </div>
          </li>
          <li className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-emerald-600">API</div>
            <div>
              <p className="font-bold text-slate-800 text-base">FastAPI</p>
              <p className="text-xs text-slate-500">Trust Gateway Endpoints</p>
            </div>
          </li>
          <li className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-xl text-slate-800">Key</div>
            <div>
              <p className="font-bold text-slate-800 text-base">Supported Primitives</p>
              <p className="text-xs text-slate-500">Ed25519 (Native) • BBS+ (Abstracted Interface)</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="space-y-5">
        <h3 className="text-3xl font-serif font-bold text-slate-900">Why "Hybrid Minimal"?</h3>
        <p className="text-base text-slate-600 leading-relaxed">
          We didn't test <em>everything</em>. We tested the <strong>tension</strong> points to prove architecture viability.
        </p>
        <div className="space-y-3">
          <div className="p-4 border-l-4 border-purple-500 bg-purple-50/50 rounded-r-xl">
            <strong className="text-purple-900 block text-xs">VC-JWT (Web) vs VC-LD (SSI)</strong>
            <p className="text-xs text-purple-700 mt-1">Can they coexist in one verifier?</p>
          </div>
          <div className="p-4 border-l-4 border-blue-500 bg-blue-50/50 rounded-r-xl">
            <strong className="text-blue-900 block text-xs">Delegation Depth</strong>
            <p className="text-xs text-blue-700 mt-1">Does performance degrade linearly or exponentially?</p>
          </div>
          <div className="p-4 border-l-4 border-slate-500 bg-slate-100/50 rounded-r-xl">
            <strong className="text-slate-900 block text-xs">Optional Anchoring</strong>
            <p className="text-xs text-slate-700 mt-1">What is the real latency cost of blockchain integrity?</p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 18.5. VRO: Verification Result Object ---
export const Slide18_5_VRO = () => (
  <SlideLayout title="Verification Result Object (VRO)" subtitle="Signed, auditable verification outcomes" section="Proposed Framework">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-600">
          <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-3">
            <FileCheck size={28} className="text-blue-600" />
            What is a VRO?
          </h3>
          <p className="text-sm text-blue-800 leading-relaxed mb-4">
            A <strong>Verification Result Object (VRO)</strong> is a cryptographically signed, machine-verifiable outcome that encapsulates the result, rationale, and context of a verification evaluation.
          </p>
          <div className="bg-white p-4 rounded-xl border border-blue-200">
            <p className="text-xs text-blue-700 font-semibold mb-2">Key Properties:</p>
            <ul className="space-y-2 text-xs text-blue-800">
              <li className="flex items-start gap-2">
                <CheckCircle size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span><strong>Signed:</strong> Cryptographically tamper-evident</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span><strong>Portable:</strong> Can be stored, logged, or anchored</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span><strong>Deterministic:</strong> Same input always produces same output</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span><strong>Auditable:</strong> Enables retrospective validation</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600">
          <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-3">
            <ShieldCheck size={28} className="text-emerald-600" />
            Why Required?
          </h3>
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-xl border border-emerald-200">
              <h4 className="font-semibold text-emerald-900 mb-2 text-sm">1. Accountability</h4>
              <p className="text-xs text-emerald-800">
                Provides immutable evidence of verification decisions for compliance and audit trails.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-200">
              <h4 className="font-semibold text-emerald-900 mb-2 text-sm">2. Reproducibility</h4>
              <p className="text-xs text-emerald-800">
                Enables independent re-verification of past decisions under the same or updated policies.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-200">
              <h4 className="font-semibold text-emerald-900 mb-2 text-sm">3. Interoperability</h4>
              <p className="text-xs text-emerald-800">
                Standardized format allows downstream systems to consume verification results without protocol-specific logic.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900 p-6 rounded-2xl shadow-2xl overflow-hidden hover-lift cursor-pointer">
          <div className="bg-slate-800/50 px-4 py-2 flex items-center justify-between border-b border-slate-700 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
            </div>
            <span className="text-xs text-slate-400 font-mono">vro_example.json</span>
          </div>
          
          <div className="font-mono text-xs text-slate-300 leading-relaxed space-y-1">
            <div>{"{"}</div>
            <div className="pl-4"><span className="text-purple-400">"id"</span>: <span className="text-emerald-400">"1735600000123"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"verified"</span>: <span className="text-blue-400">true</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"decision"</span>: <span className="text-emerald-400">"VERIFIED"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"policy_id"</span>: <span className="text-emerald-400">"P-001"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"profile"</span>: <span className="text-emerald-400">"VC-JWT"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"timestamp"</span>: <span className="text-blue-400">1735600000</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"issuer"</span>: <span className="text-emerald-400">"did:example:bank"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"subject"</span>: <span className="text-emerald-400">"did:example:holder"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"delegation_chain_depth"</span>: <span className="text-blue-400">2</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"assurance"</span>: <span className="text-emerald-400">"AAL2"</span>,</div>
            <div className="pl-4"><span className="text-purple-400">"chain_fingerprint"</span>: <span className="text-emerald-400">"a1b2c3d4..."</span></div>
            <div>{"}"}</div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Error Taxonomy</h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 bg-white rounded border border-slate-100">
              <span className="font-mono text-slate-600">E100</span>
              <span className="text-slate-800">FormatError</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-white rounded border border-slate-100">
              <span className="font-mono text-slate-600">E200</span>
              <span className="text-slate-800">ProofError</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-white rounded border border-slate-100">
              <span className="font-mono text-slate-600">E300</span>
              <span className="text-slate-800">ChainError</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-white rounded border border-slate-100">
              <span className="font-mono text-slate-600">E400</span>
              <span className="text-slate-800">ScopeViolation</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-white rounded border border-slate-100">
              <span className="font-mono text-slate-600">E500</span>
              <span className="text-slate-800">PolicyError</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 19. Scenarios ---
export const Slide19_Scenarios = () => (
  <SlideLayout title="Test Scenarios" subtitle="From basic federation to adversarial chains" section="Methodology">
    <div className="grid grid-cols-5 gap-8 h-full py-8">
      {/* S1 */}
      <div className="p-8 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors" style={{ minHeight: '100%' }}>
        <div>
          <div className="text-6xl font-bold text-slate-200 mb-3">S1</div>
          <h4 className="font-bold text-slate-900 mb-3 text-lg">Federated Web</h4>
          <p className="text-sm text-slate-500 leading-relaxed">Standard OIDC4VP flow with VC-JWT.</p>
        </div>
        <div className="mt-8 text-sm font-mono bg-slate-100 text-slate-500 py-2 px-3 rounded text-center uppercase tracking-widest">Baseline</div>
      </div>

      {/* S2 */}
      <div className="p-8 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors" style={{ minHeight: '100%' }}>
        <div>
          <div className="text-6xl font-bold text-slate-200 mb-3">S2</div>
          <h4 className="font-bold text-slate-900 mb-3 text-lg">SSI Native</h4>
          <p className="text-sm text-slate-500 leading-relaxed">DID-based credentials (VC-LD) with StatusList2021.</p>
        </div>
        <div className="mt-8 text-sm font-mono bg-slate-100 text-slate-500 py-2 px-3 rounded text-center uppercase tracking-widest">Format Check</div>
      </div>

      {/* S3 - Core */}
      <div className="p-8 bg-blue-600 rounded-xl shadow-xl flex flex-col justify-between transform scale-105 z-10" style={{ minHeight: '100%' }}>
        <div>
          <div className="text-6xl font-bold text-blue-400 mb-3">S3</div>
          <h4 className="font-bold text-white mb-3 text-lg">Hybrid Agent</h4>
          <p className="text-sm text-blue-100 leading-relaxed">Human Principal → AI Agent. Cross-stack delegation.</p>
        </div>
        <div className="mt-8 text-sm font-mono bg-blue-800 text-blue-200 py-2 px-3 rounded text-center uppercase tracking-widest font-bold">Core Thesis</div>
      </div>

      {/* S4 */}
      <div className="p-8 bg-white rounded-xl border-2 border-red-100 shadow-sm flex flex-col justify-between hover:border-red-300 transition-colors" style={{ minHeight: '100%' }}>
        <div>
          <div className="text-6xl font-bold text-red-100 mb-3">S4</div>
          <h4 className="font-bold text-red-900 mb-3 text-lg">Adversarial</h4>
          <p className="text-sm text-red-700 leading-relaxed">Scope escalation, expired chains, signature tampering.</p>
        </div>
        <div className="mt-8 text-sm font-mono bg-red-50 text-red-800 py-2 px-3 rounded text-center uppercase tracking-widest">Security</div>
      </div>

      {/* S5 */}
      <div className="p-8 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors" style={{ minHeight: '100%' }}>
        <div>
          <div className="text-6xl font-bold text-slate-200 mb-3">S5</div>
          <h4 className="font-bold text-slate-900 mb-3 text-lg">Anchored</h4>
          <p className="text-sm text-slate-500 leading-relaxed">Delegation chains enforced via Blockchain immutability.</p>
        </div>
        <div className="mt-8 text-sm font-mono bg-slate-100 text-slate-500 py-2 px-3 rounded text-center uppercase tracking-widest">Integrity</div>
      </div>
    </div>
  </SlideLayout>
);

// --- 20. Metrics (Perf) ---
export const Slide20_MetricsPerf = () => (
  <SlideLayout title="Empirical Results: Performance" subtitle="N=1,200 requests. Linear scalability confirmed." section="Validation">
    <div className="grid grid-cols-12 gap-10 h-full items-center">
      <div className="col-span-8 h-[450px] bg-white p-5 rounded-2xl border border-slate-100 shadow-lg">
        <LatencyChart />
      </div>

      <div className="col-span-4 space-y-6">
        <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 hover-lift cursor-pointer">
          <h3 className="text-5xl font-bold text-emerald-600 mb-1">~14ms</h3>
          <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">Cost per Hop</p>
          <p className="text-xs text-emerald-700 mt-3 leading-relaxed">
            Verification time grows linearly with delegation depth. Predictable and scalable.
          </p>
        </div>

        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover-lift cursor-pointer">
          <h3 className="text-5xl font-bold text-slate-700 mb-1">2.68ms</h3>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Normalization Cost</p>
          <p className="text-xs text-slate-600 mt-3 leading-relaxed">
            The CVC overhead is constant and negligible, regardless of protocol complexity.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 20.5. Invariant Validation ---
export const Slide20_5_InvariantValidation = () => (
  <SlideLayout title="Correctness & Determinism" subtitle="100% invariant pass rate across all test scenarios" section="Validation">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 shadow-sm hover-lift cursor-pointer">
          <h3 className="text-2xl font-bold text-emerald-900 mb-6 flex items-center gap-3">
            <CheckCircle size={32} className="text-emerald-600 hover-icon" />
            Invariant Pass Rates
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Scope Containment', rate: '100%', color: 'emerald' },
              { name: 'Temporal Validity', rate: '100%', color: 'blue' },
              { name: 'Signature Verification', rate: '100%', color: 'purple' },
              { name: 'Delegation Chain Integrity', rate: '100%', color: 'indigo' },
              { name: 'Structural Validity', rate: '100%', color: 'amber' }
            ].map((invariant, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 hover-lift cursor-pointer">
                <span className="font-semibold text-slate-800">{invariant.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className={`bg-${invariant.color}-600 h-full w-full`}></div>
                  </div>
                  <span className="font-bold text-emerald-700 text-lg">{invariant.rate}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-white rounded-xl border border-emerald-200">
            <p className="text-sm text-emerald-800">
              <strong>1,200 / 1,200 requests</strong> passed all invariants, including non-trivial delegation chains.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100 shadow-sm hover-lift cursor-pointer">
          <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-3">
            <FileCheck size={32} className="text-blue-600 hover-icon" />
            Determinism Validation
          </h3>
          <div className="space-y-4">
            <div className="p-5 bg-white rounded-xl border border-blue-200 hover-lift cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Unique VRO Hashes</h4>
              </div>
              <p className="text-sm text-slate-600">
                All 1,200 verification result hashes were unique, ensuring no collisions.
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-blue-200 hover-lift cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Reproducibility</h4>
              </div>
              <p className="text-sm text-slate-600">
                Repeated executions with identical inputs produced identical outputs (once timestamps fixed).
              </p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-blue-200 hover-lift cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Pure Function Property</h4>
              </div>
              <p className="text-sm text-slate-600">
                Verification behaves as a pure function of the CVC: same input → same output.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-2xl hover-lift cursor-pointer">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
            <ShieldCheck size={28} className="text-blue-400 hover-icon" />
            Fail-Closed Guarantee
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm">
            The verifier never assumes correctness in the absence of proof. Every cryptographic or policy failure halts the process deterministically, avoiding silent bypasses common in federated identity systems.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 21. Metrics (Anchor) ---
export const Slide21_MetricsAnchor = () => (
  <SlideLayout title="The Cost of Integrity" subtitle="To anchor or not to anchor?" section="Validation">
    <div className="grid grid-cols-12 gap-10 h-full items-center">
      <div className="col-span-5 space-y-8">
        <p className="text-xl font-serif text-slate-800 leading-relaxed">
          Blockchain integration provides <strong>tamper-evidence</strong> but comes at a latency cost. 
        </p>
        
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-purple-800 uppercase tracking-wider">With Anchor</span>
              <span className="text-5xl font-bold text-purple-600">77.79ms</span>
            </div>
            <div className="w-full bg-purple-100 h-3 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full w-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Without Anchor</span>
              <span className="text-5xl font-bold text-slate-500">53.30ms</span>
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

      <div className="col-span-7 h-[450px] bg-white p-5 rounded-2xl border border-slate-100 shadow-lg">
        <AnchorChart />
      </div>
    </div>
  </SlideLayout>
);

// --- 21.5. Limitations (Part 1) ---
export const Slide21_5_Limitations_Part1 = () => (
  <SlideLayout title="Limitations" subtitle="Explicit constraints and scope boundaries" section="Validation">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-amber-50 p-7 rounded-2xl border-l-4 border-amber-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-3">
            <AlertTriangle size={28} className="text-amber-600 hover-icon" />
            Resolution Latency
          </h3>
          <p className="text-sm text-amber-800 leading-relaxed">
            DID document retrieval and JWKS lookups are network-bounded. While caching reduces average cost, freshness requirements in policy <em>P</em> cap cache lifetimes, and cold starts can dominate end-to-end latency.
          </p>
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-amber-200">
            <p className="text-xs text-amber-700 italic">
              This is a deployment limitation, not a model limitation, but it influences the observed performance envelope.
            </p>
          </div>
        </div>

        <div className="bg-orange-50 p-7 rounded-2xl border-l-4 border-orange-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-3">
            <Info size={28} className="text-orange-600 hover-icon" />
            Standards Drift
          </h3>
          <p className="text-sm text-orange-800 leading-relaxed">
            Profiles involving SD-JWT, OIDC4VCI/VP, and BBS+ are still maturing across implementations. The verifier mitigates drift by isolating these concerns behind adapters, but long-lived deployments must pin versions and track changes.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-red-50 p-7 rounded-2xl border-l-4 border-red-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-3">
            <XCircle size={28} className="text-red-600 hover-icon" />
            Cryptographic Limitations
          </h3>
          <p className="text-sm text-red-800 leading-relaxed mb-4">
            VC-LD credentials are fully normalized and treated as first-class inputs, but BBS+ signature verification is abstracted behind an interface rather than implemented with production libraries in this prototype.
          </p>
          <div className="space-y-2 text-xs text-red-700">
            <div className="flex items-start gap-2">
              <span className="text-red-500">•</span>
              <span>Holder binding and proof-of-possession are represented structurally (via key identifiers and JWKS entries) rather than via interactive DPoP or mutual TLS exchanges.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-500">•</span>
              <span>StatusList2021 handling follows intended semantics but uses a simplified decoding path.</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-7 rounded-2xl border border-blue-100 shadow-sm hover-lift cursor-pointer">
          <h3 className="text-xl font-bold text-blue-900 mb-4">Scope Boundaries</h3>
          <p className="text-sm text-blue-800 leading-relaxed mb-4">
            The model constrains delegation semantics to explicit, non-escalating DG chains. This increases analyzability and safety but excludes informal or heuristic delegation patterns.
          </p>
          <div className="bg-white/50 p-4 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-700 font-mono italic">
              Such patterns can be layered on top using policy side conditions but do not alter the core verifier.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 21.6. Design Trade-offs (Part 2) ---
export const Slide21_6_DesignTradeoffs = () => (
  <SlideLayout title="Design Trade-offs" subtitle="Balancing competing requirements" section="Validation">
    <div className="grid grid-cols-2 gap-8 h-full items-center">
      <div className="space-y-5">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover-lift cursor-pointer">
          <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
            <Scale size={28} className="text-slate-600 hover-icon" />
            Key Trade-offs
          </h3>
          <div className="space-y-5">
            <div className="p-5 bg-white rounded-xl border-l-4 border-blue-500 shadow-sm hover-border cursor-pointer">
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <ArrowRight size={18} className="text-blue-600 hover-icon" />
                Proof Expressiveness vs. Cost
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                LD-Proofs with BBS+ enable graph-level selective disclosure and unlinkability, but they are heavier than compact JWS. JWTs and SD-JWTs are efficient and widely deployed but less expressive semantically.
              </p>
              <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
                <strong>Solution:</strong> The architecture preserves both options and keeps the verifier neutral by normalizing all artifacts into the CVC.
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl border-l-4 border-purple-500 shadow-sm hover-border cursor-pointer">
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <ArrowRight size={18} className="text-purple-600 hover-icon" />
                Anchoring: Integrity vs. Latency
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                Delegation integrity can be strengthened by optional anchoring of chain commitments. This improves tamper-evidence and cross-domain auditability at the cost of write operations and potential confirmation delays on public ledgers.
              </p>
              <div className="mt-3 p-2 bg-purple-50 rounded text-xs text-purple-700">
                <strong>Solution:</strong> The model treats anchoring as an integrity enhancement, not a dependency, so deployments can enable it where auditability outweighs cost.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="p-5 bg-white rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border cursor-pointer">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <ArrowRight size={18} className="text-emerald-600 hover-icon" />
            Determinism vs. Liveness
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            Determinism and fail-closed semantics, central to auditability, introduce their own trade-offs. Strict failure on any unresolved element prevents silent downgrade, but it also reduces liveness under partial outages of resolution or status services.
          </p>
          <div className="mt-3 p-2 bg-emerald-50 rounded text-xs text-emerald-700">
            <strong>Mitigation:</strong> Policy <em>P</em> can define bounded grace windows for explicitly non-critical fields, yet the default posture remains conservative.
          </div>
        </div>

        <div className="p-5 bg-white rounded-xl border-l-4 border-amber-500 shadow-sm hover-border cursor-pointer">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <ArrowRight size={18} className="text-amber-600 hover-icon" />
            Privacy Residual Risks
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            Privacy is protected by selective disclosure and data minimization, yet residual risks remain. Status queries and anchor reads may leak access patterns if not batched or proxied. Capability descriptors increase transparency but also reveal supported algorithms and policies.
          </p>
          <div className="mt-3 space-y-2 text-xs text-amber-700">
            <div className="flex items-start gap-2">
              <CheckCircle size={12} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <span>Addressed through short-lived sessions and minimal persistent state</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle size={12} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <span>VROs record decisions without exposing subject attributes</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle size={12} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <span>When stronger guarantees are required, deployments can add TEEs, anonymizing relays, or batching strategies</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-2xl hover-lift cursor-pointer">
          <h3 className="text-lg font-bold mb-3 flex items-center gap-3">
            <Info size={24} className="text-blue-400 hover-icon" />
            Design Philosophy
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm">
            The architecture pursues interoperability, verifiability, and privacy under realistic operational constraints. Limitations are understood and scoped, ensuring the framework remains both theoretically sound and practically deployable.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 22. Future Work (New) ---
export const Slide22_FutureWork = () => (
  <SlideLayout title="Future Work" subtitle="Roadmap for production readiness" section="Next Steps">
    <div className="grid grid-cols-3 gap-12 h-full items-center">
      <div className="p-12 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-blue-300 transition-colors">
        <div className="mb-5 p-5 bg-white rounded-xl text-blue-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Database size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">Real Data Integration</h3>
        <p className="text-slate-600 leading-relaxed text-base">
          Validate the architecture with <strong>Live Profile Data</strong> and existing KYC credentials to prove robustness in noisy environments.
        </p>
      </div>

      <div className="p-12 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-purple-300 transition-colors">
        <div className="mb-5 p-5 bg-white rounded-xl text-purple-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Rocket size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">Mainnet Deployment</h3>
        <p className="text-slate-600 leading-relaxed text-base">
          Deploy delegation chain anchors to public ledgers (Ethereum/Polygon) to measure real-world <strong>Gas Costs</strong> and latency impact.
        </p>
      </div>

      <div className="p-12 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col relative overflow-hidden group hover:border-emerald-300 transition-colors">
        <div className="mb-5 p-5 bg-white rounded-xl text-emerald-600 shadow-sm w-fit group-hover:scale-110 transition-transform">
          <Zap size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">Agent Services</h3>
        <p className="text-slate-600 leading-relaxed text-base">
          Develop an "Agent SDK" to allow AI providers (OpenAI, Anthropic) to natively sign <strong>Delegation Grants</strong> without friction.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- 22.5. Theoretical Contributions ---
export const Slide22_5_TheoreticalContributions = () => (
  <SlideLayout title="Theoretical Contributions" subtitle="Four foundational advances in digital identity delegation" section="Summary">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-blue-50 p-8 rounded-2xl border-l-4 border-blue-600 shadow-sm hover-border cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-xl text-2xl font-bold hover-scale">01</div>
            <h3 className="text-2xl font-bold text-slate-900">CVC Normalization</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            Verification becomes a well-defined function over a single, protocol-agnostic object. This reframes interoperability: instead of mapping profiles, we define the minimal common verification state.
          </p>
        </div>

        <div className="bg-purple-50 p-8 rounded-2xl border-l-4 border-purple-600 shadow-sm hover-border cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-purple-600 text-white p-3 rounded-xl text-2xl font-bold hover-scale">02</div>
            <h3 className="text-2xl font-bold text-slate-900">Format Independence</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            The same verification pipeline handles heterogeneous ecosystems (VC-JWT, VC-LD/BBS+, SD-JWT) without duplicating logic. Performance differences are confined to normalization.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-emerald-50 p-8 rounded-2xl border-l-4 border-emerald-600 shadow-sm hover-border cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-emerald-600 text-white p-3 rounded-xl text-2xl font-bold hover-scale">03</div>
            <h3 className="text-2xl font-bold text-slate-900">Delegation as First-Class</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            Delegation Grants separate descriptive statements (VCs) from normative ones (authority). Embodies precise notion of authority reduction: Scope(DG<sub>i+1</sub>) ⊆ Scope(DG<sub>i</sub>).
          </p>
        </div>

        <div className="bg-amber-50 p-8 rounded-2xl border-l-4 border-amber-600 shadow-sm hover-border cursor-pointer">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-amber-600 text-white p-3 rounded-xl text-2xl font-bold hover-scale">04</div>
            <h3 className="text-2xl font-bold text-slate-900">Optional Blockchain</h3>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm">
            Blockchain treated as optional integrity layer, not foundational substrate. Separates cryptographic validity from immutable recording, enabling deployments to choose based on auditability needs.
          </p>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-2xl hover-lift cursor-pointer">
          <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
            <ShieldCheck size={28} className="text-blue-400 hover-icon" />
            Combined Impact
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm">
            Together, these contributions provide a coherent lens for specifying and analyzing verifiable delegation in identity systems spanning both human users and autonomous agents.
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 23. Conclusion ---
export const Slide23_Conclusion = () => (
  <SlideLayout title="Conclusions" subtitle="Towards a verifiable agent economy" section="Summary">
    <div className="grid grid-cols-3 gap-12 h-full items-center">
      <div className="h-full bg-blue-50 p-12 rounded-2xl border border-blue-100 flex flex-col hover-lift cursor-pointer">
        <div className="mb-9 p-5 bg-blue-100 w-fit rounded-xl text-blue-700 hover-icon">
          <GitMerge size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">1. Unified Trust</h3>
        <p className="text-slate-700 leading-relaxed text-base">
          We proved that <strong>protocol independence</strong> is practical. The CVC abstraction allows OIDC and SSI to interoperate without degrading security.
        </p>
      </div>

      <div className="h-full bg-purple-50 p-12 rounded-2xl border border-purple-100 flex flex-col hover-lift cursor-pointer">
        <div className="mb-9 p-5 bg-purple-100 w-fit rounded-xl text-purple-700 hover-icon">
          <Bot size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">2. Sovereign Agency</h3>
        <p className="text-slate-700 leading-relaxed text-base">
          <strong>Delegation Grants</strong> provide the missing "Power of Attorney" for AI. Agents can now act with bounded, verifiable authority.
        </p>
      </div>

      <div className="h-full bg-emerald-50 p-12 rounded-2xl border border-emerald-100 flex flex-col hover-lift cursor-pointer">
        <div className="mb-9 p-5 bg-emerald-100 w-fit rounded-xl text-emerald-700 hover-icon">
          <Database size={72} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">3. Pragmatic Integrity</h3>
        <p className="text-slate-700 leading-relaxed text-base">
          Blockchain is best used as an <strong>optional anchoring layer</strong> for audit trails, rather than a bottleneck for every transaction.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- 24. End ---
export const Slide24_End = () => (
  <div className="w-full h-full flex flex-col justify-center items-center bg-slate-900 text-white p-24 text-center relative overflow-hidden" style={{ width: '1920px', height: '1080px', minWidth: '1920px', minHeight: '1080px', maxWidth: '1920px', maxHeight: '1080px' }}>
    {/* Background Gradient */}
    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
    
    {/* Ambient Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[100px]"></div>

    <div className="relative z-10">
      <div className="mb-10 inline-flex p-8 rounded-full bg-slate-800/50 border border-slate-700">
        <ShieldCheck size={96} className="text-slate-300" strokeWidth={1} />
      </div>

      <h2 className="text-8xl font-serif font-bold mb-16 tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">Thank You</h2>
      
      <div className="w-36 h-1.5 bg-blue-600 mx-auto mb-20 rounded-full"></div>

      <blockquote className="text-3xl text-slate-300 max-w-4xl mx-auto mb-20 font-serif italic leading-relaxed tracking-wide">
        "Guide me by your fidelity and teach me, <br/>
        for you are God my savior, <br/>
        for you I wait all the day long."
        <footer className="text-sm text-slate-500 mt-9 not-italic font-sans tracking-widest uppercase font-bold">- Psalm 25</footer>
      </blockquote>

      <div className="flex flex-col items-center justify-center text-slate-400 border-t border-slate-800 pt-8 w-full max-w-xl mx-auto">
        <p className="text-white font-bold text-2xl tracking-wide">David Ricardo Saavedra Martinez</p>
        <p className="mt-5 text-xl">Master in Systems Engineering and Computing</p>
        <p className="text-slate-500 text-sm mt-5 uppercase tracking-widest">Universidad de los Andes • Colombia</p>
      </div>
    </div>
  </div>
);

// ============================================
// Q&A SECTION - Anticipating Questions
// ============================================

// --- 25. Q&A: Architectural Pivot ---
export const Slide25_QA_ArchitecturalPivot = () => (
  <SlideLayout title="Q&A: The Architectural Pivot" subtitle="Why CVC instead of protocol translators?" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-blue-50 p-8 rounded-2xl border-l-4 border-blue-600 shadow-sm hover-lift">
        <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <Layers size={32} className="text-blue-600 hover-icon" />
          The N:M vs N:1 Problem
        </h3>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="bg-white p-6 rounded-xl border-2 border-red-200 shadow-sm hover-lift">
            <h4 className="font-bold text-red-700 mb-3 text-lg">Point-to-Point Translators</h4>
            <p className="text-sm text-slate-600 mb-4">Every protocol talks to every other:</p>
            <div className="font-mono text-xs text-slate-500 space-y-1 bg-slate-50 p-3 rounded">
              <p>OIDC ↔ VC-LD</p>
              <p>OIDC ↔ SD-JWT</p>
              <p>VC-LD ↔ SD-JWT</p>
              <p className="text-red-600 font-bold mt-2">... N×M translators</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border-2 border-emerald-200 shadow-sm hover-lift">
            <h4 className="font-bold text-emerald-700 mb-3 text-lg">Canonical State (CVC)</h4>
            <p className="text-sm text-slate-600 mb-4">All protocols normalize to one state:</p>
            <div className="font-mono text-xs text-slate-500 space-y-1 bg-slate-50 p-3 rounded">
              <p>OIDC → CVC</p>
              <p>VC-LD → CVC</p>
              <p>SD-JWT → CVC</p>
              <p className="text-emerald-600 font-bold mt-2">... N translators</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-amber-600 shadow-sm hover-border">
        <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Scale size={20} className="text-amber-600 hover-icon" />
          Key Points to Address
        </h4>
        <ul className="space-y-2 text-slate-700 text-sm">
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <span><strong>Scalability:</strong> Adding new protocols requires only N adapters, not N×M</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <span><strong>Trade-off:</strong> One-time normalization cost vs. permanent unified logic</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <span><strong>Future-proof:</strong> Only viable path for extensibility without exponential complexity</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 26. Q&A: Root of Trust Distinction ---
export const Slide26_QA_RootOfTrust = () => (
  <SlideLayout title="Q&A: Root of Trust Distinction" subtitle="Separate but composable trust chains" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl hover-lift">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <ShieldCheck size={32} className="text-blue-400 hover-icon" />
          Two Independent Trust Roots
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-blue-900/50 p-6 rounded-xl border border-blue-700 hover-lift">
            <h4 className="font-bold text-blue-300 mb-3 text-lg flex items-center gap-2">
              <Key size={20} className="hover-icon" />
              Trust for Identity
            </h4>
            <p className="text-sm text-slate-300 mb-3">Originates from:</p>
            <p className="font-bold text-white text-base mb-2">Issuer of Verifiable Credential</p>
            <p className="text-xs text-slate-400">Answers: "Who is this person?"</p>
            <p className="text-xs text-slate-400 mt-2">Example: Government issues passport VC</p>
          </div>
          <div className="bg-purple-900/50 p-6 rounded-xl border border-purple-700 hover-lift">
            <h4 className="font-bold text-purple-300 mb-3 text-lg flex items-center gap-2">
              <FileKey size={20} className="hover-icon" />
              Trust for Authorization
            </h4>
            <p className="text-sm text-slate-300 mb-3">Originates from:</p>
            <p className="font-bold text-white text-base mb-2">Signer of Delegation Grant</p>
            <p className="text-xs text-slate-400">Answers: "Who can act?"</p>
            <p className="text-xs text-slate-400 mt-2">Example: Principal signs DG for agent</p>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 p-6 rounded-xl border-l-4 border-emerald-600 shadow-sm hover-border">
        <h4 className="font-bold text-slate-900 mb-3">Key Points to Address</h4>
        <ul className="space-y-2 text-slate-700 text-sm">
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span>These are <strong>separate but composable</strong> trust roots</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span>Verifier must establish trust in <strong>both chains</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span>DG signer must be a <strong>Holder of valid credential</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
            <span>This enables <strong>composable trust</strong> without conflating identity and authorization</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 27. Q&A: Unknown Status Scenario ---
export const Slide27_QA_UnknownStatus = () => (
  <SlideLayout title="Q&A: Handling Unknown Status" subtitle="Fail-closed model and liveness trade-offs" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-red-50 p-8 rounded-2xl border-l-4 border-red-600 shadow-sm hover-lift">
        <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
          <AlertTriangle size={32} className="text-red-600 hover-icon" />
          The Problem: Status Service Unreachable
        </h3>
        <p className="text-slate-700 leading-relaxed mb-6">
          Our <strong>fail-closed model</strong> demands fresh revocation status. When the Status Service (L0) is unreachable, 
          the verifier <em>cannot assume "valid"</em>. This creates a fundamental liveness/security trade-off.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-sm hover-border">
          <h4 className="font-bold text-red-700 mb-3 text-lg flex items-center gap-2">
            <XCircle size={20} className="hover-icon" />
            Option 1: Strict Fail
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Verification fails immediately when status cannot be verified. Maximum security, minimum liveness.
          </p>
          <div className="bg-red-50 p-3 rounded text-xs text-red-700 border border-red-200">
            <strong>Use case:</strong> High-security scenarios where revocation status is critical
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-amber-500 shadow-sm hover-border">
          <h4 className="font-bold text-amber-700 mb-3 text-lg flex items-center gap-2">
            <Info size={20} className="hover-icon" />
            Option 2: Conditional Pass
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Verification passes but VRO includes a <strong>caveat</strong> indicating "status check bypassed". 
            Shifts liability/decision to the relying party's policy.
          </p>
          <div className="bg-amber-50 p-3 rounded text-xs text-amber-700 border border-amber-200">
            <strong>Use case:</strong> Scenarios where partial availability is acceptable
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Response Framework</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>This is a <strong>policy decision</strong>, not a system limitation</span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>VRO structure supports <strong>both approaches</strong> transparently</span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Choice depends on <strong>security requirements</strong> vs. <strong>liveness needs</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Can be configured per <strong>verification context</strong> or <strong>relying party policy</strong></span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 28. Q&A: DG vs OAuth Comparison ---
export const Slide28_QA_DGvsOAuth = () => (
  <SlideLayout title="Q&A: DG vs OAuth 2.0 Token" subtitle="Lifecycle comparison of artifacts" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border-2 border-blue-200 shadow-lg hover-lift">
          <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-3">
            <Server size={28} className="text-blue-600 hover-icon" />
            OAuth 2.0 Token
          </h3>
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-blue-700 uppercase mb-2">Nature</p>
              <p className="text-sm text-slate-700">Opaque session handle</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-blue-700 uppercase mb-2">Issuance</p>
              <p className="text-sm text-slate-700">Server-issued</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-blue-700 uppercase mb-2">Validation</p>
              <p className="text-sm text-slate-700">Introspection back to issuer</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-blue-700 uppercase mb-2">Lifecycle</p>
              <p className="text-sm text-slate-700 font-mono">Closed loop</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border-2 border-purple-200 shadow-lg hover-lift">
          <h3 className="text-xl font-bold text-purple-900 mb-6 flex items-center gap-3">
            <FileKey size={28} className="text-purple-600 hover-icon" />
            Delegation Grant (DG)
          </h3>
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-purple-700 uppercase mb-2">Nature</p>
              <p className="text-sm text-slate-700">Self-contained proof</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-purple-700 uppercase mb-2">Issuance</p>
              <p className="text-sm text-slate-700">User/Principal-issued</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-purple-700 uppercase mb-2">Validation</p>
              <p className="text-sm text-slate-700">Cryptography + public ledgers</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg hover-lift">
              <p className="text-xs font-bold text-purple-700 uppercase mb-2">Lifecycle</p>
              <p className="text-sm text-slate-700 font-mono">Open, verifiable graph</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 flex items-center gap-2">
          <GitMerge size={20} className="text-blue-400 hover-icon" />
          Key Points to Emphasize
        </h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>OAuth: <strong>Server-dependent</strong>, closed loop, requires introspection</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>DG: <strong>Self-contained</strong>, portable, verifiable by any party</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>DG enables <strong>open ecosystems</strong> without central authority</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Lifecycle: OAuth is <strong>session-based</strong>, DG is <strong>artifact-based</strong></span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 29. Q&A: Wallet's New Role ---
export const Slide29_QA_WalletRole = () => (
  <SlideLayout title="Q&A: The Wallet's New Role" subtitle="From credential holder to delegation manager" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl border-l-4 border-purple-600 shadow-sm hover-lift">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">
          Evolution: Container → Management Interface
        </h3>
        <p className="text-slate-700 leading-relaxed mb-6">
          Future wallets for this system aren't just containers. They must become <strong>Delegation Management Interfaces</strong>, 
          defining a new software category.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="bg-purple-600 text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center text-xl font-bold mb-4 hover-icon">01</div>
          <h4 className="font-bold text-slate-900 mb-2">Visualize Scope</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Present complex scope and constraints in human-readable format for user approval before delegation issuance.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <div className="bg-blue-600 text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center text-xl font-bold mb-4 hover-icon">02</div>
          <h4 className="font-bold text-slate-900 mb-2">Lifecycle Management</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Manage issued DGs: revoke, renew, monitor usage, and track delegation chains.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="bg-emerald-600 text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center text-xl font-bold mb-4 hover-icon">03</div>
          <h4 className="font-bold text-slate-900 mb-2">Signing Proxy</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Potentially sign DGs on behalf of the holder, becoming a secure signing proxy with user consent.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Discussion Points</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Transforms wallets from <strong>passive storage</strong> to <strong>active infrastructure</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Requires new <strong>UX paradigms</strong> for scope visualization</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Needs <strong>security models</strong> for signing proxy functionality</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Defines a new <strong>software category</strong> beyond credential wallets</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 30. Q&A: Economic Model ---
export const Slide30_QA_EconomicModel = () => (
  <SlideLayout title="Q&A: Economic Model" subtitle="Who runs the Trust Gateway and why?" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600 shadow-sm hover-border">
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          The Gateway is Infrastructure, Not Authority
        </h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          The Trust Gateway's value is not in being a trust authority, but in providing critical 
          <strong> interoperability-as-a-service</strong>, billing per verification.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border-l-4 border-indigo-500 shadow-sm hover-border">
          <div className="bg-indigo-600 text-white p-2 rounded-lg text-xs font-bold uppercase mb-3 text-center">Consortium-Run</div>
          <h4 className="font-bold text-slate-900 mb-2 text-sm">Industry Sectors</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Banking, healthcare, or government sectors operate shared gateways for their ecosystem.
          </p>
          <p className="text-xs text-indigo-600 mt-3 font-semibold">Example: Banking consortium</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="bg-purple-600 text-white p-2 rounded-lg text-xs font-bold uppercase mb-3 text-center">Verifier-Run</div>
          <h4 className="font-bold text-slate-900 mb-2 text-sm">Large Platforms</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Major platforms deploy private gateways to normalize inputs from diverse sources.
          </p>
          <p className="text-xs text-purple-600 mt-3 font-semibold">Example: Cloud providers</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="bg-emerald-600 text-white p-2 rounded-lg text-xs font-bold uppercase mb-3 text-center">Cloud Utility</div>
          <h4 className="font-bold text-slate-900 mb-2 text-sm">Paid API Service</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Commercial service offering normalization and verification APIs on a pay-per-use model.
          </p>
          <p className="text-xs text-emerald-600 mt-3 font-semibold">Example: AWS, Azure</p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Response Framework</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>All models are <strong>architecturally viable</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Choice depends on <strong>business model</strong> and <strong>ecosystem needs</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Gateway provides <strong>interoperability-as-a-service</strong>, not trust authority</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Core verification logic remains <strong>independent</strong> of deployment model</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 31. Q&A: Scope Formalization ---
export const Slide31_QA_ScopeFormalization = () => (
  <SlideLayout title="Q&A: Formalizing Scope" subtitle="From JSON strings to policy language" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-amber-600 shadow-sm hover-border">
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          Current State: Placeholder Schema
        </h3>
        <p className="text-slate-700 leading-relaxed text-sm mb-4">
          The scope field in the DG schema is currently a <strong>placeholder</strong> for a future, formal policy language.
        </p>
        <div className="bg-white p-4 rounded-lg font-mono text-xs text-slate-600 border border-amber-200">
          <p className="text-amber-700 font-bold mb-2">Current:</p>
          <p>"scope": "sign_doc, transfer_funds"</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border-l-4 border-blue-600 shadow-sm hover-border">
        <h4 className="font-bold text-slate-900 mb-4 text-lg">The Real Requirement</h4>
        <p className="text-slate-700 leading-relaxed mb-6">
          We need a <strong>machine-reason-able language</strong> for actions and resources that supports:
        </p>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0 hover-icon" />
            <div>
              <p className="font-semibold text-slate-900 text-sm">Composition</p>
              <p className="text-xs text-slate-600">Combine multiple actions and constraints</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0 hover-icon" />
            <div>
              <p className="font-semibold text-slate-900 text-sm">Validation</p>
              <p className="text-xs text-slate-600">Machine-verifiable policy evaluation</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0 hover-icon" />
            <div>
              <p className="font-semibold text-slate-900 text-sm">Standards Alignment</p>
              <p className="text-xs text-slate-600">Based on ODRL or Rego policy languages</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Key Points to Address</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Current scope is a <strong>placeholder</strong>—acknowledge this limitation</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Contribution: <strong>container (DG)</strong> and <strong>enforcement point (L2)</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Policy language can be <strong>pluggable</strong>—ODRL, Rego, or future standards</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Architecture supports <strong>evolution</strong> without structural changes</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 32. Q&A: Super App Integration ---
export const Slide32_QA_SuperAppIntegration = () => (
  <SlideLayout title="Q&A: Super App Integration" subtitle="Concrete example: WeChat integration pathway" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl border-l-4 border-green-600 shadow-sm hover-lift">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">
          Hypothetical Integration: WeChat
        </h3>
        <p className="text-slate-700 leading-relaxed">
          A concrete example of how a "Super App" could integrate without opening its internal systems.
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">1</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-2">Deploy Private Trust Gateway</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                WeChat deploys a private Trust Gateway with an adapter for its internal auth tokens (WeChat Pay, Mini Programs).
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-purple-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">2</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-2">User Issues DGs</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                WeChat users can issue Delegation Grants from their WeChat identity to external AI agents, 
                using their existing WeChat authentication.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">3</div>
            <div>
              <h4 className="font-bold text-slate-900 mb-2">External Verification</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                For external verifiers, it's just another profile (<code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">vc-wechat-jwt</code>). 
                No need for WeChat to open its internal systems—just attest to delegations externally.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Discussion Points</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Enables <strong>interoperability</strong> without exposing internal systems</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Preserves <strong>privacy</strong>—no need to open internal auth systems</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Gateway adapter handles <strong>protocol translation</strong> internally</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>External verifiers see <strong>normalized profile</strong>, not internal structure</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Applicable to any <strong>super app</strong> or <strong>platform</strong> seeking interoperability</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 33. Q&A: Proof of Possession ---
export const Slide33_QA_ProofOfPossession = () => (
  <SlideLayout title="Q&A: Delegate's Proof-of-Possession" subtitle="Critical security detail" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-600 shadow-sm hover-border">
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          The Security Subtlety
        </h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          The DG's <code className="bg-white px-2 py-1 rounded text-xs font-mono border border-red-200">key_binding</code> links it to a delegate's public key. 
          But this alone is not sufficient—we need <strong>active proof of possession</strong>.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-sm hover-border">
          <h4 className="font-bold text-red-700 mb-3 text-lg flex items-center gap-2">
            <AlertTriangle size={20} className="hover-icon" />
            The Risk
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Without proof-of-possession, a stolen DG artifact could be replayed by anyone who intercepts it.
          </p>
          <div className="bg-red-50 p-3 rounded text-xs text-red-700 font-mono border border-red-200">
            Attacker steals DG → Replays to verifier → Unauthorized access
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <h4 className="font-bold text-emerald-700 mb-3 text-lg flex items-center gap-2">
            <ShieldCheck size={20} className="hover-icon" />
            The Solution
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            During presentation, the delegate must prove possession of the private key in a way <strong>bound to the specific verification request</strong>.
          </p>
          <div className="bg-emerald-50 p-3 rounded text-xs text-emerald-700 font-mono border border-emerald-200">
            DPoP (Demonstrating Proof-of-Possession) binds signature to request
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-4 flex items-center gap-2">
          <Fingerprint size={20} className="text-blue-400 hover-icon" />
          Key Points to Address
        </h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span><strong>key_binding alone is insufficient</strong>—need active proof of possession</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Delegate must prove <strong>control of private key</strong> bound to request</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Prevents <strong>replay attacks</strong>—stolen DG cannot be reused</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>DPoP or similar mechanism provides <strong>request-binding</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>This is <strong>active authentication</strong>, not passive credential presentation</span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

// --- 34. Q&A: Production Gaps ---
export const Slide34_QA_ProductionGaps = () => (
  <SlideLayout title="Q&A: From Prototype to Production" subtitle="The three critical gaps" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-5xl mx-auto space-y-6">
      <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600 shadow-sm hover-border">
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          The Thesis Provides the Blueprint
        </h3>
        <p className="text-slate-700 leading-relaxed text-sm">
          This is the engineering work required to move from academic prototype to production-ready system.
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-6 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-purple-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">01</div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Cryptographic Completeness</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Swap abstract interfaces for audited libraries implementing BBS+ signatures, Post-Quantum Cryptography (PQC), 
                and production-grade key management.
              </p>
              <div className="bg-purple-50 p-3 rounded text-xs text-purple-700 border border-purple-200">
                <strong>Requirement:</strong> Security audits, side-channel resistance, hardware security modules
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">02</div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Operational Robustness</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Add monitoring, caching, rate limiting, and key management for L0/L1 services. 
                Implement failover, load balancing, and distributed deployment patterns.
              </p>
              <div className="bg-blue-50 p-3 rounded text-xs text-blue-700 border border-blue-200">
                <strong>Requirement:</strong> 99.9% uptime, sub-second latency, horizontal scaling
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3 rounded-lg text-xl font-bold hover-icon">03</div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Ecosystem Tooling</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Build the wallets, admin dashboards, developer SDKs, and testing frameworks that make the architecture 
                usable by real developers and end users.
              </p>
              <div className="bg-emerald-50 p-3 rounded text-xs text-emerald-700 border border-emerald-200">
                <strong>Requirement:</strong> Developer experience, user onboarding, documentation, examples
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-3 text-blue-400">Response Framework</h4>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>These are <strong>engineering challenges</strong>, not architectural flaws</span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Thesis provides <strong>theoretical foundation</strong> and <strong>architectural blueprint</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Production requires <strong>systematic implementation</strong> of operational concerns</span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Each gap has <strong>known solutions</strong>—the architecture enables them</span>
          </li>
          <li className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Future work focuses on <strong>tooling</strong> and <strong>ecosystem maturity</strong></span>
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);