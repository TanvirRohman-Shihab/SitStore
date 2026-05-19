import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Contact = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-[#f8f7f5] py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Contact Us</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          We would love to hear from you. Whether you have a question about products, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information & Map */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h2>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8f7f5] flex items-center justify-center shrink-0 text-gray-600">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Studio</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    123 Design Street, Creative District<br />
                    New York, NY 10001, USA
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8f7f5] flex items-center justify-center shrink-0 text-gray-600">
                  <FiPhone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    +1 (555) 123-4567<br />
                    Mon - Fri: 9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#f8f7f5] flex items-center justify-center shrink-0 text-gray-600">
                  <FiMail size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email Address</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    hello@miniture.com<br />
                    support@miniture.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500">
                <FiMapPin size={32} className="mb-2 opacity-50" />
                <span className="text-sm font-medium">Interactive Map Placeholder</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#f8f7f5] p-8 md:p-12 rounded-3xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h2>
            <p className="text-gray-500 text-sm mb-8">Fill out the form below and we will get back to you as soon as possible.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input type="text" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" placeholder="How can we help?" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none" placeholder="Write your message here..."></textarea>
              </div>

              <button type="button" className="w-full bg-gray-900 hover:bg-black text-white font-semibold py-4 rounded-xl transition-colors shadow-md">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
