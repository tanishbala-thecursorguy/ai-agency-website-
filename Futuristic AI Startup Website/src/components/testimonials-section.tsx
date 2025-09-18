import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechFlow Inc.",
    avatar: "SC",
    content: "This AI platform transformed our entire workflow. We've seen a 300% increase in productivity and our team can now focus on strategic initiatives instead of repetitive tasks.",
    rating: 5,
    company: "TechFlow"
  },
  {
    name: "Marcus Rodriguez",
    role: "Data Scientist, DataVision",
    avatar: "MR",
    content: "The predictive analytics capabilities are mind-blowing. We're making data-driven decisions faster than ever before, and the accuracy rates are consistently above 99%.",
    rating: 5,
    company: "DataVision"
  },
  {
    name: "Emily Watson",
    role: "CEO, InnovateLab",
    avatar: "EW",
    content: "Integration was seamless and the ROI was immediate. This platform doesn't just automate processes—it intelligently optimizes them. Game-changing technology.",
    rating: 5,
    company: "InnovateLab"
  },
  {
    name: "David Kim",
    role: "VP Engineering, CloudScale",
    avatar: "DK",
    content: "The scalability is incredible. From handling thousands to millions of operations, the platform adapts effortlessly. Our infrastructure costs dropped by 40%.",
    rating: 5,
    company: "CloudScale"
  },
  {
    name: "Lisa Thompson",
    role: "Chief Innovation Officer, FutureCore",
    avatar: "LT",
    content: "We've tried many AI solutions, but this platform stands out for its intuitive interface and powerful capabilities. It's like having a team of AI experts at your fingertips.",
    rating: 5,
    company: "FutureCore"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
            Trusted by Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of companies already transforming their operations with our AI platform
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="h-full bg-gradient-to-br from-card/80 to-muted/40 backdrop-blur-sm border-border/50 relative group">
                {/* Glowing Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                
                <CardContent className="p-8 relative z-10 h-full flex flex-col">
                  {/* Rating Stars */}
                  <div className="flex items-center mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <motion.blockquote
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-foreground mb-8 leading-relaxed italic flex-grow"
                  >
                    "{testimonial.content}"
                  </motion.blockquote>

                  {/* Author Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-center mt-auto"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative"
                    >
                      <Avatar className="w-12 h-12 border-2 border-primary/30">
                        <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white font-semibold">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 blur-md -z-10"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>
                    
                    <div className="ml-4">
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                      <p className="text-primary text-sm font-medium">{testimonial.company}</p>
                    </div>
                  </motion.div>
                </CardContent>

                {/* Floating Elements */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary rounded-full"
                      style={{
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                      }}
                      animate={{
                        y: [-10, -20, -10],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Background Elements */}
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 blur-3xl"
          animate={{
            x: [-20, 20, -20],
            y: [-10, 10, -10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
        
        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-gradient-to-r from-secondary/10 to-primary/10 blur-3xl"
          animate={{
            x: [20, -20, 20],
            y: [10, -10, 10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        />
      </div>
    </section>
  );
}