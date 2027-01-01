import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "Terms & Conditions | AarqoTech";
  const description =
    "The terms for working with AarqoTech: project requirements, payments, revisions, delivery timelines, ownership, refunds and liability.";
  return {
    title,
    description,
    alternates: { canonical: "/terms" },
    openGraph: { title, description, url: "/terms", siteName: "AarqoTech", type: "website" },
  };
}

export default function TermsPage() {
return ( <main className="container"> <h1>Terms & Conditions</h1>

  <p>
    By using AarqoTech&apos;s website and services, you agree to the
    following terms and conditions.
  </p>

  <h2>Services</h2>
  <p>
    AarqoTech provides website development, AI chatbot development,
    AI automation solutions, workflow integrations, UGC ad creation,
    and related digital services.
  </p>

  <h2>Project Requirements</h2>
  <p>
    Clients are responsible for providing all required content,
    branding assets, account access, and project information
    necessary for successful delivery.
  </p>

  <h2>Payments</h2>
  <p>
    Payment terms are agreed upon before project commencement.
    Deposits may be required before work begins.
  </p>

  <h2>Revisions</h2>
  <p>
    Revisions are limited to the agreed project scope. Additional
    requests beyond the original scope may require additional fees.
  </p>

  <h2>Delivery Timeline</h2>
  <p>
    Delivery timelines are estimates and may vary depending on
    project complexity and client response times.
  </p>

  <h2>Third-Party Services</h2>
  <p>
    Projects may utilize third-party platforms such as hosting
    providers, AI APIs, automation tools, social media platforms,
    analytics tools, and cloud services. AarqoTech is not
    responsible for outages, pricing changes, or issues caused by
    third-party providers.
  </p>

  <h2>Intellectual Property</h2>
  <p>
    Upon full payment, ownership of the final deliverables is
    transferred to the client unless otherwise agreed in writing.
  </p>

  <h2>Portfolio Rights</h2>
  <p>
    AarqoTech reserves the right to showcase completed projects,
    websites, automations, and creative work in its portfolio unless
    otherwise agreed.
  </p>

  <h2>Refund Policy</h2>
  <p>
    Due to the custom nature of digital services, completed work is
    generally non-refundable.
  </p>

  <h2>Limitation of Liability</h2>
  <p>
    AarqoTech shall not be liable for any indirect, incidental, or
    consequential damages resulting from the use of its services.
  </p>

  <h2>Contact</h2>
  <p>
    For any questions regarding these Terms & Conditions, please
    contact AarqoTech.
  </p>
</main>


);
}
