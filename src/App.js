import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink, X, ChevronRight, Menu, Download, Database, ShieldAlert, Activity } from 'lucide-react';
import GraphBackground from './GraphBackground';
import { useScrollFx, DecodeText, CountUp, RagViz } from './fx';
import { FaFileAlt, FaNewspaper, FaGraduationCap } from 'react-icons/fa';
import blogPosts from './data/blogPosts.json';
import { Analytics } from '@vercel/analytics/react';

const isValidUrl = (url) => {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

const SECTIONS = ['about', 'impact', 'skills', 'experience', 'projects', 'publications', 'education', 'blog'];

const IMPACT = [
  { n: 20, s: '%', label: 'Lower freight spend from the consolidation engine' },
  { n: 25, s: '%', label: 'More revenue per truck from the integer programming solver' },
  { n: 10, s: 'x', label: 'Faster solver after benchmarking and redesign' },
  { n: 90, s: '%', label: 'Recall@5 on DocBot retrieval' },
];

const Portfolio = () => {
  useScrollFx(SECTIONS);

  const [selectedPost, setSelectedPost] = useState(null);
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedExp, setExpandedExp] = useState({});
  const [showContactModal, setShowContactModal] = useState(false);
  const [formStatus, setFormStatus] = useState({ submitting: false, succeeded: false, error: null });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, succeeded: false, error: null });

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formspree.io/f/mlglwejy', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setFormStatus({ submitting: false, succeeded: true, error: null });
        e.target.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      setFormStatus({ submitting: false, succeeded: false, error: 'Failed to send. Please try again.' });
    }
  };



  const NavLink = ({ href, children }) => (
    <a
      href={href}
      data-spy
      className="text-sm font-mono text-zinc-400 hover:text-primary-400 transition-colors relative group"
      onClick={() => setMobileMenuOpen(false)}
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 transition group-hover:w-full"></span>
    </a>
  );

  const SocialLink = ({ href, icon: Icon }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition"
    >
      <Icon size={18} />
    </a>
  );

  return (
    <div className="min-h-screen bg-background text-zinc-300 font-sans selection:bg-primary-500/30">
      {/* Background Component */}
      <div className="fixed inset-0 z-0">
        <GraphBackground />
      </div>

      {/* Navigation */}
      <nav className="fixed w-full glass-nav z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="#about" className="text-xl font-bold font-display tracking-tighter text-white">
              SS<span className="text-primary-500">.</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink href="#about">About</NavLink>
              <NavLink href="#skills">Skills</NavLink>
              <NavLink href="#experience">Experience</NavLink>
              <NavLink href="#projects">Projects</NavLink>
              <NavLink href="#publications">Publications</NavLink>
              <NavLink href="#education">Education</NavLink>
              <NavLink href="#blog">Blog</NavLink>
            </div>

            <div className="hidden md:flex items-center space-x-2 pl-6 border-l border-white/10">
              <SocialLink href="https://github.com/ssinghai6" icon={Github} />
              <SocialLink href="https://www.linkedin.com/in/singhai-sanshrit" icon={Linkedin} />
              <SocialLink href="mailto:singhai.sanshrit@live.com" icon={Mail} />
              <div className="h-4 w-px bg-white/10 mx-2"></div>
              <a
                href="https://1drv.ms/b/c/a9a13d4ed9947e83/IQCLw89MMXH9RoG4RnbbZneUAXfEDA5bhZ0tnz12hVWve74?e=C4NzfS"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-full text-xs font-mono text-zinc-300 transition-colors border border-white/5"
              >
                <Download size={12} />
                <span>Resume</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2 text-zinc-400"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-nav border-t border-white/5 p-4 space-y-4 flex flex-col items-center animate-slide-up">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#publications">Publications</NavLink>
            <NavLink href="#education">Education</NavLink>
            <NavLink href="#blog">Blog</NavLink>
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 w-full justify-center">
              <SocialLink href="https://github.com/ssinghai6" icon={Github} />
              <SocialLink href="https://www.linkedin.com/in/singhai-sanshrit" icon={Linkedin} />
              <SocialLink href="mailto:singhai.sanshrit@live.com" icon={Mail} />
              <a
                href="https://1drv.ms/b/c/a9a13d4ed9947e83/IQCLw89MMXH9RoG4RnbbZneUAXfEDA5bhZ0tnz12hVWve74?e=C4NzfS"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-zinc-300 border border-white/10"
              >
                <Download size={14} />
                <span>Resume</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Section rail: lights up like a network as you scroll */}
      <div className="rail hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-5" aria-label="Sections">
        <div className="absolute left-[5px] top-1.5 bottom-1.5 w-0.5 bg-zinc-800">
          <div className="rail-fill w-full bg-primary-500" style={{ height: 0 }}></div>
        </div>
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} data-spy className="relative block w-3 h-3 rounded-full bg-background border-2 border-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500">
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xs text-zinc-400 whitespace-nowrap capitalize">{id}</span>
          </a>
        ))}
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 pt-32 pb-20 relative z-10">

        {/* Hero Section */}
        <section id="about" className="mb-32 pt-20 min-h-[60svh] flex flex-col justify-center animate-fade-in">
          <div className="flex flex-wrap gap-2 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono text-primary-400 bg-primary-500/10 border border-primary-500/20 rounded-full w-fit">
              <span className="ping-soft h-1.5 w-1.5 rounded-full bg-primary-500"></span>
              Available for Opportunities
            </div>
            <div className="inline-block px-3 py-1 text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 rounded-full w-fit">
              H1B (Transfer Eligible)
            </div>
            <div className="inline-block px-3 py-1 text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 rounded-full w-fit">
              Atlanta, GA
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 font-display tracking-tight leading-tight">
            <DecodeText text="Sanshrit Singhai" />
          </h1>
          <h2 className="text-2xl md:text-3xl text-zinc-400 font-light mb-8 max-w-2xl">
            <span className="text-primary-400">AI/ML Engineer &amp; Forward Deployed Engineer.</span> I take LLM and agent systems from a real business problem to production, and I own the result.
          </h2>
          <p className="max-w-2xl text-lg text-zinc-400 leading-relaxed mb-4">
            I'm the founder of <span className="text-white font-medium">DocBot</span>, an AI analyst that answers questions across a company's documents and live databases. Before that, I spent three years at <span className="text-white font-medium">Enru Logistics</span> shipping GenAI and optimization systems that cut freight spend 20% and lifted revenue per truck 25%.
          </p>
          <p className="max-w-2xl text-lg text-zinc-500 leading-relaxed mb-10">
            I start with the problem, not the model. I connect to the systems a team already runs (SSO, databases, webhooks, event streams), ship something that works, then measure whether it holds up. MS in Computational Science &amp; Engineering (ML) from Georgia Tech.
          </p>

          <div className="flex gap-4">
            <a href="#projects" className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-zinc-200 transition-colors">
              View Work
            </a>
            <button onClick={() => setShowContactModal(true)} className="px-6 py-3 glass-panel text-white font-medium rounded-lg hover:bg-white/10 transition-colors">
              Contact Me
            </button>
          </div>
          <div className="mt-16 flex items-center gap-3 text-sm text-zinc-500">
            <span className="drip block w-px h-11 bg-gradient-to-b from-primary-500 to-transparent"></span>
            Scroll to run the forward pass
          </div>
        </section>

        {/* Impact */}
        <section id="impact" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Impact in Production
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT.map(({ n, s: suffix, label }) => (
              <div key={label} className="rv glass-panel p-7 rounded-2xl">
                <div className="text-5xl md:text-6xl font-display font-semibold text-primary-500 mb-3 leading-none">
                  <CountUp to={n} suffix={suffix} />
                </div>
                <p className="text-zinc-400 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-8">
            Technical Arsenal
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rv glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <h4 className="text-2xl text-white mb-6 relative flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary-500"></div> GenAI & Agents
              </h4>
              <div className="flex flex-wrap gap-2 relative">
                {['LLMs', 'LangGraph', 'LangChain', 'RAG', 'NL-to-SQL', 'Multi-Agent Systems', 'Agent Evaluation', 'RL Environments', 'Prompt Engineering', 'Vector Stores', 'FAISS'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-primary-500/50 hover:text-primary-300 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rv glass-panel p-8 rounded-2xl relative overflow-hidden group">
              <h4 className="text-2xl text-white mb-6 relative flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-secondary-500"></div> Integrations & Cloud
              </h4>
              <div className="flex flex-wrap gap-2 relative">
                {['FastAPI', 'Next.js', 'PostgreSQL', 'SAML/OAuth SSO', 'Webhooks', 'Kafka', 'Azure Event Hubs', 'AWS', 'Terraform', 'Docker', 'Redis', 'CI/CD'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-secondary-500/50 hover:text-secondary-300 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rv glass-panel p-8 rounded-2xl relative overflow-hidden group md:col-span-2">
              <h4 className="text-2xl text-white mb-6 relative flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-accent-500"></div> ML & Optimization
              </h4>
              <div className="flex flex-wrap gap-2 relative">
                {['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'HuggingFace', 'OR-Tools', 'Gurobi', 'TigerGraph/GSQL', 'SQL', 'Tableau', 'Power BI'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-accent-500/50 hover:text-accent-300 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Professional Experience
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>

          <div id="tl" className="relative space-y-12 ml-2">
            <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-zinc-800 rounded" aria-hidden="true">
              <div className="tl-fill w-full bg-primary-500 rounded" style={{ height: 0 }}></div>
            </div>
            {/* ENRU */}
            <div className="rv relative pl-8 md:pl-10 group">
              <div className="md:grid md:grid-cols-4 md:gap-8">
                <div className="mb-4 md:mb-0">
                  <span className="font-mono text-sm text-zinc-500 block mb-1">Jun 2023 - Jun 2026</span>
                  <span className="text-xs text-zinc-600 font-mono">Atlanta, GA</span>
                  <div className="tl-node h-3 w-3 rounded-full bg-zinc-700 absolute -left-[5px] top-1.5 ring-4 ring-background" aria-hidden="true"></div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-xl text-white font-medium flex flex-wrap items-baseline gap-x-2 mb-1">
                    Lead Data Scientist <a href="https://www.enru.io/" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300 transition-colors">@ ENRU</a>
                  </h4>
                  <p className="text-xs text-zinc-500 font-mono mb-2">Network Operations · Promoted to Lead, Feb 2026 · GenAI · Optimization · Production ML</p>
                  <p className="text-sm text-zinc-400 mb-2">Turned freight operations problems into production systems: <span className="text-primary-300 font-semibold">20%</span> lower freight spend, <span className="text-primary-300 font-semibold">25%</span> more revenue per truck, and a GenAI assistant planners use to fix USPS file errors.</p>
                  <button onClick={() => setExpandedExp(prev => ({ ...prev, enru: !prev.enru }))} className="text-primary-400 hover:underline mb-2">
                    {expandedExp.enru ? 'Hide' : 'Show'} details
                  </button>
                  {expandedExp.enru && (
                    <ul className="list-disc leading-relaxed space-y-3 text-zinc-400 pl-4 marker:text-primary-500">
                      <li>Shipped a production RAG assistant (LangChain, FAISS, HuggingFace, FastAPI) that lets planners resolve USPS .dat file errors by asking questions of USPS documentation and customer contracts. Hierarchical chunking, hybrid retrieval and conversational memory cut resolution time.</li>
                      <li>Owned the ACTNx middleware layer end to end: a 3PL middleware pipeline and Azure Event Hubs streaming for real-time freight data across federated sources, plus TigerGraph/GSQL workflows for journey verification and truck assignment.</li>
                      <li>Built a freight-consolidation engine that groups shipments into full truckloads and routes them optimally, with a closed feedback loop that keeps improving it. Freight spend dropped <span className="text-primary-300 font-semibold">20%</span> across multiple enterprise accounts.</li>
                      <li>Made the solver <span className="text-primary-300 font-semibold">10x</span> faster through benchmarking, data-structure redesign and gradient-free optimization. Chose between Gurobi and OR-Tools on the evidence and shipped the integer program that raised revenue per truck <span className="text-primary-300 font-semibold">25%</span>.</li>
                      <li>Built cost-prediction models (TensorFlow, PyTorch) that made cost estimates <span className="text-primary-300 font-semibold">40%</span> more accurate.</li>
                      <li>Mentored junior data scientists and coordinated 2 offshore teams across concurrent sprints. Ran the contractor knowledge transfer that removed an external dependency.</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Georgia Tech */}
            <div className="rv relative pl-8 md:pl-10 group">
              <div className="md:grid md:grid-cols-4 md:gap-8">
                <div className="mb-4 md:mb-0">
                  <span className="font-mono text-sm text-zinc-500 block mb-1">Aug 2022 - May 2023</span>
                  <span className="text-xs text-zinc-600 font-mono">Atlanta, GA</span>
                  <div className="tl-node h-3 w-3 rounded-full bg-zinc-700 absolute -left-[5px] top-1.5 ring-4 ring-background" aria-hidden="true"></div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-xl text-white font-medium flex flex-wrap items-baseline gap-x-2 mb-2">
                    Graduate Research Assistant <a href="https://www.gatech.edu/" target="_blank" rel="noopener noreferrer" className="text-secondary-400 hover:text-secondary-300 transition-colors">@ Georgia Tech</a>
                  </h4>
                  <p className="text-zinc-500 mb-6 font-mono text-sm">NSF Funded Research</p>
                  <ul className="list-disc leading-relaxed space-y-3 text-zinc-400 pl-4 marker:text-secondary-500">
                    <li>Proposed and refined an LSTM-RNN framework for multivariate time series forecasting to predict mechanical properties in the excavating domain, achieving a 30% result improvement.</li>
                    <li>Developed an ANN surrogate for FEM simulations, reducing computation time 20x.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Itasca */}
            <div className="rv relative pl-8 md:pl-10 group">
              <div className="md:grid md:grid-cols-4 md:gap-8">
                <div className="mb-4 md:mb-0">
                  <span className="font-mono text-sm text-zinc-500 block mb-1">May 2022 - Aug 2022</span>
                  <span className="text-xs text-zinc-600 font-mono">Minneapolis, MN</span>
                  <div className="tl-node h-3 w-3 rounded-full bg-zinc-700 absolute -left-[5px] top-1.5 ring-4 ring-background" aria-hidden="true"></div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-xl text-white font-medium flex flex-wrap items-baseline gap-x-2 mb-2">
                    Machine Learning Intern <a href="https://www.itascainternational.com/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-200 transition-colors">@ Itasca Consulting</a>
                  </h4>
                  <ul className="list-disc leading-relaxed space-y-3 text-zinc-400 pl-4 marker:text-zinc-500">
                    <li>Developed a deep learning tool using neural networks to predict velocity fields, bearing capacity, and failure depths for 230K cases, achieving an R2 score of 0.91.</li>
                    <li>Built an advanced mesh generation tool for Rhino Griddle based on computational geometry for efficient meshing.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Shiv Nadar */}
            <div className="rv relative pl-8 md:pl-10 group">
              <div className="md:grid md:grid-cols-4 md:gap-8">
                <div className="mb-4 md:mb-0">
                  <span className="font-mono text-sm text-zinc-500 block mb-1">Jan 2020 - May 2021</span>
                  <span className="text-xs text-zinc-600 font-mono">India</span>
                  <div className="tl-node h-3 w-3 rounded-full bg-zinc-700 absolute -left-[5px] top-1.5 ring-4 ring-background" aria-hidden="true"></div>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-xl text-white font-medium flex flex-wrap items-baseline gap-x-2 mb-2">
                    Research Associate <a href="https://snu.edu.in/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-200 transition-colors">@ Shiv Nadar University</a>
                  </h4>
                  <ul className="list-disc leading-relaxed space-y-3 text-zinc-400 pl-4 marker:text-zinc-500">
                    <li>Modeled spatial variability of soil elastic modulus using random field theory & stochastic simulations.</li>
                    <li>Ran Monte Carlo simulations and FEA workflows to analyze vertical stress and settlement behavior under varying conditions.</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Select Projects
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* PROJ 1 */}
            <div className="rv glass-panel p-8 rounded-2xl hover:border-primary-500/30 transition duration-300 group flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary-500/10 rounded-lg text-primary-400">
                  <FaFileAlt size={24} />
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/ssinghai6/DocBot" className="text-zinc-400 hover:text-primary-400 transition-colors"><Github size={20} /></a>
                  <a href="https://docbot.space" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              <RagViz className="w-full h-36 mb-6 rounded-xl bg-black/20 border border-white/5" />
              <h4 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">DocBot: AI Analyst for Documents & Live Databases</h4>
              <p className="text-xs text-zinc-500 font-mono mb-4">Founder & Solo Engineer · 2026 - Present · docbot.space</p>
              <p className="text-sm text-zinc-400 mb-4">Companies keep their numbers in databases and their context in PDFs, and nobody can ask both at once. I started DocBot to fix that: one question, one answer drawn from both, every source cited, and a flag whenever the numbers disagree.</p>
              <ul className="list-disc space-y-2 text-zinc-400 flex-grow pl-4 text-sm mb-6 marker:text-primary-500">
                <li>Built it alone, end to end: product, architecture, integrations, security and deployment on Next.js, FastAPI and PostgreSQL.</li>
                <li>NL-to-SQL that stays bounded: at most 3 LLM calls per question, sqlglot AST validation and three layers of read-only enforcement. Autopilot, a LangGraph agent, runs multi-step investigations with Python analysis in E2B sandboxes.</li>
                <li>Built for enterprise buyers: SAML SSO (Okta, Azure AD), RBAC, audit logging, PII masking and multi-tenant row-level security, with connectors for Amazon SP-API, Shopify and SEC EDGAR.</li>
                <li>Fast and cheap to run: <span className="text-primary-300 font-semibold">90% recall@5</span>, <span className="text-primary-300 font-semibold">~600ms</span> to first token, <span className="text-primary-300 font-semibold">sub-2s</span> end to end, and per-session cost ceilings. <span className="text-primary-300 font-semibold">1000+</span> tests and CI evals guard every change.</li>
                <li><span className="text-white font-medium">Where it stands:</span> live at docbot.space, with Terraform written for the move from Railway to AWS (ECS Fargate, RDS).</li>
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-primary-300/80">
                <span>Groq</span>
                <span>Gemini</span>
                <span>LangGraph</span>
                <span>Terraform</span>
                <span>FastAPI</span>
                <span>Next.js</span>
                <span>PostgreSQL</span>
                <span>E2B</span>
              </div>
            </div>

            {/* PROJ 2 */}
            <div className="rv glass-panel p-8 rounded-2xl hover:border-secondary-500/30 transition duration-300 group flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-secondary-500/10 rounded-lg text-secondary-400">
                  <ShieldAlert size={24} />
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/ssinghai6/Fraud_transactions" className="text-zinc-400 hover:text-secondary-400 transition-colors"><Github size={20} /></a>
                  <a href="https://github.com/ssinghai6/Fraud_transactions" className="text-zinc-400 hover:text-secondary-400 transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-secondary-400 transition-colors">Credit Card Fraud Pipeline</h4>
              <ul className="list-disc space-y-2 text-zinc-400 flex-grow pl-4 text-sm mb-6 marker:text-secondary-500">
                <li>Trained XGBoost and Random Forest models on imbalanced transaction data for fraud classification.</li>
                <li>Engineered fraud-specific features (e.g., reversal detection, multi-swipe patterns, velocity signals) and handled class imbalance with SMOTE.</li>
                <li>Tuned decision threshold (0.4) to prioritize recall, reaching <span className="text-secondary-300 font-semibold">0.88 AUC-ROC</span>, <span className="text-secondary-300 font-semibold">90% recall</span>, <span className="text-secondary-300 font-semibold">73% precision</span>, <span className="text-secondary-300 font-semibold">81% F1</span>; deployed real-time scoring via Flask API.</li>
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-secondary-300/80">
                <span>XGBoost</span>
                <span>Random Forest</span>
                <span>SMOTE</span>
                <span>Flask API</span>
              </div>
            </div>

            {/* PROJ 3 - ML Stress Field */}
            <div className="rv glass-panel p-8 rounded-2xl hover:border-accent-500/30 transition duration-300 group flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-accent-500/10 rounded-lg text-accent-400">
                  <Activity size={24} />
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/ssinghai6/Intelligent-Tunneling-Machine-Learning-based-Prediction-" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-accent-400 transition-colors"><Github size={20} /></a>
                  <a href="https://ce.gatech.edu/news/researchers-receive-17-million-grant-build-robot-subsurface-soil-exploration" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-accent-400 transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">ML Stress Field Predictor</h4>
              <ul className="list-disc space-y-2 text-zinc-400 flex-grow pl-4 text-sm mb-6 marker:text-accent-500">
                <li>Replaced FEM simulations with deep learning models (Autoencoders, ANN) to predict stress distribution in geotechnical domains.</li>
                <li>Achieved significant computational speedup while maintaining high prediction accuracy.</li>
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-accent-300/80">
                <span>TensorFlow</span>
                <span>Autoencoders</span>
                <span>ANN</span>
              </div>
            </div>

            {/* PROJ 4 - DVA */}
            <div className="rv glass-panel p-8 rounded-2xl hover:border-primary-500/30 transition duration-300 group flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary-500/10 rounded-lg text-primary-400">
                  <Database size={24} />
                </div>
                <div className="flex gap-4">
                  <a href="https://github.com/ssinghai6/CSE6242-DVA-Team007" className="text-zinc-400 hover:text-primary-400 transition-colors"><Github size={20} /></a>
                  <a href="https://public.tableau.com/app/profile/sanshrit.singhai8506/viz/Final_cse_visualization/Dashboard1" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">Chicago Crime Analytics</h4>
              <ul className="list-disc space-y-2 text-zinc-400 flex-grow pl-4 text-sm mb-6 marker:text-primary-500">
                <li>Analyzed 7M+ crime records using PySpark on AWS Data Lake; performed large-scale ETL and feature engineering.</li>
                <li>Built and deployed an XGBoost model as a Flask API to predict crime risk by ZIP code.</li>
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-primary-300/80">
                <span>PySpark</span>
                <span>AWS EMR</span>
                <span>Tableau</span>
                <span>Flask API</span>
              </div>
            </div>
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Publications
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>
          <div className="space-y-6">
            <div className="rv glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg text-white font-medium group-hover:text-primary-400 transition-colors">
                    Deep Learning Models for Subterranean Navigation and Soil Characterization
                  </h4>
                  <p className="text-zinc-500 text-sm mt-1">EMI 2023 at Georgia Tech | Atlanta, GA</p>
                </div>
                <a href="https://www.emi-conference.org/sites/emi-conference.org/2023/files/inline-files/ASCE-EMI2023-Program-web.pdf" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>

            <div className="rv glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg text-white font-medium group-hover:text-primary-400 transition-colors">
                    Insights on 2D versus 3D Modeling of Strip Loading on Spatially Varying Random Soil Domain
                  </h4>
                  <p className="text-zinc-500 text-sm mt-1">Geo-Congress 2023 | Los Angeles, CA</p>
                </div>
                <a href="https://ascelibrary.org/doi/abs/10.1061/9780784484692.014" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>

            <div className="rv glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg text-white font-medium group-hover:text-primary-400 transition-colors">
                    Uncertainties in Vertical Stress Distribution in Spatially Varying Random Elastic Half Space
                  </h4>
                  <p className="text-zinc-500 text-sm mt-1">International Journal of Geomechanics, ASCE</p>
                </div>
                <a href="https://ascelibrary.org/doi/10.1061/%28ASCE%29GM.1943-5622.0002332" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>

            <div className="rv glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg text-white font-medium group-hover:text-primary-400 transition-colors">
                    Some Observations on Numerical Analysis of Lateral Response of Caisson Foundation
                  </h4>
                  <p className="text-zinc-500 text-sm mt-1">ICGRE'22 - 7th International Conference on Geotechnical Research</p>
                </div>
                <a href="https://www.researchgate.net/publication/360283011_Some_Observations_on_Numerical_Analysis_of_Lateral_Response_of_Caisson_Foundation" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>

            <div className="rv glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-lg text-white font-medium group-hover:text-primary-400 transition-colors">
                    Effect of Soil Spatial Variability on Lateral Response of Well Foundation
                  </h4>
                  <p className="text-zinc-500 text-sm mt-1">IACMAG Symposium 2019</p>
                </div>
                <a href="https://link.springer.com/chapter/10.1007/978-981-15-0886-8_35" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-primary-400 transition-colors"><ExternalLink size={18} /></a>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section (New) */}
        <section id="education" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Education
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rv glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-white"><a href="https://www.gatech.edu/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">Georgia Institute of Technology</a></h4>
                <FaGraduationCap className="text-secondary-400" size={24} />
              </div>
              <p className="text-white font-medium mb-1">MS, Computational Science & Engineering</p>
              <p className="text-zinc-500 mb-4 font-mono text-sm">May 2023 | Atlanta, GA</p>

              <div className="mb-4">
                <span className="text-xs font-mono text-primary-400 bg-primary-500/10 px-2 py-1 rounded">GPA: 3.9/4.0</span>
              </div>

              <p className="text-sm text-zinc-400">
                <strong>Focus:</strong> Machine Learning, Computer Vision, AI, Data Analytics
              </p>
            </div>

            <div className="rv glass-panel p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-bold text-white"><a href="https://snu.edu.in/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-400 transition-colors">Shiv Nadar University</a></h4>
                <FaGraduationCap className="text-zinc-600" size={24} />
              </div>
              <p className="text-white font-medium mb-1">B.Tech, Civil Engineering</p>
              <p className="text-zinc-500 mb-4 font-mono text-sm">Jun 2020 | India</p>

              <div className="mb-4">
                <span className="text-xs font-mono text-zinc-500 bg-white/5 px-2 py-1 rounded">GPA: 8.6/10</span>
              </div>

              <p className="text-sm text-zinc-400">
                <strong>Focus:</strong> Computational Mechanics
              </p>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="mb-32 scroll-mt-24">
          <h3 className="rv flex items-center text-white font-display font-semibold text-3xl md:text-4xl mb-12">
            Latest Insights
            <span className="h-px bg-zinc-800 flex-grow ml-4"></span>
          </h3>

          <div className="flex items-center justify-between mb-8">
            <p className="text-zinc-400">Weekly updates on AI, Data Science, and Optimization.</p>
            <button
              onClick={() => setShowAllPosts(true)}
              className="text-primary-400 text-sm font-mono hover:text-primary-300 transition-colors flex items-center gap-2 group"
            >
              View Archive <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.slice(0, 2).map((post, idx) => (
              <div key={post.id} className="rv glass-panel p-0 rounded-2xl overflow-hidden group hover:scale-[1.02] transition duration-500">
                <div className={`h-2 w-full ${idx % 2 === 0 ? 'bg-primary-500' : 'bg-secondary-500'}`}></div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono text-zinc-500 flex items-center gap-2">
                      <FaNewspaper className="text-zinc-600" />
                      {post.date}
                    </span>
                    <div className="flex gap-2">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider bg-white/5 text-zinc-400 px-2 py-1 rounded border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors leading-tight">
                    {post.title}
                  </h4>
                  <p className="text-zinc-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                    {post.summary}
                  </p>
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="text-white text-sm font-medium flex items-center gap-2 hover:gap-3 transition"
                  >
                    Read Article <ChevronRight size={14} className="text-primary-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pb-8 border-t border-white/5 pt-8">
          <p className="text-zinc-600 font-mono text-xs">
            © {new Date().getFullYear()} Sanshrit Singhai.
          </p>
        </footer>
      </main>

      {/* Modals */}
      {showAllPosts && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAllPosts(false)}></div>
          <div className="glass-panel w-full max-w-4xl max-h-[85dvh] rounded-2xl overflow-hidden flex flex-col relative z-10 bg-[#0a0a0a] border border-zinc-800/50">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
              <h2 className="text-2xl font-bold text-white">Archive</h2>
              <button onClick={() => setShowAllPosts(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} className="text-zinc-400" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 grid md:grid-cols-2 gap-4">
              {blogPosts.map((post) => (
                <div key={post.id}
                  onClick={() => { setShowAllPosts(false); setSelectedPost(post); }}
                  className="p-5 rounded-xl border border-white/5 bg-white/5 hover:border-primary-500/50 hover:bg-white/10 transition cursor-pointer group"
                >
                  <span className="text-xs font-mono text-zinc-500 mb-2 block">{post.date}</span>
                  <h4 className="font-bold text-zinc-200 group-hover:text-primary-400 transition-colors mb-2">{post.title}</h4>
                  <p className="text-sm text-zinc-500 line-clamp-2">{post.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedPost(null)}></div>
          <div className="glass-panel w-full max-w-3xl max-h-[90dvh] rounded-2xl overflow-hidden flex flex-col relative z-10 animate-slide-up bg-surface border border-zinc-800/50">
            <div className="sticky top-0 p-4 md:p-6 border-b border-zinc-800/50 flex justify-between items-start gap-3 bg-surface/95 backdrop-blur z-20">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {selectedPost.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="whitespace-nowrap text-xs font-mono text-primary-400 bg-primary-500/10 px-2.5 py-1 rounded-full border border-primary-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-white leading-tight max-w-xl break-words">{selectedPost.title}</h2>
                <p className="text-sm text-zinc-500 mt-2 font-mono">
                  {new Date(`${selectedPost.date}T00:00:00`).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <button onClick={() => setSelectedPost(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors flex-shrink-0">
                <X size={24} className="text-zinc-400" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 md:p-8">
              {/* Lead Summary */}
              {selectedPost.summary && (
                <p className="text-lg md:text-xl text-zinc-200 font-light leading-relaxed mb-8 pb-6 border-b border-zinc-800">
                  {selectedPost.summary}
                </p>
              )}
              
              {/* Content Rendering */}
              {selectedPost.content ? (
                <div className="space-y-6">
                  {(() => {
                    // Split content by ## headers (sections start with \n## or at beginning)
                    const sections = selectedPost.content.split(/\n(?=## )/).filter(s => s.trim());
                    let storyIdx = 0;

                    return sections.map((section, idx) => {
                      // Extract title
                      const titleMatch = section.match(/^## (.+?)(?:\s{2,}|\n|$)/);
                      let title = titleMatch ? titleMatch[1].trim() : (idx === 0 ? "Overview" : `Section ${idx + 1}`);

                      // Clean up title (remove trailing # or other artifacts)
                      title = title.replace(/\s*#\s*$/, '').trim();

                      // Get everything after the title
                      let fullContent = titleMatch ? section.replace(titleMatch[0], '').trim() : section.trim();

                      // Extract Key Takeaways section
                      // Format: **Key Takeaways**:\n\n- item1\n- item2\n\n**Why It Matters**
                      // OR: ### Key Takeaways\n\n- item1\n- item2\n\n### Why It Matters
                      let takeaways = [];
                      let bodyContent = fullContent;
                      let whyItMatters = '';

                      // Try to match Key Takeaways block (handles both **Key Takeaways:** and ### Key Takeaways)
                      const takeawaysPattern = /(\*\*Key Takeaways:?\*\*:?|### Key Takeaways:?)\s*([\s\S]*?)(\*\*Why It Matters:?\*\*:?|### Why It Matters:?)/i;
                      const takeawaysMatch = fullContent.match(takeawaysPattern);

                      if (takeawaysMatch) {
                        // Extract takeaways list
                        const takeawaysBlock = takeawaysMatch[2];
                        takeaways = takeawaysBlock
                          .split('\n')
                          .map(line => line.replace(/^[-*•]\s*/, '').trim())
                          .filter(line => line.length > 0);

                        // Get body content (before Key Takeaways)
                        const beforeTakeaways = fullContent.split(takeawaysMatch[1])[0].trim();

                        // Get Why It Matters content (after the marker)
                        const afterWhy = fullContent.split(takeawaysMatch[3])[1];
                        if (afterWhy) {
                          whyItMatters = afterWhy.replace(/^:?\s*/, '').trim();
                        }

                        bodyContent = beforeTakeaways;
                      }

                      // Clean up stray artifacts (like trailing # from LLM output)
                      bodyContent = bodyContent.replace(/\s*#\s*$/, '').trim();

                      // Source for this story. Overview and Looking Ahead have no takeaways
                      // and no source of their own; counting them shifted every link by one.
                      const matchedSource = takeaways.length > 0 ? selectedPost.sources?.[storyIdx++] || null : null;

                      // Skip sections that are just separators or empty
                      if (title === '---' || (!bodyContent && takeaways.length === 0)) {
                        return null;
                      }

                      return (
                        <div key={idx} className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-4 md:p-8 backdrop-blur-sm transition duration-300 hover:border-zinc-700/50 hover:bg-zinc-900/80">
                          {/* Story Title */}
                          <h2 className="text-lg md:text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                            <span className="h-1.5 w-8 shrink-0 rounded-full bg-primary-500"></span>
                            {title}
                          </h2>

                          {/* Story Content */}
                          {bodyContent && (
                            <div className="text-zinc-300 leading-relaxed text-base md:text-lg mb-6 space-y-4">
                              {bodyContent.split(/\n\n|\s{2,}/).map((paragraph, pIdx) => {
                                const trimmed = paragraph.trim();
                                if (!trimmed) return null;
                                
                                // Check if this paragraph contains bullet points
                                const hasBullets = trimmed.includes('•') || trimmed.includes('\u2022') || /^\s*[-*]\s/m.test(trimmed);
                                
                                if (hasBullets) {
                                  // Split by bullet characters and render as list
                                  const items = trimmed.split(/(?:^|\n)\s*(?:[-*•]\s*|\u2022\s*)/).filter(item => item.trim());
                                  return (
                                    <ul key={pIdx} className="space-y-2 list-none pl-0">
                                      {items.map((item, iIdx) => (
                                        <li key={iIdx} className="flex items-start gap-3 text-zinc-300">
                                          <span className="text-primary-400 mt-1">•</span>
                                          <span>{item.trim()}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  );
                                }
                                
                                // Handle line breaks within paragraphs
                                const lines = trimmed.split(/\n/);
                                return (
                                  <p key={pIdx} className="text-zinc-300 leading-relaxed">
                                    {lines.map((line, lIdx) => (
                                      <span key={lIdx}>
                                        {line.trim()}
                                        {lIdx < lines.length - 1 && <br />}
                                      </span>
                                    ))}
                                  </p>
                                );
                              })}
                            </div>
                          )}

                          {/* Key Takeaways Box */}
                          {takeaways.length > 0 && (
                            <div className="bg-primary-500/10 border-l-4 border-primary-500 rounded-r-xl p-5 mb-6 mt-4">
                              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                                Key Takeaways
                              </h4>
                              <ul className="space-y-2">
                                {takeaways.map((t, i) => (
                                  <li key={i} className="flex items-start gap-2 text-zinc-300">
                                    <span className="text-primary-400 mt-1">→</span>
                                    <span>{t}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Why It Matters */}
                          {whyItMatters && (
                            <div className="bg-secondary-500/10 border-l-4 border-secondary-500 rounded-r-xl p-5 mb-6">
                              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-secondary-500"></span>
                                Why It Matters
                              </h4>
                              <p className="text-zinc-300 leading-relaxed">{whyItMatters}</p>
                            </div>
                          )}

                          {/* Source Link for this story */}
                          {matchedSource && matchedSource.url && isValidUrl(matchedSource.url) && (
                            <div className="pt-4 mt-4 border-t border-zinc-800 flex flex-wrap justify-between items-center gap-3">
                              <span className="text-xs text-zinc-500">Source: {matchedSource.title || 'Article'}</span>
                              <a
                                href={matchedSource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-primary-400 hover:text-primary-300 bg-primary-500/10 px-4 py-2 rounded-lg border border-primary-500/20 transition hover:bg-primary-500/20"
                              >
                                Read Full Article <ExternalLink size={14} />
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    }).filter(Boolean);
                  })()}
                </div>
              ) : (
                <p className="text-zinc-500">Loading...</p>
              )}

              {/* All Sources Reference Section */}
              {selectedPost.sources && selectedPost.sources.length > 0 && (
                <div className="mt-10 pt-8 border-t border-zinc-800">
                  <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                    <FaNewspaper className="text-primary-400" /> Sources
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPost.sources.filter(s => s.url && isValidUrl(s.url)).map((source, idx) => (
                      <a
                        key={idx}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary-500/30 transition group"
                      >
                        <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-400 group-hover:scale-110 transition-transform flex-shrink-0">
                          <ExternalLink size={14} />
                        </div>
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white line-clamp-2 transition-colors">
                          {source.title || source.url}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => { setShowContactModal(false); setFormStatus({ submitting: false, succeeded: false, error: null }); }}></div>
          <div className="glass-panel w-full max-w-md rounded-2xl overflow-hidden relative z-10 animate-slide-up bg-[#0f0f0f]">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
              <h2 className="text-2xl font-bold text-white">Get In Touch</h2>
              <button onClick={() => { setShowContactModal(false); setFormStatus({ submitting: false, succeeded: false, error: null }); }} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X size={24} className="text-zinc-400" />
              </button>
            </div>

            <div className="p-6">
              {formStatus.succeeded ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-zinc-400">Details sent to singhai.sanshrit@live.com</p>
                  <button
                    onClick={() => { setShowContactModal(false); setFormStatus({ submitting: false, succeeded: false, error: null }); }}
                    className="mt-6 px-6 py-2 bg-primary-500 text-zinc-950 rounded-lg hover:bg-primary-400 transition-colors"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-primary-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-primary-500 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                      placeholder="Your message..."
                    ></textarea>
                  </div>

                  {formStatus.error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                      {formStatus.error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus.submitting}
                    className="w-full py-3 bg-primary-500 text-zinc-950 font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formStatus.submitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <Analytics />
    </div>
  );
};

export default Portfolio;

