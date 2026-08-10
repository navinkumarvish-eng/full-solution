import React from "react";

const TermsConditions = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: (
        <p>
          By accessing, registering for, or using the NexoraTech CRM platform,
          website, mobile application, or any related services, you agree to be
          bound by these Terms & Conditions. If you do not agree with any part
          of these terms, you should not use the CRM services.
        </p>
      ),
    },

    {
      title: "2. About NexoraTech CRM",
      content: (
        <>
          <p>
            NexoraTech Pvt. Ltd. provides cloud-based business and customer
            relationship management solutions designed to help businesses
            manage their operations digitally.
          </p>

          <p className="mt-3">
            Depending on the subscribed plan, CRM functionality may include:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Lead Management</li>
            <li>Customer Management</li>
            <li>Sales Management</li>
            <li>Follow-up Management</li>
            <li>Site Visit Management</li>
            <li>Booking Management</li>
            <li>Payment Management</li>
            <li>Inventory Management</li>
            <li>Task & Activity Management</li>
            <li>Reports & Analytics</li>
            <li>Team & Employee Management</li>
            <li>Notifications & Reminders</li>
            <li>Dashboard & Business Insights</li>
            <li>Other business automation features</li>
          </ul>
        </>
      ),
    },

    {
      title: "3. CRM Account Registration",
      content: (
        <>
          <p>
            To use certain CRM features, you may be required to create an
            account and provide accurate business and user information.
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>You must provide accurate and updated information.</li>
            <li>
              You are responsible for maintaining the confidentiality of your
              login credentials.
            </li>
            <li>
              You are responsible for all activities performed through your
              account.
            </li>
            <li>
              You must immediately notify NexoraTech if you suspect unauthorized
              access.
            </li>
          </ul>
        </>
      ),
    },

    {
      title: "4. User Responsibilities",
      content: (
        <>
          <p>
            Users are responsible for using the CRM platform legally,
            responsibly, and only for legitimate business purposes.
          </p>

          <p className="mt-3">You must not:</p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Use the CRM for illegal activities.</li>
            <li>Upload malicious files, viruses, or harmful code.</li>
            <li>Attempt to gain unauthorized access to the system.</li>
            <li>Attempt to bypass security or authentication mechanisms.</li>
            <li>Abuse or overload the CRM infrastructure.</li>
            <li>Use another customer's account without authorization.</li>
            <li>Use the platform to distribute fraudulent or harmful content.</li>
          </ul>
        </>
      ),
    },

    {
      title: "5. Customer & Business Data",
      content: (
        <>
          <p>
            Customers may enter business information, leads, customer records,
            property information, sales data, payment information, documents,
            notes, and other data into the CRM.
          </p>

          <p className="mt-3">
            The customer remains responsible for the accuracy, legality, and
            ownership of the data submitted to the CRM.
          </p>

          <p className="mt-3">
            Customers must ensure that they have the necessary rights,
            permissions, and lawful basis to collect and process any personal
            information entered into the platform.
          </p>
        </>
      ),
    },

    {
      title: "6. Data Security",
      content: (
        <p>
          NexoraTech takes reasonable technical and organizational measures to
          protect CRM data against unauthorized access, misuse, loss, or
          alteration. However, no internet-based platform can guarantee
          absolute security, and customers acknowledge that online services
          involve inherent security risks.
        </p>
      ),
    },

    {
      title: "7. Data Backup",
      content: (
        <p>
          Where backup functionality is provided as part of the selected CRM
          plan, backups will be handled according to the applicable service
          configuration. Customers should maintain their own important backups
          where appropriate. NexoraTech shall not be responsible for data loss
          caused by circumstances beyond its reasonable control.
        </p>
      ),
    },

    {
      title: "8. Subscription & Plans",
      content: (
        <>
          <p>
            CRM services may be offered through monthly, yearly, customized, or
            other subscription plans.
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Features and usage limits may differ between subscription plans.
            </li>
            <li>
              NexoraTech may introduce, modify, or discontinue features with
              reasonable notice where applicable.
            </li>
            <li>
              Custom development or additional modules may be charged
              separately.
            </li>
          </ul>
        </>
      ),
    },

    {
      title: "9. Payments & Billing",
      content: (
        <>
          <p>
            Customers agree to pay all applicable subscription, setup,
            customization, development, or service charges according to the
            selected plan or agreed quotation.
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Payments must be made within the agreed payment period.</li>
            <li>
              Taxes, if applicable, may be charged separately as required by
              law.
            </li>
            <li>
              Additional customization or services may incur additional fees.
            </li>
            <li>
              Delayed payments may result in suspension of applicable services.
            </li>
          </ul>
        </>
      ),
    },

    {
      title: "10. Free Trial & Promotional Offers",
      content: (
        <p>
          If NexoraTech provides a free trial, demo, discount, or promotional
          offer, the applicable offer-specific terms will apply. NexoraTech
          reserves the right to modify or discontinue promotional offers at its
          discretion.
        </p>
      ),
    },

    {
      title: "11. Cancellation & Suspension",
      content: (
        <>
          <p>
            Customers may request cancellation according to the terms of their
            selected subscription or service agreement.
          </p>

          <p className="mt-3">
            NexoraTech may suspend or terminate an account if:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Payment obligations remain unpaid.</li>
            <li>The customer violates these Terms & Conditions.</li>
            <li>The account is involved in unlawful or abusive activity.</li>
            <li>There is a serious security risk to the platform or users.</li>
          </ul>
        </>
      ),
    },

    {
      title: "12. Refund Policy",
      content: (
        <p>
          Refunds, if applicable, will be handled according to the customer's
          subscription plan, quotation, invoice, or separate service
          agreement. Setup fees, customization charges, development charges,
          and completed services may be non-refundable unless otherwise agreed
          in writing.
        </p>
      ),
    },

    {
      title: "13. Custom Development",
      content: (
        <>
          <p>
            Custom CRM modules, integrations, APIs, dashboards, reports,
            workflows, mobile applications, websites, or other software
            development work may be governed by a separate quotation,
            specification, agreement, or statement of work.
          </p>

          <p className="mt-3">
            Development timelines may vary depending on project scope,
            customer feedback, third-party dependencies, and technical
            requirements.
          </p>
        </>
      ),
    },

    {
      title: "14. Third-Party Integrations",
      content: (
        <p>
          The CRM may integrate with third-party services such as payment
          gateways, communication platforms, email services, messaging
          platforms, analytics tools, hosting providers, or other external
          systems. NexoraTech is not responsible for outages, policy changes,
          pricing changes, or failures caused by third-party services.
        </p>
      ),
    },

    {
      title: "15. Intellectual Property",
      content: (
        <p>
          The NexoraTech CRM software, interface, design, source code,
          trademarks, logos, documentation, technology, and underlying
          intellectual property are owned by or licensed to NexoraTech Pvt.
          Ltd., unless otherwise agreed in writing.
        </p>
      ),
    },

    {
      title: "16. Customer Content",
      content: (
        <p>
          Customers retain their rights in the business data and content they
          lawfully submit to the CRM. By using the service, the customer grants
          NexoraTech the limited rights necessary to host, process, transmit,
          store, and display such content solely for providing and improving
          the contracted services.
        </p>
      ),
    },

    {
      title: "17. Service Availability",
      content: (
        <p>
          NexoraTech aims to provide reliable and continuous CRM availability.
          However, temporary interruptions may occur due to maintenance,
          upgrades, network failures, hosting issues, security incidents,
          third-party services, or circumstances beyond reasonable control.
        </p>
      ),
    },

    {
      title: "18. Support & Maintenance",
      content: (
        <p>
          Technical support and maintenance are provided according to the
          customer's subscribed plan or service agreement. Response times,
          support channels, maintenance scope, and availability may differ
          between plans.
        </p>
      ),
    },

    {
      title: "19. Prohibited Activities",
      content: (
        <>
          <p>Users must not use the CRM to:</p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Commit or facilitate illegal activities.</li>
            <li>Distribute malware or harmful software.</li>
            <li>Conduct unauthorized data collection.</li>
            <li>Attempt system penetration without authorization.</li>
            <li>Interfere with service availability.</li>
            <li>Infringe intellectual property or privacy rights.</li>
            <li>Conduct fraudulent activities.</li>
          </ul>
        </>
      ),
    },

    {
      title: "20. Disclaimer",
      content: (
        <p>
          The CRM is provided as a business management and productivity tool.
          NexoraTech does not guarantee that the software will eliminate all
          business risks, increase sales, generate leads, or achieve a
          particular business result. Results depend on the customer's
          processes, data, team, implementation, and business environment.
        </p>
      ),
    },

    {
      title: "21. Limitation of Liability",
      content: (
        <p>
          To the maximum extent permitted by applicable law, NexoraTech shall
          not be liable for indirect, incidental, special, consequential, or
          business losses arising from the use or inability to use the CRM,
          including loss of profits, business opportunities, or data, except
          where such limitation is prohibited by law.
        </p>
      ),
    },

    {
      title: "22. Force Majeure",
      content: (
        <p>
          NexoraTech shall not be responsible for failure or delay caused by
          events beyond its reasonable control, including natural disasters,
          internet or infrastructure failures, government actions, cyber
          incidents, power failures, war, strikes, or other unforeseen events.
        </p>
      ),
    },

    {
      title: "23. Privacy",
      content: (
        <p>
          The use of personal information through the CRM is also subject to
          NexoraTech's Privacy Policy. Customers are responsible for ensuring
          that their use of customer and employee information complies with
          applicable privacy and data-protection requirements.
        </p>
      ),
    },

    {
      title: "24. Changes to These Terms",
      content: (
        <p>
          NexoraTech may update these Terms & Conditions from time to time to
          reflect changes in services, technology, legal requirements, or
          business practices. Updated terms may be published on the website or
          communicated through appropriate channels.
        </p>
      ),
    },

    {
      title: "25. Governing Law",
      content: (
        <p>
          These Terms & Conditions shall be governed by the applicable laws of
          India. Any dispute arising from the use of the services shall be
          subject to the jurisdiction of the appropriate courts in India,
          subject to any applicable written agreement between the parties.
        </p>
      ),
    },

    {
      title: "26. Contact NexoraTech",
      content: (
        <>
          <p>
            If you have questions regarding these Terms & Conditions, CRM
            services, subscriptions, billing, or technical support, please
            contact NexoraTech Pvt. Ltd.
          </p>

          <div className="mt-5 rounded-xl bg-slate-50 p-5">
            <p>
              <strong>NexoraTech Pvt. Ltd.</strong>
            </p>

            <p className="mt-2">
              📞 +91 9076646401
            </p>

            <p className="mt-1">
              ✉ info@nexoratechpvtltd.com
            </p>

            <p className="mt-1">
              🌐 nexoratechpvtltd.com
            </p>

            <p className="mt-1">
              📍 Varanasi, Uttar Pradesh, India
            </p>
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
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Please read these terms carefully before accessing or using
              NexoraTech CRM and related software services.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-lg bg-white/10 px-4 py-2">
                Business CRM
              </span>

              <span className="rounded-lg bg-white/10 px-4 py-2">
                Secure Platform
              </span>

              <span className="rounded-lg bg-white/10 px-4 py-2">
                Business Management
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-10 border-b border-slate-200 pb-8">
            <p className="text-sm font-medium text-blue-600">
              NEXORATECH PVT. LTD.
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              CRM Terms of Service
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

          <p className="mt-4 text-sm text-slate-500">
            © {new Date().getFullYear()} NexoraTech Pvt. Ltd. All Rights
            Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default TermsConditions;