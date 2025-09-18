import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Brain, Github, Twitter, Linkedin, Mail } from "lucide-react";

const footerLinks = {
  product: [
    "Features",
    "Pricing",
    "Documentation",
    "API Reference",
    "Integrations"
  ],
  company: [
    "About Us",
    "Careers",
    "Press",
    "Partners",
    "Contact"
  ],
  resources: [
    "Blog",
    "Case Studies",
    "Webinars",
    "Help Center",
    "Community"
  ],
  legal: [
    "Privacy Policy",
    "Terms of Service",
    "Security",
    "Compliance",
    "GDPR"
  ]
};

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" }
];

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background Glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />

            <div className="relative z-10">
              <motion.h2
                className="text-4xl md:text-6xl font-bold mb-6"
                style={{
                  background: 'linear-gradient(45deg, #FFFFFF, #2D9CDB, #9B51E0, #FFFFFF)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
              >
                Build the Future with AI
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              >
                Join thousands of forward-thinking companies already transforming 
                their operations with cutting-edge AI technology.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 shadow-lg shadow-primary/25 transition-all duration-300"
                  >
                    Start Your AI Journey
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-4 border-primary text-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    Schedule Demo
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-15, 15, -15],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </section>

      <Separator className="bg-border/30" />

      {/* Main Footer */}
      <div className="py-16 bg-gradient-to-br from-card/50 to-muted/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center mb-4">
                <motion.div
                  className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center mr-3"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Brain className="w-6 h-6 text-white" />
                </motion.div>
                <span className="text-2xl font-bold text-foreground">AI Platform</span>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
                Empowering businesses worldwide with next-generation artificial intelligence 
                solutions that drive innovation and growth.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-muted/50 hover:bg-primary/20 flex items-center justify-center transition-colors duration-300 group"
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-foreground mb-4 capitalize">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={link}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: linkIndex * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <motion.a
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                        whileHover={{ x: 5 }}
                      >
                        {link}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Separator className="bg-border/30" />

      {/* Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-6 bg-card/30 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 AI Platform. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <motion.a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                whileHover={{ y: -1 }}
              >
                Status
              </motion.a>
              <motion.a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                whileHover={{ y: -1 }}
              >
                Cookies
              </motion.a>
              <motion.a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                whileHover={{ y: -1 }}
              >
                Sitemap
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Background Effects */}
      <motion.div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gradient-to-r from-primary/5 to-secondary/5 blur-3xl"
        animate={{
          x: [-50, 50, -50],
          y: [-25, 25, -25],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />
      
      <motion.div
        className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-r from-secondary/5 to-primary/5 blur-3xl"
        animate={{
          x: [50, -50, 50],
          y: [25, -25, 25],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />
    </footer>
  );
}