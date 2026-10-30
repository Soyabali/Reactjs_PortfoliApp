import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <section className="privacy-policy">
      <div className="privacy-policy-container">
        <h1 className="privacy-policy-title">Privacy Policy</h1>
        
        <div className="privacy-policy-content">
          <div className="policy-section">
            <p className="last-updated">
              This policy was updated on 30 October 2026.
            </p>
          </div>

          <div className="policy-section">
            <h2>About This Privacy Policy</h2>
            <p>
              I am committed to protecting your personal data in compliance with the Information Technology Act, 2000, Digital Personal Data Protection Act, 2023, and applicable global privacy standards. This privacy policy applies to my website and to the mobile applications I publish on Google Play, and explains how I collect, use, share, and protect your information.
            </p>
            <p>
              The developer and data controller for these apps is Soyab Ali (contact details are given at the end of this policy).
            </p>
          </div>

          <div className="policy-section">
            <h2>Information Collected</h2>
            <p>We may collect the following types of information when you contact us or use our services:</p>
            <ul className="info-list">
              <li>Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Account details you provide, such as a user ID or profile information</li>
              <li>Content you choose to submit in an app, such as photos, documents, or text</li>
              <li>Approximate or precise location, only if an app feature needs it and you grant permission</li>
              <li>Device and technical information, such as IP address, device model, OS version, app version, and crash logs</li>
            </ul>
            <p>
              I do not collect information from your contacts, messages, or call logs, and I do not sell your personal information.
            </p>
            <p><strong>How This Information Is Used:</strong></p>
            <ul className="info-list">
              <li>To respond to your inquiries and provide support</li>
              <li>To maintain and improve our services</li>
              <li>To communicate with you regarding your requests</li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>
          </div>

          <div className="policy-section">
            <h2>Use of Information</h2>
            <p>We use the collected information for the following purposes:</p>
            <ul className="use-list">
              <li><strong>Service Delivery:</strong> To provide and manage our services.</li>
              <li><strong>Website Improvement:</strong> To improve website functionality and user experience.</li>
              <li><strong>Security:</strong> To ensure system security and prevent unauthorized access.</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulatory obligations.</li>
            </ul>
          </div>

          <div className="policy-section">
            <h2>App Permissions</h2>
            <p>
              My apps request device permissions only when a feature needs them. You can grant or revoke any permission at any time in your device settings.
            </p>
            <ul className="info-list">
              <li><strong>Camera / Photos / Storage:</strong> To capture or upload images and documents that you choose to attach.</li>
              <li><strong>Location:</strong> To show your position on a map or attach a location to a request you submit.</li>
              <li><strong>Notifications:</strong> To send you updates about your requests or account.</li>
              <li><strong>Internet access:</strong> To connect to our servers and sync your data.</li>
            </ul>
          </div>

          <div className="policy-section">
            <h2>Sharing of Information</h2>
            <p>
              I do not sell or rent your personal information. I share data only in these cases:
            </p>
            <ul className="info-list">
              <li><strong>Service providers:</strong> Trusted third parties that help run the app, such as cloud hosting, authentication, push notifications, analytics, crash reporting, and maps (for example Google Firebase and Google Maps). They process data only to provide their service and are bound by their own privacy policies.</li>
              <li><strong>Legal reasons:</strong> When required by law, court order, or government authority, or to protect rights, safety, and security.</li>
              <li><strong>Client organisation:</strong> Where an app is built for a client (such as a company or government body), data you submit may be available to that organisation to deliver the service.</li>
            </ul>
          </div>

          <div className="policy-section">
            <h2>Data Retention</h2>
            <p>
              I keep your personal information only as long as needed for the purposes in this policy, while your account is active, or as required by law. After that it is deleted or anonymised.
            </p>
          </div>

          <div className="policy-section">
            <h2>Children's Privacy</h2>
            <p>
              My services are not directed at children under 13, and I do not knowingly collect personal information from them. If you believe a child has given me personal information, please contact me and I will delete it.
            </p>
          </div>

          <div className="policy-section">
            <h2>Cookies</h2>
            <p>
              Our website uses cookies to improve user experience. Cookies are small data files stored on your device that help us remember your preferences and enhance your browsing experience. You can disable cookies in your browser settings. Mobile apps may use similar local storage and device identifiers for sign-in and app functionality.
            </p>
          </div>

          <div className="policy-section">
            <h2>Data Deletion and User Rights</h2>
            <p>
              We respect your privacy and provide you with the ability to access, correct, and delete your personal information. You have the right to:
            </p>
            <ul className="info-list">
              <li><strong>Request Deletion:</strong> You can request the deletion of all your personal information at any time by contacting us at <a href="mailto:soyabali64@gmail.com">soyabali64@gmail.com</a></li>
              <li><strong>How Data is Deleted:</strong> Upon receiving your deletion request, we will permanently delete all your personal information from our systems within 30 days, unless we are required to retain it by law.</li>
              <li><strong>No Further Use:</strong> Once deleted, your data will not be used for any purpose and will not be accessible to you or us.</li>
              <li><strong>Confirmation:</strong> You will receive a confirmation email once your data deletion request has been processed.</li>
            </ul>
            <p>
              <strong>Contact us to request data deletion:</strong> Simply send an email to <a href="mailto:soyabali64@gmail.com">soyabali64@gmail.com</a> with the subject line "Data Deletion Request" and include the email address or phone number associated with your account. We will respond to your request within 5-7 business days.
            </p>
          </div>

          <div className="policy-section">
            <h2>Data Breach Notification</h2>
            <p>
              In case of data breach, I will notify authorities and users as required by law. I take the security of your personal information seriously and implement appropriate measures to protect it.
            </p>
          </div>

          <div className="policy-section">
            <h2>Security Measures</h2>
            <p>
              I maintain appropriate security controls and processes to protect your information, including encryption of data in transit (HTTPS) and access controls on stored data. My security infrastructure is designed to prevent unauthorized access, disclosure, or alteration of personal data.
            </p>
          </div>

          <div className="policy-section">
            <h2>Contact Information</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy, please contact me at:
            </p>
            <div className="contact-info">
              <p>
                <strong>Name:</strong> Soyab Ali
              </p>
              <p>
                <strong>Email:</strong> <a href="mailto:soyabali64@gmail.com">soyabali64@gmail.com</a>
              </p>
              <p>
                <strong>Mobile:</strong> <a href="tel:+919871950881">+91 9871950881</a>
              </p>
              <p>
                <strong>Address:</strong> Village Bharatpur Badhli, District Hapur, Post Angle via Kishore, Pin 250104, Uttar Pradesh, India
              </p>
            </div>
          </div>

          <div className="policy-section">
            <h2>International Transfers</h2>
            <p>
              Some service providers store or process data on servers outside India. Where this happens, I rely on providers that apply appropriate safeguards for your data.
            </p>
          </div>

          <div className="policy-section">
            <h2>Policy Updates</h2>
            <p>
              I may update this Privacy Policy from time to time. I will notify you of any changes by updating the date at the top of this policy. Your continued use of my services constitutes your acceptance of the updated Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
