import React from "react";

const Privacy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: (
        <p>
          NexoraTech Pvt. Ltd. ("NexoraTech", "we", "us", or "our") respects
          your privacy and is committed to protecting the information you
          provide while using our CRM platform, website, mobile applications,
          software products, and related services.
        </p>
      ),
    },

    {
      title: "2. Information We Collect",
      content: (
        <>
          <p>
            Depending on how you use NexoraTech CRM, we may collect the
            following categories of information:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Name, business name, designation, and contact details</li>
            <li>Email address and phone number</li>
            <li>Account login and authentication information</li>
            <li>Company and business profile information</li>
            <li>Customer and lead information entered into the CRM</li>
            <li>Property, project, inventory, and sales information</li>
            <li>Follow-up, site visit, booking, and payment records</li>
            <li>Tasks, notes, reminders, and activity information</li>
            <li>Documents and files uploaded by authorized users</li>
            <li>Technical and device information</li>
            <li>IP address and browser information</li>
            <li>Usage and interaction information</li>
          </ul>
        </>
      ),
    },

    {
      title: "3. CRM Business Data",
      content: (
        <>
          <p>
            NexoraTech CRM allows businesses to store and manage their own
            operational data. This may include leads, customers, employees,
            properties, projects, inventory, bookings, payments, documents,
            communications, and other business records.
          </p>

          <p className="mt-4">
            The business customer remains responsible for ensuring that it has
            the necessary rights and permissions to collect and process the
            information entered into the CRM.
          </p>
        </>
      ),
    },

    {
      title: "4. How We Use Information",
      content: (
        <>
          <p>
            We may use collected information for purposes including:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Creating and managing CRM accounts</li>
            <li>Providing CRM functionality and services</li>
            <li>Managing leads, customers, projects, and business workflows</li>
            <li>Providing technical support</li>
            <li>Processing subscriptions and payments</li>
            <li>Sending important service notifications</li>
            <li>Improving software functionality and user experience</li>
            <li>Monitoring system performance and security</li>
            <li>Preventing fraud, abuse, and unauthorized access</li>
            <li>Complying with applicable legal obligations</li>
          </ul>
        </>
      ),
    },

    {
      title: "5. Account & Login Information",
      content: (
        <p>
          When you create a CRM account, we may collect information required
          to authenticate your account and provide access to the platform.
          Users are responsible for maintaining the confidentiality of their
          passwords and login credentials and should immediately notify us if
          they suspect unauthorized access.
        </p>
      ),
    },

    {
      title: "6. Customer & Lead Information",
      content: (
        <>
          <p>
            Businesses may use NexoraTech CRM to manage customer and lead
            information such as names, phone numbers, email addresses,
            requirements, follow-ups, site visits, booking details, and related
            business records.
          </p>

          <p className="mt-4">
            NexoraTech processes such information primarily to provide the CRM
            service to the business customer. The business using the CRM is
            responsible for collecting and using such information lawfully.
          </p>
        </>
      ),
    },

    {
      title: "7. Property & Real Estate Data",
      content: (
        <p>
          Where the CRM is used for real estate or property management,
          customers may store information relating to properties, projects,
          units, inventory, pricing, availability, site visits, bookings,
          payments, and customer requirements. Such information is treated as
          business data and is processed to provide the requested CRM
          functionality.
        </p>
      ),
    },

    {
      title: "8. Payment Information",
      content: (
        <p>
          Where payments are made through integrated payment providers,
          payment information may be processed by the relevant third-party
          payment service provider. NexoraTech may receive transaction
          information necessary to confirm and manage payments but does not
          necessarily store complete payment card details.
        </p>
      ),
    },

    {
      title: "9. Technical Information",
      content: (
        <>
          <p>
            We may automatically collect limited technical information when you
            access our services, including:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Pages or features accessed</li>
            <li>Session and usage information</li>
            <li>Error and diagnostic information</li>
          </ul>
        </>
      ),
    },

    {
      title: "10. Cookies & Similar Technologies",
      content: (
        <p>
          Our website or software may use cookies and similar technologies to
          maintain sessions, remember preferences, improve functionality,
          understand usage patterns, and enhance security. You may control
          certain cookies through your browser settings, although disabling
          cookies may affect some functionality.
        </p>
      ),
    },

    {
      title: "11. How We Protect Your Information",
      content: (
        <p>
          NexoraTech uses reasonable technical and organizational safeguards
          designed to protect information against unauthorized access,
          disclosure, alteration, loss, or misuse. Depending on the service,
          security measures may include access controls, authentication,
          encrypted communication, monitoring, backups, and other appropriate
          safeguards.
        </p>
      ),
    },

    {
      title: "12. Data Access Controls",
      content: (
        <p>
          Access to CRM information may be controlled through user accounts,
          roles, permissions, authentication mechanisms, and administrative
          controls. Businesses are responsible for configuring appropriate
          permissions for their employees, team members, and other authorized
          users.
        </p>
      ),
    },

    {
      title: "13. Sharing of Information",
      content: (
        <>
          <p>
            We do not sell personal information as a commercial product. We may
            share or process information with trusted service providers where
            reasonably necessary to operate our services.
          </p>

          <p className="mt-4">
            Such parties may include:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Cloud hosting and infrastructure providers</li>
            <li>Payment processors</li>
            <li>Email and communication providers</li>
            <li>Analytics and monitoring providers</li>
            <li>Customer support and technology providers</li>
            <li>Other service providers required to operate the platform</li>
          </ul>
        </>
      ),
    },

    {
      title: "14. Third-Party Integrations",
      content: (
        <p>
          NexoraTech CRM may integrate with third-party services such as
          payment gateways, email platforms, messaging services, analytics
          systems, cloud storage, APIs, and other external applications.
          Information shared with such services may be governed by their
          respective privacy policies and terms.
        </p>
      ),
    },

    {
      title: "15. Legal & Regulatory Requirements",
      content: (
        <p>
          We may disclose information where reasonably necessary to comply with
          applicable laws, regulations, legal proceedings, court orders,
          government requests, or to protect the rights, safety, security, and
          property of NexoraTech, our customers, users, or others.
        </p>
      ),
    },

    {
      title: "16. Data Retention",
      content: (
        <p>
          We retain information for as long as reasonably necessary to provide
          the requested services, maintain business records, meet contractual
          obligations, resolve disputes, prevent abuse, maintain security, and
          comply with applicable legal requirements. Retention periods may vary
          depending on the type of information and service.
        </p>
      ),
    },

    {
      title: "17. Account Closure & Data",
      content: (
        <p>
          When an account is cancelled or terminated, data may remain available
          for a limited period according to the applicable subscription,
          contract, backup policy, or legal requirements. Customers should
          export or retain important business information before closing an
          account where the service provides an appropriate export option.
        </p>
      ),
    },

    {
      title: "18. Children's Privacy",
      content: (
        <p>
          NexoraTech services are intended for businesses and professional
          users and are not specifically directed toward children. We do not
          knowingly collect personal information from children for independent
          use of our services.
        </p>
      ),
    },

    {
      title: "19. Your Privacy Responsibilities",
      content: (
        <>
          <p>
            Businesses using NexoraTech CRM are responsible for:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Obtaining appropriate consent where required</li>
            <li>Using customer data lawfully</li>
            <li>Maintaining accurate CRM records</li>
            <li>Managing employee and user permissions</li>
            <li>Protecting account credentials</li>
            <li>Following applicable privacy and data-protection laws</li>
          </ul>
        </>
      ),
    },

    {
      title: "20. Your Rights",
      content: (
        <p>
          Depending on applicable law, individuals may have rights relating to
          their personal information, including rights to request access,
          correction, deletion, restriction, or other applicable privacy
          rights. Requests may be submitted using the contact details provided
          below.
        </p>
      ),
    },

    {
      title: "21. Data Security Incidents",
      content: (
        <p>
          If NexoraTech becomes aware of a security incident affecting
          customer information, we will take reasonable steps to investigate,
          mitigate the issue, and provide notifications where required by
          applicable law or contractual obligations.
        </p>
      ),
    },

    {
      title: "22. International Data Processing",
      content: (
        <p>
          Depending on the infrastructure and third-party services used to
          provide the CRM, information may be processed or stored in locations
          outside the user's immediate location. Where applicable, appropriate
          safeguards will be considered in accordance with applicable law.
        </p>
      ),
    },

    {
      title: "23. Changes to This Privacy Policy",
      content: (
        <p>
          We may update this Privacy Policy periodically to reflect changes in
          our services, technology, legal requirements, or business practices.
          Updated versions may be published on our website with a revised
          effective or updated date.
        </p>
      ),
    },

    {
      title: "24. Contact Us",
      content: (
        <>
          <p>
            If you have questions, requests, or concerns regarding this Privacy
            Policy or the handling of information through NexoraTech services,
            please contact us.
          </p>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-6">
            <p className="text-lg font-bold text-slate-900">
              NexoraTech Pvt. Ltd.
            </p>

            <div className="mt-4 space-y-2 text-slate-700">
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                +91 9076646401
              </p>

              <p>
                <span className="font-semibold">Email:</span>{" "}
                info@nexoratechpvtltd.com
              </p>

              <p>
                <span className="font-semibold">Website:</span>{" "}
                nexoratechpvtltd.com
              </p>

              <p>
                <span className="font-semibold">Location:</span>{" "}
                Varanasi, Uttar Pradesh, India
              </p>
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Hero */}
      <section className="bg-[#071A35] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-4xl">

            <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              NexoraTech CRM
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Your privacy matters to us. Learn how NexoraTech collects,
              uses, protects, and manages information across our CRM and
              digital services.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-lg bg-white/10 px-4 py-2">
                Data Protection
              </span>

              <span className="rounded-lg bg-white/10 px-4 py-2">
                Secure CRM
              </span>

              <span className="rounded-lg bg-white/10 px-4 py-2">
                Privacy First
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-6 py-12 lg:px-8">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">

          <div className="mb-10 border-b border-slate-200 pb-8">

            <p className="text-sm font-semibold text-blue-600">
              NEXORATECH PVT. LTD.
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              CRM Privacy Policy
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Last Updated: August 2026
            </p>

          </div>

          <div className="space-y-10">

            {sections.map((section, index) => (
              <section
                key={index}
                className="border-b border-slate-100 pb-8 last:border-0"
              >

                <h3 className="text-xl font-bold text-slate-900">
                  {section.title}
                </h3>

                <div className="mt-4 text-[15px] leading-7 text-slate-600">
                  {section.content}
                </div>

              </section>
            ))}

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-[#071A35]">

        <div className="mx-auto max-w-7xl px-6 py-8 text-center lg:px-8">

          <p className="font-semibold text-white">
            NEXORATECH PVT. LTD.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Technology That Works For Your Business
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm text-slate-400">
            <span>+91 9076646401</span>
            <span>info@nexoratechpvtltd.com</span>
            <span>nexoratechpvtltd.com</span>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            © {new Date().getFullYear()} NexoraTech Pvt. Ltd. All Rights
            Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Privacy;