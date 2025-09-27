import React from "react";

const EditorialPolicy = () => {
  return (
    <div className="container mx-auto px-6 md:px-16 lg:px-32 py-10 text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Our Editorial Policy</h1>
      <p className="mb-6">
        At Bollywood Blink, our editorial team is committed to publishing
        content that is honest, unbiased, authentic, inclusive, and fair. We
        strive to ensure that our readers receive high-quality information that
        is well-researched, reliable, and entertaining, while reflecting the
        vibrancy of Bollywood, entertainment, lifestyle, and culture.
      </p>

      {/* Content Principles */}
      <Section title="Our Content Principles">
        <ul className="list-disc ml-6 space-y-2">
          <li>
            <strong>Reader-Centric:</strong> We focus on what our readers are
            searching for. Whether it’s Bollywood news, celebrity updates,
            fashion, lifestyle, or entertainment trends, we ensure our content
            is informative, engaging, and easy to understand.
          </li>
          <li>
            <strong>Fair & Reliable:</strong> We take responsibility for the
            accuracy and trustworthiness of our content. To ensure this, our
            work is:
            <ul className="list-disc ml-6 mt-2">
              <li>Written by skilled writers and subject-matter experts</li>
              <li>Reviewed by experienced editors</li>
              <li>Supported with credible sources and fact-checks</li>
            </ul>
          </li>
          <li>
            <strong>Unbiased & Inclusive:</strong> Bollywood Blink caters to a
            diverse audience. We ensure our content is sensitive and respectful,
            regardless of gender, age, region, religion, orientation, or
            abilities. Our reviews, features, and news coverage are impartial,
            reflecting facts without bias.
          </li>
        </ul>
      </Section>

      {/* Content Sources */}
      <Section title="Content Sources & Fact-Checking">
        <ul className="list-disc ml-6 space-y-2">
          <li>
            Our editorial team consists of trained professionals who undergo a
            careful selection process and continuous training to ensure high
            standards.
          </li>
          <li>
            For product, fashion, or lifestyle recommendations, we prioritize
            authentic voices and real experiences—from stylists, professionals,
            and users who have genuinely engaged with the products or trends.
          </li>
          <li>
            When covering sensitive topics like health, wellness, or public
            issues, we rely on inputs from certified experts and verified
            research sources, always citing references where applicable.
          </li>
        </ul>
      </Section>

      {/* Timely Updates */}
      <Section title="Timely Updates & Corrections">
        <p>
          Entertainment and trends evolve quickly, and so does our content. Our
          editorial team regularly updates stories and features to ensure they
          remain current, accurate, and relevant. In case of any inaccuracies,
          we promptly review and make corrections to maintain transparency and
          trust.
        </p>
      </Section>

      {/* Editorial Ethics */}
      <Section title="Editorial Ethics">
        <p>
          While Bollywood Blink may collaborate with brands, sponsors, or
          partners, our editorial integrity remains non-negotiable. We only
          feature products, events, or services we genuinely believe in, and
          never recommend something that doesn’t meet our quality standards.
        </p>
      </Section>

      {/* Feedback */}
      <Section title="Feedback">
        <p>
          At Bollywood Blink, we believe that our readers are an essential part
          of our growth. Your feedback helps us evolve and bring you better
          stories, deeper insights, and more engaging content.
        </p>
        <p className="mt-2">
          We’d love to hear from you. Please reach out to us at:{" "}
          <a
            href="mailto:editorial@bollywoodblink.com"
            className="text-blue-600 underline"
          >
            editorial@bollywoodblink.com
          </a>
        </p>
      </Section>

      {/* Divider */}
      <hr className="my-10 border-gray-300" />

      {/* Image & Video Usage Policy */}
      <h2 className="text-2xl font-bold mb-6">
        Image & Video Usage Policy – Bollywood Blink
      </h2>

      <p className="mb-6">
        Bollywood Blink owns the copyright and all other intellectual property
        rights to all photos, graphics, and videos displayed on this website and
        its associated platforms. In cases where certain media has been sourced
        from third parties, proper credits are provided below the respective
        content.
      </p>

      <Section title="Usage Terms">
        <p>
          You are permitted to access and use Bollywood Blink’s images and
          videos strictly for personal purposes only. By accessing our Platform,
          you agree that you will not, directly or indirectly:
        </p>
        <ul className="list-disc ml-6 mt-3 space-y-2">
          <li>
            Download, alter, edit, revise, transform, copy, publish, distribute,
            or otherwise make available any content without prior written
            permission.
          </li>
          <li>
            Remove, hide, or alter any promotional taglines, watermarks, or
            credits included in our content.
          </li>
          <li>
            Use our images or videos for any commercial, advertising, or public
            purposes without authorization.
          </li>
        </ul>
      </Section>

      <Section title="Permitted Use">
        <p>
          You may print or download portions of these pages only for private,
          non-commercial use. Copies saved for personal reference (e.g., repeated
          viewings or private offline access) are permitted, but redistribution
          or republication of such content, whether online or offline, is
          strictly prohibited unless explicitly authorized by Bollywood Blink.
        </p>
      </Section>

      <Section title="Legal Rights">
        <p>
          Bollywood Blink reserves the right to take appropriate legal action
          against unauthorized usage of our intellectual property, including but
          not limited to images, graphics, and videos.
        </p>
      </Section>
    </div>
  );
};

// 🔹 Reusable Section Component
const Section = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-xl font-semibold mb-3">{title}</h2>
    <div className="text-sm">{children}</div>
  </div>
);

export default EditorialPolicy;
