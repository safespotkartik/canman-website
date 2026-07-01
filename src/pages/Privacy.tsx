import { LegalLayout } from '../components/LegalLayout'

export function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="1 July 2026">
      <p>
        This Privacy Policy explains how <strong>Canman Technologies Pvt. Ltd.</strong>{' '}
        (<strong>"Canman"</strong>, <strong>"we"</strong>, <strong>"us"</strong>, or{' '}
        <strong>"our"</strong>) collects, uses, shares, and protects personal data when you use our
        smart-storage lockers, web application, and iOS and Android mobile applications (together,
        the <strong>"Services"</strong>). We process personal data in accordance with applicable
        Indian law, including the Digital Personal Data Protection Act, 2023 (the{' '}
        <strong>"DPDP Act"</strong>).
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Account information</strong> — such as your name, mobile number, and email
          address when you register or use the Services.
        </li>
        <li>
          <strong>Transaction and payment information</strong> — records of your locker usage and
          payments. Card and bank details are collected and processed by our third-party payment
          processors; we do not store full payment-instrument details.
        </li>
        <li>
          <strong>Usage and access data</strong> — locker and compartment access events, timestamps,
          duration of storage, and related operational logs.
        </li>
        <li>
          <strong>Device and app data</strong> — device identifiers, app version, operating system,
          and diagnostic information from the web or mobile apps.
        </li>
        <li>
          <strong>Location data</strong> — where you permit it, to help you find nearby lockers.
        </li>
        <li>
          <strong>Support communications</strong> — information you provide when you contact us.
        </li>
      </ul>

      <h2>2. How we use information</h2>
      <ul>
        <li>to provide, operate, and secure the Services and your locker access;</li>
        <li>to process payments and apply usage-, time-, and size-based charges;</li>
        <li>to manage storage periods, removal, and disposal of unclaimed items;</li>
        <li>to authenticate users and prevent fraud, misuse, and unauthorised access;</li>
        <li>to provide customer support and respond to your requests;</li>
        <li>to improve and develop the Services; and</li>
        <li>to comply with legal obligations.</li>
      </ul>

      <h2>2A. Legal basis and consent</h2>
      <p>
        We process personal data on the basis of your consent and/or for the legitimate uses
        permitted under the DPDP Act, including where processing is necessary to provide a service
        you have requested. Where we rely on consent, you may withdraw it at any time, though this
        may affect our ability to provide certain Services.
      </p>

      <h2>3. How we share information</h2>
      <p>We do not sell your personal data. We may share it with:</p>
      <ul>
        <li>
          <strong>Service providers and data processors</strong> — such as payment processors,
          cloud hosting, and communications providers, who act on our instructions;
        </li>
        <li>
          <strong>Venue operators</strong> — where a locker is deployed at a partner venue, limited
          operational information needed to run the service at that site;
        </li>
        <li>
          <strong>Legal and safety</strong> — where required by law, regulation, legal process, or
          to protect rights, safety, and property.
        </li>
      </ul>

      <h2>4. Data retention</h2>
      <p>
        We retain personal data for as long as needed to provide the Services and for the periods
        required to meet legal, accounting, tax, and dispute-resolution obligations, after which it
        is deleted or anonymised.
      </p>

      <h2>5. Security</h2>
      <p>
        We use reasonable technical and organisational safeguards — including encryption in transit,
        access controls, and authentication — designed to protect personal data. No method of
        transmission or storage is completely secure, and we cannot guarantee absolute security.
      </p>

      <h2>6. Your rights</h2>
      <p>Subject to applicable law, you may:</p>
      <ul>
        <li>request access to the personal data we hold about you;</li>
        <li>request correction or updating of inaccurate or incomplete data;</li>
        <li>request erasure of your personal data;</li>
        <li>withdraw consent previously given; and</li>
        <li>nominate another individual to exercise your rights in the event of death or incapacity.</li>
      </ul>
      <p>
        To exercise these rights, contact us using the details below. We may need to verify your
        identity before acting on a request.
      </p>

      <h2>7. Children</h2>
      <p>
        The Services are not directed to children below the age of 18. Where required by law, we
        process a child's personal data only with verifiable parental or guardian consent.
      </p>

      <h2>8. Cookies and similar technologies</h2>
      <p>
        Our web application uses cookies and similar technologies to keep you signed in, remember
        preferences, and understand usage. You can control cookies through your browser settings;
        disabling them may affect functionality.
      </p>

      <h2>9. Changes to this Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes take effect when the updated
        Policy is posted, and material changes will be notified where required by law.
      </p>

      <h2>10. Grievance officer and contact</h2>
      <p>
        For any questions, requests, or grievances relating to your personal data or this Policy,
        contact our Grievance Officer at{' '}
        <a href="mailto:alert@canman.co">alert@canman.co</a>. Canman Technologies Pvt. Ltd.,
        Bengaluru, Karnataka, India.
      </p>
    </LegalLayout>
  )
}
