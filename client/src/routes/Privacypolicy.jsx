import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-6 md:px-16 lg:px-32 py-10 text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="mb-6">
        We value the trust you place in us and recognize the importance of
        information security and privacy. This Privacy Policy describes how
        Bollywood Blink (“Company”, "We,", “Ours” or "Us") collects, uses,
        shares, or otherwise processes your (“Users”, “You”, “Yours”) personal
        data through the Bollywood Blink website www.bollywoodblink.com and its
        mobile application (hereinafter referred to as the “Platform”).
      </p>
      <p className="mb-6">
        The Platform operates services including but not limited to the delivery
        of information, entertainment, and content (collectively the
        “Services”). By using and accessing our Platform and Services, you agree
        to this Policy and our service-specific terms of use, and you consent to
        be governed by Indian laws, including all applicable data protection and
        privacy regulations. If you do not accept this Privacy Policy, you must
        stop using our Platform immediately.
      </p>

      {/* Sections */}
      <Section title="Collection of Personal Data">
        <p>
          We may collect information that you provide to us while using our
          Services and/or interacting with us, such as your name, email ID,
          phone number, IP addresses, browser type, and clickstream data (pages
          viewed, referring/exit pages, etc.), as well as other anonymous usage
          data.
        </p>
        <p className="mt-2">
          This information helps us:
          <ul className="list-disc ml-6 mt-2">
            <li>Understand your needs better</li>
            <li>Provide you with a personalized user experience</li>
            <li>Protect and serve our users more effectively</li>
          </ul>
        </p>
      </Section>

      <Section title="Purpose of Processing Personal Data">
        <ul className="list-disc ml-6">
          <li>Delivering services, content, and promotional offers</li>
          <li>Enhancing customer experience</li>
          <li>Resolving disputes and troubleshooting problems</li>
          <li>Customizing your experience on the Platform</li>
          <li>Complying with regulatory and legal obligations</li>
          <li>Protecting against fraud and criminal activity</li>
          <li>Enforcing our terms and policies</li>
        </ul>
      </Section>

      <Section title="Cookies">
        <p>
          We use cookies (small data files) to analyze site traffic, measure
          promotional effectiveness, enhance platform security, and enable key
          features and content personalization.
        </p>
        <p className="mt-2">
          Third parties such as Google Analytics may also use cookies. You can
          review Google’s policy here:{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Google Privacy Policy
          </a>
          .
        </p>
      </Section>

      <Section title="Third-Party Data Collection, Services, and External Links">
        <p>
          We may collect information from third-party sources to analyze traffic
          and improve services. This Privacy Policy applies only to information
          collected directly by Bollywood Blink. We are not responsible for
          third-party websites linked on our Platform.
        </p>
      </Section>

      <Section title="Retention of Personal Data">
        <ul className="list-disc ml-6">
          <li>Prevent fraud or misuse</li>
          <li>Comply with legal obligations</li>
          <li>Defend legal claims</li>
          <li>Support research and analytics in anonymized form</li>
        </ul>
      </Section>

      <Section title="Sharing and Disclosure of Personal Data">
        <p>
          We may share personal data with trusted service providers, business
          partners, affiliates, and regulatory authorities when required by law.
          Disclosure may also occur for fraud prevention, enforcement of terms,
          or business restructuring.
        </p>
      </Section>

      <Section title="Data Security">
        <p>
          We use reasonable security measures to safeguard your personal data.
          However, complete security cannot be guaranteed. By using our
          Platform, you accept these inherent risks.
        </p>
      </Section>

      <Section title="Children’s Information">
        <p>
          Our Platform is intended for users above 18 years. We do not knowingly
          collect data from minors. If you provide such data, you confirm you
          have authority to do so.
        </p>
      </Section>

      <Section title="Your Consent">
        <p>
          By using Bollywood Blink’s Platform and Services, you consent to data
          processing as outlined here. If you share data of others, you confirm
          you have authority to allow its use.
        </p>
      </Section>

      <Section title="Changes to This Privacy Policy">
        <p>
          Bollywood Blink reserves the right to update this Privacy Policy at
          any time. Updates will be notified via our Platform or other
          communication channels. Continued use implies acceptance.
        </p>
      </Section>

      <Section title="Contact Us & Grievance Officer">
        <p>
          <strong>Address:</strong> SUITE 6, 2nd Floor, Mega Mall, Vicino by ID
          Group, Anand Nagar, Andheri West, Mumbai, Maharashtra 400102
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:info@brandeurstudios.com"
            className="text-blue-600 underline"
          >
            info@brandeurstudios.com
          </a>
        </p>
        <p>
          <strong>Last Updated:</strong> 20th September, 2025
        </p>
      </Section>
    </div>
  );
};

// 🔹 Small reusable Section component
const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-xl font-semibold mb-3">{title}</h2>
    <div className="text-sm">{children}</div>
  </div>
);

export default PrivacyPolicy;
