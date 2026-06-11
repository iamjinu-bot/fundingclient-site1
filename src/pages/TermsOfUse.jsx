import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function TermsOfUse() {
  return (
    <>
      <Helmet>
        <title>Terms of Use | Echo North Capital</title>
        <meta name="description" content="Read the Terms of Use for Echo North Capital. Understand the conditions governing your use of our website and services." />
      </Helmet>

      <section className="bg-primary pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl text-white font-bold mb-3">Terms of Use</h1>
          <p className="text-gray-400 text-sm">Last Updated: [bb_policy_date]</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-gray-700 text-sm leading-relaxed">

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Acceptance of Terms</h2>
              <p>
                By accessing or using the website located at [bb_website] (the "Site"), you agree to be bound by these Terms of Use. These Terms apply to all visitors, users, and others who access the Site. If you do not agree to these Terms, please do not use the Site.
              </p>
              <p className="mt-3">
                These Terms are entered into by and between you and [bb_legal_name] ("[bb_business_name]," "we," "us," or "our").
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Use of the Site</h2>
              <p>You agree to use this Site only for lawful purposes and in accordance with these Terms. You agree not to:</p>
              <ul className="list-disc pl-6 space-y-1 mt-3">
                <li>Use the Site in any way that violates applicable local, state, national, or international laws or regulations</li>
                <li>Transmit any unsolicited or unauthorized advertising or promotional material</li>
                <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity</li>
                <li>Engage in conduct that restricts or inhibits anyone's use of the Site</li>
                <li>Attempt to gain unauthorized access to any part of the Site or its related systems</li>
                <li>Use the Site to collect personal information about other users without their consent</li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">No Guarantee of Funding</h2>
              <p>
                [bb_business_name] is a business funding consulting firm, not a lender. Nothing on this Site constitutes an offer or agreement to provide credit or financing. All funding options discussed or presented are subject to lender approval, eligibility requirements, and underwriting criteria.
              </p>
              <p className="mt-3">
                <strong>We do not guarantee funding approval.</strong> Submitting a form or inquiry on this Site does not constitute an application for credit and does not guarantee that you will receive any funding.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Informational Purposes Only</h2>
              <p>
                The content on this Site is provided for informational and educational purposes only. It does not constitute financial, legal, tax, or investment advice. You should consult with qualified professionals before making any financial decisions.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Intellectual Property</h2>
              <p>
                All content on this Site, including text, graphics, logos, images, and software, is the property of [bb_legal_name] or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written permission.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Disclaimer of Warranties</h2>
              <p>
                THE SITE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. [bb_business_name.toUpperCase()] DISCLAIMS ALL WARRANTIES, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="mt-3">
                We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Limitation of Liability</h2>
              <p>
                TO THE FULLEST EXTENT PERMITTED BY LAW, [bb_legal_name] SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE SITE OR SERVICES, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Third-Party Links</h2>
              <p>
                The Site may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Privacy</h2>
              <p>
                Your use of the Site is also governed by our{' '}
                <Link to="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link>
                {' '}([bb_policy_link]), which is incorporated herein by reference.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the applicable jurisdiction, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the Site shall be subject to the exclusive jurisdiction of the applicable courts.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Changes to These Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Changes are effective immediately upon posting to the Site. Your continued use of the Site after changes are posted constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-3">Contact Us</h2>
              <p>
                If you have questions about these Terms, please contact us:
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
