import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, MessageSquare, Send, Mail, MapPin, Sparkles, Clock, MessageCircle } from "lucide-react";
import { agencyDetails } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    service: "AI Voice Call Agent",
    details: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct beautifully structured text for WhatsApp
    const intro = `*NEW INQUIRY VIA WEBPAGE* 🚀\n\n`;
    const nameSection = formData.name ? `*From:* ${formData.name}\n` : "";
    const companySection = formData.company ? `*Company:* ${formData.company}\n` : "";
    const serviceSection = `*Service Interest:* ${formData.service}\n`;
    const detailsSection = formData.details ? `*Project Details:* ${formData.details}\n` : "";
    
    const formattedMessage = `${intro}${nameSection}${companySection}${serviceSection}${detailsSection}`;
    const encoded = encodeURIComponent(formattedMessage);
    
    window.open(`https://wa.me/923302930930?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  const startInstantChat = () => {
    const textMsg = "Hi Mehaal! I'm interested in working with you. Let's arrange a brief intro call.";
    const encoded = encodeURIComponent(textMsg);
    window.open(`https://wa.me/923302930930?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#040407] via-[#090a10] to-[#040407] relative border-b border-white/5">
      
      {/* Decorative vector assets */}
      <div className="absolute top-1/2 left-1/0 w-[300px] h-[300px] bg-neon-purple/2 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-neon-cyan/2 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center space-y-5 mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-neon-cyan text-[10px] font-mono tracking-[0.16em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
            <span>READY TO LAUNCH?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-wide">
            Coordinate Your System
          </h2>
          <p className="text-gray-400 max-w-2xl text-xs sm:text-sm font-light leading-relaxed">
            Outline your system expectations below, or initiate a conversation directly on WhatsApp to coordinate an agency roadmap.
          </p>
        </div>

        {/* Contact Layout Dual Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Direct Handles and Trust points */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 h-full">
            <div className="space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-[0.25em] text-neon-cyan uppercase">ESTABLISHED SYSTEMS DESIGNER</span>
                <h3 className="text-2xl md:text-3xl font-display font-light text-white tracking-wide">
                  M. Mehaal Khattak
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  Our core mission is straightforward: to dismantle inefficient manual overhead and build clean, robust voice and standard automation routines. We focus on custom code, native script synchronization, and speed.
                </p>
              </div>

              {/* Verified details cards */}
              <div className="space-y-4">
                {/* WhatsApp callout */}
                <div className="flex items-center gap-4 p-5 rounded-xl glass-panel-accent border-neon-cyan/15">
                  <div className="w-11 h-11 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-4 h-4 text-neon-cyan" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-neon-cyan/80 block uppercase tracking-wider">WHATSAPP DIRECT</span>
                    <a 
                      href="https://wa.me/923302930930" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white hover:text-neon-cyan text-sm sm:text-base font-semibold transition-colors duration-300 font-mono tracking-wide block mt-0.5"
                    >
                      {agencyDetails.whatsappRaw}
                    </a>
                  </div>
                </div>

                {/* Email Handshake */}
                <div className="flex items-center gap-4 p-5 rounded-xl glass-panel">
                  <div className="w-11 h-11 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-wider">BUSINESS INQUIRY INBOX</span>
                    <a 
                      href={`mailto:${agencyDetails.email}`} 
                      className="text-white hover:text-neon-cyan text-sm sm:text-base font-semibold transition-colors duration-300 font-mono block mt-0.5"
                    >
                      {agencyDetails.email}
                    </a>
                  </div>
                </div>

                {/* Response speed */}
                <div className="flex items-center gap-4 p-5 rounded-xl glass-panel">
                  <div className="w-11 h-11 rounded-lg bg-white/[0.02] border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-wider">AVERAGE INBOX SLA</span>
                    <span className="text-white text-sm sm:text-base font-semibold font-mono block mt-0.5">UNDER 15 MINUTES</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Instant Chat trigger button */}
            <div className="pt-6 border-t border-white/5">
              <button
                onClick={startInstantChat}
                className="w-full py-4 rounded-xl bg-neon-cyan text-black hover:bg-white text-xs font-mono tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 active:scale-[0.99] shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Inbound Consultation</span>
              </button>
            </div>

          </div>

          {/* Right Block: Instant Live Form Compiler */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="rounded-2xl p-6 sm:p-10 glass-panel h-full relative overflow-hidden">
              
              <div className="flex items-center gap-2.5 text-neon-cyan text-xs font-mono uppercase tracking-[0.2em] mb-8 border-b border-white/5 pb-5">
                <Sparkles className="w-4 h-4 text-neon-cyan" />
                <span>WHATSAPP ALIGNMENT ROUTING</span>
              </div>

              <form onSubmit={handleWhatsAppSend} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Your Name / Agent Alias:</label>
                  <input
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Harris Khan"
                    className="w-full bg-[#040407] border border-white/10 focus:border-neon-cyan rounded-lg px-4 py-3.5 text-base sm:text-sm text-white focus:outline-none transition-all font-sans font-light"
                    required
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label htmlFor="company-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Business / Company Name (Optional):</label>
                  <input
                    type="text"
                    id="company-input"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Apex Tech Retail"
                    className="w-full bg-[#040407] border border-white/10 focus:border-neon-cyan rounded-lg px-4 py-3.5 text-base sm:text-sm text-white focus:outline-none transition-all font-sans font-light"
                  />
                </div>

                {/* Service of choices dropdown */}
                <div className="space-y-2">
                  <label htmlFor="service-dropdown" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Required Service Architecture:</label>
                  <select
                    id="service-dropdown"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-[#040407] border border-white/10 focus:border-neon-cyan rounded-lg px-4 py-3.5 text-base sm:text-sm text-white focus:outline-none transition-all cursor-pointer font-sans font-light"
                  >
                    <option value="AI Voice Call Agent">AI Call Agent (50,000 PKR)</option>
                    <option value="AI Workflow Automation">AI Automation (30,000 PKR)</option>
                    <option value="Standard Responsive Website">Website Building (15,000 PKR)</option>
                    <option value="Interactive 3D Website Rendering">3D Website (30,000 PKR)</option>
                    <option value="Custom Complex Multi-Integration Module">Custom Multi-Architecture Module</option>
                  </select>
                </div>

                {/* Description details */}
                <div className="space-y-2">
                  <label htmlFor="details-input" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Outline and Core Requirements:</label>
                  <textarea
                    id="details-input"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Specify here how you want the AI systems, databases, websites, or call scripts structured..."
                    rows={4}
                    className="w-full bg-[#040407] border border-white/10 focus:border-neon-cyan rounded-lg px-4 py-3.5 text-base sm:text-sm text-white focus:outline-none transition-all resize-none font-sans font-light"
                    required
                  />
                </div>

                {/* Submit Compilation Trigger */}
                <button
                  type="submit"
                  id="contact-form-submit"
                  className="w-full py-4 rounded-xl text-black bg-neon-cyan hover:bg-white font-mono uppercase tracking-wider text-xs font-bold transition-all duration-350 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Compile and Send over WhatsApp</span>
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
