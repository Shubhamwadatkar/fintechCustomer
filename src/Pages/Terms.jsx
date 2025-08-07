import React from "react";

const Terms = () => (
  <div className="w-full min-h-screen bg-black py-10 px-4">
    <div className="max-w-4xl mx-auto bg-[#111] shadow-2xl rounded-2xl p-8 md:p-12 border border-yellow-500">
      <h1 className="text-4xl font-bold text-center text-yellow-400 mb-6">
        Terms & Conditions
      </h1>
      <div className="text-gray-300 text-lg leading-relaxed mb-8">
        <p>
          The following terms and conditions (“T&amp;C’s”) constitute a binding
          agreement between you (“Customer”) and{" "}
          <strong className="text-yellow-300">
            NK TAX CONSULTANCY SERVICES
          </strong>{" "}
          (“NK”). By using NK’s services, you agree to be bound by these
          T&amp;C’s.
        </p>
      </div>

      <div className="space-y-10 text-gray-300">
        {[
          {
            title: "Working Procedure",
            content: `NK becomes the Business Correspondent of Banks/FIs and onboards users for mobile, DTH, BBPS services, credit card or utility bill payments.`,
          },
          {
            title: "KYC Compliance",
            content: `NK collects, verifies and securely maintains your identification details per RBI KYC policy before availing services.`,
          },
          {
            title: "Registration Data",
            content: `If any information you provide is false, incomplete or suspicious, NK reserves the right to cancel the transaction.`,
          },
          {
            title: "Disclaimer of Warranties",
            content: `NK is not responsible for service failures arising from banks or FIs. NK handles customer service related to transactions made via its platform.`,
          },
          {
            title: "Indemnity",
            content: `You agree to indemnify NK and its affiliates for any claims, damages or legal fees arising from your use or misuse or breach of T&amp;C’s.`,
          },
          {
            title: "Limitation of Liability",
            content: `NK’s liability is limited to the amount of the individual transaction attempted.`,
          },
          {
            title: "Force Majeure",
            content: `NK is not liable for delays or failures due to events beyond its control including pandemics, strikes, or third-party disruptions.`,
          },
          {
            title: "Governing Law & Jurisdiction",
            content: `These T&amp;C’s are governed by Indian law. Disputes are subject to courts in Nampally, Hyderabad, India.`,
          },
          {
            title: "Entire Agreement",
            content: `These T&amp;C’s, including referenced policies, constitute the full agreement between you and NK.`,
          },
          {
            title: "Customer Support",
            content: `You may raise complaints at contact@bandarupay.com or +91 7997991899. NK acknowledges within 24 hours and resolves within 7 days.`,
          },
        ].map(({ title, content }) => (
          <section key={title}>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              {title}
            </h2>
            <p>{content}</p>
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm text-yellow-500 text-center italic">
        Last updated: August 2025
      </p>
    </div>
  </div>
);

export default Terms;
