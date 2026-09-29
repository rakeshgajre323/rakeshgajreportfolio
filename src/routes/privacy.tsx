import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

const URL = "https://rakeshgajreportfolio.live/privacy";
const DESC = "How Rakesh Gajre's portfolio collects, uses and protects visitor information, analytics data and contact form submissions.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Rakesh Gajre" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Privacy Policy — Rakesh Gajre" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="September 29, 2026">
      <section>
        <h2>Who I am</h2>
        <p>This website is the personal portfolio of Rakesh Gajre, a UI/UX designer. For any privacy question, email rakeshgajre.work@gmail.com.</p>
      </section>
      <section>
        <h2>What I collect</h2>
        <ul>
          <li><strong>Contact form:</strong> your name, email, company and project details, only when you send them.</li>
          <li><strong>Anonymous analytics (only if you click "Allow"):</strong> pages visited, time on page, device type, browser, approximate location (country/city) and how you found the site.</li>
        </ul>
        <p>I do not sell your data or use it for advertising.</p>
      </section>
      <section>
        <h2>Cookies and local storage</h2>
        <p>Your consent choice and an anonymous visitor ID are stored in your browser. You can clear them anytime from your browser settings. If you decline, no analytics are recorded.</p>
      </section>
      <section>
        <h2>Third-party services</h2>
        <ul>
          <li>FormSubmit — delivers contact form messages to my inbox.</li>
          <li>Secure cloud hosting and database for analytics.</li>
          <li>An IP location lookup to estimate country/city (the IP itself is not stored).</li>
        </ul>
      </section>
      <section>
        <h2>How long data is kept</h2>
        <p>Analytics are kept up to 24 months. Emails are kept as long as needed to respond to you.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>You can ask to see, correct or delete your information by emailing rakeshgajre.work@gmail.com.</p>
      </section>
    </LegalPage>
  );
}
