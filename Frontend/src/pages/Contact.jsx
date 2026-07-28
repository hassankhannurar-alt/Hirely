import React, { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const [ref, visible] = useInView();
  const transforms = {
    up: "translateY(40px)",
    down: "translateY(-40px)",
    left: "translateX(-40px)",
    right: "translateX(40px)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0)" : transforms[direction],
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const Contact = () => {
  const phone = "923321127951";
  const email = "itzhassankhan335@gmail.com";
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const cards = [
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.657 16.657L13.414 20.9a2 2 0 0 1-2.828 0L6.343 16.657a8 8 0 1 1 11.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"
          />
        </svg>
      ),
      bg: "bg-[#0b1628]",
      title: "Location",
      content: (
        <p className="text-sm text-gray-500 leading-relaxed">
          Bannu, KPK, Pakistan
          <br />
          Govt. PG College Bannu
        </p>
      ),
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498A1 1 0 0 1 21 18.72V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"
          />
        </svg>
      ),
      bg: "bg-[#0b1628]",
      title: "Phone",
      content: (
        <a
          href={`tel:+${phone}`}
          className="text-sm text-gray-500 hover:text-slate-800 transition-colors"
        >
          +92 332 1127951
        </a>
      ),
    },
    {
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"
          />
        </svg>
      ),
      bg: "bg-[#0b1628]",
      title: "Email",
      content: (
        <a
          href={`mailto:${email}`}
          className="text-sm text-gray-500 hover:text-slate-800 transition-colors break-all"
        >
          {email}
        </a>
      ),
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      ),
      bg: "bg-green-600",
      title: "WhatsApp",
      content: (
        <a
          href={`https://wa.me/${phone}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-gray-500 hover:text-green-600 transition-colors"
        >
          Chat with us
        </a>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-serif overflow-x-hidden">
      {/* Animated Hero */}
      <section className="relative bg-[#0b1628] text-white py-24 px-6 text-center overflow-hidden">
        {/* Glowing orbs */}
        <div className="absolute top-[-60px] left-[-60px] w-72 h-72 bg-blue-700 opacity-20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-[-60px] right-[-60px] w-72 h-72 bg-indigo-600 opacity-20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div style={{ animation: "fadeSlideDown 0.8s ease forwards" }}>
          <span className="inline-block bg-slate-700 text-slate-300 text-xs font-sans px-3 py-1 rounded-full mb-4 tracking-widest uppercase">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Have a question about Hirely, need support, or want to collaborate?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card, i) => (
          <FadeIn key={i} delay={i * 0.1} direction="up">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 flex flex-col gap-3 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
              <div className={`${card.bg} text-white rounded-xl p-3 w-fit`}>
                {card.icon}
              </div>
              <h3 className="font-semibold text-gray-900">{card.title}</h3>
              {card.content}
            </div>
          </FadeIn>
        ))}
      </section>

      {/* Form + Project Info */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Project Info */}
        <FadeIn direction="left" className="lg:col-span-2 flex flex-col gap-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              About This Project
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Hirely is a MERN stack-based service hiring platform developed as
              a Final Year Project at Govt. Post Graduate College Bannu, Session
              2022–2026.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                label: "Developed By",
                value: (
                  <>
                    <p className="text-gray-800 font-semibold">
                      Muhammad Hassan Khan
                    </p>
                    <p className="text-gray-800 font-semibold">
                      Karim Ullah Khan
                    </p>
                  </>
                ),
              },
              {
                label: "Supervisor",
                value: (
                  <p className="text-gray-800 font-semibold">
                    Prof. Naqeeb Ullah Khan
                  </p>
                ),
              },
              {
                label: "Institution",
                value: (
                  <>
                    <p className="text-gray-800 font-semibold">
                      Govt. Post Graduate College Bannu
                    </p>
                    <p className="text-sm text-gray-500">Session 2022–2026</p>
                  </>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300"
              >
                <p className="text-xs text-slate-400 uppercase tracking-widest font-sans mb-1">
                  {item.label}
                </p>
                {item.value}
              </div>
            ))}
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-sans mb-2">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "MongoDB",
                  "Express.js",
                  "React.js",
                  "Node.js",
                  "Tailwind CSS",
                  "JWT",
                ].map((t) => (
                  <span
                    key={t}
                    className="bg-slate-100 hover:bg-slate-800 hover:text-white text-slate-700 text-xs px-2.5 py-1 rounded-full font-sans transition-all duration-200 cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Message Form */}
        <FadeIn direction="right" delay={0.1} className="lg:col-span-3">
          <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100">
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center"
                style={{ animation: "popIn 0.5s ease forwards" }}
              >
                <div className="bg-green-100 text-green-600 rounded-full p-5">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Message Sent!
                </h2>
                <p className="text-gray-500 max-w-sm">
                  Thanks for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 bg-[#0b1628] hover:bg-slate-700 text-white px-6 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  Send a Message
                </h2>
                <p className="text-sm text-gray-400 mb-6 font-sans">
                  Fill out the form below and we'll respond promptly.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      {
                        name: "name",
                        label: "Full Name",
                        type: "text",
                        placeholder: "Muhammad Hassan",
                      },
                      {
                        name: "email",
                        label: "Email Address",
                        type: "email",
                        placeholder: "you@example.com",
                      },
                    ].map((f) => (
                      <div key={f.name} className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">
                          {f.label}
                        </label>
                        <input
                          type={f.type}
                          name={f.name}
                          required
                          value={form[f.name]}
                          onChange={handleChange}
                          onFocus={() => setFocused(f.name)}
                          onBlur={() => setFocused("")}
                          placeholder={f.placeholder}
                          className={`border rounded-lg px-4 py-2.5 text-sm font-sans focus:outline-none transition-all duration-300 ${focused === f.name ? "border-slate-800 ring-2 ring-slate-800 shadow-md" : "border-gray-200"}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      onFocus={() => setFocused("subject")}
                      onBlur={() => setFocused("")}
                      placeholder="How can we help you?"
                      className={`border rounded-lg px-4 py-2.5 text-sm font-sans focus:outline-none transition-all duration-300 ${focused === "subject" ? "border-slate-800 ring-2 ring-slate-800 shadow-md" : "border-gray-200"}`}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused("")}
                      placeholder="Write your message here..."
                      className={`border rounded-lg px-4 py-2.5 text-sm font-sans focus:outline-none transition-all duration-300 resize-none ${focused === "message" ? "border-slate-800 ring-2 ring-slate-800 shadow-md" : "border-gray-200"}`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0b1628] hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 tracking-wide"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </FadeIn>
      </section>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.8); }
          70%  { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Contact;
