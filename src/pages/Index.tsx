import { Link } from "react-router-dom";
import { Heart, Users, Utensils, BookOpen, Star, ArrowRight, Clock, MapPin, CheckCircle, Lightbulb, Shield, TrendingUp, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import DonationCard from "@/components/DonationCard";
import heroImg from "@/assets/hero-children.jpg";
import mentorshipImg from "@/assets/mentorship.jpg";
import feedingImg from "@/assets/feeding.jpg";
import activitiesImg from "@/assets/activities.jpg";

const stats = [
  { icon: Utensils, value: "500+", label: "Children Fed", desc: "Nutritious meals served to vulnerable children across all programs" },
  { icon: BookOpen, value: "50+", label: "Mentorship Sessions", desc: "Structured mentoring sessions led by trained community volunteers" },
  { icon: Users, value: "100+", label: "Volunteers", desc: "Dedicated community members giving their time and skills" },
  { icon: Heart, value: "3", label: "Years Running", desc: "Years of consistent, growing impact in Kiang'ombe" },
];

const testimonials = [
  {
    quote: "Before Little Lights, my children would just sit at home during holidays with nothing to eat. Now they look forward to April — they come back with new friends, new skills, and a full stomach. This program is a true blessing to our community.",
    name: "Mary W.",
    role: "Parent of 3 beneficiaries",
  },
  {
    quote: "Volunteering with Little Lights was the most rewarding experience of my life. Seeing the children's faces light up when they learn something new or simply enjoy a warm meal — it reminds you of what truly matters. I've been back every year since.",
    name: "John K.",
    role: "Volunteer Mentor, 2 years",
  },
  {
    quote: "The mentorship sessions gave my daughter skills she uses every day. She learned about goal-setting, personal hygiene, and how to resolve conflicts peacefully. She even teaches her younger siblings what she learned. Thank you for this incredible gift.",
    name: "Grace M.",
    role: "Parent & Community Leader",
  },
  {
    quote: "I was an orphan myself, and I know how it feels to have nowhere to go during holidays. When I heard about Initiative for the Needy, I knew I had to help. These children need to know someone cares about them — and that's exactly what this program does.",
    name: "Peter O.",
    role: "Volunteer & Former Orphan",
  },
];

const howItWorks = [
  { step: "01", title: "Open M-Pesa", desc: "Go to M-Pesa on your phone and select 'Lipa na M-Pesa'" },
  { step: "02", title: "Select Paybill", desc: "Choose 'Pay Bill' option from the menu" },
  { step: "03", title: "Enter Business No.", desc: "Enter Paybill Number: 247247" },
  { step: "04", title: "Enter Account", desc: "Enter Account Number: 286516" },
  { step: "05", title: "Enter Amount", desc: "Enter the amount you'd like to donate" },
  { step: "06", title: "Confirm & Send", desc: "Enter your PIN and confirm the transaction" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Children playing and smiling in community" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="max-w-3xl">
            <span className="inline-block bg-primary/20 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-accent/20">
              ✨ Little Lights April Holiday Program
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-background leading-tight mb-6">
              Together We Can Light Up a Child's Future
            </h1>
            <p className="text-lg sm:text-xl text-background/80 mb-4 max-w-2xl leading-relaxed">
              Join Initiative for the Needy in bringing hope, nourishment, and joy to orphans and vulnerable children in Kiang'ombe Informal Settlement.
            </p>
            <p className="text-base text-background/60 mb-8 max-w-2xl leading-relaxed">
              Every April, hundreds of children gather for meals, mentorship, and activities that transform their holiday break into a season of growth and belonging.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link to="/get-involved">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 font-semibold">
                  <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved#volunteer">
                <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 text-base px-8 py-6 font-semibold backdrop-blur-sm">
                  Volunteer With Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-background/70 text-sm">
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Kiang'ombe, Nairobi</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> April Holiday Program</span>
              <span className="flex items-center gap-2"><Users className="w-4 h-4" /> 500+ Children Served</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Urgency Banner */}
      <section className="bg-accent py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
            <div>
              <p className="font-display text-xl font-bold text-accent-foreground">
                🚨 The April Holiday Program is approaching — your support is needed now!
              </p>
              <p className="text-accent-foreground/70 text-sm mt-1">
                Help us prepare meals, supplies, and activities for hundreds of children who depend on this program.
              </p>
            </div>
            <Link to="/get-involved" className="shrink-0">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                Donate Today
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Program Overview - Expanded */}
      <section className="py-20 bg-warm-overlay">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Program</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
              What is Little Lights?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              "Little Lights" is a holiday program that brings together orphans and vulnerable children for nutritious meals, mentorship, education, and fun activities during the April school holidays. For many of these children, it's the only time they experience structured care, hot meals, and the attention of caring adults.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { img: feedingImg, title: "Nutritious Meals", desc: "Every child receives a balanced breakfast and lunch — for some, the only proper meals they get all holiday. Our kitchen team prepares wholesome food with love." },
              { img: mentorshipImg, title: "Mentorship & Life Skills", desc: "Trained volunteers lead age-appropriate sessions on values, goal-setting, personal hygiene, conflict resolution, and building self-confidence." },
              { img: activitiesImg, title: "Fun & Recreation", desc: "Sports, music, art, storytelling, and team-building games that bring joy, foster friendships, and help children express themselves creatively." },
              { img: heroImg, title: "Educational Activities", desc: "Literacy, numeracy, and creative learning exercises that keep children's minds active during the holiday break while making learning fun." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.12}>
                <div className="bg-card rounded-2xl overflow-hidden shadow-md border border-border group hover:shadow-xl transition-shadow h-full flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center">
            <Link to="/program">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold">
                Learn More About the Program
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Support Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Support Us</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">The Difference Your Support Makes</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Behind every statistic is a real child with dreams, potential, and a story. Here's why your support matters.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Utensils, title: "Fighting Hunger", desc: "Many children in Kiang'ombe go without meals during school holidays when school feeding programs stop. Your support ensures no child goes hungry during our program." },
              { icon: Shield, title: "Protection from Harm", desc: "Unsupervised children in informal settlements are vulnerable to abuse, exploitation, and risky behaviors. Little Lights provides a safe, supervised environment." },
              { icon: Lightbulb, title: "Nurturing Potential", desc: "Every child has gifts waiting to be discovered. Through mentorship and activities, we help children see their own worth and develop skills for their future." },
              { icon: HandHeart, title: "Building Community", desc: "When children thrive, families are strengthened and communities grow stronger. Our program creates ripple effects that extend far beyond the holiday season." },
              { icon: TrendingUp, title: "Long-term Impact", desc: "Children who attend Little Lights show improved confidence, better social skills, and stronger connections with positive role models year after year." },
              { icon: Heart, title: "Restoring Hope", desc: "For orphans and vulnerable children, knowing that someone cares enough to organize a program for them is a powerful message of hope and belonging." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-foreground">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Impact</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-background mt-3 mb-4">Our Impact So Far</h2>
            <p className="text-background/60 text-lg max-w-2xl mx-auto">Every number represents a life touched with hope and love. Behind each statistic is a child whose world was made a little brighter.</p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-primary" />
                  </div>
                  <p className="text-4xl md:text-5xl font-bold text-background mb-2">{stat.value}</p>
                  <p className="text-background font-semibold text-sm mb-1">{stat.label}</p>
                  <p className="text-background/50 text-xs">{stat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How to Donate - Step by Step */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Support Us</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
                How to Donate via M-Pesa
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Donating is quick and easy. Follow these simple steps to send your contribution via M-Pesa. Every shilling makes a difference.
              </p>
              <div className="space-y-4">
                {howItWorks.map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <span className="text-primary-foreground text-sm font-bold">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <DonationCard />
              <div className="mt-8 bg-muted rounded-2xl p-6 border border-border">
                <h3 className="font-display text-lg font-bold text-foreground mb-3">What Your Donation Covers</h3>
                <ul className="space-y-2">
                  {[
                    "KES 200 — feeds one child for a full day",
                    "KES 1,000 — feeds 5 children for a day",
                    "KES 5,000 — covers supplies for an entire activity session",
                    "KES 10,000 — sponsors a child for the entire program",
                    "Any amount — every shilling counts and is deeply appreciated",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">Voices of Hope</h2>
            <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
              Hear from the parents, volunteers, and community members whose lives have been touched by the Little Lights program.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.12}>
                <div className="bg-card rounded-2xl p-8 shadow-sm border border-border h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-accent" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-foreground italic leading-relaxed flex-1 text-sm">"{t.quote}"</p>
                  <div className="mt-6 pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="py-12 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[heroImg, feedingImg, mentorshipImg, activitiesImg].map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="rounded-xl overflow-hidden aspect-square">
                  <img src={img} alt={`Little Lights moment ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Be a Light in a Child's Life
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-4">
              Whether you donate KES 200 or KES 20,000, volunteer for a day or the whole program, or simply share our story with your network — you can make a lasting impact on a child's future.
            </p>
            <p className="text-primary-foreground/60 text-base max-w-xl mx-auto mb-8">
              Together, we can ensure that no child in Kiang'ombe spends their holiday hungry, alone, or without hope.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Link to="/get-involved">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-6">
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved#volunteer">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6">
                  Volunteer With Us
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6">
                  Contact Us
                </Button>
              </Link>
            </div>
            <div className="inline-flex items-center gap-3 bg-primary-foreground/10 rounded-full px-6 py-3 backdrop-blur-sm">
              <span className="text-primary-foreground font-semibold">Paybill: 247247</span>
              <span className="text-primary-foreground/40">|</span>
              <span className="text-primary-foreground font-semibold">Account: 286516</span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
