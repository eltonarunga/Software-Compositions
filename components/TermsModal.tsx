import React from 'react';
import { ShieldCheck } from 'lucide-react';
import Modal from './Modal';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      idPrefix="terms-modal"
      title="Terms of Service"
      subtitle="COMPLIANCE & PROTOCOLS"
      descriptionId="terms-modal-desc"
      icon={<ShieldCheck className="w-5 h-5 text-[#06B6D4]" />}
      footer={
        <div className="p-5 sm:p-6 border-t border-zinc-100 bg-zinc-50 flex justify-end gap-3">
          <button
            id="terms-modal-confirm-btn"
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-sm"
          >
            Acknowledge &amp; Accept
          </button>
        </div>
      }
    >
      <div
        id="terms-modal-desc"
        className="p-6 sm:p-8 overflow-y-auto flex-1 text-sm text-zinc-700 space-y-5 tags-scrollbar"
      >
        <p className="font-semibold text-xs text-zinc-400 font-mono uppercase tracking-wider">
          Last Updated: March 2026
        </p>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">1. Acceptance of Terms</h3>
          <p className="leading-relaxed">
            By accessing and using this portfolio and its associated applications, you accept and agree to be bound by the terms and provisions of this agreement. Any participation in these services will constitute acceptance of this agreement.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">2. Prohibited Activities</h3>
          <p className="leading-relaxed">
            You are expressly prohibited from engaging in any of the following activities on this site or linked applications:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-zinc-600">
            <li><strong>Unauthorized Scraping:</strong> Automated data collection, scraping, or extraction of any content or metadata without explicit written permission.</li>
            <li><strong>Vulnerability Testing:</strong> Conducting unauthorized security assessments, penetration testing, fuzzing, or vulnerability scanning.</li>
            <li><strong>Security Circumvention:</strong> Attempting to bypass, exploit, or disable any security measures, authentication mechanisms, or rate limit headers.</li>
            <li><strong>Malicious Interference:</strong> Introducing viruses, trojans, worms, logic bombs, or other materials which are malicious or technologically harmful.</li>
          </ul>
        </div>

        <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl space-y-2">
          <h3 className="text-sm font-bold text-rose-800 uppercase tracking-wider font-mono">
            Security Notice &amp; Legal Repercussions
          </h3>
          <p className="text-rose-700 leading-relaxed text-xs">
            Violation of these terms, particularly regarding unauthorized scraping, vulnerability testing, and security circumvention, will result in immediate termination of access and may lead to civil and criminal legal action. We actively monitor traffic logs and will cooperate fully with law enforcement authorities and enterprise security teams to prosecute offenders to the fullest extent of the law.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">3. Intellectual Property</h3>
          <p className="leading-relaxed">
            All designs, layout structures, visual themes, custom UI compositions, code segments, and custom assets presented here are the exclusive property of EArunga unless stated otherwise. Unauthorized reproduction, modification, or redistribution is strictly prohibited.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">4. Disclaimer of Warranties</h3>
          <p className="leading-relaxed">
            These applications and contents are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without any representations or warranties, express or implied. The author disclaims all liability for temporary platform downtime or client-side device incompatibility.
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default TermsModal;
