import React from 'react';
import { Link } from 'react-router-dom';

const TermsAndConditions = () => {
  const companyName = "ShoeStore"; // Consider moving this to a config file

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-gray-800">
      
        <div className="container text-center mt-5 mb-1 pt-3">
        <h1 className="fw-bold mb-1">Terms & Conditions</h1>
      </div>
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">1. Conditions of Use</h2>
        <p className="leading-relaxed">
          Welcome to <strong>{companyName}</strong>! By accessing or using this website, 
          you agree to be bound by these terms. If you do not agree to all of these terms, 
          do not use this site.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">2. Privacy</h2>
        <p className="leading-relaxed">
          Your privacy is important to us. Please review our 
          <Link to="/privacy-policy" className="text-blue-600 hover:underline mx-1">
            Privacy Policy
          </Link> 
          which explains how we collect and use your information.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">3. Intellectual Property</h2>
        <p className="leading-relaxed">
          All content included on this site, such as text, graphics, logos, and images, 
          is the property of {companyName} and protected by international copyright laws.
        </p>
      </section>

      <section className="mb-6 border-t pt-6">
        <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
        <p className="leading-relaxed">
          If you have questions regarding these terms, please contact us at 
          <a href="mailto:support@example.com" className="text-blue-600 hover:underline ml-1">
            support@example.com
          </a>.
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
