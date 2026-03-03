import { useState } from 'react';
import { faqItems } from '../data';

function FAQPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-gray-600">
          Find answers to common questions about our courses, pricing, and learning experience.
        </p>
      </div>

      <div className="space-y-4">
        {faqItems.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden"
          >
            <button
              onClick={() => toggleExpand(item.id)}
              className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition"
            >
              <h3 className="text-lg font-semibold text-secondary">{item.question}</h3>
              <span
                className={`text-2xl text-blue-600 transform transition-transform ${
                  expandedId === item.id ? 'rotate-45' : ''
                }`}
              >
                +
              </span>
            </button>

            {expandedId === item.id && (
              <div className="px-6 pb-6 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-700 leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {faqItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">
            No FAQ items available at the moment.
          </p>
        </div>
      )}

      <div className="bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-secondary mb-4">Didn't find your answer?</h2>
        <p className="text-gray-700 mb-6">
          Feel free to reach out to our support team. We're here to help!
        </p>
        <a
          href="mailto:hello@learninghub.com"
          className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}

export default FAQPage;
