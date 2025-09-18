import { motion } from "motion/react";
import { Cpu, Cloud, Bot } from "lucide-react";

const benefits = [
  "Reduce operational costs by up to 60%",
  "Increase processing speed by 10x",
  "Automate 90% of repetitive tasks",
  "Achieve 99.9% accuracy in predictions",
  "Scale infinitely with cloud infrastructure"
];

export function BenefitsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.h2
                className="text-4xl md:text-6xl font-bold mb-6"
                style={{
                  background: 'linear-gradient(45deg, #FFFFFF, #2D9CDB, #9B51E0)',
                  backgroundSize: '200% 200%',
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
                Why Choose Our Platform?
              </motion.h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transform your business operations with cutting-edge AI technology 
                that delivers measurable results and competitive advantages.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 group"
                >
                  <motion.div
                    className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
                    whileHover={{ scale: 1.2, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </motion.div>
                  <span className="text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - 3D Icons */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 lg:h-[500px]"
          >
            {/* AI Chip Icon */}
            <motion.div
              className="absolute top-16 left-16"
              animate={{
                y: [-20, 20, -20],
                rotate: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
            >
              <div className="relative">
                <motion.div
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Cpu className="w-12 h-12 text-primary" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/30 to-secondary/30 blur-xl -z-10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </div>
            </motion.div>

            {/* Cloud Icon */}
            <motion.div
              className="absolute top-32 right-20"
              animate={{
                x: [-15, 15, -15],
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
              }}
            >
              <div className="relative">
                <motion.div
                  className="w-28 h-28 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 backdrop-blur-sm border border-secondary/30 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <Cloud className="w-14 h-14 text-secondary" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-secondary/30 to-primary/30 blur-xl -z-10"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.4, 0.7, 0.4],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: 1,
                  }}
                />
              </div>
            </motion.div>

            {/* Robot Hand Icon */}
            <motion.div
              className="absolute bottom-20 left-20"
              animate={{
                rotate: [-10, 10, -10],
                y: [-15, 15, -15],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
              }}
            >
              <div className="relative">
                <motion.div
                  className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Bot className="w-16 h-16 text-primary" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/30 to-secondary/30 blur-xl -z-10"
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.6, 0.9, 0.6],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    delay: 2,
                  }}
                />
              </div>
            </motion.div>

            {/* Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full">
              <motion.path
                d="M 120 100 Q 200 150 280 180"
                stroke="url(#gradient1)"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
                viewport={{ once: true }}
              />
              <motion.path
                d="M 150 350 Q 250 250 350 200"
                stroke="url(#gradient2)"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1 }}
                viewport={{ once: true }}
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2D9CDB" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#9B51E0" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9B51E0" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#2D9CDB" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Floating Particles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full"
                style={{
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                }}
                animate={{
                  y: [-20, 20, -20],
                  x: [-10, 10, -10],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 4 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}