import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">About This Registry</h3>
            <p className="text-sm leading-relaxed">
              This platform documents cases of Azerbaijani political prisoners —
              journalists, activists, lawyers, and others imprisoned for the
              peaceful exercise of their rights.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li><Link href="/prisoners" className="hover:text-white transition-colors">All Cases</Link></li>
              <li><Link href="/prisoners?status=imprisoned" className="hover:text-white transition-colors">Currently Imprisoned</Link></li>
              <li><Link href="/statistics" className="hover:text-white transition-colors">Statistics</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About & Methodology</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Key Organizations</h3>
            <ul className="text-sm space-y-2">
              <li>Amnesty International</li>
              <li>Human Rights Watch</li>
              <li>Committee to Protect Journalists (CPJ)</li>
              <li>Reporters Without Borders (RSF)</li>
              <li>Freedom Now</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-xs text-center">
          <p>
            This registry is maintained for human rights documentation purposes.
            Information is sourced from reputable human rights organizations and
            verified news reports.
          </p>
        </div>
      </div>
    </footer>
  );
}
