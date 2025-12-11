import React, { useState } from 'react';
import { User, Bot, ShieldCheck, FileKey, Server, ArrowRight, GitMerge, Database, Globe, Cpu, AlertTriangle, Key, FileCheck, BookOpen, Router, GraduationCap, Briefcase, Workflow, Layers, Code, Scale, Activity, Rocket, Zap, Lock, Eye, CheckCircle, Fingerprint, TrendingDown, XCircle, Info, ChevronRight, Building2, Wallet, Coins, FileText, ShoppingBag, Mail, Link2, Table, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LatencyChart, AnchorChart } from './Charts';
import { UniandesLogo } from './UniandesLogo';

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
          <UniandesLogo size={60} />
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
        <div className="mb-12 p-7 border border-slate-700 rounded-3xl bg-slate-800/30 backdrop-blur-sm shadow-2xl ring-1 ring-white/10 flex items-center justify-center">
          <UniandesLogo 
            size={80} 
            style={{ 
              filter: 'brightness(2) invert(1) hue-rotate(0deg) saturate(0.15) brightness(0.85)',
              mixBlendMode: 'screen'
            }} 
          />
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
          <p className="text-4xl font-semibold text-slate-100">Digital Identity Delegation</p>
          <p className="text-slate-400 text-base mt-3">OIDC • SSI • Zero Knowledge • AI Agents</p>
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
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 group-hover:bg-emerald-100 transition-colors flex-shrink-0"><Scale size={32} /></div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Interdisciplinary Lens</h3>
            <p className="text-base text-slate-600 mt-1 leading-relaxed">
              <strong>Lawyer and digital animator</strong> without a traditional technical background. Technology experience as <span className="font-semibold text-emerald-700">Product Manager</span>, <span className="font-semibold text-emerald-700">Project Manager</span>, and <span className="font-semibold text-emerald-700">founder</span>.
            </p>
          </div>
        </div>
        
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
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl flex flex-col justify-center items-center text-center relative overflow-hidden text-white h-full hover-lift cursor-pointer">
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)`,
          backgroundSize: '20px 20px'
        }}></div>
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

// --- 3. Digital Identity Paradigms ---
export const Slide03_DigitalIdentityParadigms = () => (
  <SlideLayout title="Digital Identity: Two Paradigms" subtitle="Understanding the landscape before introducing agents" section="Context">
    <div className="grid grid-cols-2 gap-8 h-full items-center">
      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-600 hover-border cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <Server size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Federated Identity</h3>
          </div>
          <p className="text-slate-700 text-base leading-relaxed mb-3">
            <strong>Centralized approach:</strong> Identity anchored in trusted providers. Users authenticate once, access multiple services through Single Sign-On.
          </p>
          <p className="text-slate-600 text-sm italic">
            Trust flows through centralized identity providers
          </p>
        </div>

        <div className="bg-indigo-50 p-6 rounded-2xl border-l-4 border-indigo-600 hover-border cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-600 text-white p-3 rounded-xl">
              <Key size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Self-Sovereign Identity</h3>
          </div>
          <p className="text-slate-700 text-base leading-relaxed mb-3">
            <strong>Decentralized approach:</strong> Users control their own identifiers and credentials. No central authority required.
          </p>
          <p className="text-slate-600 text-sm italic">
            Trust flows through cryptographic proofs and verifiable credentials
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl hover-lift cursor-pointer">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <GitMerge size={32} className="text-blue-400" />
            The Fundamental Tension
          </h3>
          <div className="space-y-4 text-base">
            <p className="text-slate-300 leading-relaxed">
              These paradigms represent <strong>different philosophies</strong> about who controls identity and how trust is established.
            </p>
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
              <p className="text-slate-200 text-sm leading-relaxed">
                <strong className="text-blue-400">Federated:</strong> Trust flows through centralized providers<br/>
                <strong className="text-indigo-400">SSI:</strong> Trust flows through cryptographic proofs
              </p>
            </div>
            <div className="pt-4 border-t border-slate-700">
              <p className="text-slate-300 text-sm leading-relaxed">
                Both approaches were designed for <strong>human-to-service</strong> interactions. Neither was architected for a new class of participants: <span className="text-purple-400 font-semibold">autonomous AI agents</span>.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl border-2 border-purple-200 hover-border cursor-pointer">
          <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
            <AlertTriangle size={20} className="text-purple-600" />
            The Missing Bridge
          </h4>
          <p className="text-slate-700 text-sm leading-relaxed">
            How can agents act on behalf of users across <strong>both paradigms</strong> while maintaining verifiable authorization and auditability?
          </p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 7. The Agent Challenge ---
export const Slide07_AgentChallenge = () => (
  <SlideLayout title="The Agent Gap" subtitle="A new class of participants breaks existing identity models" section="The Problem">
    <div className="grid grid-cols-12 gap-8 h-full items-center">
      <div className="col-span-5 space-y-5">
        <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-600 mb-4">
          <p className="text-sm text-purple-900 font-semibold mb-2">The New Reality</p>
          <p className="text-base text-slate-700 leading-relaxed">
            AI agents are becoming <strong>first-class participants</strong> in digital ecosystems, acting autonomously on behalf of users.
          </p>
        </div>
        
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
          Today, we hand over <strong>API Keys</strong> or <strong>Session Cookies</strong>: "God Mode" access that is total, opaque, and hard to revoke. There's no verifiable way to prove <em>who authorized whom</em> or <em>what scope</em> was granted.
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

// --- 5. State of the Art (Fed) ---
export const Slide05_StateArt_Fed = () => (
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

// --- 8. Problem Statement ---
export const Slide08_Problem = () => (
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
          <div className="text-slate-300 mb-3 flex justify-center"><Scale size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Unaccountable</h4>
          <p className="text-slate-500 text-xs">No distinct audit trail for <em>who authorized whom</em>.</p>
        </div>
        <div className="p-5 border-2 border-slate-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="text-slate-300 mb-3 flex justify-center"><GitMerge size={56} strokeWidth={1} /></div>
          <h4 className="text-lg font-bold text-slate-800 mb-1">Non-Interoperable</h4>
          <p className="text-slate-500 text-xs">Cannot bridge Federated and SSI paradigms.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 9. Solution Overview ---
export const Slide09_Solution_Overview = () => (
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
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full p-8 shadow-xl border-4 border-blue-600">
            <ShieldCheck className="stroke-blue-600" size={64} strokeWidth={2.5} />
          </div>
          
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

// --- 10. Tetrahedron ---
export const Slide10_Tetrahedron = () => {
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
                  <path d="M 200 80 L 80 320 L 320 320 Z" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8,4" />
                  {/* Connecting lines */}
                  <line x1="200" y1="80" x2="80" y2="320" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="200" y1="80" x2="320" y2="320" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="80" y1="320" x2="320" y2="320" stroke="#cbd5e1" strokeWidth="2.5" />
                </svg>

                {/* Top Vertex: Identity Holder */}
                <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-full flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <User className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-lg shadow-lg">
                    <span className="font-bold text-xs uppercase tracking-wide">Identity Holder</span>
                  </div>
                </div>

                {/* Bottom Left: Issuer */}
                <div className="absolute bottom-[8%] left-[12%] flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-xl flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <FileKey className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-slate-600 text-white px-3 py-1 rounded-lg shadow-lg">
                    <span className="font-bold text-xs uppercase tracking-wide">Issuer</span>
                  </div>
                </div>

                {/* Bottom Right: Verifier */}
                <div className="absolute bottom-[8%] right-[12%] flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-xl flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <ShieldCheck className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-emerald-600 text-white px-3 py-1 rounded-lg shadow-lg">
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

                {/* Top Vertex (Apex): Identity Holder - Centered horizontally */}
                <div className="absolute top-[-5%] left-1/2 -translate-x-1/2 flex flex-col items-center z-30">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-full flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <User className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-lg shadow-lg">
                    <span className="font-bold text-xs uppercase tracking-wide">Identity Holder</span>
                  </div>
                </div>

                {/* Bottom-Left Vertex: Issuer - (100, 280) */}
                <div className="absolute bottom-[35%] left-[5%] flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-xl flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <FileKey className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-slate-600 text-white px-3 py-1 rounded-lg shadow-lg">
                    <span className="font-bold text-xs uppercase tracking-wide">Issuer</span>
                  </div>
                </div>

                {/* Bottom-Right Vertex: Delegate - (300, 280) */}
                <div className="absolute bottom-[35%] right-[5%] flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-xl flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <Bot className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-purple-600 text-white px-3 py-1 rounded-lg shadow-lg">
                    <span className="font-bold text-xs uppercase tracking-wide">Delegate</span>
                  </div>
                </div>

                {/* Bottom-Center Vertex: Verifier - Centered horizontally */}
                <div className="absolute bottom-[-8%] left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                  <div className="w-20 h-20 bg-white shadow-xl rounded-xl flex items-center justify-center border-4 border-blue-600 transform hover:scale-110 transition-transform mb-2">
                    <ShieldCheck className="stroke-blue-600" size={36} strokeWidth={2.5} />
                  </div>
                  <div className="bg-emerald-600 text-white px-3 py-1 rounded-lg shadow-lg">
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
    <div className="flex flex-col gap-8 h-full">
      <div className="flex gap-16 items-start">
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
      <div className="mt-auto p-6 bg-blue-50 rounded-2xl border-l-4 border-blue-600">
        <div className="flex items-center gap-3 mb-5">
          <strong className="text-blue-700 text-lg">Example: Power of Attorney</strong>
        </div>
        <div className="flex items-center justify-center gap-4 mb-4">
          {/* User */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-blue-600 shadow-md">
              <User size={36} className="text-blue-700" />
            </div>
            <span className="text-sm font-bold text-slate-800">You</span>
          </div>
          
          {/* Arrow */}
          <ArrowRight size={28} className="text-blue-600 flex-shrink-0" />
          
          {/* Document */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center border-4 border-amber-600 shadow-md">
              <FileText size={32} className="text-amber-700" />
            </div>
            <span className="text-sm font-bold text-slate-800">Sign PoA</span>
          </div>
          
          {/* Arrow */}
          <ArrowRight size={28} className="text-blue-600 flex-shrink-0" />
          
          {/* Lawyer */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-emerald-600 shadow-md">
              <Briefcase size={32} className="text-emerald-700" />
            </div>
            <span className="text-sm font-bold text-slate-800">Lawyer</span>
          </div>
          
          {/* Arrow */}
          <ArrowRight size={28} className="text-blue-600 flex-shrink-0" />
          
          {/* Court */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center border-4 border-purple-600 shadow-md">
              <Scale size={32} className="text-purple-700" />
            </div>
            <span className="text-sm font-bold text-slate-800">Court</span>
          </div>
        </div>
        <p className="text-slate-700 text-sm text-center leading-relaxed font-medium">
          You sign a document → Lawyer presents it → Court verifies authority
        </p>
        <p className="text-slate-600 text-xs text-center mt-2 italic">
          The Delegation Grant works the same way for AI agents
        </p>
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

// --- 16.5. Blockchain Integration ---
export const Slide16_5_BlockchainIntegration = () => (
  <SlideLayout title="Blockchain Integration" subtitle="Optional anchoring layer for auditability and integrity" section="Proposed Framework">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
      {/* Main Concept */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl border-l-4 border-purple-600 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-purple-600 text-white p-3 rounded-lg flex-shrink-0">
            <Coins size={24} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Blockchain as Optional L0/L1 Service</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Blockchain is integrated as an <strong>optional enhancement</strong>, not a dependency. It operates at the Trust Anchors layer (L0/L1) 
              to provide tamper-evident ordering and cross-domain auditability for Delegation Grants.
            </p>
          </div>
        </div>
      </div>

      {/* Integration Points */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-3 text-lg flex items-center gap-2">
            <Link2 size={20} className="text-blue-600" />
            Anchoring Mechanism
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            Delegation Grants can be anchored to public ledgers (Ethereum, Polygon) by storing cryptographic commitments 
            without exposing sensitive DG contents.
          </p>
          <div className="bg-blue-50 p-3 rounded text-xs text-blue-800 border border-blue-200 font-mono">
            anchor = hash(DG_id || timestamp || chain_context)
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-3 text-lg flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-600" />
            Verification Pipeline Integration
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            During <strong>Delegation Chain Evaluation</strong> (Step 4), the Verification Engine can optionally verify 
            blockchain anchors to ensure tamper-evident ordering and detect replay attacks.
          </p>
          <div className="bg-emerald-50 p-3 rounded text-xs text-emerald-800 border border-emerald-200">
            Optional: Verify anchor exists on-chain → Confirm ordering
          </div>
        </div>
      </div>

      {/* Benefits and Trade-offs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <CheckCircle size={18} className="text-purple-600" />
            Tamper-Evidence
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Immutable audit trail prevents modification of delegation history. Any attempt to alter the chain is detectable.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border-l-4 border-indigo-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <Globe size={18} className="text-indigo-600" />
            Cross-Domain Auditability
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Enables verification across organizational boundaries without requiring shared infrastructure or trust relationships.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border-l-4 border-amber-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <Activity size={18} className="text-amber-600" />
            Latency Trade-off
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Adds ~24.5ms latency per verification. Policy-driven: enable where auditability outweighs speed requirements.
          </p>
        </div>
      </div>

      {/* Key Design Principles */}
      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl">
        <h4 className="font-bold mb-4 flex items-center gap-2 text-lg">
          <Layers size={20} className="text-blue-400" />
          Design Principles
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Optional, not required:</strong> Framework functions without blockchain</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Privacy-preserving:</strong> Only commitments stored, not DG contents</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Policy-driven:</strong> Enable per-deployment based on risk profile</span>
              </li>
            </ul>
          </div>
          <div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Cost-effective:</strong> Target &lt;$0.10 per anchor on public ledgers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Interoperable:</strong> Works with Ethereum, Polygon, or any EVM-compatible chain</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Deterministic:</strong> Verification remains deterministic with or without anchors</span>
              </li>
            </ul>
          </div>
        </div>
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

// --- 19. Scenarios ---
export const Slide19_Scenarios = () => (
  <SlideLayout title="Test Scenarios" subtitle="From basic federation to adversarial chains" section="Methodology">
    <div className="flex flex-col h-full">
      <div className="mb-6 bg-blue-50 p-4 rounded-xl border-l-4 border-blue-600">
        <p className="text-sm text-slate-700 leading-relaxed">
          <strong>Batch Execution:</strong> 1,200 synthetic requests randomly mixing S1-S3 patterns with varying delegation depths (0-3) 
          and optional blockchain anchoring. All requests validated against verification invariants.
        </p>
      </div>
      
      <div className="grid grid-cols-5 gap-6 flex-1">
        {/* S1 */}
        <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="text-5xl font-bold text-slate-200 mb-2">S1</div>
            <h4 className="font-bold text-slate-900 mb-2 text-base">Federated Web</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">Standard OIDC4VP flow with VC-JWT.</p>
            <div className="bg-slate-50 p-2 rounded border border-slate-200">
              <div className="text-xs text-slate-400 mb-1">Requests</div>
              <div className="text-lg font-bold text-slate-700">~286</div>
              <div className="text-[10px] text-slate-500 mt-1">Depth 0 baseline</div>
            </div>
          </div>
          <div className="mt-4 text-xs font-mono bg-slate-100 text-slate-500 py-1.5 px-2 rounded text-center uppercase tracking-widest">Baseline</div>
        </div>

        {/* S2 */}
        <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="text-5xl font-bold text-slate-200 mb-2">S2</div>
            <h4 className="font-bold text-slate-900 mb-2 text-base">SSI Native</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">DID-based credentials (VC-LD) with StatusList2021.</p>
            <div className="bg-slate-50 p-2 rounded border border-slate-200">
              <div className="text-xs text-slate-400 mb-1">Requests</div>
              <div className="text-lg font-bold text-slate-700">~279</div>
              <div className="text-[10px] text-slate-500 mt-1">Mixed depths</div>
            </div>
          </div>
          <div className="mt-4 text-xs font-mono bg-slate-100 text-slate-500 py-1.5 px-2 rounded text-center uppercase tracking-widest">Format Check</div>
        </div>

        {/* S3 - Core */}
        <div className="p-6 bg-blue-600 rounded-xl shadow-xl flex flex-col justify-between transform scale-105 z-10">
          <div>
            <div className="text-5xl font-bold text-blue-400 mb-2">S3</div>
            <h4 className="font-bold text-white mb-2 text-base">Hybrid Agent</h4>
            <p className="text-xs text-blue-100 leading-relaxed mb-3">Human Principal → AI Agent. Cross-stack delegation.</p>
            <div className="bg-blue-800/50 p-2 rounded border border-blue-400/30">
              <div className="text-xs text-blue-200 mb-1">Requests</div>
              <div className="text-lg font-bold text-white">~635</div>
              <div className="text-[10px] text-blue-200 mt-1">Depths 1-3</div>
            </div>
          </div>
          <div className="mt-4 text-xs font-mono bg-blue-800 text-blue-200 py-1.5 px-2 rounded text-center uppercase tracking-widest font-bold">Core Thesis</div>
        </div>

        {/* S4 */}
        <div className="p-6 bg-white rounded-xl border-2 border-red-100 shadow-sm flex flex-col justify-between hover:border-red-300 transition-colors">
          <div>
            <div className="text-5xl font-bold text-red-100 mb-2">S4</div>
            <h4 className="font-bold text-red-900 mb-2 text-base">Adversarial</h4>
            <p className="text-xs text-red-700 leading-relaxed mb-3">Scope escalation, expired chains, signature tampering.</p>
            <div className="bg-red-50 p-2 rounded border border-red-200">
              <div className="text-xs text-red-400 mb-1">Requests</div>
              <div className="text-lg font-bold text-red-700">All</div>
              <div className="text-[10px] text-red-500 mt-1">Invariant checks</div>
            </div>
          </div>
          <div className="mt-4 text-xs font-mono bg-red-50 text-red-800 py-1.5 px-2 rounded text-center uppercase tracking-widest">Security</div>
        </div>

        {/* S5 */}
        <div className="p-6 bg-white rounded-xl border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="text-5xl font-bold text-slate-200 mb-2">S5</div>
            <h4 className="font-bold text-slate-900 mb-2 text-base">Anchored</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">Delegation chains enforced via Blockchain immutability.</p>
            <div className="bg-slate-50 p-2 rounded border border-slate-200">
              <div className="text-xs text-slate-400 mb-1">Requests</div>
              <div className="text-lg font-bold text-slate-700">~455</div>
              <div className="text-[10px] text-slate-500 mt-1">With anchor</div>
            </div>
          </div>
          <div className="mt-4 text-xs font-mono bg-slate-100 text-slate-500 py-1.5 px-2 rounded text-center uppercase tracking-widest">Integrity</div>
        </div>
      </div>
      
      <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600"><strong>Total:</strong> 1,200 requests</span>
          <span className="text-slate-600"><strong>Success Rate:</strong> 100%</span>
          <span className="text-slate-600"><strong>Avg E2E Latency:</strong> 58.60 ms</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 19.5. Batch Execution Procedure ---
export const Slide19_5_BatchExecution = () => (
  <SlideLayout title="Batch Execution Procedure" subtitle="Quantitative validation under load" section="Methodology">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
          <Activity size={24} className="text-blue-600" />
          Experimental Setup
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-4">
          The batch procedure validates that the verification pipeline behaves consistently under load and across a broad distribution of inputs.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <div className="text-xs text-blue-600 font-semibold mb-1">Corpus Generation</div>
            <div className="text-sm text-slate-800 font-mono">generate_batch.py</div>
            <div className="text-xs text-slate-600 mt-2">1,200 synthetic requests mixing S1-S3 patterns</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <div className="text-xs text-blue-600 font-semibold mb-1">Metrics Collection</div>
            <div className="text-sm text-slate-800 font-mono">run_batch_metrics.py</div>
            <div className="text-xs text-slate-600 mt-2">Replays corpus, aggregates results to JSON/Markdown</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <Database size={18} className="text-purple-600" />
            Request Distribution
          </h4>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
              <span>VC-JWT & VC-LD/BBS+ profiles</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
              <span>Delegation depths 0 to 3</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
              <span>Optional blockchain anchoring</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-600" />
            Robustness Check
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed mb-3">
            All 1,200 requests must satisfy verification invariants. Any deviation surfaces as a failed batch run.
          </p>
          <div className="bg-emerald-50 p-2 rounded text-xs text-emerald-800 border border-emerald-200 font-mono">
            ✓ 100% success rate
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <h4 className="font-bold text-slate-900 mb-2 text-base flex items-center gap-2">
            <FileCheck size={18} className="text-blue-600" />
            Metrics Collected
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-600">
            <li>• End-to-end latency</li>
            <li>• Normalization overhead</li>
            <li>• Delegation-chain scalability</li>
            <li>• Blockchain anchor impact</li>
            <li>• Invariant validation</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl">
        <h4 className="font-bold mb-4 flex items-center gap-2 text-lg">
          <CheckCircle size={20} className="text-blue-400" />
          Key Insight
        </h4>
        <p className="text-sm text-slate-300 leading-relaxed">
          This batch execution provides the quantitative basis for analyzing latency, normalization overhead, delegation-chain scalability, 
          and blockchain anchoring impact. It serves as both a performance benchmark and an additional robustness check ensuring 
          the verification engine consistently enforces all encoded invariants.
        </p>
      </div>
    </div>
  </SlideLayout>
);

// --- 20. Metrics (Perf) ---
export const Slide20_MetricsPerf = () => {
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');
  
  const depthData = [
    { depth: 0, requests: 286, e2eMean: 36.60, e2eP95: 131.35, e2eMedian: 21.71, verification: 7.15, normalization: 2.28 },
    { depth: 1, requests: 323, e2eMean: 47.09, e2eP95: 165.06, e2eMedian: 33.58, verification: 17.53, normalization: 2.52 },
    { depth: 2, requests: 312, e2eMean: 73.03, e2eP95: 242.78, e2eMedian: 44.18, verification: 40.89, normalization: 2.79 },
    { depth: 3, requests: 279, e2eMean: 78.37, e2eP95: 242.78, e2eMedian: 44.18, verification: 51.28, normalization: 2.90 }
  ];
  
  return (
    <SlideLayout title="Empirical Results: Performance" subtitle="Latency and scalability by delegation depth" section="Validation">
      <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-4">
        {/* Global Summary */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-5 rounded-xl border-l-4 border-emerald-600 shadow-sm">
          <div className="grid grid-cols-4 gap-4">
            <div>
              <div className="text-xs text-slate-500 mb-1">Success Rate</div>
              <div className="text-2xl font-bold text-emerald-700">100%</div>
              <div className="text-xs text-slate-600">1,200/1,200</div>
              <div className="text-[10px] text-slate-500 mt-1 italic">All requests passed verification invariants</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Avg E2E Latency</div>
              <div className="text-2xl font-bold text-slate-700">58.60 ms</div>
              <div className="text-xs text-slate-600">Median: 34.47 ms | P95: 196.72 ms</div>
              <div className="text-[10px] text-slate-500 mt-1 italic">End-to-end: request to signed VRO</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Normalization</div>
              <div className="text-2xl font-bold text-blue-700">2.68 ms</div>
              <div className="text-xs text-slate-600">Constant overhead</div>
              <div className="text-[10px] text-slate-500 mt-1 italic">VC → CVC transformation time</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Verification</div>
              <div className="text-2xl font-bold text-purple-700">28.98 ms</div>
              <div className="text-xs text-slate-600">Per request</div>
              <div className="text-[10px] text-slate-500 mt-1 italic">Cryptographic & policy checks</div>
            </div>
          </div>
        </div>

        {/* Latency by Depth Table/Chart with Key Findings */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left: Table/Chart */}
          <div className="col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Latency by Delegation Depth (1,200 requests)</h3>
              <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                <button 
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'table' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
                  title="Table view"
                >
                  <Table size={16} />
                </button>
                <button 
                  onClick={() => setViewMode('chart')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'chart' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
                  title="Chart view"
                >
                  <BarChart3 size={16} />
                </button>
              </div>
            </div>
            
            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-slate-200">
                      <th className="text-left py-2 px-3 font-bold text-slate-700">
                        Depth
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">Delegation chain length</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        Requests
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">Sample count</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        E2E Mean
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">Average end-to-end latency</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        E2E P95
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">95th percentile</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        E2E Median
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">Middle value</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        Verification
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">Crypto & policy checks</div>
                      </th>
                      <th className="text-right py-2 px-3 font-bold text-slate-700">
                        Normalization
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">VC → CVC transform</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {depthData.map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-3 font-bold text-slate-900">{row.depth}</td>
                        <td className="py-3 px-3 text-right text-slate-600">{row.requests}</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-800">{row.e2eMean.toFixed(2)} ms</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-600">{row.e2eP95.toFixed(2)} ms</td>
                        <td className="py-3 px-3 text-right font-mono text-slate-600">{row.e2eMedian.toFixed(2)} ms</td>
                        <td className="py-3 px-3 text-right font-mono text-emerald-700">{row.verification.toFixed(2)} ms</td>
                        <td className="py-3 px-3 text-right font-mono text-blue-700">{row.normalization.toFixed(2)} ms</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="h-[450px]">
                <LatencyChart />
              </div>
            )}
          </div>

          {/* Right: Key Findings */}
          <div className="col-span-4 flex flex-col gap-4">
            <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-emerald-600 shadow-sm flex-1">
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <ArrowRight size={18} className="text-emerald-600" />
                Linear Scalability Confirmed
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Verification cost scales linearly: <strong>≈14 ms per additional depth level</strong> (low variance). 
                Normalization remains constant at ~2-3 ms regardless of depth.
              </p>
              <div className="bg-white p-2 rounded text-xs text-emerald-800 border border-emerald-200 font-mono">
                Depth 0: 7.15ms → Depth 3: 51.28ms (7.2× increase)
              </div>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-600 shadow-sm flex-1">
              <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <CheckCircle size={18} className="text-blue-600" />
                Real-Time Compatibility
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Depth 3 remains under <strong>80 ms E2E</strong> on average, suggesting compatibility with real-time 
                verification requirements for moderate chain lengths in typical web and mobile scenarios.
              </p>
              <div className="bg-white p-2 rounded text-xs text-blue-800 border border-blue-200">
                Each link adds: signature verification + scope check + temporal validity + optional anchor
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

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
              { name: 'Scope Containment', rate: '100%', color: 'emerald', desc: 'No delegation chain breaks scope containment constraints' },
              { name: 'Temporal Validity', rate: '100%', color: 'blue', desc: 'No credential accepted without valid temporal bounds' },
              { name: 'Signature Verification', rate: '100%', color: 'purple', desc: 'All signatures cryptographically verified' },
              { name: 'Delegation Chain Integrity', rate: '100%', color: 'indigo', desc: 'No chain accepted if it breaks integrity constraints' },
              { name: 'Structural Validity', rate: '100%', color: 'amber', desc: 'No malformed request bypasses schema validation' }
            ].map((invariant, idx) => (
              <div key={idx} className="p-4 bg-white rounded-xl border border-slate-100 hover-lift cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-slate-800">{invariant.name}</span>
                  <span className="font-bold text-emerald-700 text-lg">{invariant.rate}</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-1">
                  <div className={`bg-${invariant.color}-600 h-full w-full`}></div>
                </div>
                <p className="text-[10px] text-slate-500 italic">{invariant.desc}</p>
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
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Unique VRO Hashes</h4>
              </div>
              <p className="text-sm text-slate-600 mb-1">
                All 1,200 verification result hashes were unique, ensuring no collisions.
              </p>
              <p className="text-[10px] text-slate-500 italic">VRO: Verification Result Object - signed outcome of verification</p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-blue-200 hover-lift cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Reproducibility</h4>
              </div>
              <p className="text-sm text-slate-600 mb-1">
                Repeated executions with identical inputs produced identical outputs (once timestamps fixed).
              </p>
              <p className="text-[10px] text-slate-500 italic">Deterministic behavior ensures auditability and debugging</p>
            </div>

            <div className="p-5 bg-white rounded-xl border border-blue-200 hover-lift cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-600 p-2 rounded-lg text-white hover-icon"><CheckCircle size={20} /></div>
                <h4 className="font-bold text-slate-900">Pure Function Property</h4>
              </div>
              <p className="text-sm text-slate-600 mb-1">
                Verification behaves as a pure function of the CVC: same input → same output.
              </p>
              <p className="text-[10px] text-slate-500 italic">CVC: Canonical Verification Context - normalized internal representation</p>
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

// --- 20.6. Size Overhead ---
export const Slide20_6_SizeOverhead = () => (
  <SlideLayout title="Size Overhead & Canonical Expansion" subtitle="CVC normalization trade-offs" section="Validation">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
      <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <p className="text-sm text-slate-700 leading-relaxed">
          The architecture separates compact credential formats at the edge (VC-JWT/VC-LD) from a richer internal representation (CVC). 
          This normalization introduces overhead but enables uniform verification logic regardless of originating profile.
        </p>
      </div>

      {/* Size Metrics Table */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Size Metrics for Key Artifacts</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-2 px-3 font-bold text-slate-700">
                  Artifact
                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">Credential or data structure</div>
                </th>
                <th className="text-right py-2 px-3 font-bold text-slate-700">
                  Samples
                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">Non-zero count / total</div>
                </th>
                <th className="text-right py-2 px-3 font-bold text-slate-700">
                  Mean (bytes)
                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">Average size</div>
                </th>
                <th className="text-right py-2 px-3 font-bold text-slate-700">
                  Median (bytes)
                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">Middle value</div>
                </th>
                <th className="text-left py-2 px-3 font-bold text-slate-700">
                  Notes
                  <div className="text-[10px] font-normal text-slate-500 mt-0.5">Description</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { artifact: 'VC-JWT', samples: '565 / 1,200', mean: 644, median: 638, notes: 'Compact edge credential' },
                { artifact: 'CVC (serialized)', samples: '1,200 / 1,200', mean: 5442, median: 4400, notes: 'Normalized internal representation' },
                { artifact: 'VRO-JWT (result)', samples: '1,200 / 1,200', mean: 525, median: 543, notes: 'Signed verification result token' },
                { artifact: 'DG chain (if any)', samples: '914 / 1,200', mean: 2837, median: 2904, notes: 'Serialized delegation grants' }
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-3 font-semibold text-slate-900">{row.artifact}</td>
                  <td className="py-3 px-3 text-right text-slate-600 font-mono text-xs">{row.samples}</td>
                  <td className="py-3 px-3 text-right font-mono text-slate-800">{row.mean.toLocaleString()}</td>
                  <td className="py-3 px-3 text-right font-mono text-slate-600">≈{row.median.toLocaleString()}</td>
                  <td className="py-3 px-3 text-xs text-slate-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-purple-50 p-5 rounded-xl border-l-4 border-purple-600 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Layers size={18} className="text-purple-600" />
            CVC Expansion Factor
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed mb-3">
            On average, the CVC is <strong>8.4× larger</strong> than the original VC-JWT, reflecting structured metadata, 
            explicit status references, and normalized delegation chain representation.
          </p>
          <div className="bg-white p-2 rounded text-xs text-purple-800 border border-purple-200">
            <strong>Design Goal:</strong> CVC is not for transmission, but as a rich internal envelope for uniform logic
          </div>
        </div>

        <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-emerald-600 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <FileCheck size={18} className="text-emerald-600" />
            Compact Outputs
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed mb-3">
            VRO-JWT remains compact (~0.5 KB), important for downstream systems storing audit trails. 
            DG-chain size (~2.8 KB) is comparable to typical JWT access tokens.
          </p>
          <div className="bg-white p-2 rounded text-xs text-emerald-800 border border-emerald-200">
            <strong>Result:</strong> Explicit delegation encoding without prohibitive overhead
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 21. Metrics (Anchor) - Part 1: Comparison ---
export const Slide21_MetricsAnchor = () => {
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');
  
  return (
    <SlideLayout title="Blockchain Anchor Impact" subtitle="Latency comparison: with vs. without anchor" section="Validation">
      <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
        {/* Comparison Table/Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">Latency Comparison</h3>
            <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
              <button 
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded transition-colors ${viewMode === 'table' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
                title="Table view"
              >
                <Table size={16} />
              </button>
              <button 
                onClick={() => setViewMode('chart')}
                className={`p-1.5 rounded transition-colors ${viewMode === 'chart' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
                title="Chart view"
              >
                <BarChart3 size={16} />
              </button>
            </div>
          </div>
          
          {viewMode === 'table' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-2 px-3 font-bold text-slate-700">
                      Mode
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">Verification configuration</div>
                    </th>
                    <th className="text-right py-2 px-3 font-bold text-slate-700">
                      Requests
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">Sample size</div>
                    </th>
                    <th className="text-right py-2 px-3 font-bold text-slate-700">
                      E2E Mean
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">Average latency</div>
                    </th>
                    <th className="text-right py-2 px-3 font-bold text-slate-700">
                      E2E Median
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">Middle value</div>
                    </th>
                    <th className="text-right py-2 px-3 font-bold text-slate-700">
                      E2E P95
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">95th percentile</div>
                    </th>
                    <th className="text-right py-2 px-3 font-bold text-slate-700">
                      Verification
                      <div className="text-[10px] font-normal text-slate-500 mt-0.5">Crypto checks time</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-purple-50">
                    <td className="py-3 px-3 font-semibold text-purple-700">With anchor</td>
                    <td className="py-3 px-3 text-right text-slate-600">455</td>
                    <td className="py-3 px-3 text-right font-mono text-purple-700 font-bold">77.79 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600">44.18 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600">242.78 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-purple-700">49.74 ms</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-3 font-semibold text-slate-700">Without anchor</td>
                    <td className="py-3 px-3 text-right text-slate-600">459</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700 font-bold">53.30 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600">33.58 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600">165.06 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700">21.99 ms</td>
                  </tr>
                  <tr className="bg-amber-50 border-t-2 border-amber-300">
                    <td className="py-3 px-3 font-bold text-amber-800">Anchor overhead</td>
                    <td className="py-3 px-3 text-right text-amber-700">---</td>
                    <td className="py-3 px-3 text-right font-mono text-amber-800 font-bold">+24.49 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-amber-700">+10.60 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-amber-700">+77.72 ms</td>
                    <td className="py-3 px-3 text-right font-mono text-amber-800 font-bold">+27.75 ms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="h-[400px]">
              <AnchorChart />
            </div>
          )}
        </div>

        {/* Key Finding */}
        <div className="bg-gradient-to-r from-purple-50 to-amber-50 p-5 rounded-xl border-l-4 border-purple-600 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Activity size={18} className="text-purple-600" />
            Key Finding
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            Enabling blockchain anchors increases average E2E latency by <strong>+24.5 ms (+45.9%)</strong> and more than doubles 
            verification time (<strong>+126%</strong>). This overhead grows with chain depth, from ~+12.5% at depth 1 to over +60% at depth 3.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
};

// --- 21.5. Metrics (Anchor) - Part 2: Analysis ---
export const Slide21_5_MetricsAnchorAnalysis = () => {
  // Data showing anchor overhead by delegation depth
  const depthOverheadData = [
    { depth: 'Depth 1', overhead: 12.5, latency: 47.09 },
    { depth: 'Depth 2', overhead: 35.2, latency: 73.03 },
    { depth: 'Depth 3', overhead: 62.8, latency: 78.37 },
  ];

  return (
    <SlideLayout title="Blockchain Anchor: Design Implications" subtitle="Policy-driven trade-offs" section="Validation">
      <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-6">
        {/* Chart showing overhead by depth */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
          <div className="w-full h-full flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wider">Anchor Overhead by Chain Depth</h3>
              <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-1 rounded">% Increase</span>
            </div>
            
            <div className="flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={depthOverheadData} margin={{ top: 10, right: 30, bottom: 10, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="depth" tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} dy={10} />
                  <YAxis tick={{fontSize: 11, fill: '#64748b'}} stroke="#cbd5e1" tickLine={false} axisLine={false} label={{ value: 'Overhead %', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }} />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white p-3 border border-slate-200 shadow-xl rounded text-xs font-mono">
                            <p className="font-bold text-slate-700 mb-1">{data.depth}</p>
                            <p className="text-purple-600">Overhead: {data.overhead}%</p>
                            <p className="text-slate-500">Latency: {data.latency} ms</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                    cursor={{fill: '#f8fafc'}} 
                  />
                  <Bar dataKey="overhead" fill="#8b5cf6" name="Overhead %" radius={[6, 6, 0, 0]} barSize={60} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 p-2 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 leading-tight">
              <strong>Analysis:</strong> Anchor overhead grows with chain depth. At depth 1, overhead is minimal (~12.5%), but increases to <strong>over 60% at depth 3</strong> as each delegated link requires additional blockchain lookups. This validates the design choice of making anchoring optional and policy-driven.
            </div>
          </div>
        </div>

      {/* Analysis Points */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-600 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Coins size={18} className="text-blue-600" />
            Depth Dependency
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed mb-2">
            Overhead grows with chain depth: from <strong>~+12.5% at depth 1</strong> to <strong>over +60% at depth 3</strong>.
          </p>
          <div className="text-[10px] text-slate-600 mt-2 italic">
            Each delegated link requiring anchoring triggers additional on-chain reads or cache lookups
          </div>
        </div>

        <div className="bg-emerald-50 p-5 rounded-xl border-l-4 border-emerald-600 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-600" />
            Design Justification
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed mb-2">
            Making anchoring <strong>optional and policy-driven</strong> is empirically justified. Systems can trade latency for auditability.
          </p>
          <div className="text-[10px] text-slate-600 mt-2 italic">
            High assurance environments can tolerate overhead for stronger guarantees
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl">
        <h4 className="font-bold mb-3 flex items-center gap-2 text-lg">
          <CheckCircle size={20} className="text-blue-400" />
          Conclusion
        </h4>
        <p className="text-sm text-slate-300 leading-relaxed">
          Blockchain anchoring provides stronger tamper-evidence for delegation chains at a measurable cost. 
          The architecture's choice to make it optional allows deployments to prioritize latency or auditability 
          based on their specific requirements. Systems prioritizing speed can disable anchoring or apply it selectively, 
          while high assurance environments can tolerate the additional overhead in exchange for stronger guarantees.
        </p>
      </div>
    </div>
  </SlideLayout>
  );
};

// --- 21.6. Limitations (Part 1) ---
export const Slide21_6_Limitations_Part1 = () => (
  <SlideLayout title="Limitations" subtitle="Explicit constraints and scope boundaries" section="Validation">
    <div className="grid grid-cols-2 gap-10 h-full items-center">
      <div className="space-y-6">
        <div className="bg-amber-50 p-7 rounded-2xl border-l-4 border-amber-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-3">
            <AlertTriangle size={28} className="text-amber-600 hover-icon" />
            Resolution Latency
          </h3>
          <p className="text-sm text-amber-800 leading-relaxed mb-3">
            <strong>Problem:</strong> DID document retrieval and JWKS lookups are network-bounded operations that add latency to verification.
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-start gap-2 text-xs text-amber-800">
              <span className="text-amber-600 font-bold">•</span>
              <span><strong>Caching reduces average cost</strong>, but freshness requirements in policy <em>P</em> cap cache lifetimes</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-amber-800">
              <span className="text-amber-600 font-bold">•</span>
              <span><strong>Cold starts</strong> can dominate end-to-end latency</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-amber-200">
            <p className="text-xs text-amber-700 italic">
              <strong>Note:</strong> This is a deployment limitation, not a model limitation, but it influences the observed performance envelope.
            </p>
          </div>
        </div>

        <div className="bg-orange-50 p-7 rounded-2xl border-l-4 border-orange-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-3">
            <Info size={28} className="text-orange-600 hover-icon" />
            Standards Drift
          </h3>
          <p className="text-sm text-orange-800 leading-relaxed mb-3">
            <strong>Problem:</strong> Profiles involving SD-JWT, OIDC4VCI/VP, and BBS+ are still maturing across implementations.
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-start gap-2 text-xs text-orange-800">
              <span className="text-orange-600 font-bold">•</span>
              <span><strong>Affected standards:</strong> SD-JWT, OIDC4VCI/VP, BBS+ signatures</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-orange-800">
              <span className="text-orange-600 font-bold">•</span>
              <span><strong>Mitigation:</strong> The verifier mitigates drift by isolating these concerns behind adapters</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-orange-200">
            <p className="text-xs text-orange-700 italic">
              <strong>Impact:</strong> Long-lived deployments must pin versions and track changes.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-red-50 p-7 rounded-2xl border-l-4 border-red-600 shadow-sm hover-border cursor-pointer">
          <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-3">
            <XCircle size={28} className="text-red-600 hover-icon" />
            Cryptographic Limitations
          </h3>
          <p className="text-sm text-red-800 leading-relaxed mb-3">
            <strong>Problem:</strong> VC-LD credentials are fully normalized and treated as first-class inputs, but cryptographic verification uses simplified implementations rather than production libraries.
          </p>
          <div className="space-y-2 text-xs text-red-800 mb-3">
            <div className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span><strong>BBS+ signatures:</strong> Abstracted behind an interface rather than implemented with production libraries</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span><strong>Proof-of-possession:</strong> Represented structurally (via key identifiers and JWKS entries) rather than via interactive DPoP or mutual TLS exchanges</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span><strong>StatusList2021:</strong> Follows intended semantics but uses a simplified decoding path</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/50 rounded-lg border border-red-200">
            <p className="text-xs text-red-700 italic">
              <strong>Note:</strong> VC-LD credentials are fully normalized and treated as first-class inputs; limitations are in advanced cryptographic features.
            </p>
          </div>
        </div>

        <div className="bg-blue-50 p-7 rounded-2xl border border-blue-100 shadow-sm hover-lift cursor-pointer">
          <h3 className="text-xl font-bold text-blue-900 mb-4">Scope Boundaries</h3>
          <p className="text-sm text-blue-800 leading-relaxed mb-3">
            <strong>What's included:</strong> The model constrains delegation semantics to explicit, non-escalating DG chains. This increases analyzability and safety.
          </p>
          <div className="space-y-2 mb-3">
            <div className="flex items-start gap-2 text-xs text-blue-800">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Explicit chains:</strong> Each delegation must be cryptographically signed and verifiable</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-blue-800">
              <span className="text-blue-600 font-bold">•</span>
              <span><strong>Non-escalating:</strong> Scope(DG<sub>i+1</sub>) ⊆ Scope(DG<sub>i</sub>) - authority can only shrink</span>
            </div>
          </div>
          <div className="bg-white/50 p-4 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-700 italic">
              <strong>What's excluded:</strong> Informal or heuristic delegation patterns. Such patterns can be layered on top using policy side conditions but do not alter the core verifier.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 21.7. Design Trade-offs (Part 2) ---
export const Slide21_7_DesignTradeoffs = () => (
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

// --- 22. Future Work (Enhanced) ---
export const Slide22_FutureWork = () => (
  <SlideLayout title="Future Work" subtitle="From prototype to production: Closing the gaps" section="Next Steps">
    <div className="flex flex-col h-full justify-center space-y-6">
      {/* Introduction Context */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600 mb-4">
        <p className="text-slate-700 text-base leading-relaxed">
          While the prototype demonstrates <strong>correctness and determinism</strong> across formats and delegation depths, 
          production deployment requires addressing operational gaps and ecosystem maturity.
        </p>
      </div>

      {/* Top Section: Three Main Areas */}
      <div className="grid grid-cols-3 gap-6">
        <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-200 flex flex-col relative overflow-hidden group hover:border-blue-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-bl-full blur-2xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-blue-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <Database size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Real-World Validation</h3>
          <p className="text-slate-700 leading-relaxed text-sm relative z-10">
            Validate the architecture with <strong>live KYC credentials</strong> and real identity data to prove robustness 
            in production environments with heterogeneous formats and edge cases.
          </p>
        </div>

        <div className="p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border-2 border-purple-200 flex flex-col relative overflow-hidden group hover:border-purple-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200/30 rounded-bl-full blur-2xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-purple-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <Rocket size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Production Deployment</h3>
          <p className="text-slate-700 leading-relaxed text-sm relative z-10">
            Deploy delegation chain anchors to <strong>public blockchains</strong> (Ethereum, Polygon) to measure 
            real-world gas costs, confirmation times, and operational overhead in production settings.
          </p>
        </div>

        <div className="p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl border-2 border-emerald-200 flex flex-col relative overflow-hidden group hover:border-emerald-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/30 rounded-bl-full blur-2xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-emerald-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <Zap size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Agent Ecosystem</h3>
          <p className="text-slate-700 leading-relaxed text-sm relative z-10">
            Develop <strong>Agent SDKs</strong> and integration tooling to enable AI providers (OpenAI, Anthropic, etc.) 
            to natively issue and manage Delegation Grants, reducing adoption friction.
          </p>
        </div>
      </div>

      {/* Bottom Section: Additional Priorities */}
      <div className="bg-slate-900 text-white p-7 rounded-2xl shadow-2xl">
        <div className="flex items-start gap-5">
          <div className="p-3 bg-blue-600 rounded-xl flex-shrink-0">
            <Workflow size={28} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <TrendingDown size={18} className="text-blue-400" />
              Additional Priorities
            </h3>
            <div className="grid grid-cols-3 gap-5 text-sm">
              <div>
                <div className="flex items-center gap-2 mb-2 text-blue-300">
                  <Code size={14} />
                  <span className="font-semibold">Cryptographic Completeness</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Replace abstract interfaces with production-grade libraries (BBS+, post-quantum cryptography ready)</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2 text-purple-300">
                  <Server size={14} />
                  <span className="font-semibold">Operational Robustness</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Add monitoring, distributed caching, and key management for L0/L1 resolution services</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2 text-emerald-300">
                  <Layers size={14} />
                  <span className="font-semibold">Ecosystem Tooling</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Build wallets, admin dashboards, policy editors, and developer SDKs to accelerate adoption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 22.5. Theoretical Contributions ---
export const Slide22_5_TheoreticalContributions = () => (
  <SlideLayout title="Theoretical Contributions" subtitle="Four foundational advances enabling verifiable delegation" section="Summary">
    <div className="flex flex-col h-full justify-center space-y-6">
      {/* Introduction */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-5 rounded-xl border-l-4 border-slate-600 mb-2">
        <p className="text-slate-700 text-sm leading-relaxed">
          This work introduces four <strong>theoretical contributions</strong> that reframe how we approach digital identity delegation 
          across heterogeneous ecosystems, enabling both human users and AI agents to operate with verifiable, bounded authority.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="bg-blue-50 p-7 rounded-2xl border-l-4 border-blue-600 shadow-sm hover-border cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-600 text-white p-2.5 rounded-xl text-xl font-bold hover-scale min-w-[3rem] text-center">01</div>
              <h3 className="text-xl font-bold text-slate-900">CVC Normalization</h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm mb-2">
              Verification becomes a <strong>well-defined function</strong> over a single, protocol-agnostic object. 
              This reframes interoperability: instead of mapping between N×M protocol pairs, we define the 
              <strong> minimal common verification state</strong> that all formats normalize to.
            </p>
            <div className="mt-3 pt-3 border-t border-blue-200">
              <p className="text-xs text-blue-700 font-semibold">Impact: N:M → N:1 reduction in verification logic</p>
            </div>
          </div>

          <div className="bg-purple-50 p-7 rounded-2xl border-l-4 border-purple-600 shadow-sm hover-border cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-purple-600 text-white p-2.5 rounded-xl text-xl font-bold hover-scale min-w-[3rem] text-center">02</div>
              <h3 className="text-xl font-bold text-slate-900">Format Independence</h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm mb-2">
              The <strong>same verification pipeline</strong> handles heterogeneous ecosystems (VC-JWT, VC-LD/BBS+, SD-JWT, OIDC4VP) 
              without duplicating logic. Performance differences are confined to the normalization layer, 
              while core verification remains deterministic and format-agnostic.
            </p>
            <div className="mt-3 pt-3 border-t border-purple-200">
              <p className="text-xs text-purple-700 font-semibold">Impact: Unified verification across OIDC and SSI ecosystems</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-emerald-50 p-7 rounded-2xl border-l-4 border-emerald-600 shadow-sm hover-border cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-emerald-600 text-white p-2.5 rounded-xl text-xl font-bold hover-scale min-w-[3rem] text-center">03</div>
              <h3 className="text-xl font-bold text-slate-900">Delegation as First-Class</h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm mb-2">
              <strong>Delegation Grants</strong> separate descriptive statements (VCs) from normative ones (authority transfers). 
              Embodies precise notion of <strong>monotonic authority reduction</strong>: 
              Scope(DG<sub>i+1</sub>) ⊆ Scope(DG<sub>i</sub>), ensuring delegation chains cannot escalate privileges.
            </p>
            <div className="mt-3 pt-3 border-t border-emerald-200">
              <p className="text-xs text-emerald-700 font-semibold">Impact: Verifiable "Power of Attorney" for AI agents</p>
            </div>
          </div>

          <div className="bg-amber-50 p-7 rounded-2xl border-l-4 border-amber-600 shadow-sm hover-border cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-amber-600 text-white p-2.5 rounded-xl text-xl font-bold hover-scale min-w-[3rem] text-center">04</div>
              <h3 className="text-xl font-bold text-slate-900">Optional Blockchain</h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm mb-2">
              Blockchain treated as an <strong>optional integrity enhancement</strong>, not a foundational dependency. 
              Separates cryptographic validity from immutable recording, enabling deployments to choose anchoring 
              based on auditability needs without compromising core verification semantics.
            </p>
            <div className="mt-3 pt-3 border-t border-amber-200">
              <p className="text-xs text-amber-700 font-semibold">Impact: Flexibility to deploy with or without ledger anchoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 23. Conclusion (Enhanced) ---
export const Slide23_Conclusion = () => (
  <SlideLayout title="Conclusions" subtitle="A verifiable foundation for the agent economy" section="Summary">
    <div className="flex flex-col h-full justify-center space-y-6">
      {/* Key Achievements */}
      <div className="grid grid-cols-3 gap-6">
        <div className="h-full bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border-2 border-blue-200 flex flex-col relative overflow-hidden group hover:border-blue-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-36 h-36 bg-blue-200/40 rounded-bl-full blur-3xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-blue-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <GitMerge size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">1. Unified Trust</h3>
          <p className="text-slate-700 leading-relaxed text-sm mb-3 relative z-10">
            We proved that <strong>protocol independence</strong> is practical. The CVC normalization allows OIDC and SSI 
            ecosystems to interoperate without degrading security or requiring protocol-specific verification logic.
          </p>
          <div className="mt-auto pt-3 border-t border-blue-200 relative z-10">
            <div className="text-xs text-blue-700 font-semibold">
              ✓ N:M → N:1 reduction in verification complexity
            </div>
          </div>
        </div>

        <div className="h-full bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border-2 border-purple-200 flex flex-col relative overflow-hidden group hover:border-purple-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-36 h-36 bg-purple-200/40 rounded-bl-full blur-3xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-purple-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <Bot size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">2. Sovereign Agency</h3>
          <p className="text-slate-700 leading-relaxed text-sm mb-3 relative z-10">
            <strong>Delegation Grants</strong> provide the missing "Power of Attorney" for AI agents. 
            Agents can now act with <strong>bounded, verifiable authority</strong> that cannot escalate beyond the original scope.
          </p>
          <div className="mt-auto pt-3 border-t border-purple-200 relative z-10">
            <div className="text-xs text-purple-700 font-semibold">
              ✓ Monotonic scope reduction mathematically enforced
            </div>
          </div>
        </div>

        <div className="h-full bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-2xl border-2 border-emerald-200 flex flex-col relative overflow-hidden group hover:border-emerald-400 hover:shadow-xl transition-all">
          <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-200/40 rounded-bl-full blur-3xl"></div>
          <div className="mb-5 p-5 bg-white rounded-xl text-emerald-600 shadow-lg w-fit group-hover:scale-110 transition-transform relative z-10">
            <Database size={56} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">3. Pragmatic Integrity</h3>
          <p className="text-slate-700 leading-relaxed text-sm mb-3 relative z-10">
            Blockchain is best used as an <strong>optional anchoring layer</strong> for audit trails and tamper-evidence, 
            rather than a structural dependency that bottlenecks every verification.
          </p>
          <div className="mt-auto pt-3 border-t border-emerald-200 relative z-10">
            <div className="text-xs text-emerald-700 font-semibold">
              ✓ Deterministic verification independent of anchoring
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50 p-6 rounded-2xl shadow-lg border-2 border-slate-200">
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
            <div className="text-4xl font-bold text-blue-600 mb-2">1,200+</div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Requests Validated</div>
            <div className="text-[10px] text-slate-500">100% deterministic success</div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-md transition-shadow">
            <div className="text-4xl font-bold text-purple-600 mb-2">&lt;14ms</div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Per Hop Latency</div>
            <div className="text-[10px] text-slate-500">Linear with chain depth</div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200 hover:shadow-md transition-shadow">
            <div className="text-4xl font-bold text-emerald-600 mb-2">100%</div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Invariant Pass Rate</div>
            <div className="text-[10px] text-slate-500">All 5 invariants validated</div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl border border-amber-200 hover:shadow-md transition-shadow">
            <div className="text-4xl font-bold text-amber-600 mb-2">4</div>
            <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Theoretical Contributions</div>
            <div className="text-[10px] text-slate-500">Foundational advances</div>
          </div>
        </div>
      </div>

      {/* Vision Statement */}
      <div className="bg-white p-7 rounded-2xl border-2 border-slate-200 shadow-lg">
        <div className="flex items-start gap-5">
          <div className="p-3.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white flex-shrink-0">
            <Eye size={28} />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-slate-900 mb-2.5">Vision: A Verifiable Agent Economy</h3>
            <p className="text-slate-700 leading-relaxed text-sm">
              This architecture enables a future where <strong>AI agents operate with verifiable, bounded authority</strong>, 
              where <strong>identity systems interoperate seamlessly</strong> across OIDC and SSI protocols without fragmentation, 
              and where <strong>users maintain sovereignty</strong> over their digital identity and delegations. 
              The framework provides the missing infrastructure layer for the next generation of autonomous systems, 
              proving that verifiable delegation can be achieved <strong>without redefining existing standards</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 24. End ---
export const Slide24_End = () => (
  <div className="w-full h-full flex flex-col justify-center items-center bg-slate-900 text-white p-24 text-center relative overflow-hidden" style={{ zIndex: 1 }}>
    {/* Background Gradient */}
    <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
    
    {/* Ambient Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[100px]"></div>

    <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full">
      <div className="mb-10 inline-flex p-8 rounded-full bg-slate-800/50 border border-slate-700">
        <UniandesLogo 
          size={96} 
          style={{ 
            filter: 'brightness(2) invert(1) hue-rotate(0deg) saturate(0.15) brightness(0.85)',
            mixBlendMode: 'screen'
          }} 
        />
      </div>

      <h2 className="text-8xl font-serif font-bold mb-16 tracking-tight text-white">Thank You</h2>
      
      <div className="w-36 h-1.5 bg-blue-600 mx-auto mb-12 rounded-full"></div>

      {/* Q&A Message */}
      <div className="mb-16 max-w-3xl mx-auto">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Info size={32} className="text-blue-400" />
            <h3 className="text-2xl font-bold text-white">Questions & Discussion</h3>
          </div>
          <p className="text-slate-300 text-lg leading-relaxed">
            I'm happy to answer any questions about the architecture, implementation, or future work.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center text-slate-400 border-t border-slate-800 pt-8 w-full max-w-2xl mx-auto">
        <p className="text-white font-bold text-2xl tracking-wide">David Ricardo Saavedra Martinez</p>
        <p className="mt-5 text-xl">Master in Systems Engineering and Computing</p>
        <p className="mt-3 text-lg text-slate-300">Wuhan University, Master in Software Engineering (Exchange Student)</p>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">
          Lawyer • Digital Animator • Founder, Hash Trust & Hegel
        </p>
        <p className="text-slate-500 text-sm mt-5 uppercase tracking-widest">Universidad de los Andes • Colombia</p>
        <a 
          href="https://linkedin.com/in/darsaavedra" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-6 text-blue-400 hover:text-blue-300 transition-colors text-base font-medium"
        >
          linkedin.com/in/darsaavedra
        </a>
      </div>
    </div>
  </div>
);

// --- 24.5. Q&A: Real-World Implementation Demo ---
export const Slide24_5_QA_RealWorldDemo = () => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [oauthStep, setOauthStep] = React.useState(0);
  const [isAgentDropdownOpen, setIsAgentDropdownOpen] = React.useState(false);
  const [oauthProvider, setOauthProvider] = React.useState<'google' | 'alipay'>('google');
  
  // Synchronize steps when one is selected
  const handleStepChange = (step: number) => {
    setCurrentStep(step);
    setOauthStep(step);
    // Close dropdown when changing steps
    setIsAgentDropdownOpen(false);
  };
  
  const steps = [
    { label: '1. Credential', icon: FileKey },
    { label: '2. Delegate Payment', icon: Key },
    { label: '3. Agent Initiates', icon: Bot },
    { label: '4. Bank Verifies', icon: ShieldCheck },
    { label: '5. Payment Executed', icon: CheckCircle }
  ];

  const oauthStepsGoogle = [
    { label: '1. E-commerce Sign Up', icon: Globe },
    { label: '2. Google Login', icon: Lock },
    { label: '3. Permission Consent', icon: CheckCircle },
    { label: '4. Token Issued', icon: Key },
    { label: '5. Server Verify', icon: Server }
  ];

  const oauthStepsAlipay = [
    { label: '1. E-commerce Sign Up', icon: Globe },
    { label: '2. Alipay QR Scan', icon: Lock },
    { label: '3. Alipay Confirm', icon: CheckCircle },
    { label: '4. Token Issued', icon: Key },
    { label: '5. Server Verify', icon: Server }
  ];

  const oauthSteps = oauthProvider === 'google' ? oauthStepsGoogle : oauthStepsAlipay;

  return (
    <SlideLayout title="Q&A: Real-World Implementation" subtitle="Agent paying on behalf of holder" section="Demonstration">
      <div className="grid grid-cols-2 gap-6 h-full">
        {/* Left: Our Framework Flow */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-2xl border-2 border-blue-200 flex flex-col">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Bot size={20} className="text-blue-600" />
              Our Framework: Delegation Grant
            </h3>
            <div className="flex items-center gap-1 flex-wrap">
              {steps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => handleStepChange(idx)}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold transition-all ${
                      currentStep === idx
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-white text-slate-600 hover:bg-blue-50'
                    }`}
                  >
                    <step.icon size={12} />
                    <span className="hidden sm:inline">{step.label}</span>
                  </button>
                  {idx < steps.length - 1 && (
                    <ChevronRight size={12} className="text-slate-400" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="bg-white rounded-xl p-4 shadow-lg flex-1 overflow-y-auto">
            {currentStep === 0 && (
              <div className="flex flex-col items-center gap-4">
                {/* Nubank App Mockup */}
                <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-[2rem] p-2 shadow-2xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Nubank Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-base">N</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">Nubank</div>
                        <div className="text-xs text-slate-500">Digital Identity</div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-center mb-4">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <FileKey size={32} className="text-purple-600" />
                        </div>
                        <h2 className="text-base font-bold text-slate-900 mb-1">Create Verifiable Credential</h2>
                        <p className="text-xs text-slate-600">Generate a secure credential</p>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
                          <CheckCircle size={16} className="text-purple-600" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs text-slate-900">Account Verified</div>
                            <div className="text-xs text-slate-600">KYC completed</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
                          <CheckCircle size={16} className="text-purple-600" />
                          <div className="flex-1">
                            <div className="font-semibold text-xs text-slate-900">Identity Confirmed</div>
                            <div className="text-xs text-slate-600">Government ID verified</div>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-bold text-xs shadow-lg">
                        Generate Credential
                      </button>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <FileKey size={16} className="text-blue-600" />
                    Step 1: Credential Creation
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User generates a verifiable credential from their bank account. Contains verified identity attributes (KYC status, account ownership).
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    VC-JWT issued by Nubank<br/>
                    Contains: name, account_id, kyc_status
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="flex flex-col items-center gap-4">
                {/* Google Wallet Mockup */}
                <div className="bg-slate-900 rounded-[2rem] p-2 shadow-2xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3 flex-shrink-0">
                      <span className="text-xs font-semibold text-slate-900">9:42</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500 rounded-full flex items-center justify-center">
                        <Wallet size={20} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">Google Wallet</div>
                        <div className="text-xs text-slate-500">Create Delegation Grant</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col overflow-y-auto min-h-0">
                      <h2 className="text-sm font-bold text-slate-900 mb-3 flex-shrink-0">Delegate Payment Permission</h2>
                      
                      {/* Credential Source */}
                      <div className="mb-3 p-2 bg-purple-50 rounded-lg border border-purple-200 flex-shrink-0">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-[10px]">N</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-900 truncate">From: Nubank Credential</p>
                            <p className="text-xs text-slate-600">Account verified</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Link Agent Section */}
                      <div className="mb-3 flex-shrink-0">
                        <p className="text-xs text-slate-600 mb-2 font-semibold">Link AI Agent:</p>
                        <div className="relative">
                          <button 
                            onClick={() => setIsAgentDropdownOpen(!isAgentDropdownOpen)}
                            className="w-full flex items-center justify-between gap-2 bg-white border-2 border-emerald-400 hover:border-emerald-600 rounded-lg p-2 transition-all shadow-sm"
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <div className="w-5 h-5 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <Bot size={12} className="text-white" />
                              </div>
                              <div className="text-left min-w-0 flex-1">
                                <span className="font-semibold text-xs text-slate-900 block truncate">OpenAI</span>
                                <span className="text-xs text-slate-500 truncate">ChatGPT</span>
                              </div>
                            </div>
                            <ChevronRight 
                              size={12} 
                              className={`text-slate-400 transition-transform flex-shrink-0 ${isAgentDropdownOpen ? 'rotate-180' : 'rotate-90'}`} 
                            />
                          </button>
                          
                          {/* Dropdown Options */}
                          {isAgentDropdownOpen && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-slate-200 rounded-lg shadow-lg z-10 max-h-32 overflow-y-auto">
                              <div className="p-1">
                                <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded border border-emerald-200">
                                  <div className="w-5 h-5 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                                    <Bot size={12} className="text-white" />
                                  </div>
                                  <div className="flex-1 text-left">
                                    <span className="font-semibold text-xs text-slate-900 block">OpenAI</span>
                                    <span className="text-xs text-slate-600">ChatGPT</span>
                                  </div>
                                  <CheckCircle size={12} className="text-emerald-600" />
                                </div>
                                <button 
                                  onClick={() => setIsAgentDropdownOpen(false)}
                                  className="w-full flex items-center gap-2 p-2 hover:bg-slate-50 rounded cursor-pointer"
                                >
                                  <div className="w-5 h-5 bg-slate-300 rounded-full flex items-center justify-center">
                                    <Bot size={12} className="text-slate-600" />
                                  </div>
                                  <div className="flex-1 text-left">
                                    <span className="font-semibold text-xs text-slate-700 block">Claude</span>
                                    <span className="text-xs text-slate-500">Anthropic</span>
                                  </div>
                                </button>
                                <button 
                                  onClick={() => setIsAgentDropdownOpen(false)}
                                  className="w-full flex items-center gap-2 p-2 hover:bg-slate-50 rounded cursor-pointer"
                                >
                                  <div className="w-5 h-5 bg-slate-300 rounded-full flex items-center justify-center">
                                    <Bot size={12} className="text-slate-600" />
                                  </div>
                                  <div className="flex-1 text-left">
                                    <span className="font-semibold text-xs text-slate-700 block">Gemini</span>
                                    <span className="text-xs text-slate-500">Google</span>
                                  </div>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-3 flex-shrink-0">
                        <div className="p-2.5 bg-emerald-50 rounded-lg border-2 border-emerald-200 shadow-sm">
                          <div className="flex items-start gap-2">
                            <CheckCircle size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-xs text-slate-900 block">Pay Bills</span>
                              <p className="text-xs text-slate-600 mt-0.5">Up to R$ 500/month</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-2.5 bg-emerald-50 rounded-lg border-2 border-emerald-200 shadow-sm">
                          <div className="flex items-start gap-2">
                            <CheckCircle size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-xs text-slate-900 block">To: Utilities Only</span>
                              <p className="text-xs text-slate-600 mt-0.5">Restricted merchants</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-2.5 bg-red-50 rounded-lg border-2 border-red-200 shadow-sm">
                          <div className="flex items-start gap-2">
                            <XCircle size={14} className="text-red-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-xs text-slate-900 block">Transfers</span>
                              <p className="text-xs text-slate-600 mt-0.5">Not authorized</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Blockchain Anchoring Section */}
                      <div className="mb-3 p-2.5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border-2 border-amber-200 flex-shrink-0 shadow-sm">
                        <div className="flex items-start gap-2">
                          <div className="w-5 h-5 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Link2 size={10} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-xs text-slate-900">Anchor to Blockchain</span>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked={false} />
                                <div className="w-8 h-4 bg-slate-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-amber-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-amber-500 peer-checked:to-orange-500"></div>
                              </label>
                            </div>
                            <p className="text-[10px] text-slate-600 leading-tight">Optional: Adds tamper-evident ordering for auditability</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white py-2.5 rounded-xl font-bold text-xs shadow-lg hover:shadow-xl transition-all flex-shrink-0">
                        Create Delegation Grant
                      </button>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Key size={16} className="text-blue-600" />
                    Step 2: Delegate Payment Permission
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User selects an AI agent from available options (OpenAI/ChatGPT, Claude, Gemini, etc.) and links it to their Nubank credential. Creates a Delegation Grant with constrained payment permissions (amount limits, merchant restrictions). The grant is cryptographically signed and bound to the selected agent's public key.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    DelegationGrant {`{`}<br/>
                    &nbsp;&nbsp;scope: ["pay:bills"],<br/>
                    &nbsp;&nbsp;constraints: {`{`}max_amount: 500, merchants: ["utilities"]{`}`},<br/>
                    &nbsp;&nbsp;signed_by: user_key<br/>
                    {`}`}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="flex flex-col items-center gap-4">
                {/* AI Agent Mockup */}
                <div className="bg-slate-900 rounded-[2rem] p-2 shadow-2xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                          <Bot size={18} className="text-white" />
                        </div>
                        <span className="font-bold text-slate-900 text-sm">AI Agent</span>
                      </div>
                      <span className="text-xs text-slate-500">9:43</span>
                    </div>

                    <div className="flex-1 space-y-2 overflow-y-auto mb-4">
                      <div className="flex justify-end">
                        <div className="bg-blue-600 text-white rounded-xl rounded-tr-none p-2 max-w-[85%]">
                          <p className="text-xs">Pay my electricity bill (R$ 120)</p>
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-slate-100 text-slate-900 rounded-xl rounded-tl-none p-2 max-w-[85%]">
                          <div className="flex items-center gap-1 mb-1">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-xs text-slate-600">Preparing payment...</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-blue-50 border-2 border-blue-200 text-slate-900 rounded-xl rounded-tl-none p-2 max-w-[85%]">
                          <div className="flex items-center gap-1 mb-1">
                            <ShieldCheck size={12} className="text-blue-600" />
                            <span className="text-xs font-semibold text-blue-700">Sending payment request</span>
                          </div>
                          <p className="text-xs text-slate-600">With Delegation Grant</p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-2">
                      <input 
                        type="text" 
                        placeholder="Type..." 
                        className="w-full bg-slate-100 rounded-full px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Bot size={16} className="text-blue-600" />
                    Step 3: Agent Initiates Payment
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    AI agent initiates payment request on behalf of user. Includes the Delegation Grant with payment constraints (amount, merchant type).
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    PaymentRequest {`{`}<br/>
                    &nbsp;&nbsp;amount: 120,<br/>
                    &nbsp;&nbsp;merchant: "electricity",<br/>
                    &nbsp;&nbsp;delegation_grant: DG_JWT<br/>
                    {`}`}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="flex flex-col items-center gap-4">
                {/* Apple Wallet Notification Mockup */}
                <div className="bg-slate-900 rounded-[2rem] p-2 shadow-2xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-3 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-slate-900">9:45</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-900 rounded-full flex items-center justify-center">
                        <Wallet size={16} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-xs">Apple Wallet</div>
                        <div className="text-xs text-slate-500">Notification</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center overflow-y-auto">
                      {/* Notification Card */}
                      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3 shadow-sm">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle size={14} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-900 text-xs mb-0.5">Payment Executed</h3>
                            <p className="text-xs text-slate-600">Successfully processed</p>
                          </div>
                        </div>
                        
                        <div className="bg-white rounded-lg p-2.5 mb-2">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Bot size={10} className="text-white" />
                            </div>
                            <span className="text-xs font-semibold text-slate-900 truncate">Agent: OpenAI</span>
                          </div>
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <div className="w-4 h-4 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-bold text-[8px]">N</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-900 truncate">Credential: Nubank</span>
                          </div>
                          <div className="border-t border-slate-200 pt-1.5 mt-1.5">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs text-slate-600">Amount:</span>
                              <span className="text-xs font-bold text-slate-900">R$ 120,00</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-600">Merchant:</span>
                              <span className="text-xs font-semibold text-slate-900 truncate">Electricity Co.</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-emerald-100 rounded-lg p-1.5">
                          <p className="text-[10px] text-emerald-900 font-semibold leading-tight">
                            ✓ Verified by Verifier's VE
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-blue-600" />
                    Step 5: Payment Executed
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    Apple Wallet shows a notification confirming that Agent X (OpenAI) successfully used Credential Y (Nubank) to execute the payment. The verification was performed by the Verifier using cryptographic verification - no need to call the bank's servers for authorization, unlike OAuth2.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    Notification {`{`}<br/>
                    &nbsp;&nbsp;agent: "OpenAI",<br/>
                    &nbsp;&nbsp;credential: "Nubank",<br/>
                    &nbsp;&nbsp;payment: {`{`}amount: 120, merchant: "electricity"{`}`},<br/>
                    &nbsp;&nbsp;status: "executed"<br/>
                    {`}`}
                  </div>
                </div>
              </div>
            )}
            
            {currentStep === 3 && (
              <div className="flex flex-col items-center gap-4">
                {/* Verification Engine Mockup */}
                <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl shadow-2xl border-4 border-purple-400 p-6 w-full max-w-md">
                  <div className="bg-white rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <Cpu size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Verifier's Verification Engine</h3>
                        <p className="text-xs text-slate-600">Verifying Delegation Grant</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg">
                        <CheckCircle size={16} className="text-emerald-600" />
                        <div className="flex-1">
                          <div className="font-semibold text-xs text-slate-900">✓ Signature Valid</div>
                          <div className="text-xs text-slate-600">Cryptographic verification passed</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                        <CheckCircle size={16} className="text-blue-600" />
                        <div className="flex-1">
                          <div className="font-semibold text-xs text-slate-900">✓ Scope Authorized</div>
                          <div className="text-xs text-slate-600">pay:bills permission granted</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
                        <CheckCircle size={16} className="text-purple-600" />
                        <div className="flex-1">
                          <div className="font-semibold text-xs text-slate-900">✓ Constraints Met</div>
                          <div className="text-xs text-slate-600">Amount ≤ R$ 500, merchant allowed</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg">
                        <CheckCircle size={16} className="text-amber-600" />
                        <div className="flex-1">
                          <div className="font-semibold text-xs text-slate-900">✓ Not Revoked</div>
                          <div className="text-xs text-slate-600">Status Service check passed</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-100 border-2 border-emerald-300 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={20} className="text-emerald-700" />
                        <span className="font-bold text-emerald-900 text-sm">Payment Authorized</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <ShieldCheck size={16} className="text-blue-600" />
                    Step 4: Verifier's Verification Engine Verifies
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    The <strong className="text-blue-700">Verifier's Verification Engine</strong> (e.g., Electricity Company's payment service) verifies the Delegation Grant cryptographically. Checks signature, scope, constraints, and revocation status via Status Service. The DG verification is self-contained - no need to call the bank's servers, but revocation status must be checked.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    VerificationEngine.verify(DG) → {`{`}<br/>
                    &nbsp;&nbsp;signature_valid: true,<br/>
                    &nbsp;&nbsp;scope_allowed: ["pay:bills"],<br/>
                    &nbsp;&nbsp;constraints_met: true,<br/>
                    &nbsp;&nbsp;not_revoked: true<br/>
                    {`}`}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: OAuth2 Comparison */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-2xl border-2 border-purple-200 flex flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Lock size={20} className="text-purple-600" />
                OAuth2: {oauthProvider === 'google' ? 'Google' : 'Alipay'} Login Flow
              </h3>
              <div className="flex items-center gap-2 bg-white rounded-lg p-1 border-2 border-purple-200">
                <button
                  onClick={() => setOauthProvider('google')}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                    oauthProvider === 'google'
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-purple-50'
                  }`}
                >
                  Google
                </button>
                <button
                  onClick={() => setOauthProvider('alipay')}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                    oauthProvider === 'alipay'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-blue-50'
                  }`}
                >
                  Alipay
                </button>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-wrap">
              {oauthSteps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => handleStepChange(idx)}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold transition-all ${
                      oauthStep === idx
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-white text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    <step.icon size={12} />
                    <span className="hidden sm:inline">{step.label}</span>
                  </button>
                  {idx < oauthSteps.length - 1 && (
                    <ChevronRight size={12} className="text-slate-400" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="bg-white rounded-xl p-4 shadow-lg flex-1 overflow-y-auto">
            {oauthStep === 0 && oauthProvider === 'google' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-orange-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                        <ShoppingBag size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">E-commerce Store</div>
                        <div className="text-xs text-slate-500">Create account</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-center mb-4">
                        <h2 className="text-base font-bold text-slate-900 mb-2">Create Account</h2>
                        <p className="text-xs text-slate-600 mb-4">Quick sign up with:</p>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <button className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-300 hover:border-blue-500 rounded-lg p-2.5 transition-all">
                          <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-red-500 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-xs">G</span>
                          </div>
                          <span className="font-semibold text-xs text-slate-900">Sign up with Google</span>
                        </button>
                        <div className="text-center text-xs text-slate-500">or</div>
                        <div className="text-xs text-slate-600 text-center">
                          Create account manually
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3">
                        <p className="text-xs text-blue-800">
                          Faster checkout with Google account
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Globe size={16} className="text-purple-600" />
                    Step 1: E-commerce Sign Up
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User wants to create an account in the e-commerce store. Chooses "Sign up with Google" to use OAuth2 flow instead of manual registration.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    GET /oauth2/authorize<br/>
                    client_id=ecommerce_id<br/>
                    redirect_uri=callback_url<br/>
                    scope=email profile
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 0 && oauthProvider === 'alipay' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-orange-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                        <ShoppingBag size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">E-commerce Store</div>
                        <div className="text-xs text-slate-500">注册账号</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-center mb-4">
                        <h2 className="text-base font-bold text-slate-900 mb-2">创建账户</h2>
                        <p className="text-xs text-slate-600 mb-4">使用微信快速登录:</p>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <button className="w-full flex items-center justify-center gap-2 bg-white border-2 border-blue-500 hover:border-blue-600 rounded-lg p-2.5 transition-all">
                          <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-xs">支</span>
                          </div>
                          <span className="font-semibold text-xs text-slate-900">支付宝登录</span>
                        </button>
                        <div className="text-center text-xs text-slate-500">或</div>
                        <div className="text-xs text-slate-600 text-center">
                          手动创建账户
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-3">
                        <p className="text-xs text-blue-800">
                          使用支付宝账号快速登录
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Globe size={16} className="text-blue-600" />
                    Step 1: E-commerce Sign Up (Alipay)
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User wants to create an account in the e-commerce store. Chooses "支付宝登录" (Alipay Login) to use Alipay OAuth flow instead of manual registration.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    GET /oauth2/public/authorize<br/>
                    app_id=alipay_app_id<br/>
                    redirect_uri=callback_url<br/>
                    scope=auth_user
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 1 && oauthProvider === 'google' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:42</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-base">G</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">Google</div>
                        <div className="text-xs text-slate-500">Sign in to your account</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <input 
                        type="email" 
                        placeholder="Email" 
                        className="w-full border-2 border-slate-300 rounded-lg p-2.5 mb-3 text-xs"
                      />
                      <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-xs mb-3">
                        Next
                      </button>
                      <div className="text-center">
                        <a href="#" className="text-xs text-blue-600">Forgot email?</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Lock size={16} className="text-purple-600" />
                    Step 2: Google Authentication
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User authenticates with Google. Google's server validates credentials and establishes a session.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    POST /oauth2/auth<br/>
                    username=user@email.com<br/>
                    password=***<br/>
                    → Session created
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 1 && oauthProvider === 'alipay' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:42</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-center items-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-green-50 to-green-100 border-4 border-green-300 rounded-lg flex items-center justify-center mb-4 shadow-lg">
                        <div className="grid grid-cols-3 gap-1 p-2">
                          {Array.from({ length: 9 }).map((_, i) => (
                            <div key={i} className="w-3 h-3 bg-slate-900 rounded-sm"></div>
                          ))}
                        </div>
                      </div>
                      <h2 className="text-base font-bold text-slate-900 mb-2 text-center">扫描二维码登录</h2>
                      <p className="text-xs text-slate-600 text-center mb-4">使用微信扫一扫</p>
                      
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3 w-full">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-xs">支</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-900">支付宝扫码登录</span>
                        </div>
                        <p className="text-xs text-slate-600">安全快速，无需输入密码</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Lock size={16} className="text-blue-600" />
                    Step 2: Alipay QR Scan
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    E-commerce displays a QR code. User opens Alipay app and scans the QR code using Alipay's built-in scanner. This is the standard Alipay OAuth flow in China.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    QR Code displayed<br/>
                    User scans with Alipay app<br/>
                    → Redirects to Alipay auth
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 2 && oauthProvider === 'google' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:43</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-base">G</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">Google</div>
                        <div className="text-xs text-slate-500">Permission Consent</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <h2 className="text-base font-bold text-slate-900 mb-3">E-commerce Store wants to:</h2>
                      
                      <div className="space-y-2 mb-4">
                        <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-emerald-600" />
                            <span className="text-xs text-slate-700">View your email address</span>
                          </div>
                        </div>
                        <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-emerald-600" />
                            <span className="text-xs text-slate-700">View your profile info</span>
                          </div>
                        </div>
                        <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-2">
                            <Info size={14} className="text-blue-600" />
                            <span className="text-xs text-slate-700">Create account automatically</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-xs">
                          Allow
                        </button>
                        <button className="flex-1 bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-purple-600" />
                    Step 3: Permission Consent
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User grants permissions to the e-commerce store. Google's authorization server issues an access token that allows the store to create an account and access user's basic profile.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    POST /oauth2/token<br/>
                    grant_type=authorization_code<br/>
                    → Access Token issued
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 2 && oauthProvider === 'alipay' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:43</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">支</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">支付宝</div>
                        <div className="text-xs text-slate-500">确认登录</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <div className="bg-slate-50 rounded-lg p-3 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                            <ShoppingBag size={14} className="text-white" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900">E-commerce Store</p>
                            <p className="text-xs text-slate-600">请求授权登录</p>
                          </div>
                        </div>
                      </div>

                      <h2 className="text-base font-bold text-slate-900 mb-3 text-center">确认登录</h2>
                      
                      <div className="space-y-2 mb-4">
                        <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-emerald-600" />
                            <span className="text-xs text-slate-700">获取你的昵称、头像</span>
                          </div>
                        </div>
                        <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
                          <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-emerald-600" />
                            <span className="text-xs text-slate-700">创建账户</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-xs">
                          确认
                        </button>
                        <button className="flex-1 bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs">
                          取消
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-blue-600" />
                    Step 3: Alipay Confirm
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    User confirms login in Alipay app. Alipay's authorization server validates the request and prepares to issue an access token. This is similar to Google's consent screen but integrated within Alipay's ecosystem.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    POST /oauth2/public/token<br/>
                    User confirms in Alipay<br/>
                    → Authorization code issued
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 3 && oauthProvider === 'google' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-[2rem] p-2 shadow-xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:44</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                        <ShoppingBag size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">E-commerce Store</div>
                        <div className="text-xs text-slate-500">Account Created</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-center mb-4">
                        <CheckCircle size={32} className="text-emerald-600 mx-auto mb-2" />
                        <h2 className="text-base font-bold text-slate-900 mb-1">Welcome!</h2>
                        <p className="text-xs text-slate-600">Account created successfully</p>
                      </div>
                      
                      <div className="bg-slate-100 rounded-lg p-2 mb-3">
                        <div className="text-xs font-mono text-slate-600 break-all mb-2">
                          Access Token: eyJhbGci...
                        </div>
                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={12} className="text-emerald-600" />
                            <span>Valid for 1 hour</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CheckCircle size={12} className="text-emerald-600" />
                            <span>Scope: email profile</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-2">
                        <p className="text-xs text-yellow-800 font-semibold">
                          ⚠️ Opaque token - requires introspection
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Key size={16} className="text-purple-600" />
                    Step 4: Token Issued & Account Created
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    Google's authorization server issues an opaque access token. The e-commerce store receives the token and creates the user account automatically. The token cannot be verified locally - requires calling Google's introspection endpoint.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    POST /oauth2/token<br/>
                    → Access Token received<br/>
                    → Account created with user@email.com<br/>
                    → Token stored (opaque)
                  </div>
                </div>
              </div>
            )}
            
            {oauthStep === 3 && oauthProvider === 'alipay' && (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-[2rem] p-2 shadow-xl" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-4 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-900">9:44</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                        <ShoppingBag size={18} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">E-commerce Store</div>
                        <div className="text-xs text-slate-500">账户创建成功</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-center mb-4">
                        <CheckCircle size={32} className="text-emerald-600 mx-auto mb-2" />
                        <h2 className="text-base font-bold text-slate-900 mb-1">欢迎！</h2>
                        <p className="text-xs text-slate-600">账户创建成功</p>
                      </div>
                      
                      <div className="bg-slate-100 rounded-lg p-2 mb-3">
                        <div className="text-xs font-mono text-slate-600 break-all mb-2">
                          Access Token: access_token_wechat...
                        </div>
                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex items-center gap-1">
                            <CheckCircle size={12} className="text-emerald-600" />
                            <span>有效期: 2小时</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CheckCircle size={12} className="text-emerald-600" />
                            <span>Scope: snsapi_login</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-2">
                        <p className="text-xs text-yellow-800 font-semibold">
                          ⚠️ 不透明令牌 - 需要服务器验证
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Key size={16} className="text-blue-600" />
                    Step 4: Token Issued & Account Created (Alipay)
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    Alipay's authorization server issues an opaque access token. The e-commerce store receives the token and creates the user account automatically using Alipay user info. The token cannot be verified locally - requires calling Alipay's API for validation.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    POST /oauth2/public/token<br/>
                    → Access Token received<br/>
                    → Account created with Alipay ID<br/>
                    → Token stored (opaque)
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 4 && oauthProvider === 'google' && (
              <div className="flex flex-col items-center gap-4">
                {/* Email Verification Mockup */}
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full p-3 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-slate-900">9:45</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center">
                        <Mail size={16} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-xs">Gmail</div>
                        <div className="text-xs text-slate-500">New email</div>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center overflow-y-auto">
                      {/* Email Card */}
                      <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-3 shadow-sm">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-[10px]">G</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className="font-bold text-slate-900 text-xs">Google</span>
                              <span className="text-[10px] text-slate-500 truncate">noreply@google.com</span>
                            </div>
                            <p className="text-[10px] text-slate-600">to you</p>
                          </div>
                          <span className="text-[10px] text-slate-500 flex-shrink-0">now</span>
                        </div>
                        
                        <div className="bg-white rounded-lg p-2.5 mb-2">
                          <h3 className="font-bold text-slate-900 text-xs mb-1.5 leading-tight">Tu cuenta de Google se ha vinculado exitosamente</h3>
                          <p className="text-[10px] text-slate-700 leading-relaxed mb-2">
                            Tu cuenta de Google se ha vinculado exitosamente con el e-commerce.
                          </p>
                          
                          <div className="bg-slate-50 rounded-lg p-2 mb-2">
                            <div className="flex items-center gap-1.5 mb-1">
                              <div className="w-4 h-4 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                                <ShoppingBag size={10} className="text-white" />
                              </div>
                              <span className="text-xs font-semibold text-slate-900 truncate">E-commerce Store</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <CheckCircle size={10} className="text-emerald-600 flex-shrink-0" />
                              <span className="text-[10px] text-slate-600">Account linked successfully</span>
                            </div>
                          </div>

                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-1.5">
                            <p className="text-[10px] text-blue-900 leading-tight">
                              Puedes iniciar sesión usando tu cuenta de Google.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-1.5">
                          <button className="flex-1 bg-blue-600 text-white py-1.5 rounded-lg font-semibold text-[10px]">
                            Ver cuenta
                          </button>
                          <button className="flex-1 bg-slate-200 text-slate-700 py-1.5 rounded-lg font-semibold text-[10px]">
                            Cerrar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Mail size={16} className="text-purple-600" />
                    Step 5: Email Verification
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    Google sends a verification email confirming that the user's Google account has been successfully linked with the e-commerce store. This email serves as confirmation that the OAuth2 flow completed successfully and the account was created.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    Email {`{`}<br/>
                    &nbsp;&nbsp;from: "noreply@google.com",<br/>
                    &nbsp;&nbsp;subject: "Account linked",<br/>
                    &nbsp;&nbsp;message: "Tu cuenta de Google se ha vinculado exitosamente con el e-commerce"<br/>
                    {`}`}
                  </div>
                </div>
              </div>
            )}

            {oauthStep === 4 && oauthProvider === 'alipay' && (
              <div className="flex flex-col items-center gap-4">
                {/* Alipay Messages Tab Mockup */}
                <div className="bg-white rounded-[2rem] p-2 shadow-xl border-2 border-slate-300" style={{ width: '240px', height: '480px' }}>
                  <div className="bg-white rounded-[1.5rem] h-full flex flex-col overflow-hidden">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-4 pt-3 pb-2">
                      <span className="text-xs font-semibold text-slate-900">9:45</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                        <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Header */}
                    <div className="flex items-center gap-2 px-4 pb-3 border-b border-slate-200">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xs">支</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-slate-900 text-xs">支付宝</div>
                        <div className="text-[10px] text-slate-500">消息</div>
                      </div>
                    </div>

                    {/* Messages List */}
                    <div className="flex-1 overflow-y-auto">
                      {/* Service Message */}
                      <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-2">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle size={12} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-slate-900 text-xs">服务通知</span>
                              <span className="text-[10px] text-slate-500">刚刚</span>
                            </div>
                            <h3 className="font-bold text-slate-900 text-xs mb-1">账户关联成功</h3>
                            <p className="text-[10px] text-slate-600 mb-2">你的支付宝账号已成功关联</p>
                            
                            <div className="bg-white rounded-lg p-2 mb-2 border border-blue-200">
                              <div className="flex items-center gap-1.5 mb-1">
                                <div className="w-3 h-3 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                                  <ShoppingBag size={8} className="text-white" />
                                </div>
                                <span className="text-[10px] font-semibold text-slate-900">E-commerce Store</span>
                              </div>
                              <p className="text-[10px] text-slate-600">可以使用支付宝账号快速登录</p>
                            </div>
                            
                            <div className="flex items-center gap-1 text-[10px] text-blue-600">
                              <span>查看详情</span>
                              <ChevronRight size={10} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Other messages placeholder */}
                      <div className="px-3 py-2 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                          <div className="flex-1">
                            <div className="h-2 bg-slate-200 rounded mb-1 w-3/4"></div>
                            <div className="h-2 bg-slate-100 rounded w-1/2"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="border-t border-slate-200 px-2 py-2 flex items-center justify-around">
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-5 h-5 bg-blue-600 rounded"></div>
                        <span className="text-[8px] text-blue-600 font-semibold">首页</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-5 h-5 bg-slate-300 rounded"></div>
                        <span className="text-[8px] text-slate-500">理财</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-5 h-5 bg-blue-600 rounded"></div>
                        <span className="text-[8px] text-blue-600 font-semibold">消息</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-5 h-5 bg-slate-300 rounded"></div>
                        <span className="text-[8px] text-slate-500">我的</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="w-full bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                    <Server size={16} className="text-blue-600" />
                    Step 5: Alipay Server Verification
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    Alipay sends a service message in the Messages tab confirming successful account linking. Before each purchase, the e-commerce server must verify the Alipay token by calling Alipay's API - similar to Google's introspection but using Alipay's specific endpoints.
                  </p>
                  <div className="bg-white p-2 rounded-lg text-xs font-mono text-slate-600">
                    GET /oauth2/public/userinfo<br/>
                    access_token=alipay_token<br/>
                    → Server verifies token before purchase<br/>
                    → User info retrieved
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </SlideLayout>
  );
};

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
            <span>Current scope is a <strong>placeholder</strong>: acknowledge this limitation</span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Contribution: <strong>container (DG)</strong> and <strong>enforcement point (L2)</strong></span>
          </li>
          <li className="flex items-start gap-2">
            <ArrowRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Policy language can be <strong>pluggable</strong>: ODRL, Rego, or future standards</span>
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
                No need for WeChat to open its internal systems: just attest to delegations externally.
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
            <span>Preserves <strong>privacy</strong>: no need to open internal auth systems</span>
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
          But this alone is not sufficient: we need <strong>active proof of possession</strong>.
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
            <span><strong>key_binding alone is insufficient</strong>: need active proof of possession</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Delegate must prove <strong>control of private key</strong> bound to request</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span>Prevents <strong>replay attacks</strong>: stolen DG cannot be reused</span>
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
            <span>Each gap has <strong>known solutions</strong>: the architecture enables them</span>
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

// --- 35. Q&A: Trust Establishment Architecture ---
export const Slide35_QA_TrustEstablishment = () => (
  <SlideLayout title="Q&A: Trust Establishment Architecture" subtitle="The four pillars of credential verification" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-4">
      <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <p className="text-sm text-slate-700 leading-relaxed">
          The Verification Engine establishes trust through <strong>four complementary proofs</strong> that collectively ensure 
          credentials and Delegation Grants are authentic, unmodified, legitimate, and currently valid.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Proof of Possession */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-purple-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <Key size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">1. Proof of Possession</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                The holder must demonstrate <strong>control over the private key</strong> corresponding to the credential or identifier.
              </p>
              <div className="bg-purple-50 p-2.5 rounded text-xs text-purple-800 border border-purple-200 mb-2">
                <strong className="font-semibold">Framework Implementation:</strong>
                <ul className="mt-1.5 space-y-1 text-purple-700">
                  <li>• DG's <code className="bg-white px-1 rounded">key_binding</code> links to delegate's public key</li>
                  <li>• Requires <strong>active DPoP</strong> (Demonstrating Proof-of-Possession) during presentation</li>
                  <li>• Signature bound to specific verification request (prevents replay)</li>
                </ul>
              </div>
              <div className="bg-red-50 p-2.5 rounded text-xs text-red-700 border border-red-200">
                <strong className="font-semibold">Limitation:</strong> Prototype represents this structurally (key identifiers, JWKS) rather than interactive DPoP or mutual TLS exchanges.
              </div>
            </div>
          </div>
        </div>

        {/* Proof of Integrity */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-emerald-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">2. Proof of Integrity</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                The verifier checks that <strong>credential data has not been modified</strong> since issuance.
              </p>
              <div className="bg-emerald-50 p-2.5 rounded text-xs text-emerald-800 border border-emerald-200 mb-2">
                <strong className="font-semibold">Framework Implementation:</strong>
                <ul className="mt-1.5 space-y-1 text-emerald-700">
                  <li>• Verifies issuer signatures (JWS, LD-Proof, SD-JWT, ZKP)</li>
                  <li>• Cryptographic hash verification in Credential Verification step</li>
                  <li>• Supports multiple proof formats via uniform interface</li>
                </ul>
              </div>
              <div className="bg-red-50 p-2.5 rounded text-xs text-red-700 border border-red-200">
                <strong className="font-semibold">Limitation:</strong> BBS+ signature verification abstracted behind interface; not implemented with production-grade libraries in prototype.
              </div>
            </div>
          </div>
        </div>

        {/* Proof of Origin */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <Fingerprint size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">3. Proof of Origin</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Metadata, issuer identifiers, or <strong>blockchain anchors</strong> confirm the credential's legitimate provenance.
              </p>
              <div className="bg-blue-50 p-2.5 rounded text-xs text-blue-800 border border-blue-200 mb-2">
                <strong className="font-semibold">Framework Implementation:</strong>
                <ul className="mt-1.5 space-y-1 text-blue-700">
                  <li>• DID resolution via Trust Anchors (L0/L1 services)</li>
                  <li>• Issuer public key retrieval for signature verification</li>
                  <li>• Optional blockchain anchors for tamper-evident ordering</li>
                </ul>
              </div>
              <div className="bg-red-50 p-2.5 rounded text-xs text-red-700 border border-red-200">
                <strong className="font-semibold">Limitation:</strong> Depends on Trust Anchor availability and DID resolution infrastructure; requires network connectivity.
              </div>
            </div>
          </div>
        </div>

        {/* Proof of Status */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-amber-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-amber-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <CheckCircle size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">4. Proof of Status</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                <strong>Revocation registries</strong>, status lists, or ledger transactions determine whether the credential remains valid.
              </p>
              <div className="bg-amber-50 p-2.5 rounded text-xs text-amber-800 border border-amber-200 mb-2">
                <strong className="font-semibold">Framework Implementation:</strong>
                <ul className="mt-1.5 space-y-1 text-amber-700">
                  <li>• Status Service queries (external L0/L1 service)</li>
                  <li>• StatusList2021 decoding and validation</li>
                  <li>• Freshness constraints enforced by policy P</li>
                </ul>
              </div>
              <div className="bg-red-50 p-2.5 rounded text-xs text-red-700 border border-red-200">
                <strong className="font-semibold">Limitation:</strong> StatusList2021 uses simplified decoding path; requires external Status Service query (not fully offline); freshness depends on caching strategy.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-4 flex items-center gap-2">
          <Activity size={20} className="text-blue-400 hover-icon" />
          Verification Pipeline Integration
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-300 mb-2">
              These proofs are <strong>checked in sequence</strong> by the Verification Engine (Steps 2-5):
            </p>
            <ol className="space-y-1.5 text-slate-300 list-decimal list-inside">
              <li><strong>Step 2:</strong> Credential Verification (Integrity + Origin)</li>
              <li><strong>Step 3:</strong> Presenter Binding (Proof of Possession)</li>
              <li><strong>Step 5:</strong> Status & Freshness (Proof of Status)</li>
            </ol>
            <p className="text-slate-400 text-xs mt-3 italic">
              Note: Proof of Origin is verified during credential signature check (Step 2)
            </p>
          </div>
          <div>
            <p className="text-slate-300 mb-2">
              <strong>All four proofs must pass</strong> for a credential or DG to be considered valid:
            </p>
            <div className="bg-slate-800 p-3 rounded text-xs text-slate-300 border border-slate-700 font-mono mb-3">
              valid = PoP ∧ Integrity ∧ Origin ∧ Status
            </div>
            <div className="bg-slate-800 p-3 rounded text-xs text-slate-300 border border-slate-700">
              <strong className="text-blue-400">Fail-Closed:</strong> Any proof failure results in explicit rejection. No silent bypasses.
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 36. Q&A: Cryptography Usage ---
export const Slide36_QA_CryptographyUsage = () => (
  <SlideLayout title="Q&A: Cryptography Usage in the Project" subtitle="Cryptographic primitives and their role in the framework" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-6xl mx-auto space-y-4">
      <div className="bg-blue-50 p-5 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <p className="text-sm text-slate-700 leading-relaxed">
          The framework leverages <strong>multiple cryptographic primitives</strong> to ensure security, privacy, and verifiability 
          across different layers of the identity delegation architecture.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Digital Signatures */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-purple-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-purple-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <Key size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Digital Signatures</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Used for <strong>credential issuance</strong>, <strong>Delegation Grant signing</strong>, and <strong>proof of possession</strong>.
              </p>
              <div className="bg-purple-50 p-2.5 rounded text-xs text-purple-800 border border-purple-200 mb-2">
                <strong className="font-semibold">Supported Formats:</strong>
                <ul className="mt-1.5 space-y-1 text-purple-700">
                  <li>• <strong>JWS</strong> (JSON Web Signature) - OIDC credentials</li>
                  <li>• <strong>LD-Proof</strong> - Verifiable Credentials (JSON-LD)</li>
                  <li>• <strong>SD-JWT</strong> - Selective Disclosure JWT</li>
                  <li>• <strong>BBS+ Signatures</strong> - Zero-knowledge proofs</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-2.5 rounded text-xs text-purple-800 border border-purple-200">
                <strong className="font-semibold">Use Cases:</strong>
                <ul className="mt-1.5 space-y-1 text-purple-700">
                  <li>• Issuer signatures on credentials</li>
                  <li>• Delegation Grant authenticity</li>
                  <li>• DPoP (Demonstrating Proof-of-Possession)</li>
                  <li>• Non-repudiation of delegation actions</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Hash Functions */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-emerald-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Hash Functions</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Ensure <strong>data integrity</strong> and enable <strong>blockchain anchoring</strong>.
              </p>
              <div className="bg-emerald-50 p-2.5 rounded text-xs text-emerald-800 border border-emerald-200 mb-2">
                <strong className="font-semibold">Algorithms:</strong>
                <ul className="mt-1.5 space-y-1 text-emerald-700">
                  <li>• <strong>SHA-256</strong> - Standard integrity checks</li>
                  <li>• <strong>SHA-384</strong> - Higher security contexts</li>
                  <li>• <strong>Merkle Trees</strong> - StatusList2021 encoding</li>
                </ul>
              </div>
              <div className="bg-emerald-50 p-2.5 rounded text-xs text-emerald-800 border border-emerald-200">
                <strong className="font-semibold">Use Cases:</strong>
                <ul className="mt-1.5 space-y-1 text-emerald-700">
                  <li>• Credential hash computation</li>
                  <li>• Blockchain anchor creation</li>
                  <li>• StatusList2021 bitstring encoding</li>
                  <li>• Delegation Grant fingerprinting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Public Key Cryptography */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <Lock size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Public Key Cryptography</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Foundation for <strong>key binding</strong> and <strong>delegate identification</strong>.
              </p>
              <div className="bg-blue-50 p-2.5 rounded text-xs text-blue-800 border border-blue-200 mb-2">
                <strong className="font-semibold">Key Types:</strong>
                <ul className="mt-1.5 space-y-1 text-blue-700">
                  <li>• <strong>RSA</strong> - Traditional OIDC/OAuth2</li>
                  <li>• <strong>ECDSA</strong> - Elliptic curve (P-256, P-384)</li>
                  <li>• <strong>Ed25519</strong> - Modern, efficient signatures</li>
                  <li>• <strong>BLS12-381</strong> - BBS+ signatures</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-2.5 rounded text-xs text-blue-800 border border-blue-200">
                <strong className="font-semibold">Use Cases:</strong>
                <ul className="mt-1.5 space-y-1 text-blue-700">
                  <li>• DID key material (did:key)</li>
                  <li>• JWKS (JSON Web Key Set) endpoints</li>
                  <li>• Key binding in Delegation Grants</li>
                  <li>• Issuer public key resolution</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Zero-Knowledge Proofs */}
        <div className="bg-white p-5 rounded-xl border-l-4 border-amber-500 shadow-sm hover-border">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-amber-600 text-white p-2.5 rounded-lg flex-shrink-0">
              <Eye size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-900 mb-2 text-lg">Zero-Knowledge Proofs</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Enable <strong>selective disclosure</strong> and <strong>privacy-preserving verification</strong>.
              </p>
              <div className="bg-amber-50 p-2.5 rounded text-xs text-amber-800 border border-amber-200 mb-2">
                <strong className="font-semibold">Technologies:</strong>
                <ul className="mt-1.5 space-y-1 text-amber-700">
                  <li>• <strong>BBS+ Signatures</strong> - Selective disclosure</li>
                  <li>• <strong>SD-JWT</strong> - Selective disclosure JWT</li>
                  <li>• <strong>ZKP Circuits</strong> - Future post-quantum</li>
                </ul>
              </div>
              <div className="bg-amber-50 p-2.5 rounded text-xs text-amber-800 border border-amber-200">
                <strong className="font-semibold">Use Cases:</strong>
                <ul className="mt-1.5 space-y-1 text-amber-700">
                  <li>• Prove age without revealing DOB</li>
                  <li>• Prove membership without identity</li>
                  <li>• Minimize credential exposure</li>
                  <li>• Privacy-preserving delegation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl hover-lift">
        <h4 className="font-bold mb-4 flex items-center gap-2">
          <Activity size={20} className="text-blue-400 hover-icon" />
          Cryptographic Architecture Decisions
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-300 mb-3">
              <strong>Why Multiple Formats?</strong>
            </p>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <ChevronRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Interoperability:</strong> Support existing OIDC/OAuth2 ecosystems</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Future-proofing:</strong> BBS+ and ZKP for privacy-preserving SSI</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span><strong>Flexibility:</strong> Uniform interface abstracts implementation</span>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-slate-300 mb-3">
              <strong>Production Considerations:</strong>
            </p>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span><strong>Key Management:</strong> HSM integration for private keys</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span><strong>Post-Quantum:</strong> Migration path to PQC algorithms</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span><strong>Side-Channel:</strong> Constant-time implementations required</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-red-50 p-4 rounded-xl border-l-4 border-red-500 shadow-sm">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-red-800 leading-relaxed">
              <strong>Prototype Limitation:</strong> The framework uses <strong>abstract cryptographic interfaces</strong> rather than 
              production-grade implementations. Real deployment requires audited libraries (e.g., libsodium, Bouncy Castle, 
              Hyperledger Ursa) with proper key management and side-channel resistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 37. Q&A: Cryptographic Roles and Key Management ---
export const Slide37_QA_CryptographicRoles = () => (
  <SlideLayout title="Q&A: Cryptographic Roles and Key Management" subtitle="Functional specialization of key material in the Delegation Tetrahedron" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-7xl mx-auto space-y-3">
      {/* Compact Intro */}
      <div className="bg-blue-50 p-3 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <p className="text-xs text-slate-700 leading-relaxed">
          <strong>Cryptographic control</strong> enables entities to prove identity, assert authorization, and validate provenance 
          <strong> without continuous connectivity or centralized mediation</strong>. Key material is <strong>functionally specialized</strong> for verifiable independence.
        </p>
      </div>

      {/* Four Key Types in 2x2 Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Signing Keys */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-purple-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Key size={16} className="text-purple-600" />
            <h4 className="font-bold text-slate-900 text-sm">Signing Keys</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Used by <strong>Issuers & Holders</strong> to create credentials, DGs, and proofs</p>
          <div className="bg-purple-50 p-2 rounded text-xs text-purple-800 border border-purple-200">
            <strong>Users:</strong> Issuers, Holders, Delegates<br/>
            <strong>Property:</strong> Authenticity & non-repudiation
          </div>
        </div>

        {/* Verification Keys */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-emerald-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={16} className="text-emerald-600" />
            <h4 className="font-bold text-slate-900 text-sm">Verification Keys</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Resolved by <strong>Verifiers & Status Services</strong> to validate signatures</p>
          <div className="bg-emerald-50 p-2 rounded text-xs text-emerald-800 border border-emerald-200">
            <strong>Sources:</strong> DID Docs, JWKS, Ledgers<br/>
            <strong>Property:</strong> Public verification without exposing private keys
          </div>
        </div>

        {/* Revocation Keys */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-red-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <XCircle size={16} className="text-red-600" />
            <h4 className="font-bold text-slate-900 text-sm">Revocation Keys</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Maintain revocation registries, <strong>logically isolated</strong> to prevent linkage</p>
          <div className="bg-red-50 p-2 rounded text-xs text-red-800 border border-red-200">
            <strong>Privacy:</strong> Isolation prevents transaction correlation<br/>
            <strong>Property:</strong> Unlinkability between revocation checks
          </div>
        </div>

        {/* Delegation Keys */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-blue-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Link2 size={16} className="text-blue-600" />
            <h4 className="font-bold text-slate-900 text-sm">Delegation Keys</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Bind delegator & delegate via <code className="bg-blue-50 px-1 rounded text-xs">key_binding</code></p>
          <div className="bg-blue-50 p-2 rounded text-xs text-blue-800 border border-blue-200">
            <strong>Binding:</strong> DG contains delegate's public key<br/>
            <strong>Property:</strong> Non-transferability & controlled propagation
          </div>
        </div>
      </div>

      {/* Status Context and Verifiable Independence */}
      <div className="grid grid-cols-2 gap-3">
        {/* Status Context */}
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-sm">
          <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
            <Activity size={14} className="text-blue-400" />
            Status Context (S)
          </h4>
          <p className="text-xs text-slate-300 mb-2">All operations <strong>cryptographically sealed</strong>:</p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li className="flex items-start gap-1">
              <CheckCircle size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <span><strong>Freshness:</strong> Data not stale</span>
            </li>
            <li className="flex items-start gap-1">
              <CheckCircle size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <span><strong>Key rotations:</strong> Periodic updates</span>
            </li>
            <li className="flex items-start gap-1">
              <CheckCircle size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <span><strong>Revocation:</strong> Verifiable via ledger/off-chain</span>
            </li>
          </ul>
        </div>

        {/* Verifiable Independence */}
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-sm">
          <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
            <ShieldCheck size={14} className="text-blue-400" />
            Verifiable Independence
          </h4>
          <p className="text-xs text-slate-300 mb-2">
            Strict separation of cryptographic responsibilities enables each participant to function securely 
            <strong className="text-blue-400"> without implicit trust</strong> in others.
          </p>
          <div className="bg-slate-800 p-2 rounded text-xs text-slate-300 border border-slate-700">
            <strong className="text-emerald-400">Result:</strong> Scalability & composability in open ecosystems where participants may never share administrative domains.
          </div>
        </div>
      </div>

      {/* Key Insight */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-3 rounded-xl border-l-4 border-purple-500 shadow-sm">
        <div className="flex items-start gap-2">
          <Info size={16} className="text-purple-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong>Key Insight:</strong> Functional specialization enables <strong>decentralized, trust-minimized</strong> operation. 
              Each entity only needs specific key material for its role, reducing attack surface and enabling independent verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

// --- 38. Q&A: Temporal Validity and Governance Boundary ---
export const Slide38_QA_TemporalValidity = () => (
  <SlideLayout title="Q&A: Temporal Validity and Governance Boundary" subtitle="How nbf and exp parameters define validity windows for delegation chains" section="Anticipating Questions">
    <div className="flex flex-col h-full justify-center max-w-7xl mx-auto space-y-3">
      {/* Compact Intro */}
      <div className="bg-blue-50 p-3 rounded-xl border-l-4 border-blue-600 shadow-sm">
        <p className="text-xs text-slate-700 leading-relaxed">
          The <strong>governance boundary</strong> is defined by temporal validity parameters (<code className="bg-white px-1 py-0.5 rounded text-blue-800 font-mono text-xs">nbf</code>, <code className="bg-white px-1 py-0.5 rounded text-blue-800 font-mono text-xs">exp</code>), <strong>ensuring coherence across time</strong>.
        </p>
      </div>

      {/* Top Row: Parameters and Formula */}
      <div className="grid grid-cols-3 gap-3">
        {/* nbf */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-emerald-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Activity size={16} className="text-emerald-600" />
            <h4 className="font-bold text-slate-900 text-sm">nbf (Not Before)</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Earliest moment when DG becomes valid</p>
          <div className="bg-emerald-50 p-1.5 rounded text-xs text-emerald-800 border border-emerald-200 font-mono">
            "2024-06-01T00:00:00Z"
          </div>
        </div>

        {/* exp */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-red-500 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <XCircle size={16} className="text-red-600" />
            <h4 className="font-bold text-slate-900 text-sm">exp (Expiration)</h4>
          </div>
          <p className="text-xs text-slate-600 mb-2">Latest moment when DG remains valid</p>
          <div className="bg-red-50 p-1.5 rounded text-xs text-red-800 border border-red-200 font-mono">
            "2024-12-31T23:59:59Z"
          </div>
        </div>

        {/* Formula */}
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-sm">
          <h4 className="font-bold text-xs mb-2 flex items-center gap-1">
            <ShieldCheck size={14} className="text-blue-400" />
            Validity Condition
          </h4>
          <div className="bg-slate-800 p-2 rounded text-center border border-slate-700 mb-2">
            <div className="text-lg font-mono text-blue-400 font-bold">
              max(nbf<sub className="text-xs">i</sub>) ≤ t<sub className="text-xs">v</sub> ≤ min(exp<sub className="text-xs">i</sub>)
            </div>
          </div>
          <p className="text-xs text-slate-400">All DGs in chain must be simultaneously valid</p>
        </div>
      </div>

      {/* Middle Row: Example and Additional Constraints */}
      <div className="grid grid-cols-2 gap-3">
        {/* Example */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded-xl border-l-4 border-purple-500 shadow-sm">
          <h4 className="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1">
            <Info size={14} className="text-purple-600" />
            Example: Chain Validity
          </h4>
          <div className="grid grid-cols-3 gap-2 mb-2">
            <div className="bg-white p-2 rounded border border-purple-200">
              <p className="text-xs font-bold text-purple-700 mb-0.5">DG₁</p>
              <p className="text-xs text-slate-600 font-mono">nbf: 01-01</p>
              <p className="text-xs text-slate-600 font-mono">exp: 12-31</p>
            </div>
            <div className="bg-white p-2 rounded border border-purple-200">
              <p className="text-xs font-bold text-purple-700 mb-0.5">DG₂</p>
              <p className="text-xs text-slate-600 font-mono">nbf: 03-01</p>
              <p className="text-xs text-slate-600 font-mono">exp: 10-31</p>
            </div>
            <div className="bg-white p-2 rounded border border-purple-200">
              <p className="text-xs font-bold text-purple-700 mb-0.5">DG₃</p>
              <p className="text-xs text-slate-600 font-mono">nbf: 06-01</p>
              <p className="text-xs text-slate-600 font-mono">exp: 09-30</p>
            </div>
          </div>
          <div className="bg-white p-2 rounded border border-purple-300">
            <p className="text-xs text-slate-700 font-mono">
              max(nbfᵢ)=06-01 ≤ tᵥ ≤ min(expᵢ)=09-30
            </p>
            <p className="text-xs text-slate-600 mt-1 italic">Valid: June 1 - Sept 30, 2024</p>
          </div>
        </div>

        {/* Additional Constraints */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white p-3 rounded-xl border-l-4 border-purple-500 shadow-sm">
            <div className="flex items-center gap-1 mb-1">
              <Layers size={14} className="text-purple-600" />
              <h4 className="font-bold text-slate-900 text-xs">max_depth</h4>
            </div>
            <p className="text-xs text-slate-600">Bounded recursion: limits consecutive delegations</p>
          </div>
          <div className="bg-white p-3 rounded-xl border-l-4 border-indigo-500 shadow-sm">
            <div className="flex items-center gap-1 mb-1">
              <Lock size={14} className="text-indigo-600" />
              <h4 className="font-bold text-slate-900 text-xs">non_transferable</h4>
            </div>
            <p className="text-xs text-slate-600">Bound to delegate's key via <code className="bg-indigo-50 px-0.5 rounded text-xs">key_binding</code></p>
          </div>
        </div>
      </div>

      {/* Bottom Row: Optional Fields and Summary */}
      <div className="grid grid-cols-3 gap-3">
        {/* Optional Fields */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-3 rounded-xl border-l-4 border-emerald-500 shadow-sm">
          <h4 className="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1">
            <BarChart3 size={14} className="text-emerald-600" />
            Optional Constraints
          </h4>
          <div className="space-y-1.5">
            <div className="bg-white p-1.5 rounded border border-emerald-200">
              <p className="text-xs font-bold text-emerald-700 mb-0.5">amount_limits</p>
              <p className="text-xs text-slate-600 font-mono">{`{max_amount: 500}`}</p>
            </div>
            <div className="bg-white p-1.5 rounded border border-emerald-200">
              <p className="text-xs font-bold text-emerald-700 mb-0.5">rate_limits</p>
              <p className="text-xs text-slate-600 font-mono">{`{req/min: 100}`}</p>
            </div>
          </div>
          <p className="text-xs text-slate-600 mt-2 italic">Enables interoperability with financial/API frameworks</p>
        </div>

        {/* Security Guarantees */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-amber-500 shadow-sm">
          <h4 className="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1">
            <CheckCircle size={14} className="text-amber-600" />
            Security Guarantees
          </h4>
          <ul className="space-y-1 text-xs text-slate-600">
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">•</span>
              <span>Prevents premature/expired use</span>
            </li>
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">•</span>
              <span>All chain links simultaneously valid</span>
            </li>
            <li className="flex items-start gap-1">
              <span className="text-amber-600 font-bold">•</span>
              <span>Bounded recursion</span>
            </li>
          </ul>
        </div>

        {/* Governance Boundary */}
        <div className="bg-white p-3 rounded-xl border-l-4 border-blue-500 shadow-sm">
          <h4 className="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1">
            <Key size={14} className="text-blue-600" />
            Governance Boundary
          </h4>
          <p className="text-xs text-slate-600 mb-2">
            Temporal parameters control when delegated authority can be exercised.
          </p>
          <div className="bg-blue-50 p-1.5 rounded text-xs text-blue-800 border border-blue-200">
            <strong>Key:</strong> Validity window shrinks as chain length increases.
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);
