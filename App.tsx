
import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  Users, 
  Building2, 
  Briefcase, 
  GraduationCap, 
  FileCheck, 
  Clock, 
  Globe,
  MessageSquare,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// --- Types ---

interface ServiceItem {
  title: string;
  description: string;
  points: string[];
  icon: React.ReactNode;
}

interface SuccessStory {
  title: string;
  scenario: string;
  outcome: string;
  category: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Case Studies', href: '#success-stories' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-blue-900 tracking-tight">SAM & ASSOCIATES</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 hover:text-blue-700 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-md hover:shadow-lg"
            >
              Consultation
            </a>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-slate-600 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold mt-4"
          >
            Schedule Consultation
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => (
  <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 bg-gradient-to-br from-slate-50 via-blue-50 to-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span>Trusted since 2013</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-[1.15] mb-6">
            Trusted Financial Partners for Your <span className="text-blue-700">Business Growth</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
            Running a business means juggling countless responsibilities. We handle the complex financial work so you can focus on growing your business in Bangladesh and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-200 text-center flex items-center justify-center gap-2 group"
            >
              Schedule Free Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+8801713013089" 
              className="bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all text-center flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              +8801713013089
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
          <img 
            src="https://picsum.photos/seed/finance/800/600" 
            alt="Business Professional" 
            className="rounded-2xl shadow-2xl relative z-10 w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

const SectionHeading: React.FC<{ title: string; subtitle: string; centered?: boolean }> = ({ title, subtitle, centered = true }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
    <div className={`h-1.5 w-20 bg-blue-600 rounded-full mb-6 ${centered ? 'mx-auto' : ''}`}></div>
    <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
  </div>
);

const About: React.FC = () => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <SectionHeading 
            title="More Than Just Numbers" 
            subtitle="We're Your Financial Strategy Partner" 
            centered={false} 
          />
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>
              We started SAM & Associates in December 2013 with one simple goal: help businesses succeed by taking the stress out of financial management.
            </p>
            <p>
              What began as a small practice in Dhaka has grown into a multi-office firm serving clients in Bangladesh, the UAE, and Australia. Our three partners bring decades of combined experience in audit, taxation, and business consulting.
            </p>
            <p>
              We're not the kind of firm that just fills out forms and sends you a bill. We take time to understand your business, your challenges, and your goals. Then we create solutions that actually work for your situation.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-slate-100 pt-10">
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-1">10+</div>
              <div className="text-slate-500 font-medium italic">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700 mb-1">3</div>
              <div className="text-slate-500 font-medium italic">Global Offices</div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/team1/400/500" alt="Team Work" className="rounded-2xl shadow-lg mt-8" />
          <img src="https://picsum.photos/seed/team2/400/500" alt="Meeting" className="rounded-2xl shadow-lg -mt-8" />
        </div>
      </div>
    </div>
  </section>
);

const ServiceCard: React.FC<ServiceItem> = ({ title, description, points, icon }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-600 mb-6 leading-relaxed">{description}</p>
    <ul className="space-y-3">
      {points.map((pt, i) => (
        <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
          <CheckCircle2 className="text-blue-600 shrink-0 mt-0.5" size={18} />
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Accounting Services",
      description: "We make sure your financial story is accurate, organized, and useful for making critical business decisions.",
      points: ["Bookkeeping", "Budgeting & Forecasting", "Financial Statements", "Financial Modeling", "Advisory"],
      icon: <Briefcase size={28} />
    },
    {
      title: "Taxation & Compliance",
      description: "Tax filing doesn't have to be stressful. We handle everything from VAT filings to strategic tax planning.",
      points: ["Individual Tax Filing", "Corporate Tax Filing", "VAT Return Filing", "Compliance & Advisory"],
      icon: <FileCheck size={28} />
    },
    {
      title: "Audit & Assurance",
      description: "Build trust with stakeholders and identify operational improvements through thorough, expert reviews.",
      points: ["Statutory Audit", "Compliance Audit", "Cost Audit"],
      icon: <Building2 size={28} />
    },
    {
      title: "Student Visa Financials",
      description: "Don't let paperwork derail your future. We prepare bulletproof financial documentation for studying abroad.",
      points: ["Asset Valuation", "Proof of Funds", "Sponsor Documents", "Fund Justification (FJR)", "Notary & Translation"],
      icon: <GraduationCap size={28} />
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Complete Financial Solutions" 
          subtitle="Under One Roof. Everything your business needs to stay compliant and grow." 
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((s, idx) => <ServiceCard key={idx} {...s} />)}
        </div>
        <div className="mt-16 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-blue-700 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-100">
            Get Your Documentation Started
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const SuccessStories: React.FC = () => {
  const stories: SuccessStory[] = [
    {
      category: "Manufacturing",
      title: "Secured Major Expansion Loan",
      scenario: "A manufacturing company struggled with disorganized financials that banks kept rejecting.",
      outcome: "We restructured their system and prepared comprehensive projections. Loan secured within 2 months."
    },
    {
      category: "Education",
      title: "Visa Admission After Rejection",
      scenario: "A student was rejected for a UK visa due to insufficient documentation and gaps in fund justification.",
      outcome: "We identified the gaps, re-valued assets, and prepared a complete new file. Visa was approved."
    },
    {
      category: "Retail",
      title: "Reduced Tax Liability by BDT 800k",
      scenario: "A restaurant chain was overpaying taxes due to poor record-keeping and missed deductions.",
      outcome: "Implemented proper systems and identified legitimate deductions, saving them 800,000 in one year."
    }
  ];

  return (
    <section id="success-stories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Real Results for Real Clients" 
          subtitle="See how our financial expertise translates into tangible success for businesses and individuals." 
        />
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col h-full">
              <span className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-4 block">{story.category}</span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{story.title}</h3>
              <div className="mb-6 flex-grow">
                <div className="text-sm font-semibold text-slate-400 uppercase mb-2">Challenge</div>
                <p className="text-slate-600 italic">"{story.scenario}"</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-blue-400 uppercase mb-2">Outcome</div>
                <p className="text-slate-800 font-medium">{story.outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What types of businesses do you work with?",
      answer: "We work with businesses of all sizes from sole proprietors and startups to established companies and financial institutions. Our clients span manufacturing, retail, services, import/export, restaurants, and more."
    },
    {
      question: "How much do your services cost?",
      answer: "Pricing depends on the specific services you need and the complexity of your situation. We provide transparent quotes upfront so you know exactly what to expect. Contact us for a free consultation and customized quote."
    },
    {
      question: "How long does student visa financial documentation take?",
      answer: "Typically 7-10 business days depending on document complexity and how quickly you provide required information. If you have an urgent deadline, let us know and we'll do our best to accommodate."
    },
    {
      question: "Can you help if our books are a mess?",
      answer: "Absolutely. Many clients come to us with disorganized records. We'll work through the backlog, get everything properly organized, and set up systems to keep things running smoothly going forward."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Frequently Asked Questions" 
          subtitle="Everything you need to know about partnering with SAM & Associates." 
        />
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg font-bold text-slate-900">{faq.question}</span>
                <ChevronDown className={`text-slate-400 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4 animate-in fade-in slide-in-from-top-2">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs: React.FC = () => {
  const reasons = [
    { title: "Since 2013", desc: "A decade of experience helping businesses navigate local and international finance.", icon: <Clock /> },
    { title: "Multi-Country", desc: "Offices in Bangladesh and Australia with deep knowledge of cross-border regulations.", icon: <Globe /> },
    { title: "Senior Attention", desc: "Three senior partners provide strategic oversight, not just junior staff.", icon: <Users /> },
    { title: "Real Response", desc: "We actually answer the phone and respond to emails within 24 hours.", icon: <MessageSquare /> },
    { title: "Clear Talk", desc: "We explain complex financial concepts in plain language without the jargon.", icon: <CheckCircle2 /> }
  ];

  return (
    <section id="why-us" className="py-24 bg-blue-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-800/20 -skew-x-12 transform translate-x-1/2"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">Why Choose SAM & Associates?</h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-12">
              Experience you can trust, service you'll appreciate. We aren't just an accounting firm; we're your growth catalyst.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.slice(0, 4).map((r, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-blue-700 p-3 rounded-lg h-fit text-blue-100">
                    {r.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-2">{r.title}</h4>
                    <p className="text-blue-200 leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
            <h3 className="text-2xl font-bold mb-6">Our Affiliations Matter</h3>
            <p className="text-blue-100 mb-8">Our foreign affiliations and industry connections mean we stay current with best practices and have access to resources that directly benefit your bottom line.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                <div className="text-3xl font-bold mb-1">AU</div>
                <div className="text-sm font-medium text-blue-300">Australia Office</div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/10">
                <div className="text-3xl font-bold mb-1">BD</div>
                <div className="text-sm font-medium text-blue-300">Bangladesh HQ</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer id="contact" className="bg-slate-900 text-slate-300 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-4 gap-12 mb-16 pb-16 border-b border-slate-800">
        <div className="lg:col-span-1">
          <h3 className="text-white text-2xl font-bold mb-6 tracking-tight">SAM & ASSOCIATES</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Helping businesses succeed by taking the stress out of financial management since 2013.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500 transition-colors"><Globe size={20} /></a>
            <a href="tel:+8801713013089" className="hover:text-blue-500 transition-colors"><Phone size={20} /></a>
            <a href="mailto:info@samconsultantbd.com" className="hover:text-blue-500 transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Our Services</h4>
          <ul className="space-y-4">
            <li><a href="#services" className="hover:text-white transition-colors">Accounting & Bookkeeping</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Taxation & VAT</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Audit & Assurance</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Student Visa Documentation</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Dhaka Office</h4>
          <ul className="space-y-4 text-sm leading-relaxed">
            <li className="flex gap-3">
              <MapPin size={18} className="text-blue-500 shrink-0" />
              <span>Apart: 402, House: 08, Road-01, Block-F, Banani, Dhaka-1213</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="text-blue-500 shrink-0" />
              <span>+8801713013089</span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="text-blue-500 shrink-0" />
              <span>info@samconsultantbd.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Sydney Office</h4>
          <ul className="space-y-4 text-sm leading-relaxed">
            <li className="flex gap-3">
              <MapPin size={18} className="text-blue-500 shrink-0" />
              <span>842, Botany Road, Mascot, Sydney, NSW-2020, Australia</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>© 2024 SAM & Associates. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <SuccessStories />
      
      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-10 lg:p-16 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">Ready to Get Your Finances in Order?</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Let us handle the complexity while you focus on growth. Book your free consultation today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="mailto:info@samconsultantbd.com" className="bg-white text-blue-800 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center gap-2">
                  <Mail size={20} />
                  Book Free Consultation
                </a>
                <a href="tel:+8801713013089" className="bg-blue-600/30 backdrop-blur-sm border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-600/40 transition-all flex items-center gap-2">
                  <Phone size={20} />
                  Call Now
                </a>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
          </div>
        </div>
      </section>

      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
