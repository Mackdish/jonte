import { Heart, Eye, Target, Shield, Users, Sparkles, Award, HandHeart, GraduationCap, Clock, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import mentorshipImg from "@/assets/mentorship.jpg";
import heroImg from "@/assets/hero-children.jpg";
import feedingImg from "@/assets/feeding.jpg";
import activitiesImg from "@/assets/activities.jpg";

const values = [
  { icon: Heart, title: "Compassion", desc: "We lead with empathy and genuine care for every child we serve. Every decision we make is guided by the question: 'How does this serve the children?'" },
  { icon: Shield, title: "Integrity", desc: "Transparency and honesty guide every action and decision we make. We maintain open communication with our donors, volunteers, and community about how resources are used." },
  { icon: Sparkles, title: "Empowerment", desc: "We equip children with skills, confidence, and hope for a brighter future. We believe every child has untapped potential waiting to be unlocked." },
  { icon: Users, title: "Community", desc: "Together we are stronger — building bonds that uplift entire neighborhoods. We work hand-in-hand with parents, local leaders, and community members." },
];

const milestones = [
  { year: "2022", title: "The Seed Was Planted", desc: "A small group of passionate community members came together in Kiang'ombe with a shared vision — to provide care and support for orphans and vulnerable children who had nowhere to turn during school holidays." },
  { year: "2023", title: "First Little Lights Program", desc: "Our inaugural April Holiday Program launched, serving 80 children with meals, mentorship, and activities. The overwhelming response from the community confirmed the deep need for this initiative." },
  { year: "2024", title: "Growing the Light", desc: "The program expanded to serve over 200 children. We added structured mentorship curriculum, brought in trained volunteer mentors, and established partnerships with local organizations for food supplies." },
  { year: "2025", title: "Strengthening Our Reach", desc: "With 500+ children served cumulatively, we formalized our organization structure, expanded our volunteer network to over 100 members, and began planning year-round support programs." },
];

const teamMembers = [
  { name: "Program Director", role: "Oversees all program operations, partnerships, and strategic planning. Ensures every child receives the best possible care during Little Lights." },
  { name: "Volunteer Coordinator", role: "Recruits, trains, and manages our growing team of dedicated volunteers. Creates mentorship training materials and ensures quality sessions." },
  { name: "Community Liaison", role: "Builds relationships with families, local leaders, and community organizations. Identifies children in need and ensures program accessibility." },
  { name: "Operations Manager", role: "Handles logistics including meals, supplies, venue setup, and day-to-day program coordination to keep everything running smoothly." },
];

const faqs = [
  { q: "Is Initiative for the Needy a registered organization?", a: "Yes, we are a registered community-based organization operating in Kiang'ombe and the greater Nairobi area. We maintain full compliance with local regulations and reporting requirements." },
  { q: "How are donations used?", a: "100% of donations go directly to program activities. This includes food and nutrition (approximately 45%), educational materials and supplies (25%), venue and logistics (20%), and volunteer training (10%). We provide regular accountability reports to our donors." },
  { q: "Can I visit during the program?", a: "Absolutely! We welcome visitors during the Little Lights program. Please contact us in advance so we can arrange a proper tour and introduction. Seeing the children's smiles in person is a truly moving experience." },
  { q: "Do you operate only during April?", a: "While Little Lights is our flagship April Holiday Program, we are actively working to expand our reach throughout the year. We currently conduct periodic check-ins with families and plan to launch additional holiday programs." },
  { q: "How do you select the children who participate?", a: "We work closely with community leaders, local schools, and social workers to identify orphans and vulnerable children in Kiang'ombe. Priority is given to children from the most disadvantaged households, including those who have lost parents, face food insecurity, or lack access to basic needs." },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={mentorshipImg} alt="Mentoring children in community" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/65" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-primary/20 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-accent/20">
              About Us
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-background mt-3 mb-6">
              Who We Are
            </h1>
            <p className="text-background/80 text-lg leading-relaxed max-w-2xl mx-auto">
              Initiative for the Needy is a community-based organization dedicated to giving hope to the less fortunate in society, with a special focus on orphans and vulnerable children in Kiang'ombe.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story - Expanded */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img src={heroImg} alt="Children smiling in our program" className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="font-display text-3xl font-bold text-foreground mt-3 mb-6">From a Small Spark to a Shining Light</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  In the heart of Kiang'ombe Informal Settlement, where many families struggle daily to meet their basic needs, a small group of passionate community members saw something that moved them to action — children with nowhere to go and no one to care for them during school holidays.
                </p>
                <p>
                  These children — orphans who had lost their parents, kids from homes where a single meal a day was a luxury, young ones exposed to risks no child should ever face — deserved better. They deserved hope, nourishment, mentorship, and the simple joy of being children.
                </p>
                <p>
                  What began as informal gatherings to share meals and stories quickly grew into something bigger. The community rallied together, pooling resources, volunteering time, and opening hearts. From this collective compassion, Initiative for the Needy was born.
                </p>
                <p>
                  Today, through our flagship "Little Lights" April Holiday Program, we bring together hundreds of orphans and vulnerable children, creating a safe, nurturing environment where they can eat well, learn life skills, build friendships, and discover their own potential. But our work is far from done — with every holiday season, the need grows, and so does our commitment.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* The Problem We Address */}
      <section className="py-20 bg-foreground">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">The Challenge</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-background mt-3 mb-4">Why This Matters</h2>
            <p className="text-background/60 text-lg max-w-3xl mx-auto">Understanding the reality facing children in informal settlements</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { stat: "2.6M", label: "Orphans in Kenya", desc: "Kenya has one of the highest populations of orphaned children in East Africa, many lacking access to basic necessities." },
              { stat: "60%", label: "Food Insecure Households", desc: "In informal settlements like Kiang'ombe, over 60% of households face food insecurity, with children bearing the brunt." },
              { stat: "40%", label: "School Holiday Risk", desc: "During school holidays, an estimated 40% of vulnerable children in slums are exposed to abuse, exploitation, or go without meals." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="text-center p-8 rounded-2xl bg-background/5 border border-background/10">
                  <p className="text-4xl font-bold text-primary mb-2">{item.stat}</p>
                  <p className="font-semibold text-background mb-3">{item.label}</p>
                  <p className="text-background/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - Expanded */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Purpose</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">Mission & Vision</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-card rounded-2xl p-10 border border-border h-full">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To promote the physical, emotional, and social well-being of orphans and vulnerable children through comprehensive programs that provide nutrition, mentorship, education, and recreational activities.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that every child, regardless of their background, deserves access to nourishing food, caring mentors, and opportunities to develop essential life skills. Our programs are designed to address the whole child — body, mind, and spirit — creating a foundation for lifelong growth and resilience.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className="bg-card rounded-2xl p-10 border border-border h-full">
                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A society where every child, regardless of their circumstances, has access to basic needs, quality mentorship, and opportunities to develop into confident, empowered individuals.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision communities where no child goes hungry during school holidays, where every orphan has a support system, and where vulnerable children grow up believing in their worth and potential. We dream of a future where the children we serve today become the leaders and changemakers of tomorrow.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">How We Work</span>
              <h2 className="font-display text-3xl font-bold text-foreground mt-3 mb-6">Our Approach</h2>
              <div className="space-y-6">
                {[
                  { icon: HandHeart, title: "Community-Led", desc: "Our programs are designed and delivered by people from the community, ensuring cultural relevance, trust, and sustainability." },
                  { icon: GraduationCap, title: "Holistic Development", desc: "We address nutrition, education, emotional health, and social skills — because children thrive when all their needs are met." },
                  { icon: Award, title: "Quality Mentorship", desc: "Our volunteer mentors receive training on child development, positive discipline, and age-appropriate teaching methods." },
                  { icon: Users, title: "Family & Community Engagement", desc: "We involve parents, guardians, and community leaders in our programs, strengthening the support network around each child." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img src={activitiesImg} alt="Community activities with children" className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values - Expanded */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">What Drives Us</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">Our Core Values</h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              These values are the foundation of everything we do. They shape our decisions, guide our actions, and define who we are.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex items-start gap-5 p-8 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <v.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">How We've Grown</h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              From a small idea to a growing movement, here's how Initiative for the Needy has evolved over the years.
            </p>
          </AnimatedSection>
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.12}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">{m.year}</span>
                    </div>
                    {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">{m.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">The People Behind the Mission</h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              Our dedicated team of staff and volunteers work tirelessly to ensure every child in our program receives the care and attention they deserve.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow h-full">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{member.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">Frequently Asked Questions</h2>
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

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Join Us in Making a Difference
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Whether you donate, volunteer, or partner with us — every contribution helps us reach more children and create lasting change in Kiang'ombe.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/get-involved">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-6">
                  <Heart className="w-5 h-5 mr-2" />
                  Get Involved
                </Button>
              </Link>
              <Link to="/program">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6">
                  Learn About Little Lights
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
