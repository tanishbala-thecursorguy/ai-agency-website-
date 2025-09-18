import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ArrowLeft, CheckCircle, Play, Rocket, Users, Zap } from "lucide-react";

interface GetStartedPageProps {
  onBack: () => void;
}

const steps = [
  {
    icon: Users,
    title: "Create Your Account",
    description: "Sign up in less than 2 minutes with your email address",
    time: "2 min",
    status: "pending"
  },
  {
    icon: Zap,
    title: "Connect Your Data",
    description: "Integrate with your existing tools and upload your datasets",
    time: "5 min", 
    status: "pending"
  },
  {
    icon: Play,
    title: "Run Your First AI Model",
    description: "Choose from our pre-built models or create your own",
    time: "10 min",
    status: "pending"
  },
  {
    icon: Rocket,
    title: "Scale & Deploy",
    description: "Deploy your AI solutions and scale across your organization",
    time: "Ongoing",
    status: "pending"
  }
];

const features = [
  "Free 14-day trial with full access",
  "No credit card required to start",
  "24/7 customer support",
  "Pre-built AI models included",
  "Unlimited team collaboration",
  "Enterprise-grade security"
];

export function GetStartedPage({ onBack }: GetStartedPageProps) {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center mb-12"
        >
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </motion.button>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary to-secondary bg-clip-text text-transparent">
            Get Started with AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Launch your AI transformation in minutes. Follow our simple 4-step process 
            to start building intelligent solutions for your business.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 shadow-lg shadow-primary/25 transition-all duration-300"
            >
              Start Free Trial
            </Button>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Steps Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-foreground">
              Your Journey to AI Success
            </h2>
            
            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="bg-gradient-to-br from-card/80 to-muted/40 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <motion.div
                          className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <step.icon className="w-6 h-6 text-primary" />
                        </motion.div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                              {step.title}
                            </h3>
                            <span className="text-sm text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                              {step.time}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm">
                            {step.description}
                          </p>
                        </div>

                        <div className="w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-foreground">
              What's Included
            </h2>
            
            <Card className="bg-gradient-to-br from-card/80 to-muted/40 backdrop-blur-sm border-border/50 mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  Free Trial Benefits
                </CardTitle>
                <CardDescription>
                  Everything you need to evaluate our AI platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-3 gap-4 text-center"
            >
              <div className="bg-gradient-to-br from-card/60 to-muted/30 backdrop-blur-sm rounded-lg p-4 border-border/30">
                <div className="text-2xl font-bold text-primary mb-1">10K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="bg-gradient-to-br from-card/60 to-muted/30 backdrop-blur-sm rounded-lg p-4 border-border/30">
                <div className="text-2xl font-bold text-secondary mb-1">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="bg-gradient-to-br from-card/60 to-muted/30 backdrop-blur-sm rounded-lg p-4 border-border/30">
                <div className="text-2xl font-bold text-green-400 mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-8 space-y-4"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 shadow-lg shadow-primary/25 transition-all duration-300"
                >
                  Create Account - It's Free
                </Button>
              </motion.div>
              
              <p className="text-center text-sm text-muted-foreground">
                No credit card required • Cancel anytime • GDPR compliant
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background Gradient */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-r from-primary/5 to-secondary/5 blur-3xl"
        animate={{
          x: [-50, 50, -50],
          y: [-30, 30, -30],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gradient-to-r from-secondary/5 to-primary/5 blur-3xl"
        animate={{
          x: [50, -50, 50],
          y: [30, -30, 30],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />
    </div>
  );
}