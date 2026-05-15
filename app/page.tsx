export default function Home() {
  return (
    <main style={{ maxWidth: 680, margin: '80px auto', padding: '0 24px', color: '#111' }}>
      <h1 style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: '#888', marginBottom: 8 }}>Legal</h1>
      <h2 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 40px' }}>Fanz — Privacy Policy</h2>
      <p style={{ color: '#888', fontSize: 13, marginBottom: 40 }}>Effective date: May 15, 2026</p>

      <p style={p}>Fanz ("we," "our," or "us") is a sports reaction app that lets fans follow live scores, predict game outcomes via Gut Check picks, and share short video reactions. This Privacy Policy explains what information we collect, how we use it, and your rights regarding that information.</p>

      <Section title="1. Information We Collect" />
      <p style={p}><strong>Account information:</strong> When you create an account we collect your email address, username, and optional display name and profile photo.</p>
      <p style={p}><strong>Content you create:</strong> Video reactions, captions, comments, likes, follows, and Gut Check predictions you submit are stored and associated with your account.</p>
      <p style={p}><strong>Device and usage data:</strong> We collect basic device information (device type, OS version) and usage data (screens visited, features used) to improve app performance and fix bugs.</p>

      <Section title="2. How We Use Your Information" />
      <ul style={ul}>
        <li style={li}>To provide and operate the Fanz app and its features</li>
        <li style={li}>To display your profile, reactions, and activity to other users</li>
        <li style={li}>To send notifications about followers, likes, and game results</li>
        <li style={li}>To improve performance and fix bugs</li>
        <li style={li}>To enforce our Terms of Service and keep the community safe</li>
      </ul>

      <Section title="3. Information Shared With Others" />
      <p style={p}>Your username, profile photo, public reactions, and Gut Check picks are visible to other users. We do not sell your personal information to third parties.</p>
      <p style={p}>We use the following services to operate the app:</p>
      <ul style={ul}>
        <li style={li}><strong>Supabase</strong> — database and authentication</li>
        <li style={li}><strong>Expo / EAS</strong> — app distribution and updates</li>
        <li style={li}><strong>Apple</strong> — iOS platform services</li>
      </ul>

      <Section title="4. Camera, Microphone & Photos" />
      <p style={p}>The app requests access to your camera, microphone, and photo library solely to let you record and upload reaction videos. We do not access these without your explicit action and permission.</p>

      <Section title="5. Push Notifications" />
      <p style={p}>We may send push notifications for events like new followers, game alerts, and Gut Check results. You can disable notifications at any time in your iOS Settings.</p>

      <Section title="6. Data Retention" />
      <p style={p}>We retain your account data for as long as your account is active. You may request deletion of your account and data at any time by contacting us at the address below.</p>

      <Section title="7. Children's Privacy" />
      <p style={p}>Fanz is not intended for children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.</p>

      <Section title="8. Your Rights" />
      <p style={p}>You may request access to, correction of, or deletion of your personal data at any time. If you are in the EU or California, you have additional rights under GDPR and CCPA respectively. Contact us at the email below to exercise any of these rights.</p>

      <Section title="9. Changes to This Policy" />
      <p style={p}>We may update this Privacy Policy from time to time. We will notify you of significant changes through the app or by email. Continued use of Fanz after changes take effect constitutes acceptance of the updated policy.</p>

      <Section title="10. Contact" />
      <p style={p}>Questions about this policy? Reach us at:</p>
      <p style={{ ...p, fontWeight: 600 }}>kalebegarrison@gmail.com</p>

      <p style={{ color: '#bbb', fontSize: 12, marginTop: 64, paddingTop: 24, borderTop: '1px solid #e5e5e5' }}>
        © {new Date().getFullYear()} Fanz. All rights reserved.
      </p>
    </main>
  )
}

function Section({ title }: { title: string }) {
  return <h3 style={{ fontSize: 17, fontWeight: 700, marginTop: 40, marginBottom: 10, color: '#111' }}>{title}</h3>
}

const p: React.CSSProperties = { fontSize: 15, lineHeight: 1.8, color: '#333', marginBottom: 16 }
const ul: React.CSSProperties = { paddingLeft: 20, marginBottom: 16 }
const li: React.CSSProperties = { fontSize: 15, lineHeight: 1.8, color: '#333', marginBottom: 6 }
