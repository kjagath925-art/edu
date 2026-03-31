import { 
  UserCircle, 
  Download, 
  Info, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const RESULTS_DATA = [
  { subject: "PHYSICS", result: "C" },
  { subject: "CHEMISTRY", result: "C" },
  { subject: "COMBINED MATHEMATICS", result: "C" },
  { subject: "COMMON GENERAL TEST", result: "070" },
  { subject: "GENERAL ENGLISH", result: "A" },
];

const STUDENT_INFO = [
  { label: "Year", value: "2025" },
  { label: "Name", value: "RAVINDA YASMIRA HETTIARACHCHI" },
  { label: "Index Number", value: "5269146" },
  { label: "NIC Number", value: "200619900180" },
  { label: "District Rank", value: "385" },
  { label: "Island Rank", value: "7324" },
  { label: "Z-Score", value: "1.0375" },
  { label: "Subject Stream", value: "PHYSICAL SCIENCE" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20">
      {/* Header */}
      <header className="w-full bg-surface sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tighter uppercase text-on-surface">
              Examination Council
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#" className="text-sm font-semibold text-on-surface border-b-2 border-primary pb-1 transition-colors">
              Examination Results
            </a>
            <a href="#" className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">
              Verification
            </a>
            <a href="#" className="text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">
              Contact Council
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button className="hidden sm:block bg-primary text-on-primary px-5 py-2 rounded-DEFAULT text-sm font-semibold hover:opacity-90 transition-opacity">
              Portal Login
            </button>
            <UserCircle className="w-7 h-7 text-primary cursor-pointer hover:opacity-80 transition-opacity" />
            <button 
              className="md:hidden p-1" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <div className="h-[1px] w-full bg-surface-container-low" />
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface border-b border-surface-container-low px-6 py-4 flex flex-col gap-4"
        >
          <a href="#" className="text-sm font-semibold text-on-surface">Examination Results</a>
          <a href="#" className="text-sm font-medium text-on-surface-variant">Verification</a>
          <a href="#" className="text-sm font-medium text-on-surface-variant">Contact Council</a>
          <button className="bg-primary text-on-primary px-5 py-2 rounded-DEFAULT text-sm font-semibold w-full">
            Portal Login
          </button>
        </motion.div>
      )}

      <main className="flex-grow w-full max-w-3xl mx-auto px-6 py-16 md:py-24">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight-editorial text-on-surface-variant uppercase leading-tight mb-6">
            G.C.E. (A/L) EXAMINATION-<br />2025
          </h1>
          <div className="flex flex-col items-center">
            <div className="grid grid-cols-[1fr_auto_1.5fr] gap-4 text-sm items-center">
              <span className="text-right text-on-surface-variant font-medium">Examination</span>
              <div className="w-[1px] h-4 bg-outline-variant/30" />
              <span className="text-left text-on-surface font-bold">
                G.C.E. (A/L) EXAMINATION- (After Rescrutiny)
              </span>
            </div>
          </div>
        </motion.section>

        {/* Student Details */}
        <section className="mb-16 pt-12 border-t border-outline-variant/10">
          <div className="max-w-md mx-auto flex flex-col gap-4">
            {STUDENT_INFO.map((info, idx) => (
              <div key={idx} className="grid grid-cols-[1fr_1.5fr] gap-8 text-sm">
                <span className="text-right text-on-surface-variant font-medium">{info.label}</span>
                <span className="text-left text-on-surface font-bold uppercase tracking-tight">
                  {info.value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Results Table */}
        <section className="mb-12">
          <div className="overflow-hidden border border-outline-variant/20 rounded-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-high">
                  <th className="px-6 py-4 text-xs font-bold text-on-secondary-container uppercase tracking-widest text-center border-r border-outline-variant/20 w-3/5">
                    Subject
                  </th>
                  <th className="px-6 py-4 text-xs font-bold text-on-secondary-container uppercase tracking-widest text-center">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface-container-lowest">
                {RESULTS_DATA.map((row, idx) => (
                  <tr key={idx} className="border-t border-outline-variant/10">
                    <td className="px-6 py-5 text-center border-r border-outline-variant/10">
                      <span className="text-sm font-medium text-on-surface uppercase tracking-tight leading-tight block">
                        {row.subject.split(' ').length > 2 ? (
                          <>
                            {row.subject.split(' ').slice(0, 2).join(' ')}<br />
                            {row.subject.split(' ').slice(2).join(' ')}
                          </>
                        ) : row.subject}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`text-lg font-bold ${row.result === 'A' ? 'text-primary' : 'text-on-surface'}`}>
                        {row.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors group">
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              Download PDF Statement
            </button>
          </div>
        </section>

        {/* Verification Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="p-8 bg-surface-container-low/40 border border-outline-variant/10 rounded-DEFAULT"
        >
          <div className="flex gap-5 items-start">
            <div className="p-2 bg-surface-container-lowest rounded-full">
              <Info className="w-5 h-5 text-primary-dim" />
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface mb-3">
                Verification Note
              </h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed max-w-md">
                This digital entry serves as a provisional statement. Official certificates will be mailed to the permanent address registered under NIC 200619900180.
              </p>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low border-t border-outline-variant/10 mt-auto">
        <div className="max-w-7xl mx-auto px-12 py-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[11px] text-on-surface-variant">
            <span className="font-bold text-on-surface uppercase tracking-tighter mr-2">
              The Institutional Ledger
            </span>
            <span>© 2025. All rights reserved.</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-[11px] text-on-surface-variant">
            <a href="#" className="hover:text-on-surface transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-on-surface transition-colors">Terms</a>
            <a href="#" className="hover:text-on-surface transition-colors">Gazette</a>
            <a href="#" className="hover:text-on-surface transition-colors underline underline-offset-4">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
