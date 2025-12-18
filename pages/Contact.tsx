import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import FadeInSection from '../components/FadeInSection';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Wedding',
    date: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your inquiry has been sent. We will respond within 24 hours.');
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto">
          
          {/* Info Side */}
          <FadeInSection>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8">Get in Touch</h1>
            <p className="text-xl text-gray-300 font-light mb-12 max-w-md leading-relaxed">
              We'd love to hear about your story. Fill out the form or reach out directly to start the conversation.
            </p>

            <div className="space-y-8 mb-12">
               <div className="flex items-center gap-6 group">
                 <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center text-brand-gold group-hover:border-brand-gold transition-colors">
                   <MapPin size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-1">Visit Us</h4>
                   <p className="text-gray-400">123 Studio Avenue, New York, NY</p>
                 </div>
               </div>
               <div className="flex items-center gap-6 group">
                 <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center text-brand-gold group-hover:border-brand-gold transition-colors">
                   <Phone size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-1">Call Us</h4>
                   <p className="text-gray-400">+1 (555) 123-4567</p>
                 </div>
               </div>
               <div className="flex items-center gap-6 group">
                 <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center text-brand-gold group-hover:border-brand-gold transition-colors">
                   <Mail size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-1">Email Us</h4>
                   <p className="text-gray-400">hello@luminalens.com</p>
                 </div>
               </div>
            </div>

            <a 
               href="https://wa.me/15551234567" 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center gap-3 text-white border border-white/20 px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-brand-dark transition-all"
            >
               <MessageCircle size={18} /> Chat via WhatsApp
            </a>
          </FadeInSection>

          {/* Form Side - Minimalist */}
          <FadeInSection delay="200ms" className="bg-neutral-900/30 p-10 border border-neutral-800">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                <div className="group">
                  <input 
                    type="text" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors placeholder-gray-600"
                    placeholder="YOUR NAME"
                  />
                </div>
                <div className="group">
                  <input 
                    type="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors placeholder-gray-600"
                    placeholder="EMAIL ADDRESS"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <input 
                        type="tel" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors placeholder-gray-600"
                        placeholder="PHONE"
                    />
                    <input 
                        type="date" 
                        name="date" 
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors text-gray-400"
                    />
                </div>
                <div>
                   <select 
                      name="type" 
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option className="bg-neutral-900">Wedding Photography</option>
                      <option className="bg-neutral-900">Engagement Session</option>
                      <option className="bg-neutral-900">Fashion Editorial</option>
                      <option className="bg-neutral-900">Product Shoot</option>
                      <option className="bg-neutral-900">Event Coverage</option>
                    </select>
                </div>

                <div className="group">
                  <textarea 
                    name="message" 
                    rows={4} 
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-neutral-700 text-white px-0 py-4 focus:border-brand-gold outline-none transition-colors placeholder-gray-600 resize-none"
                    placeholder="TELL US ABOUT YOUR VISION..."
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-brand-gold text-brand-dark font-bold uppercase tracking-widest py-4 hover:bg-white transition-colors flex justify-center items-center gap-2"
              >
                Send Message <ArrowRight size={18} />
              </button>
            </form>
          </FadeInSection>

        </div>

        {/* Full Width Map */}
        <FadeInSection className="mt-20 w-full h-96 grayscale invert contrast-[0.8] brightness-[0.8] hover:grayscale-0 hover:invert-0 hover:contrast-100 transition-all duration-700 border border-neutral-800">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s" 
             width="100%" 
             height="100%" 
             style={{ border: 0 }} 
             loading="lazy"
           ></iframe>
        </FadeInSection>

      </div>
    </div>
  );
};

export default Contact;