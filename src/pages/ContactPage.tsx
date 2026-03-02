import { useState } from "react";
import { Phone, MapPin, Clock, Send, Heart, ArrowRight, MessageCircle, Users, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import DonationCard from "@/components/DonationCard";
import { toast } from "sonner";

const faqs = [
  { q: "How can I donate to the program?", a: "You can donate via M-Pesa Paybill 247247, Account Number 286516. Any amount is appreciated and goes directly to feeding, mentoring, and supporting children." },
  { q: "Can I visit the program in person?", a: "Yes! We welcome visitors during the Little Lights April Holiday Program. Please call us at 0721 286 516 to arrange a visit so we can give you a proper welcome." },
  { q: "How do I sign up as a volunteer?", a: "Visit our Get Involved page and fill out the volunteer sign-up form, or call us directly at 0721 286 516. We'll guide you through the process and training." },
  { q: "Do you accept in-kind donations?", a: "Absolutely! We accept food items, educational materials, sports equipment, cleaning supplies, and more. Drop them off at our office at Kiganjo Corner 3, Kwa Kamande Stage." },
  { q: "Is my donation tax-deductible?", a: "Please contact us directly for information about donation receipts and tax implications. We provide confirmation of all donations received." },
  { q: "Can organizations partner with you?", a: "Yes, we welcome corporate sponsorships, church partnerships, media partnerships, and more. Fill out the partnership inquiry form on our Get Involved page or contact us." },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 bg-warm-overlay">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-4">
              Get In Touch
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-2">
              We'd love to hear from you. Whether you have questions, want to visit, or are ready to support our work — reach out anytime.
            </p>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our team is responsive and happy to help with any inquiries about donations, volunteering, partnerships, or the Little Lights program.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <AnimatedSection>
              <a href="tel:0721286516" className="block bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">Call Us</h3>
                <p className="text-primary font-bold text-xl mb-1">0721 286 516</p>
                <p className="text-muted-foreground text-sm">Available during office hours</p>
              </a>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">Visit Us</h3>
                <p className="text-foreground font-medium text-sm mb-1">Kiganjo Corner 3, Kwa Kamande Stage</p>
                <p className="text-muted-foreground text-sm">Next to Gamoyoni Driving School</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">Office Hours</h3>
                <p className="text-foreground font-medium text-sm mb-1">Mon – Fri: 8:00 AM – 5:00 PM</p>
                <p className="text-muted-foreground text-sm">Saturday: 9:00 AM – 1:00 PM</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Form + Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-2xl font-bold text-foreground">Send Us a Message</h2>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Fill out the form below and we'll respond within 24 hours. For urgent inquiries, please call us directly.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    maxLength={100}
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    maxLength={255}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    placeholder="Phone Number (optional)"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    maxLength={20}
                  />
                  <Input
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                    maxLength={150}
                  />
                </div>
                <Textarea
                  placeholder="Your Message — tell us how we can help, what you'd like to know, or how you'd like to get involved..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={6}
                  required
                  maxLength={1000}
                />
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </AnimatedSection>

            {/* Office Details + Map */}
            <AnimatedSection delay={0.15}>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">Find Our Office</h2>
              <div className="space-y-6 mb-8">
                <div className="bg-muted rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">Directions</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our office is located at <strong>Kiganjo Corner 3, Kwa Kamande Stage</strong>, right next to Gamoyoni Driving School. If you're coming from the main road, look for Kwa Kamande Stage and proceed to Kiganjo Corner 3. The office is easily accessible by public transport — matatus serving the Kiang'ombe route pass right by.
                  </p>
                </div>
                <div className="bg-muted rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">Program Venue</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    The Little Lights April Holiday Program takes place in <strong>Kiang'ombe Informal Settlement</strong>. During the program period, you can visit the venue to see our work firsthand. Please call ahead at <a href="tel:0721286516" className="text-primary font-semibold hover:underline">0721 286 516</a> to arrange a visit.
                  </p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-border bg-muted h-64 flex items-center justify-center mb-6">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="font-medium">Kiganjo Corner 3, Kwa Kamande Stage</p>
                  <p className="text-sm opacity-60 mt-1">Kiang'ombe, Nairobi</p>
                  <p className="text-xs opacity-40 mt-1">Interactive map coming soon</p>
                </div>
              </div>

              {/* Quick Donation */}
              <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-primary" />
                  Quick Donate While You're Here
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  M-Pesa Paybill: <span className="font-bold text-primary">247247</span> | Account: <span className="font-bold text-primary">286516</span>
                </p>
                <Link to="/get-involved">
                  <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/5 font-semibold">
                    Learn More About Donating
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">Common Questions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Here are answers to some of the questions we receive most frequently.
            </p>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-3 flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed ml-7">{faq.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Other Ways to Reach Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">Other Ways to Connect</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <AnimatedSection>
              <Link to="/get-involved#volunteer" className="block bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">Volunteer</h3>
                <p className="text-muted-foreground text-sm">Join our team of caring volunteers</p>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <Link to="/get-involved" className="block bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">Donate</h3>
                <p className="text-muted-foreground text-sm">Support children with a donation</p>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Link to="/get-involved#partner" className="block bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow">
                <MessageCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">Partner</h3>
                <p className="text-muted-foreground text-sm">Explore partnership opportunities</p>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
