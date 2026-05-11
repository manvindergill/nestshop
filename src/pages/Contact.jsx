import { Mail, Phone, MapPin, Clock } from "lucide-react";

function Contact() {
  return (
    <section className="bg-[#f5f5f5] min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-green-600 font-semibold uppercase tracking-widest">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">Get In Touch</h1>

          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-6 leading-8">
            Have questions about products, orders, or support? Our team is
            always ready to help you anytime.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* LEFT INFO */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h2 className="text-3xl font-bold mb-10">Contact Information</h2>

            {/* Email */}
            <div className="flex items-start gap-5 mb-8">
              <div className="bg-green-100 text-green-700 p-4 rounded-2xl">
                <Mail size={28} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Email Address</h3>

                <p className="text-gray-500 mt-2">support@shopnest.com</p>

                <p className="text-gray-500">sales@shopnest.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5 mb-8">
              <div className="bg-blue-100 text-blue-700 p-4 rounded-2xl">
                <Phone size={28} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Phone Number</h3>

                <p className="text-gray-500 mt-2">+91 98765 43210</p>

                <p className="text-gray-500">+91 87654 32109</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-5 mb-8">
              <div className="bg-red-100 text-red-700 p-4 rounded-2xl">
                <MapPin size={28} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Office Address</h3>

                <p className="text-gray-500 mt-2 leading-7">
                  123 Market Street,
                  <br />
                  Jodhpur, Rajasthan,
                  <br />
                  India
                </p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start gap-5">
              <div className="bg-yellow-100 text-yellow-700 p-4 rounded-2xl">
                <Clock size={28} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">Working Hours</h3>

                <p className="text-gray-500 mt-2">Monday - Friday: 9AM - 8PM</p>

                <p className="text-gray-500">Saturday: 10AM - 6PM</p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-white rounded-3xl p-10 shadow-sm">
            <h2 className="text-3xl font-bold mb-10">Send Message</h2>

            <form className="space-y-6">
              {/* Name */}
              <div>
                <label className="block mb-3 font-medium">Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 focus:border-black outline-none px-5 py-4 rounded-2xl"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-3 font-medium">Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-200 focus:border-black outline-none px-5 py-4 rounded-2xl"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block mb-3 font-medium">Subject</label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-200 focus:border-black outline-none px-5 py-4 rounded-2xl"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-3 font-medium">Message</label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full border border-gray-200 focus:border-black outline-none px-5 py-4 rounded-2xl resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-black hover:bg-zinc-800 text-white py-5 rounded-2xl text-lg font-semibold transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

