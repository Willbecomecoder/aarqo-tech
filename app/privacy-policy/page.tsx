import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const title = "Privacy Policy | AarqoTech";
  const description =
    "What AarqoTech collects through its contact form and analytics, how cookies and ads work, and why files you use in our free tools stay on your device.";
  return {
    title,
    description,
    alternates: { canonical: "/privacy-policy" },
    openGraph: { title, description, url: "/privacy-policy", siteName: "AarqoTech", type: "website" },
  };
}

export default function PrivacyPolicy() {
  return (
    <main className="container">
      <h1>Privacy Policy</h1>
      <p>Last updated: 1 January 2027</p>

      <p>
        This policy explains what information AarqoTech collects on this
        website, why we collect it, and the choices you have.
      </p>

      <h2>Information We Collect</h2>
      <p>
        Contact form: your name, email address, project details and the
        service you need, plus your company and budget if you give them.
        If you sign up for AI tool updates, we receive your email address.
      </p>
      <p>
        Messages: if you contact us by email or WhatsApp, we receive your
        contact details and whatever you send us.
      </p>
      <p>
        Google Analytics: if you accept analytics cookies, we receive usage
        information such as pages visited, approximate location, device and
        browser type, and how you reached the site.
      </p>
      <p>
        Technical data: our servers process your IP address to deliver the
        site and to limit repeated contact form submissions.
      </p>

      <h2>How We Use Information</h2>
      <p>
        To reply to enquiries, provide our services, send the updates you
        asked for, prevent spam and abuse, and understand and improve the
        website. We do not sell your contact form details.
      </p>

      <h2>Files You Use in Our Free Tools</h2>
      <p>
        Our image, PDF, text and other free tools work inside your browser.
        The files and text you put into them are processed on your own
        device. They are not uploaded to us, and we cannot see them.
      </p>

      <h2>Cookies</h2>
      <p>
        Google Analytics loads, and sets its cookies, only after you press
        Accept in the cookie banner. If you decline, it does not load. We
        save your choice in your browser&apos;s local storage so we do not
        have to ask again. To change your choice, clear this site&apos;s
        cookies and site data in your browser and the banner will reappear.
      </p>

      <h2>Advertising and Affiliate Links</h2>
      <p>
        We may show ads through Google AdSense. When ads are enabled,
        third-party vendors, including Google, use cookies to serve ads
        based on your previous visits to this and other websites. You can
        turn off personalised advertising from Google in{" "}
        <a href="https://adssettings.google.com">Google Ads Settings</a>, or
        from other participating vendors at{" "}
        <a href="https://www.aboutads.info">aboutads.info</a>.
      </p>
      <p>
        Some links to other products may be affiliate links. When they are
        enabled, we may earn a commission if you buy, at no extra cost to
        you, and the partner site may use cookies to record that you came
        from us.
      </p>

      <h2>Third Parties</h2>
      <p>
        Google provides analytics, advertising when enabled, and the Gmail
        inbox that receives enquiries. See{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how Google uses information from sites that use its services
        </a>
        .
      </p>
      <p>Resend delivers contact form and signup messages to our inbox.</p>
      <p>
        Supabase stores client reviews and handles sign-in for them. If you
        submit a review, this includes your name, email address, profile
        picture, rating and review text. Your email address is not shown
        publicly.
      </p>
      <p>
        These companies, and the provider that hosts this website, may
        process information in countries other than yours. Websites we link
        to have their own privacy policies.
      </p>

      <h2>How Long We Keep Information</h2>
      <p>
        We keep enquiries and project messages for as long as we need them
        to reply, deliver the work and meet legal or accounting duties. We
        keep signup emails until you ask us to stop, and reviews until they
        are deleted. Google Analytics data is kept for the retention period
        set in our Analytics account.
      </p>

      <h2>Your Rights</h2>
      <p>
        You can ask us for a copy of your personal information, or ask us to
        correct it, delete it or stop using it. You can withdraw consent at
        any time. Depending on where you live, you may have further rights,
        including the right to complain to your data protection authority.
        To make a request, email us at the address below.
      </p>

      <h2>Children</h2>
      <p>
        Our website and services are not directed at children under 13, and
        we do not knowingly collect their personal information. If you
        believe a child has sent us information, contact us and we will
        delete it.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this policy. The date at the top shows when it last
        changed.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:aarqotech@gmail.com">aarqotech@gmail.com</a>
      </p>
    </main>
  );
}
