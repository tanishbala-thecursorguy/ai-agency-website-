import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Check, Zap, Crown, Rocket } from "lucide-react";
import { useState } from "react";

const pricingPlans = [
  {
    name: "Starter",
    icon: Zap,
    description: "Perfect for small teams getting started with AI",
    monthlyPrice: 49,
    yearlyPrice: 490,
    features: [
      "Up to 10,000 AI operations/month",
      "Basic analytics dashboard",
      "Email support",
      "2 team members",
      "Standard integrations"
    ],
    popular: false,
    gradient: "from-blue-400 to-blue-600"
  },
  {
    name: "Professional",
    icon: Crown,
    description: "For growing businesses that need advanced AI capabilities",
    monthlyPrice: 149,
    yearlyPrice: 1490,
    features: [
      "Up to 100,000 AI operations/month",
      "Advanced analytics & reporting",
      "Priority support",
      "10 team members",
      "Custom integrations",
      "API access",
      "Advanced security features"
    ],
    popular: true,
    gradient: "from-primary to-secondary"
  },
  {
    name: "Enterprise",
    icon: Rocket,
    description: "For large organizations with complex AI requirements",
    monthlyPrice: 499,
    yearlyPrice: 4990,
    features: [
      "Unlimited AI operations",
      "Custom AI model training",
      "Dedicated support team",
      "Unlimited team members",
      "Enterprise integrations",
      "SOC 2 compliance",
      "Custom deployment options",
      "SLA guarantees"
    ],
    popular: false,
    gradient: "from-purple-400 to-pink-600"
  }
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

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
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Choose the perfect plan to accelerate your AI transformation
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-4"
          >
            <span className={`text-lg ${!isYearly ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Switch
                checked={isYearly}
                onCheckedChange={setIsYearly}
                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-primary data-[state=checked]:to-secondary"
              />
            </motion.div>
            <span className={`text-lg ${isYearly ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
              Yearly
            </span>
            {isYearly && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-medium"
              >
                Save 20%
              </motion.span>
            )}
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              <Card className={`h-full relative overflow-hidden ${
                plan.popular 
                  ? 'border-primary/50 shadow-2xl shadow-primary/20 scale-105' 
                  : 'border-border/50'
              } bg-gradient-to-br from-card/80 to-muted/40 backdrop-blur-sm group`}>
                
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10"
                  >
                    <div className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  </motion.div>
                )}

                {/* Animated Border */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-lg`}
                  animate={{
                    background: [
                      `linear-gradient(45deg, transparent, ${plan.gradient.split(' ')[1]}, transparent)`,
                      `linear-gradient(90deg, transparent, ${plan.gradient.split(' ')[1]}, transparent)`,
                      `linear-gradient(135deg, transparent, ${plan.gradient.split(' ')[1]}, transparent)`,
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />

                <CardHeader className="relative z-10 text-center pb-8">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${plan.gradient} p-0.5`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="w-full h-full bg-card rounded-2xl flex items-center justify-center">
                      <plan.icon className="w-8 h-8 text-primary" />
                    </div>
                  </motion.div>

                  <CardTitle className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <p className="text-muted-foreground mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="space-y-2">
                    <motion.div
                      key={isYearly ? 'yearly' : 'monthly'}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-baseline justify-center"
                    >
                      <span className="text-4xl font-bold text-foreground">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        /{isYearly ? 'year' : 'month'}
                      </span>
                    </motion.div>
                    
                    {isYearly && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm text-primary"
                      >
                        ${(plan.monthlyPrice * 12 - plan.yearlyPrice)} saved annually
                      </motion.p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6">
                  {/* Features List */}
                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center flex-shrink-0`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      className={`w-full py-3 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80'
                          : 'bg-muted hover:bg-muted/80 text-foreground'
                      } transition-all duration-300 shadow-lg`}
                    >
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                    </Button>
                  </motion.div>
                </CardContent>

                {/* Floating Particles */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary rounded-full"
                      style={{
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                      }}
                      animate={{
                        y: [-10, -25, -10],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Background Effects */}
        <motion.div
          className="absolute top-20 left-20 w-40 h-40 rounded-full bg-gradient-to-r from-primary/5 to-secondary/5 blur-3xl"
          animate={{
            x: [-30, 30, -30],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-gradient-to-r from-secondary/5 to-primary/5 blur-3xl"
          animate={{
            x: [30, -30, 30],
            y: [20, -20, 20],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
      </div>
    </section>
  );
}