import { Helmet } from 'react-helmet-async'

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Echo North Capital</title>
        <meta name="description" content="Read the Privacy Policy for Echo North Capital. Learn how we collect, use, and protect your personal information." />
      </Helmet>

      <section className="bg-primary pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl text-white font-bold mb-3">Privacy Policy</h1>
          <p className="text-gray-400 text-sm">Last Updated: [bb_policy_date]</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <div className="space-y-8 text-gray-700 text-sm leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Introduction</h2>
              <p>
                [bb_legal_name] ("we," "us," or "our") operates the website located at [bb_website] (the "Site"). This Privacy Policy explains how we collect, use, disclose, and protect information about you when you visit our Site or use our services.
              </p>
              <p className="mt-3">
                By accessing or using our Site, you agree to this Privacy Policy. If you do not agree with the terms of this Privacy Policy, please do not access the Site.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <h3 className="font-semibold text-primary mt-4 mb-2">Personal Information You Provide</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Full name</li>
                <li>Business name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Funding amount inquired about</li>
                <li>Any additional information you voluntarily submit through our contact forms</li>
              </ul>
              <h3 className="font-semibold text-primary mt-4 mb-2">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>IP address and general location data</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on the Site</li>
                <li>Referring URLs</li>
                <li>Device type and operating system</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-3">
                <li>Respond to your funding review requests and inquiries</li>
                <li>Provide business funding consultation services</li>
                <li>Communicate with you regarding your inquiry, including via phone, email, or text</li>
                <li>Improve our Site and services</li>
                <li>Comply with legal obligations</li>
                <li>Send informational communications relevant to your inquiry (you may opt out at any time)</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Sharing of Information</h2>
              <p>
                We do not sell your personal information to third parties. We may share your information with:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-3">
                <li><strong>Funding partners and lenders</strong> in our network, with your consent, for the purpose of exploring funding options</li>
                <li><strong>Service providers</strong> who assist us in operating our Site and conducting our business</li>
                <li><strong>Legal or regulatory authorities</strong> when required by law or to protect our rights</li>
              </ul>
              <p className="mt-3">
                Any third parties with whom we share your information are required to maintain the confidentiality and security of your information.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Cookies and Tracking Technologies</h2>
              <p>
                Our Site may use cookies, web beacons, and similar technologies to enhance your experience and collect usage data. You can control cookie settings through your browser preferences. Disabling cookies may limit certain functionality of the Site.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. If you wish to have your information deleted, please contact us at [bb_email].
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and physical safeguards to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or electronic storage is completely secure.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Your Rights</h2>
              <p>Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-3">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Lodge a complaint with a supervisory authority</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at [bb_email].</p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Children's Privacy</h2>
              <p>
                Our Site is not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected information from a minor, please contact us immediately.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Third-Party Links</h2>
              <p>
                Our Site may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their respective privacy policies.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Changes to This Privacy Policy</h2>
              <p>
                We reserve the right to update this Privacy Policy at any time. We will notify you of material changes by updating the "Last Updated" date at the top of this page. Your continued use of the Site following the posting of changes constitutes your acceptance of such changes.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Contact Us</h2>
              <p>
                If you have questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                <p><strong>[bb_legal_name]</strong></p>
                <p>Website: [bb_website]</p>
                <p>Email: [bb_email]</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
