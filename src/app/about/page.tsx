import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faUtensils, faLeaf, faAward } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { businessInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about UrbanBite Food Truck Co. — our story, mission, and passion for bringing gourmet street food to Portland since ${businessInfo.founded}.`,
};

const values = [
  {
    icon: faHeart,
    title: "Passion for Food",
    description: "Every dish we serve is crafted with love and attention to detail, using techniques from our chef's fine dining background."
  },
  {
    icon: faLeaf,
    title: "Locally Sourced",
    description: "We partner with local farms and producers to bring the freshest seasonal ingredients from farm to food truck."
  },
  {
    icon: faUtensils,
    title: "Culinary Excellence",
    description: "Our chef-driven menu combines global flavors with classic techniques, elevating street food to an art form."
  },
  {
    icon: faAward,
    title: "Outstanding Service",
    description: "From first contact to last bite, we deliver a premium experience that leaves guests raving and clients returning."
  }
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Story</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-6">About {businessInfo.name}</h1>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground mb-6">
              Founded in {businessInfo.founded}, {businessInfo.name} was born from a simple idea: bring restaurant-quality food to the people, wherever they are. What started as a single food truck has grown into Portland&apos;s premier mobile catering company.
            </p>
            <p className="text-muted-foreground">
              Our founder, Chef Marcus Chen, spent a decade in Michelin-starred kitchens before deciding that great food shouldn&apos;t require a reservation. Today, we serve thousands of happy customers each year — from intimate backyard weddings to corporate galas and buzzing food festivals.
            </p>
          </div>

          {/* Stats */}
          <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-16">
            {businessInfo.stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight mb-3">Our Values</h2>
            <div className="gradient-divider w-24 mx-auto mb-4" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Card key={i} className="glass-card text-center">
                <CardHeader>
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-3">
                    <FontAwesomeIcon icon={v.icon} className="size-5" />
                  </div>
                  <CardTitle className="text-lg">{v.title}</CardTitle>
                  <CardDescription>{v.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="py-20 sm:py-24 bg-white/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight mb-3">Meet Our Team</h2>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">Passionate food lovers dedicated to making every event unforgettable.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Chef Marcus Chen", role: "Founder & Executive Chef", image: "/images/team/chef-marcus.jpg" },
              { name: "Aisha Patel", role: "Operations Director", image: "/images/team/aisha-patel.jpg" },
              { name: "Diego Ramirez", role: "Head of Catering", image: "/images/team/diego-ramirez.jpg" }
            ].map((member, i) => (
              <Card key={i} className="glass-card text-center overflow-hidden">
                <div className="w-full h-64 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
