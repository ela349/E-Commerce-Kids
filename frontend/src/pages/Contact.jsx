import React from "react";

const Contact = () => {
  return (
    <div className="pt-10">

      {/* ================= HEADER ================= */}

      <div className="text-center mb-12">

        <h1 className="text-3xl font-medium tracking-wide">
          CONTACT US
        </h1>

        <p className="text-sm text-gray-500 mt-3">
          We'd love to hear from you. Get in touch with us.
        </p>

      </div>


      {/* ================= CONTACT SECTION ================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">


        {/* ================= LEFT ================= */}

        <div className="flex flex-col justify-center">

          <p className="text-sm tracking-widest text-gray-500 mb-4">
            GET IN TOUCH
          </p>

          <h2 className="text-2xl font-medium mb-6">
            We'd Love to Hear From You
          </h2>

          <p className="text-sm text-gray-600 leading-7 max-w-md mb-8">
            Whether you have a question about our products, your order,
            or anything else, our team is here to help. Feel free to
            reach out and we'll get back to you as soon as possible.
          </p>


          {/* EMAIL */}

          <div className="mb-6">

            <p className="text-sm font-medium mb-1">
              Email
            </p>

            <p className="text-sm text-gray-500">
              support@example.com
            </p>

          </div>


          {/* PHONE */}

          <div className="mb-6">

            <p className="text-sm font-medium mb-1">
              Phone
            </p>

            <p className="text-sm text-gray-500">
              +92 300 1234567
            </p>

          </div>


          {/* ADDRESS */}

          <div>

            <p className="text-sm font-medium mb-1">
              Address
            </p>

            <p className="text-sm text-gray-500 leading-6">
              Islamabad, Pakistan
            </p>

          </div>

        </div>



        {/* ================= RIGHT FORM ================= */}

        <div className="border border-gray-200 p-8">

          <h2 className="text-xl font-medium mb-6">
            Send Us a Message
          </h2>


          <form className="space-y-5">


            {/* NAME */}

            <div>

              <label className="block text-sm mb-2">
                Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                placeholder="Your name"
                required
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition"
              />

            </div>


            {/* EMAIL */}

            <div>

              <label className="block text-sm mb-2">
                Email <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                placeholder="Your email"
                required
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition"
              />

            </div>


            {/* PHONE */}

            <div>

              <label className="block text-sm mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Your phone number"
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition"
              />

            </div>


            {/* MESSAGE */}

            <div>

              <label className="block text-sm mb-2">
                Message <span className="text-red-500">*</span>
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition resize-none"
              />

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="w-full bg-black text-white py-3 text-sm tracking-widest hover:bg-gray-800 transition"
            >
              SEND MESSAGE
            </button>

          </form>

        </div>

      </div>



      {/* ================= BOTTOM INFO ================= */}

      <div className="border-t border-gray-200 pt-12 pb-16">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">


          {/* SUPPORT */}

          <div>

            <h3 className="font-medium mb-2">
              Customer Support
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              Our support team is always ready to assist you
              with your questions.
            </p>

          </div>


          {/* RESPONSE */}

          <div>

            <h3 className="font-medium mb-2">
              Quick Response
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              We aim to respond to all enquiries within
              24 hours.
            </p>

          </div>


          {/* ORDERS */}

          <div>

            <h3 className="font-medium mb-2">
              Order Assistance
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              Need help with an order? Contact us and
              we'll be happy to help.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;