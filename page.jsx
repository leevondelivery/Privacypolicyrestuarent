import React from "react";

export default function PrivacyPolicyPage() {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      lineHeight: "1.7",
      color: "#2C2C2A",
      backgroundColor: "#FAF9F5", // Warm beige background matching app theme
      margin: 0,
      padding: "60px 20px",
      minHeight: "100vh",
    },
    card: {
      backgroundColor: "#FFFFFF",
      maxWidth: "850px",
      margin: "0 auto",
      padding: "50px 40px",
      borderRadius: "16px",
      boxShadow: "0 4px 24px rgba(30, 30, 29, 0.05)",
      border: "1px solid #E6DFD3",
    },
    header: {
      borderBottom: "3px solid #E05638", // Orange/red accent color from the app
      paddingBottom: "20px",
      marginBottom: "35px",
    },
    title: {
      fontSize: "32px",
      fontWeight: "800",
      color: "#1E1E1D",
      margin: "0 0 10px 0",
      letterSpacing: "-0.5px",
    },
    subtitle: {
      fontSize: "14px",
      color: "#777265",
      fontWeight: "600",
      margin: 0,
      textTransform: "uppercase",
      letterSpacing: "1px",
    },
    section: {
      marginBottom: "30px",
    },
    sectionTitle: {
      fontSize: "20px",
      fontWeight: "700",
      color: "#1E1E1D",
      marginBottom: "12px",
      borderLeft: "4px solid #0AB28D", // Green accent from status toggle in app
      paddingLeft: "12px",
    },
    text: {
      fontSize: "15px",
      color: "#4A4A48",
      marginBottom: "16px",
      textAlign: "justify",
    },
    list: {
      paddingLeft: "20px",
      marginBottom: "16px",
    },
    listItem: {
      fontSize: "15px",
      color: "#4A4A48",
      marginBottom: "8px",
      lineHeight: "1.6",
    },
    highlight: {
      fontWeight: "600",
      color: "#1E1E1D",
    },
    footer: {
      marginTop: "50px",
      paddingTop: "25px",
      borderTop: "1px solid #E6DFD3",
      textAlign: "center",
      fontSize: "13px",
      color: "#777265",
    },
    contactBox: {
      backgroundColor: "#F5F3EC",
      padding: "20px",
      borderRadius: "8px",
      marginTop: "20px",
      border: "1px dashed #C6BEA9",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Document Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>Privacy Policy</h1>
          <p style={styles.subtitle}>Leevon Delivery Restaurant Application</p>
          <p style={{ ...styles.text, fontSize: "13px", color: "#777265", marginTop: "10px" }}>
            Effective Date: June 13, 2026
          </p>
        </header>

        {/* 1. Introduction */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>1. Introduction</h2>
          <p style={styles.text}>
            <span style={styles.highlight}>Leevon Delivery Restaurant</span> ("the Application") is a restaurant partner management platform owned and operated by Leevon ("we," "us," or "our"). We are committed to protecting the privacy of our merchant partners, restaurant owners, and their authorized representatives ("you").
          </p>
          <p style={styles.text}>
            All merchant accounts are created manually by our administration team or through our official partner registration platforms. There is no direct self-registration option within this Application. By using the Application, you agree to the data practices described in this policy.
          </p>
        </section>

        {/* 2. Information We Collect */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>2. Information We Collect</h2>
          <p style={styles.text}>
            All data is collected manually by our onboarding and administration teams through direct contact or offline registration — not through automated in-app collection. We collect the following:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <span style={styles.highlight}>Personal Account Data</span> — Name, email address, password, and mobile phone number, used to set up merchant profiles and authenticate users.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>Restaurant & Business Information</span> — Restaurant name, physical address, contact details, and menu parameters, collected during onboarding.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>FSSAI License Number</span> — Your Food Safety and Standards Authority of India registration number, collected to verify regulatory compliance.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>Location Coordinates</span> — The geographic coordinates (latitude and longitude) of your restaurant, recorded once during onboarding as a static profile parameter. These are used to calculate and display delivery distances on customer-facing platforms.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>Notification Device Tokens</span> — Collected solely to deliver real-time push notifications and order alerts. We do not collect other device identifiers.
            </li>
          </ul>
        </section>

        {/* 3. How We Use Your Data */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>3. How We Use Your Data</h2>
          <p style={styles.text}>
            We use collected information strictly for operational and compliance purposes:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>To onboard, verify, and authenticate merchant partners</li>
            <li style={styles.listItem}>To display your business listing (name, address, menu, operational status, and customer distance) on our order platforms</li>
            <li style={styles.listItem}>To dispatch and coordinate delivery agents for pickups from your location</li>
            <li style={styles.listItem}>To send real-time order alerts and transactional notifications</li>
            <li style={styles.listItem}>To maintain compliance with applicable regulations, including FSSAI record-keeping requirements</li>
          </ul>
        </section>

        {/* 4. Data Sharing */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>4. Data Sharing</h2>
          <p style={styles.text}>
            We do not sell, trade, or lease your data. Information is shared only as follows:
          </p>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <span style={styles.highlight}>With Customers</span> — Your restaurant name, address, menu, operational status, and calculated distance are displayed to customers placing orders.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>With Delivery Partners</span> — Your restaurant location and contact details are shared with assigned delivery personnel to coordinate pickups.
            </li>
            <li style={styles.listItem}>
              <span style={styles.highlight}>For Legal Compliance</span> — We may disclose data when required by law, court order, or regulatory inspections (e.g., FSSAI audits).
            </li>
          </ul>
        </section>

        {/* 5. Data Security & Retention */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>5. Data Security & Retention</h2>
          <p style={styles.text}>
            We protect your data using HTTPS encryption in transit and encryption at rest within our secure database infrastructure.
          </p>
          <p style={styles.text}>
            Account and profile data is retained for as long as your merchant profile remains active. Transaction records are retained as required under applicable financial, tax, and food safety regulations in India.
          </p>
        </section>

        {/* 6. Your Rights & Account Deletion */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>6. Your Rights & Account Deletion</h2>
          <p style={styles.text}>
            In accordance with Google Play Console policies, you have the right to request deletion of your account and associated personal data.
          </p>
          <p style={styles.text}>
            To submit a deletion request, email us at <span style={styles.highlight}>support@leevondelivery.in</span>. Upon verifying account ownership, we will delete your registration records, credentials, personal contact information, and FSSAI mappings within 30 days, unless retention is required by law.
          </p>
        </section>

        {/* 7. Authorized Use */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>7. Authorized Use</h2>
          <p style={styles.text}>
            This Application is intended exclusively for commercial B2B use. Access is limited to restaurant owners, store managers, and other authorized representatives of registered merchant partners. These individuals are solely responsible for account management, data accuracy, order processing, and all activity conducted under their credentials.
          </p>
        </section>

        {/* 8. Policy Updates */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>8. Policy Updates</h2>
          <p style={styles.text}>
            We may update this Privacy Policy periodically to reflect changes in technology, operations, or legal requirements. Updates take effect immediately upon publication, and you will be notified through the Application.
          </p>
        </section>

        {/* 9. Contact Us */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>9. Contact Us</h2>
          <p style={styles.text}>
            For questions, compliance concerns, or deletion requests:
          </p>
          <div style={styles.contactBox}>
            <p style={{ ...styles.text, margin: 0 }}>
              <span style={styles.highlight}>Email:</span> support@leevondelivery.in
            </p>
            <p style={{ ...styles.text, margin: "8px 0 0 0" }}>
              <span style={styles.highlight}>Address:</span> Kurnool City, Andhra Pradesh, India
            </p>
          </div>
        </section>

        {/* Page Footer */}
        <footer style={styles.footer}>
          <p>© 2026 Leevon Delivery Application. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
