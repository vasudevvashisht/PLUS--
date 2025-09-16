import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real app, you would handle form submission here (e.g., send to an API)
        alert('Thank you for your message. We will get back to you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const textColor = 'text-black/80';
    const linkColor = 'hover:underline';
    const inputClass = 'w-full px-4 py-3 border focus:outline-none focus:ring-2 bg-white border-neutral-300 text-black placeholder-black/60 focus:ring-black';
    const buttonClass = 'w-full border uppercase tracking-widest py-3 px-6 transition-colors duration-300 border-black bg-black text-white hover:bg-white hover:text-black';


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Contact</h1>
        <p className={`mt-4 ${textColor} max-w-2xl mx-auto`}>
          Get in touch for inquiries, acquisitions, or collaborations.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Visit Us</h3>
                <p className={`${textColor} mt-2`}>1234 Gallery Row<br/>New York, NY 10001<br/>By Appointment Only</p>
            </div>
            <div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Inquiries</h3>
                <p className={`${textColor} mt-2`}>
                    <a href="mailto:info@plusart.co" className={linkColor}>info@plusart.co</a><br/>
                    <a href="mailto:sales@plusart.co" className={linkColor}>sales@plusart.co</a> (Sales)
                </p>
            </div>
            <div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Press</h3>
                <p className={`${textColor} mt-2`}>
                    <a href="mailto:press@plusart.co" className={linkColor}>press@plusart.co</a>
                </p>
            </div>
        </div>

        {/* Contact Form */}
        <div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="sr-only">Name</label>
                    <input type="text" name="name" id="name" required placeholder="Your Name" value={formData.name} onChange={handleChange} className={inputClass} />
                </div>
                 <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input type="email" name="email" id="email" required placeholder="Your Email" value={formData.email} onChange={handleChange} className={inputClass} />
                </div>
                 <div>
                    <label htmlFor="subject" className="sr-only">Subject</label>
                    <input type="text" name="subject" id="subject" required placeholder="Subject" value={formData.subject} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label htmlFor="message" className="sr-only">Message</label>
                    <textarea name="message" id="message" required rows={6} placeholder="Your Message" value={formData.message} onChange={handleChange} className={inputClass}></textarea>
                </div>
                <div>
                    <button type="submit" className={buttonClass}>
                        Send Message
                    </button>
                </div>
            </form>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;