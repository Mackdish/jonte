import { useState } from "react";
import { Heart, HandHeart, Building2, Send, CheckCircle, ArrowRight, Gift, Clock, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import DonationCard from "@/components/DonationCard";
import { toast } from "sonner";
import activitiesImg from "@/assets/activities.jpg";
import heroImg from "@/assets/hero-children.jpg";

const donationTiers = [
  { amount: "KES 200", impact: "Feeds one child for a full day", desc: "Provides breakfast, lunch, and a snack for one child during the Little Lights program." },
  { amount: "KES 500", impact: "Supplies for one activity session", desc: "Covers art supplies, sports equipment, or educational materials for a single session." },
  { amount: "KES 1,000", impact: "Feeds 5 children for a day", desc: "Provides nutritious meals for five children, giving them energy to learn and play." },
  { amount: "KES 5,000", impact: "Supports a full activity day", desc: "Covers food, supplies, and logistics for an entire day of program activities." },
  { amount: "KES 10,000", impact: "Sponsors a child for the program", desc: "Provides one child with meals, mentorship, and activities for the entire program duration." },
  { amount: "Any Amount", impact: "Every shilling counts", desc: "No donation is too small. Every contribution makes a tangible difference in a child's life." },
];

const volunteerRoles = [
  { title: "Mentorship Leader", desc: "Lead age-appropriate sessions on values, life skills, and personal development. Training provided.", time: "Full program (2-3 weeks)" },
  { title: "Kitchen Helper", desc: "Assist with meal preparation, serving, and cleanup. Help ensure every child receives nutritious food.", time: "Flexible shifts" },
  { title: "Activities Coordinator", desc: "Plan and facilitate sports, arts, music, and recreational activities for different age groups.", time: "Full or half days" },
  { title: "Photographer/Documenter", desc: "Capture photos and stories from the program for reports, social media, and donor updates.", time: "2-3 days minimum" },
  { title: "First Aid/Health", desc: "Provide basic health checks and first aid support. Medical background preferred.", time: "Full program" },
  { title: "Administrative Support", desc: "Help with registration, attendance, communication with parents, and logistics coordination.", time: "Flexible" },
];

const GetInvolvedPage = () => {
  const [volunteerForm, setVolunteerForm] = useState({ name: "", email: "", phone: "", role: "", message: "" });
  const [partnerForm, setPartnerForm] = useState({ org: "", contact: "", email: "", phone: "", type: "", proposal: "" });

  const handleVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for volunteering! We'll be in touch soon.");
    setVolunteerForm({ name: "", email: "", phone: "", role: "", message: "" });
  };

  const handlePartner = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your partnership interest! We'll contact you shortly.");
    setPartnerForm({ org: "", contact: "", email: "", phone: "", type: "", proposal: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={activitiesImg} alt="Children participating in activities" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              Get Involved
            </h1>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-4">
              Every act of kindness creates a ripple effect. Whether you give financially, share your time, or partner with us — your support directly transforms children's lives.
            </p>
            <p className="text-primary-foreground/60 max-w-xl mx-auto">
              100% of donations go directly to program activities. No overhead, no bureaucracy — just impact.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Donate Section - Expanded */}
      <section className="py-20" id="donate">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Donate</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Make a Donation</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Your financial support directly impacts children's lives. See exactly how your donation is used and the difference it makes.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <AnimatedSection>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">What Your Donation Covers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {donationTiers.map((tier, i) => (
                  <div key={i} className="bg-muted rounded-xl p-5 border border-border">
                    <p className="text-xl font-bold text-primary mb-1">{tier.amount}</p>
                    <p className="font-semibold text-foreground text-sm mb-2">{tier.impact}</p>
                    <p className="text-muted-foreground text-xs leading-relaxed">{tier.desc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <DonationCard />
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-foreground">How to Donate via M-Pesa</h3>
                <ol className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Go to M-Pesa on your phone",
                    "Select 'Lipa na M-Pesa' → 'Pay Bill'",
                    "Enter Business Number: 247247",
                    "Enter Account Number: 286516",
                    "Enter the amount you wish to donate",
                    "Enter your M-Pesa PIN and confirm",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 text-primary-foreground text-xs font-bold">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="text-xs text-muted-foreground italic">
                  You will receive an M-Pesa confirmation SMS. For donation receipts or inquiries, contact us at 0721 286 516.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Transparency */}
          <AnimatedSection>
            <div className="bg-foreground rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold text-background mb-4">Where Your Money Goes</h3>
                  <p className="text-background/70 leading-relaxed mb-6">
                    We believe in complete transparency. Here's how donations are allocated across our program.
                  </p>
                  <ul className="space-y-3">
                    {[
                      { pct: "45%", label: "Food & Nutrition", desc: "Meals, cooking supplies, and kitchen operations" },
                      { pct: "25%", label: "Educational Materials", desc: "Books, art supplies, sports equipment, stationery" },
                      { pct: "20%", label: "Venue & Logistics", desc: "Space rental, transport, setup, and maintenance" },
                      { pct: "10%", label: "Volunteer Training", desc: "Mentor training materials and coordination" },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-primary font-bold text-lg w-12 shrink-0">{item.pct}</span>
                        <div>
                          <p className="text-background font-semibold text-sm">{item.label}</p>
                          <p className="text-background/50 text-xs">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl overflow-hidden">
                  <img src={heroImg} alt="Happy children at the program" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Volunteer Section - Expanded */}
      <section className="py-20 bg-muted" id="volunteer">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <HandHeart className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Volunteer</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Volunteer With Us</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Share your time, skills, and heart with children who need it most. No special qualifications required — just a genuine desire to make a difference.
            </p>
          </AnimatedSection>

          {/* Volunteer Roles */}
          <AnimatedSection className="mb-12">
            <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">Volunteer Roles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {volunteerRoles.map((role, i) => (
                <div key={i} className="bg-card rounded-xl p-5 border border-border hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-foreground mb-2">{role.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{role.desc}</p>
                  <div className="flex items-center gap-2 text-xs text-primary font-medium">
                    <Clock className="w-3 h-3" />
                    {role.time}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Volunteer Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Why Volunteer?</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
                <p>
                  Volunteering with Little Lights is more than giving time — it's an experience that transforms both you and the children you serve. Here's what our volunteers say they gain:
                </p>
              </div>
              <ul className="space-y-3">
                {[
                  "A deep sense of purpose and fulfillment",
                  "Meaningful connections with children and fellow volunteers",
                  "Leadership and mentoring experience",
                  "Understanding of community development work",
                  "Certificate of volunteering upon completion",
                  "The joy of seeing a child's life change before your eyes",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                    <Star className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="currentColor" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 bg-card rounded-xl p-5 border border-border">
                <h4 className="font-semibold text-foreground mb-2">What We Provide Volunteers</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Pre-program training on child protection & mentoring</li>
                  <li>• Meals during program days</li>
                  <li>• T-shirt and volunteer badge</li>
                  <li>• Certificate of service</li>
                  <li>• Ongoing support and guidance from program staff</li>
                </ul>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <form onSubmit={handleVolunteer} className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-4">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Volunteer Sign-Up</h3>
                <p className="text-muted-foreground text-sm mb-4">Fill out the form below and we'll get in touch with next steps.</p>
                <Input
                  placeholder="Full Name"
                  value={volunteerForm.name}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                  required
                  maxLength={100}
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={volunteerForm.email}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                  required
                  maxLength={255}
                />
                <Input
                  placeholder="Phone Number"
                  value={volunteerForm.phone}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                  required
                  maxLength={20}
                />
                <Input
                  placeholder="Preferred Role (e.g., Mentorship, Kitchen, Activities)"
                  value={volunteerForm.role}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, role: e.target.value })}
                  maxLength={100}
                />
                <Textarea
                  placeholder="Tell us about yourself and why you'd like to volunteer..."
                  value={volunteerForm.message}
                  onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                  rows={4}
                  maxLength={500}
                />
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Application
                </Button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* In-Kind Donations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Gift className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">In-Kind Support</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Donate Supplies & Materials</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Can't donate cash? You can still make a huge difference by donating supplies that our program needs.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Food Items", items: ["Rice, beans, maize flour", "Cooking oil & salt", "Fresh vegetables & fruits", "Tea, sugar, milk"] },
              { title: "Educational Supplies", items: ["Exercise books & pens", "Coloring books & crayons", "Storybooks & readers", "Charts & learning aids"] },
              { title: "Sports & Recreation", items: ["Footballs & skipping ropes", "Art & craft materials", "Musical instruments", "Board games & puzzles"] },
              { title: "Other Essentials", items: ["Cleaning supplies", "First aid supplies", "Drinking water", "Cooking utensils"] },
            ].map((category, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-6 border border-border h-full">
                  <h3 className="font-display text-lg font-bold text-foreground mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-8">
            <p className="text-muted-foreground text-sm">
              Drop-off point: <span className="font-semibold text-foreground">Kiganjo Corner 3, Kwa Kamande Stage</span> (Next to Gamoyoni Driving School) | Call: <a href="tel:0721286516" className="text-primary font-semibold hover:underline">0721 286 516</a>
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Partner Section - Expanded */}
      <section className="py-20 bg-muted" id="partner">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Building2 className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Partner With Us</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Become a Partner or Sponsor</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              We welcome partnerships with organizations, businesses, churches, and institutions that share our vision. Together, we can create sustainable impact.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Partnership Opportunities</h3>
              <div className="space-y-4">
                {[
                  { title: "Corporate Sponsorship", desc: "Sponsor the entire program or specific activities. Receive recognition in our communications and events. CSR reporting support available." },
                  { title: "Church & Faith Partnerships", desc: "Partner through congregation donations, volunteer mobilization, or hosting awareness events." },
                  { title: "Food & Supply Partnerships", desc: "Provide food items, educational materials, or supplies at subsidized rates or as donations." },
                  { title: "Skill-Based Volunteering", desc: "Send your team for a corporate volunteering day — lead sessions, mentor children, or help with logistics." },
                  { title: "Media & Awareness", desc: "Help us tell our story — provide photography, videography, social media support, or media coverage." },
                  { title: "Long-Term Strategic Partnership", desc: "Join us as a strategic partner committed to multi-year support, helping us plan for sustainability and growth." },
                ].map((item, i) => (
                  <div key={i} className="bg-card rounded-xl p-5 border border-border">
                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <form onSubmit={handlePartner} className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-4">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Partnership Inquiry</h3>
                <p className="text-muted-foreground text-sm mb-4">Interested in partnering? Tell us about your organization and how you'd like to help.</p>
                <Input
                  placeholder="Organization Name"
                  value={partnerForm.org}
                  onChange={(e) => setPartnerForm({ ...partnerForm, org: e.target.value })}
                  required
                  maxLength={100}
                />
                <Input
                  placeholder="Contact Person Name"
                  value={partnerForm.contact}
                  onChange={(e) => setPartnerForm({ ...partnerForm, contact: e.target.value })}
                  required
                  maxLength={100}
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={partnerForm.email}
                  onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                  required
                  maxLength={255}
                />
                <Input
                  placeholder="Phone Number"
                  value={partnerForm.phone}
                  onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                  maxLength={20}
                />
                <Input
                  placeholder="Partnership Type (e.g., Sponsorship, Supplies, Volunteering)"
                  value={partnerForm.type}
                  onChange={(e) => setPartnerForm({ ...partnerForm, type: e.target.value })}
                  maxLength={100}
                />
                <Textarea
                  placeholder="Tell us how you'd like to partner and what resources you can offer..."
                  value={partnerForm.proposal}
                  onChange={(e) => setPartnerForm({ ...partnerForm, proposal: e.target.value })}
                  rows={4}
                  maxLength={1000}
                />
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Inquiry
                </Button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Together, We Are the Light
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-6">
              Every donation, every volunteer hour, every partnership brings us closer to a world where no child in Kiang'ombe goes hungry or hopeless during school holidays.
            </p>
            <div className="inline-flex items-center gap-3 bg-primary-foreground/10 rounded-full px-6 py-3 backdrop-blur-sm">
              <span className="text-primary-foreground font-semibold">Paybill: 247247</span>
              <span className="text-primary-foreground/40">|</span>
              <span className="text-primary-foreground font-semibold">Account: 286516</span>
              <span className="text-primary-foreground/40">|</span>
              <span className="text-primary-foreground font-semibold">Call: 0721 286 516</span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default GetInvolvedPage;
