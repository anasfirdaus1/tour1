import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export default function ContactPage() {
    const waMessage = "Hi Mas Hendra, I would like to consult about a jungle trekking package.";

    return (
        <div className="min-h-screen bg-paper pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-heading font-bold text-forest mb-6">Contact Us</h1>
                    <p className="text-xl text-slate/80 leading-relaxed font-body max-w-2xl mx-auto">
                        Ready for your jungle adventure? Get in touch with us to book a trek, ask a question, or customize your experience.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="flex flex-col gap-10">
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-sage/20">
                            <h3 className="text-2xl font-bold text-forest mb-6">Get In Touch</h3>

                            <div className="flex flex-col gap-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-moss/10 p-3 rounded-xl text-forest">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate">Location</h4>
                                        <p className="text-slate/70">Jalan Masyarakat, Bukit Lawang, Bohorok,<br />Langkat, North Sumatra 20774</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-moss/10 p-3 rounded-xl text-forest">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate">WhatsApp / Phone</h4>
                                        <a href={`https://api.whatsapp.com/send?phone=6281234567890&text=${encodeURIComponent(waMessage)}`} className="text-moss hover:text-gold transition-colors block">+62 812 3456 7890</a>
                                        <a href="tel:+6289876543210" className="text-moss hover:text-gold transition-colors block">+62 898 7654 3210</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-moss/10 p-3 rounded-xl text-forest">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate">Email</h4>
                                        <a href="mailto:hello@bukitlawangtrek.com" className="text-moss hover:text-gold transition-colors">hello@bukitlawangtrek.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-forest text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center">
                            <Instagram className="w-12 h-12 text-gold mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Follow Our Journeys</h3>
                            <p className="mb-6 text-white/80">See the latest orangutan sightings and jungle updates on our Instagram.</p>
                            <a href="#" className="border border-gold text-gold hover:bg-gold hover:text-forest px-6 py-2 rounded-full transition-all tracking-wide font-bold">
                                @bukitlawang.trek
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-10 rounded-3xl shadow-xl border border-sage/20">
                        <h3 className="text-2xl font-bold text-forest mb-6">Booking Inquiry</h3>
                        <form className="flex flex-col gap-6" action="https://formspree.io/f/your-form-id" method="POST">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-sm font-bold text-slate">Full Name</label>
                                    <input type="text" id="name" name="name" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest" required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-sm font-bold text-slate">Email Address</label>
                                    <input type="email" id="email" name="email" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest" required />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="date" className="text-sm font-bold text-slate">Preferred Date</label>
                                    <input type="date" id="date" name="date" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest" required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="guests" className="text-sm font-bold text-slate">Number of Guests</label>
                                    <select id="guests" name="guests" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest bg-white">
                                        <option value="1">1 Person</option>
                                        <option value="2">2 People</option>
                                        <option value="3-4">3-4 People</option>
                                        <option value="5+">5+ People</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="package" className="text-sm font-bold text-slate">Interested Package</label>
                                <select id="package" name="package" className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest bg-white">
                                    <option value="discovery">The Discovery (Half Day)</option>
                                    <option value="odyssey">The Orangutan Odyssey (Full Day)</option>
                                    <option value="survival">The Jungle Survival (2D1N)</option>
                                    <option value="custom">Custom Experience</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-sm font-bold text-slate">Additional Requests</label>
                                <textarea id="message" name="message" rows={4} className="border border-slate/20 rounded-xl px-4 py-3 focus:outline-none focus:border-forest" placeholder="Tell us about any dietary requirements, fitness levels, etc."></textarea>
                            </div>

                            <button type="submit" className="bg-forest text-white font-bold text-lg py-4 rounded-xl hover:bg-moss transition-all mt-4">
                                Send Booking Inquiry
                            </button>
                        </form>
                    </div>
                </div>

                {/* Interactive Google Map */}
                <div className="mt-16 bg-white p-4 md:p-8 rounded-3xl shadow-xl border border-sage/20">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div>
                            <h3 className="text-2xl font-bold text-forest">Find Us Here</h3>
                            <p className="text-slate/70">Our basecamp in Bukit Lawang.</p>
                        </div>
                        <a
                            href="https://goo.gl/maps/BukitLawangPlaceholder"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-forest/5 hover:bg-forest/10 text-forest px-6 py-2 rounded-full font-bold transition-colors flex items-center gap-2"
                        >
                            Open in Google Maps
                            <MapPin className="w-4 h-4" />
                        </a>
                    </div>
                    <div className="w-full h-[400px] rounded-2xl overflow-hidden bg-slate/10 relative">
                        {/* Using a standard embed for Bukit Lawang, North Sumatra */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.603348123019!2d98.11822831526437!3d3.5516089974152705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3030ca04938a1bf1%3A0xb36cd6609abc5e57!2sBukit%20Lawang!5e0!3m2!1sen!2sid!4v1680000000000!5m2!1sen!2sid"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                            title="Interactive map of Bukit Lawang basecamp"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
