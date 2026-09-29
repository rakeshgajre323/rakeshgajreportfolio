import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

const URL = "https://rakeshgajreportfolio.live/terms";
const DESC = "Terms and conditions for using Rakesh Gajre's design portfolio website, its content and contact services.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Rakesh Gajre" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Terms & Conditions — Rakesh Gajre" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="September 29, 2026">
      <section>
        <h2>Using this site</h2>
        <p>By visiting this website you agree to these terms. If you don't agree, please don't use the site.</p>
      </section>
      <section>
        <h2>Ownership of work</h2>
        <p>All designs, case studies, images, text and branding shown here belong to Rakesh Gajre or the respective clients. You may not copy, resell or present them as your own without written permission.</p>
      </section>
      <section>
        <h2>Contact form</h2>
        <p>Please only send genuine enquiries. Spam, abusive messages or automated submissions may be blocked.</p>
      </section>
      <section>
        <h2>No guarantees</h2>
        <p>The content is provided "as is" for information. Sending an enquiry does not create a contract; any project work is agreed separately in writing.</p>
      </section>
      <section>
        <h2>External links</h2>
        <p>Links to other websites are provided for convenience. I'm not responsible for their content or privacy practices.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>These terms may be updated from time to time. The date at the top shows the latest version.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Questions? Email rakeshgajre.work@gmail.com.</p>
      </section>
    </LegalPage>
  );
}
