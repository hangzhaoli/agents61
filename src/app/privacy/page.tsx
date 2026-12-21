import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LegalShell from '@/components/layout/LegalShell';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy' },
  description:
    'How Agents61 handles Google sign-in, account details, research prompts, uploaded files and payments, and how to revoke access or delete data.',
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <LegalShell title="Privacy Policy" updated="December 19, 2026" active="/privacy">
        <p>
          Agents61 operates <a href="https://agents61.com/">agents61.com</a>, a financial
          research workspace. This policy covers our website, sign-in, AI tools, file
          analysis, payments and support. For questions or deletion requests, contact{' '}
          <a href="mailto:privacy@agents61.com">privacy@agents61.com</a>.
        </p>
        <p>
          <a href="#google">Sign in with Google</a> · <a href="#ai">AI and files</a> ·{' '}
          <a href="#retention">Retention</a> · <a href="#rights">Access and deletion</a>
        </p>

        <h2 id="who">1. Your Agents61 account</h2>
        <p>
          We use your account identifier, email address and plan to sign you in, match
          your subscription, show your available tools and track usage limits. If you
          register with a password, our authentication provider, Supabase, manages
          password verification. You can browse our public pages without signing in.
        </p>

        <h2 id="google">2. Sign in with Google and Google user data</h2>
        <h3>Data we access and why</h3>
        <p>
          If you choose Sign in with Google, we request your email address and basic
          profile (the email and profile permissions). Google provides Supabase with
          your Google account identifier, email address and verification status, and
          may also provide your name and profile picture URL. These details may be
          stored with your authentication record. We use the identifier to recognize
          your account and the email to connect it to your Agents61 plan and usage.
          Supabase handles the sign-in exchange and issues a session for Agents61.
        </p>
        <p>
          Google handles your Google password. These permissions give Agents61 no
          access to your Gmail messages, Google Drive files, contacts or calendar.
          Signing in does not import documents into your workspace.
        </p>
        <h3>Use, storage and sharing of Google data</h3>
        <p>
          Supabase stores authentication records. Vercel hosts Agents61 and processes
          sign-in requests. Session cookies let us recognize you on subsequent visits.
          We may use your email to match billing records and provide account support.
          We do not sell Google user data, use it for advertising, or use it to train
          AI models. We do not automatically include your Google profile in prompts.
          Information you choose to put in a prompt or file is processed as described
          in <a href="#ai">section 5</a>.
        </p>
        <p>
          Agents61’s use and transfer of information received from Google APIs follows
          the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including its Limited Use requirements. See <a href="#share">section 6</a>{' '}
          for service providers and legal disclosures.
        </p>
        <h3>Revoke Google access or delete your account</h3>
        <p>
          Open <a href="https://myaccount.google.com/connections">Google Account connections</a>,
          choose the connection you used for Agents61 and remove access. Sign out of
          Agents61 to end your current session. Removing access stops future access
          through that authorization. It does not erase records already stored by
          Agents61. To request deletion of your account and associated Google data,
          follow <a href="#rights">section 11</a>. Our retention periods are in{' '}
          <a href="#retention">section 8</a>.
        </p>

        <h2 id="collect">3. Other information we collect</h2>
        <h3>Payment</h3>
        <p>
          Available payment methods depend on your plan. See{' '}
          <Link href="/pricing">Pricing</Link>.
        </p>
        <ul>
          <li>
            <strong>Cards, Apple Pay, and Google Pay</strong> — processed by{' '}
            <strong>Waffo Pancake</strong>, our Merchant of Record, on their hosted checkout
            at <Link href="/checkout/waffo">/checkout/waffo</Link>. Waffo Pancake collects
            and processes cardholder payment data (PAN, expiry, CVC, wallet tokens). We
            receive your email, order or subscription status, and limited invoice metadata
            (for example last-four and card brand if they share it). We do not store full
            card numbers or CVCs on Agents61 servers.
          </li>
          <li>
            <strong>Crypto invoices</strong> — processed by <strong>NOWPayments</strong> at{' '}
            <Link href="/checkout/nowpayments">/checkout/nowpayments</Link>. We receive
            invoice identifiers and payment status. We do not custody your coins.
          </li>
          <li>
            <strong>Annual USDT (TRC-20) backup</strong> — you send USDT to a published
            address on <Link href="/checkout/usdt">/checkout/usdt</Link>. We verify a
            transaction hash. No card data is involved.
          </li>
        </ul>
        <h3>Research and workspace activity</h3>
        <p>
          We process the questions, symbols, instructions, files and follow-up messages
          you submit, the responses generated for you, and the settings you choose.
          Tools such as watchlists, alerts and paper portfolios use the instruments,
          rules and simulated positions you enter. We record usage such as task times,
          plan and credits to provide features, calculate balances and investigate errors.
        </p>
        <h3>Contact, affiliate and support</h3>
        <p>
          If you contact us, subscribe or apply as an affiliate, we receive the name,
          email address, message and other details you provide to handle your request.
        </p>
        <h3>Automatically collected</h3>
        <p>
          IP address, browser and device type, pages viewed, referring URL, timestamps,
          and coarse location derived from IP. We use this for security, uptime, and
          product improvement. We do not use it to profile you as an investor.
        </p>
        <p>
          Please remove private account numbers, tax identifiers, passwords, payment
          details and other sensitive information from documents before uploading.
        </p>

        <h2 id="use">4. How we use information</h2>
        <ul>
          <li>To answer your questions, analyze documents and generate research you request</li>
          <li>To apply plan limits, calculate usage and maintain credit balances</li>
          <li>To create and manage accounts and paid seating</li>
          <li>To answer support, press, legal, and affiliate requests</li>
          <li>To send product or newsletter email you opt into (unsubscribe on every message)</li>
          <li>To keep the Service secure, debug errors, and understand which pages are used</li>
          <li>To comply with law and respond to lawful requests</li>
        </ul>
        <p>
          We do not sell personal information. We do not use research inputs to give you
          personalized investment advice.
        </p>

        <h2 id="ai">5. AI processing and uploaded files</h2>
        <p>
          When you attach a document, it is uploaded to our server to extract text or
          tables. When you run a task, we may send your question, relevant conversation
          history, file names, extracted content, selected research perspective and
          market data to AI providers to generate the answer. A symbol or search term
          may be sent to a market data provider to retrieve relevant information.
        </p>
        <p>
          Depending on the selected model and configuration, providers may include
          DeepSeek, MiniMax and models accessed through OpenRouter. These providers
          process requests under their respective terms and may retain data for
          security and abuse prevention. We do not use your prompts to fine-tune a
          public model. Read our <Link href="/ai-disclosure">AI Disclosure</Link>.
        </p>

        <h2 id="share">6. Sharing</h2>
        <p>We share personal data only as needed to run the Service:</p>
        <ul>
          <li>
            <strong>Hosting and authentication</strong> — Vercel serves our pages and
            processes requests. Supabase provides authentication and database services.
          </li>
          <li>
            <strong>Payments</strong> — Waffo Pancake (Merchant of Record for Visa,
            Mastercard, Apple Pay, and Google Pay) and NOWPayments (crypto invoices).
            Annual USDT backup is a self-send we verify by transaction hash; no card
            processor is used on that rail.
          </li>
          <li>
            <strong>AI and market data providers</strong> — to extract insights,
            retrieve information and answer your requests as described in section 5.
          </li>
          <li>
            <strong>Email and support tools</strong> — if you write us or subscribe
          </li>
          <li>
            <strong>Analytics</strong> — aggregated or pseudonymous usage, if we enable a
            product analytics tool; we will not sell that data
          </li>
          <li>
            <strong>Legal</strong> — if required by law, to protect the Service, or in a
            merger or sale of assets (you would still be protected by this Policy or a
            successor policy)
          </li>
        </ul>
        <p>
          Public market data (EDGAR and similar) is not personal data and may be cached
          and displayed on reports.
        </p>

        <h2 id="cookies">7. Cookies and similar technology</h2>
        <p>
          We use cookies for sign-in, session security and plan access. Browser
          storage keeps settings and recent tasks available. Blocking cookies may
          prevent sign-in. Clearing site data can remove local history and sign you out.
        </p>

        <h2 id="retention">8. Retention</h2>
        <ul>
          <li>Account data, including Google sign-in records — while the account is open, then deleted or anonymized within 90 days of a deletion request unless law requires longer</li>
          <li>
            Recent tasks — the workspace keeps up to 30 tasks, including prompts,
            replies and extracted file content, in browser session storage for that
            account. Use Delete task in the Library to remove a task, or clear site data on your device. Browsers may restore
            a tab’s session after a restart. Clearing local history does not remove
            separate usage, payment or provider records.
          </li>
          <li>Billing records — as required for tax and accounting (typically up to 7 years)</li>
          <li>Report runs (ticker, plan, timestamp) — up to 24 months for caps, abuse, and debugging</li>
          <li>Contact messages — up to 24 months unless a legal hold applies</li>
          <li>EDGAR fact cache — up to 7 days, then refreshed</li>
          <li>Server logs — typically 30–90 days</li>
        </ul>

        <h2 id="security">9. Security</h2>
        <p>
          We use TLS in transit, access controls, and hashed passwords when accounts are
          stored. No method of transmission is 100% secure. Do not send card numbers or
          government IDs to our support inboxes.
        </p>

        <h2 id="intl">10. International transfers</h2>
        <p>
          The Service is built for English-speaking US investors and is hosted in the
          United States. If you access it from elsewhere, you transfer information to the
          US. Model providers may process prompts in the regions they operate.
        </p>

        <h2 id="rights">11. Your rights</h2>
        <p>
          To delete your account, email{' '}
          <a href="mailto:privacy@agents61.com">privacy@agents61.com</a> from your
          account address and request account deletion, including your Google sign-in
          data and saved research. Please do not send a password. We verify the
          request and apply the retention periods in section 8, including any records
          we must keep for legal or tax obligations.
        </p>
        <p>
          Subject to law, you may request access, correction, deletion, or a copy of
          personal data we hold, and you may object to or restrict certain processing.
          Email <a href="mailto:privacy@agents61.com">privacy@agents61.com</a>. We may need
          to verify the request. You may also lodge a complaint with your local regulator.
        </p>
        <h3>California (CCPA / CPRA)</h3>
        <p>
          We do not sell or share personal information as those terms are used for
          cross-context behavioral advertising. California residents may request know,
          delete, and correct, and may use an authorized agent. We will not discriminate
          for exercising these rights.
        </p>
        <h3>EEA / UK (GDPR)</h3>
        <p>
          If GDPR applies, our legal bases include contract (to run the desk you asked for),
          legitimate interests (security, product improvement, limited analytics), consent
          (newsletters; non-essential cookies), and legal obligation (tax, lawful
          requests). You may withdraw consent without affecting prior processing.
        </p>

        <h2 id="children">12. Children</h2>
        <p>
          The Service is not directed to children under 18, and we do not knowingly
          collect personal information from them. If you believe a minor has submitted
          data, contact us and we will delete it.
        </p>

        <h2 id="changes">13. Changes</h2>
        <p>
          We will update the &quot;Last updated&quot; date when this Policy changes. Material
          changes will be noted on this page or, if you have an account, by email.
        </p>

        <h2 id="contact">14. Contact</h2>
        <p>
          Privacy enquiries · <a href="mailto:privacy@agents61.com">privacy@agents61.com</a>
          <br />
          Legal enquiries · <a href="mailto:legal@agents61.com">legal@agents61.com</a>
          <br />
          Desk · <Link href="/contact">Contact form</Link>
        </p>
      </LegalShell>
      <Footer />
    </>
  );
}
