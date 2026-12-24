import React from 'react';
import { ShieldAlert } from 'lucide-react';
import Modal from './Modal';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      idPrefix="privacy-modal"
      title="Privacy Policy"
      subtitle="TELEMETRY & PRIVACY CHARTER"
      descriptionId="privacy-modal-desc"
      icon={<ShieldAlert className="w-5 h-5 text-[#06B6D4]" />}
      footer={
        <div className="p-5 sm:p-6 border-t border-zinc-100 bg-zinc-50 flex justify-end gap-3">
          <button
            id="privacy-modal-confirm-btn"
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-sm"
          >
            Acknowledge &amp; Confirm
          </button>
        </div>
      }
    >
      <div
        id="privacy-modal-desc"
        className="p-6 sm:p-8 overflow-y-auto flex-1 text-sm text-zinc-700 space-y-5 tags-scrollbar"
      >
        <p className="font-semibold text-xs text-zinc-400 font-mono uppercase tracking-wider">
          Last Updated: March 2026
        </p>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">1. Information We Collect</h3>
          <p className="leading-relaxed">
            We collect basic anonymous analytical parameters, including but not limited to IP addresses, browser agents, referring pages, and host system indicators. These details are used to understand how visitors engage with our custom dental platforms and SaaS dashboards.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">2. Use of Collected Data</h3>
          <p className="leading-relaxed">
            All logged telemetry parameters are used strictly for telemetry diagnostics, verifying site load times, measuring user flow efficiency, and bolstering overall structural security.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">3. Security Auditing &amp; Threat Prevention</h3>
          <p className="leading-relaxed">
            We monitor inbound connection channels persistently to preempt cyber threats, malicious scraping, API flooding, and probe vectors:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
            <li><strong>Activity Monitoring:</strong> IP ranges making abnormal connection patterns are automatically rate-limited or blocked.</li>
            <li><strong>Security Auditing:</strong> Incident records detailing unauthorized requests may be retained and utilized to pursue necessary defensive actions.</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">4. Third-Party Redirection</h3>
          <p className="leading-relaxed">
            This portfolio highlights external live deployments, SaaS platforms, and podcasts on Spotify or Vercel. We do not manage the security structures or user policies of external sites. We suggest reviewing their respective privacy frameworks when navigating off-site.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-bold text-zinc-950 font-display">5. Updates &amp; Compliance</h3>
          <p className="leading-relaxed">
            This Privacy Charter is reviewed periodically. Any amendments will go live immediately upon updating this portal. Continued use of this site marks your consent to these safety terms.
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default PrivacyModal;
