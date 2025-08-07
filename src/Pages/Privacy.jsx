import React from "react";

const Privacy = () => {
  return (
    <div className="w-full min-h-screen bg-black py-10 px-4">
      <div className="max-w-4xl mx-auto bg-[#111] shadow-2xl rounded-2xl p-8 md:p-12 transition-all duration-300 border border-yellow-500">
        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-6">
          Privacy Policy
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center">
          At{" "}
          <strong className="text-yellow-300">
            NK TAX CONSULTANCY SERVICES
          </strong>{" "}
          (BANDARU SOFTWARE SOLUTIONS PRIVATE LIMITED), we respect and protect
          your privacy when using our website and services.
        </p>

        {/* Sections */}
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Definition of Personal Information
            </h2>
            <p className="text-gray-300">
              Personal data includes any information that identifies or can be
              linked to you—for example, your name, address, email, telephone
              number, credit/debit card details, utility/DTH/electricity
              connection data, and other information voluntarily shared while
              using our services.
            </p>
          </section>

          <hr className="border-t border-yellow-600" />

          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Public Data Exclusions
            </h2>
            <p className="text-gray-300">
              Information you post publicly in forums, chat rooms, social media,
              blogs, etc., is not considered personal or sensitive information
              according to this policy.
            </p>
          </section>

          <hr className="border-t border-yellow-600" />

          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              How We Use Your Information
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>To deliver the services you request</li>
              <li>Troubleshoot issues and resolve disputes</li>
              <li>Process payments</li>
              <li>Send you service updates, promotions, and offers</li>
              <li>Prevent fraud and enforce our terms of use</li>
            </ul>
          </section>

          <hr className="border-t border-yellow-600" />

          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Disclosure of Your Information
            </h2>
            <p className="text-gray-300 mb-2">
              We share your personal data only when it is required to:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Provide requested services</li>
              <li>Complete lawful transactions</li>
              <li>Comply with legal obligations or enforce agreements</li>
            </ul>
            <p className="text-gray-300 mt-2">
              No personal data is disclosed beyond these purposes.
            </p>
          </section>

          <hr className="border-t border-yellow-600" />

          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Security Practices
            </h2>
            <p className="text-gray-300">
              We follow reasonable security measures, including restricting data
              access to authorized personnel and providing training to staff for
              safe handling of your data.
            </p>
          </section>

          <hr className="border-t border-yellow-600" />

          <section>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Policy Updates
            </h2>
            <p className="text-gray-300">
              NK TAX CONSULTANCY SERVICES reserves the right to change this
              privacy policy. Any updates will be published on our website.
            </p>
          </section>
        </div>

        <p className="mt-10 text-sm text-yellow-500 text-center italic">
          Last updated: August 2025
        </p>
      </div>
    </div>
  );
};

export default Privacy;
