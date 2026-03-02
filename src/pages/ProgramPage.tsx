import { Utensils, BookOpen, Gamepad2, Users, Heart, Calendar, ArrowRight, CheckCircle, Star, TrendingUp, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-children.jpg";
import feedingImg from "@/assets/feeding.jpg";
import mentorshipImg from "@/assets/mentorship.jpg";
import activitiesImg from "@/assets/activities.jpg";

const activities = [
  { icon: Utensils, title: "Nutritious Meals", desc: "Every child receives a balanced breakfast and lunch prepared by our dedicated kitchen team. Meals include staples like rice, beans, vegetables, fruit, and clean drinking water. For many children, these are the only proper meals they receive during the entire holiday period.", details: ["Breakfast served at 9:00 AM", "Lunch served at 12:30 PM", "Afternoon snack at 3:30 PM", "Clean drinking water throughout the day"] },
  { icon: BookOpen, title: "Mentorship Sessions", desc: "Our trained volunteer mentors lead interactive sessions covering values, goal-setting, personal hygiene, conflict resolution, self-esteem building, and positive decision-making. Sessions are age-appropriate and designed to be engaging and memorable.", details: ["Values and character building", "Personal hygiene education", "Goal-setting workshops", "Conflict resolution skills"] },
  { icon: Gamepad2, title: "Educational Activities", desc: "Fun, hands-on learning exercises that keep children's minds active and curious during the holiday break. Activities cover literacy, numeracy, creative writing, science experiments, and environmental awareness.", details: ["Reading and storytelling circles", "Math games and puzzles", "Creative writing and poetry", "Science and nature exploration"] },
  { icon: Users, title: "Recreational Games", desc: "A wide range of sports, arts, music, dance, drama, and team-building activities that bring joy, foster friendships, build teamwork, and help children express themselves in a safe environment.", details: ["Football and athletics", "Music, dance, and drama", "Art and craft sessions", "Team-building challenges"] },
];

const dailySchedule = [
  { time: "8:00 AM", activity: "Arrival & Registration", desc: "Children arrive and are welcomed. Attendance is taken and any health concerns are noted." },
  { time: "8:30 AM", activity: "Morning Assembly & Prayer", desc: "Gathering together for songs, prayer, and an inspiring morning message to start the day positively." },
  { time: "9:00 AM", activity: "Breakfast", desc: "A hearty, balanced breakfast to fuel the morning's activities. Menu varies daily." },
  { time: "9:45 AM", activity: "Mentorship Session", desc: "Interactive mentoring on life skills, values, and personal development led by trained volunteers." },
  { time: "11:00 AM", activity: "Educational Activities", desc: "Fun learning exercises covering literacy, numeracy, creativity, and environmental awareness." },
  { time: "12:30 PM", activity: "Lunch", desc: "A nutritious midday meal with balanced portions of protein, carbohydrates, and vegetables." },
  { time: "1:30 PM", activity: "Recreational Games", desc: "Sports, arts, music, drama, and team-building activities for physical exercise and creative expression." },
  { time: "3:30 PM", activity: "Snack & Wrap-up", desc: "Light afternoon snack, recap of the day's lessons, and preparation for departure." },
  { time: "4:00 PM", activity: "Departure", desc: "Safe dismissal of children. Volunteers ensure all children leave with guardians or in groups." },
];

const expectedOutcomes = [
  { icon: Heart, title: "Improved Nutrition", desc: "Children receive at least two balanced meals daily, combating malnutrition and hunger during the holiday period." },
  { icon: TrendingUp, title: "Enhanced Confidence", desc: "Through mentorship and activities, children develop self-esteem, learn to express themselves, and believe in their potential." },
  { icon: Shield, title: "Safety & Protection", desc: "Children spend their holidays in a safe, supervised environment instead of being exposed to risks on the streets." },
  { icon: Users, title: "Social Skills", desc: "Group activities help children develop teamwork, communication, and conflict resolution skills essential for life." },
  { icon: Award, title: "Life Skills", desc: "Practical knowledge on hygiene, goal-setting, and decision-making that children carry with them long after the program ends." },
  { icon: Star, title: "Sense of Belonging", desc: "Many orphans and vulnerable children experience genuine community and care, knowing they are valued and not alone." },
];

const faqs = [
  { q: "How old are the children in the program?", a: "Little Lights serves children aged 4 to 15 years. Activities are organized in age-appropriate groups to ensure every child benefits fully. Younger children (4-7) focus on play-based learning, while older children (8-15) engage in more structured mentorship and skills sessions." },
  { q: "Is the program free for families?", a: "Yes, the Little Lights program is completely free for all participating children and families. We believe that financial constraints should never prevent a child from accessing care, nutrition, and mentorship. The program is funded entirely through donations and partnerships." },
  { q: "How long does the program run?", a: "The Little Lights program runs throughout the April school holiday period, typically for 2-3 weeks. Activities take place Monday through Friday, from 8:00 AM to 4:00 PM. The program operates during the entire holiday to provide consistent support to children." },
  { q: "How are children identified and enrolled?", a: "We work closely with community leaders, local schools, churches, and social workers to identify orphans and vulnerable children in Kiang'ombe. Enrollment is done through community outreach, and priority is given to the most vulnerable children. Parents or guardians complete a simple registration form." },
  { q: "What safety measures are in place?", a: "Child safety is our top priority. All volunteers undergo background screening and child protection training. We maintain a strict code of conduct, ensure adult-to-child ratios meet safety standards, and have first aid supplies and protocols for emergencies. Children are only released to registered guardians." },
];

const ProgramPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={activitiesImg} alt="Children enjoying program activities" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <AnimatedSection>
            <span className="inline-block bg-primary/20 text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-accent/20">
              🌟 April Holiday Program
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-background mb-6">
              Little Lights Program
            </h1>
            <p className="text-background/80 text-lg max-w-2xl mx-auto mb-4">
              A transformative holiday experience for orphans and vulnerable children in Kiang'ombe Informal Settlement.
            </p>
            <p className="text-background/60 max-w-xl mx-auto">
              Where every child is seen, valued, nourished, and empowered.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* About the Program - Expanded */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About the Program</span>
              <h2 className="font-display text-3xl font-bold text-foreground mt-3 mb-6">Bringing Light to Young Lives</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The "Little Lights" April Holiday Program is our flagship initiative that transforms the school break into a meaningful, enriching experience for children who might otherwise spend it without adequate care, food, or supervision.
                </p>
                <p>
                  In Kiang'ombe Informal Settlement, school holidays present a unique challenge. When schools close, government feeding programs stop, and many children — especially orphans — find themselves with nowhere to go and nothing to eat. Some are left alone while their guardians work; others face heightened risks of exploitation and abuse.
                </p>
                <p>
                  Little Lights was created to address this gap. For two to three weeks every April, our program provides a safe haven where children receive nutritious meals, participate in structured mentorship sessions led by trained volunteers, engage in educational and life-skills activities, and enjoy fun, recreational games.
                </p>
                <p>
                  More than just a program, Little Lights is a community of care. Our volunteers, many from the same community, pour their hearts into creating an environment where children can heal, learn, laugh, and dream. The bonds formed during these weeks last well beyond the holiday season.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src={feedingImg} alt="Children enjoying meals" className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden">
                    <img src={mentorshipImg} alt="Mentorship session" className="w-full h-full object-cover aspect-square" />
                  </div>
                  <div className="rounded-xl overflow-hidden">
                    <img src={heroImg} alt="Happy children" className="w-full h-full object-cover aspect-square" />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Daily Activities - Expanded */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">Program Activities</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Each day at Little Lights is carefully planned to address the holistic needs of every child — body, mind, and spirit.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((a, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <a.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-2">{a.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 ml-[4.5rem]">
                    {a.details.map((detail, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule - Expanded */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-primary" />
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Schedule</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">A Typical Day at Little Lights</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every day is thoughtfully structured to balance learning, play, and nourishment. Here's what a typical day looks like for our children.
              </p>
              <div className="space-y-0">
                {dailySchedule.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 py-4 border-b border-border last:border-b-0">
                    <span className="text-sm font-bold text-primary w-20 shrink-0 mt-0.5">{item.time}</span>
                    <div>
                      <p className="font-semibold text-foreground">{item.activity}</p>
                      <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">Who We Serve</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
                <p>
                  Little Lights specifically serves the most vulnerable children in Kiang'ombe Informal Settlement. These are children who face daily challenges that no child should endure — hunger, neglect, loss, and uncertainty.
                </p>
                <p>Our program targets:</p>
                <ul className="space-y-3">
                  {[
                    { title: "Orphans", desc: "Children who have lost one or both parents and often live with elderly grandparents or in child-headed households with limited resources." },
                    { title: "Vulnerable Children", desc: "Kids from extremely poor households where basic needs like food, clothing, and medical care are a daily struggle." },
                    { title: "At-Risk Children", desc: "Those exposed to risks of abuse, neglect, child labor, or exploitation — especially during unsupervised holiday periods." },
                    { title: "Community Children", desc: "Children living in Kiang'ombe Informal Settlement who would benefit from structured care, nutrition, and positive mentorship during holidays." },
                  ].map((item, j) => (
                    <li key={j} className="flex items-start gap-3 bg-muted rounded-xl p-4">
                      <Heart className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">{item.title}</p>
                        <p className="text-muted-foreground text-sm">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/get-involved">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                  Support These Children
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Expected Impact */}
      <section className="py-20 bg-foreground">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Expected Impact</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-background mt-3 mb-4">What We Aim to Achieve</h2>
            <p className="text-background/60 text-lg max-w-3xl mx-auto">
              Every element of Little Lights is designed with measurable outcomes in mind. Here's what we work towards.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {expectedOutcomes.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-background/5 border border-background/10 h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-background mb-2">{item.title}</h3>
                  <p className="text-background/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery - Expanded */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Gallery</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">Moments of Joy</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A glimpse into the Little Lights experience — smiles, learning, friendship, and hope in action.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { img: heroImg, caption: "Children playing together during recreation time" },
              { img: feedingImg, caption: "Mealtime — nutritious food shared with joy" },
              { img: mentorshipImg, caption: "Mentorship session in progress" },
              { img: activitiesImg, caption: "Fun activities and games" },
              { img: heroImg, caption: "Friendships that last beyond the program" },
              { img: feedingImg, caption: "Every child deserves a full plate" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="rounded-2xl overflow-hidden group">
                  <div className="aspect-[4/3] relative">
                    <img src={item.img} alt={item.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                      <p className="text-background text-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity">{item.caption}</p>
                    </div>
                  </div>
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3">Program Questions</h2>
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
              Help Us Keep the Lights Shining
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              The Little Lights program depends entirely on the generosity of donors, volunteers, and partners. Join us in ensuring every child in Kiang'ombe has a bright, nourishing holiday experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/get-involved">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-semibold px-8 py-6">
                  <Heart className="w-5 h-5 mr-2" />
                  Support This Program
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6">
                  Contact Us
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default ProgramPage;
