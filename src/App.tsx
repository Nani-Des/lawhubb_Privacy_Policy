import './App.css'

function App() {
  return (
    <div className="privacy-wrapper">
      <div className="privacy-card">
        <h1>Privacy Policy for SOCIALHUBB</h1>
        <p className="updated"><strong>Last Updated:</strong> April 25, 2025</p>

        <p>
          SocialHubb is a mobile platform designed to help lawyers and clients communicate
          securely, schedule consultations, and share documents. Protecting your privacy
          and keeping your information safe is our priority. This Privacy Policy explains
          how we collect, use, and protect your data when you use our services.
        </p>
        <p>
          By using SocialHubb, you agree to this Privacy Policy. If you do not agree,
          please do not use the app.
        </p>

        <h2>Information We Collect</h2>
        <h3>Personal Information</h3>
        <p>
          When you create an account, we may collect your name, email address, phone
          number, and preferred language. When you schedule a consultation, we collect
          details such as date, time, and lawyer information. Messages, documents, or
          notes you choose to share with your lawyer are stored securely.
        </p>

        <h3>Device &amp; Usage Information</h3>
        <p>
          With your permission, we may use your camera and microphone for video calls and
          voice notes. These are processed in real time and not stored without your
          consent. We collect basic app usage data (e.g., crash reports, performance logs)
          to improve reliability.
        </p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>Provide secure communication between you and your lawyer.</li>
          <li>Manage consultation bookings and reminders.</li>
          <li>Support document sharing and storage.</li>
          <li>Improve app performance and security.</li>
        </ul>

        <h2>How We Share Information</h2>
        <p>We do not sell or trade your personal information. We only share it in the following cases:</p>
        <ul>
          <li><strong>With Your Lawyer:</strong> Information you send (messages, documents, bookings) is shared only with the lawyer(s) you choose.</li>
          <li><strong>With Service Providers:</strong> We may use trusted third-party services (e.g., for authentication, video calls, or secure storage). They must protect your data and cannot use it for other purposes.</li>
          <li><strong>Legal Reasons:</strong> If required by law, or to protect safety and prevent fraud.</li>
        </ul>

        <h2>Data Security</h2>
        <ul>
          <li>End-to-end encryption for messages and calls.</li>
          <li>Secure storage for documents.</li>
          <li>Access restricted to you and your lawyer.</li>
          <li>Regular security checks and updates.</li>
        </ul>

        <h2>Your Rights and Choices</h2>
        <ul>
          <li>You can update or delete your account at any time.</li>
          <li>You can revoke app permissions (camera, microphone, notifications) from your device settings.</li>
          <li>You can request a copy of your data or ask us to delete it by contacting us.</li>
        </ul>

        <h2>Data Retention</h2>
        <p>
          Your account and consultation records are kept as long as your account is active.
          Messages and documents remain available until you or your lawyer delete them.
          Anonymized usage data (e.g., crash reports) may be stored to improve the app.
        </p>

        <h2>Children’s Privacy</h2>
        <p>
          This app is not intended for users under 18. We do not knowingly collect data from minors.
        </p>

        <h2>International Data Transfers</h2>
        <p>
          Some of our service providers may process data outside your country. We ensure
          they follow strong data protection laws.
        </p>

        <h2>Updates to This Policy</h2>
        <p>
          We may update this Privacy Policy if our services or legal obligations change.
          We will notify you in the app or by email.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions or requests regarding your privacy, please contact us at:
        </p>
        <div className="contact-box">
          📧 <a href="mailto:support@socialhubb.com">support@socialhubb.com</a><br />
          📍 SocialHubb, Kumasi, Ashanti Region
        </div>
        <p>We aim to respond within 7 business days.</p>
      </div>
    </div>
  )
}

export default App
