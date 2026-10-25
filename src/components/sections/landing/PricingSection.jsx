import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { Button } from '../../ui/button';
import { Badge } from '../../ui/Badge';
import { useTheme } from '../../../contexts/ThemeContext';
import { CheckCircle2, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter Protocol',
    desc: 'Essential workout logging',
    price: '$0',
    period: '/ month',
    features: ['Manual Workout Splits', 'Basic Workout History', 'Weight Tracking'],
    cta: 'Join Free Beta Now',
    featured: false,
  },
  {
    name: 'AI Studio Pro',
    desc: 'Full AI coaching & analytics',
    price: '$19',
    period: '/ month',
    features: ['Elite AI Split Generator', 'Automated Plateau Detection', 'Multi-Variable Recovery Index', 'Macro & Diet Synthesis'],
    cta: 'Free in Beta (Soon $19)',
    featured: true,
  },
  {
    name: 'Athletic Team',
    desc: 'For trainers & coaches',
    price: '$49',
    period: '/ month',
    features: ['Unlimited Client Profiles', 'Team Recovery Dashboard', 'Custom Coaching Protocols'],
    cta: 'Free in Beta (Soon $49)',
    featured: false,
  },
];

export const PricingSection = () => {
  const { isDark } = useTheme();

  const sectionBg = isDark ? '#0D0D0D' : '#F7F6F3';
  const borderColor = isDark ? '#1F1F1F' : '#E8E6E2';
  const cardBg = isDark ? '#111111' : '#FFFFFF';
  const cardBorder = isDark ? '#1F1F1F' : '#E8E6E2';
  const headingColor = isDark ? '#FFFFFF' : '#171717';
  const subColor = isDark ? '#A3A3A3' : '#6B6B6B';
  const dividerColor = isDark ? '#1F1F1F' : '#E8E6E2';
  const featureColor = isDark ? '#A3A3A3' : '#555555';
  const pillBg = isDark ? '#1A1A1A' : '#FFFFFF';
  const pillBorder = isDark ? '#2A2A2A' : '#E8E6E2';

  return (
    <section
      id="pricing"
      style={{ backgroundColor: sectionBg, borderTopColor: borderColor, borderBottomColor: borderColor }}
      className="py-24 border-y transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-16">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="accent">Memberships Coming Soon</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-heading" style={{ color: headingColor }}>
            Beta Program & Memberships
          </h2>
          <p className="text-sm font-body leading-relaxed" style={{ color: subColor }}>
            FitFusion AI is currently in free public beta. Create a free account today to get early access to all features. Premium subscriptions will launch soon.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.09, ease: 'easeOut' }}
              className="relative flex flex-col rounded-3xl p-7 space-y-6"
              style={
                plan.featured
                  ? {
                      backgroundColor: '#111111',
                      border: `2px solid ${isDark ? '#FFFFFF22' : '#171717'}`,
                      boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
                    }
                  : {
                      backgroundColor: cardBg,
                      border: `1px solid ${cardBorder}`,
                    }
              }
            >
              {/* Most Popular badge */}
              {plan.featured && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm"
                  style={{ backgroundColor: pillBg, border: `1px solid ${pillBorder}`, color: headingColor }}
                >
                  <Star size={10} className="fill-[#7B6A58] text-[#7B6A58]" />
                  Most Popular
                </div>
              )}

              {/* Name + price */}
              <div className="space-y-1">
                <h3 className="text-lg font-bold font-heading" style={{ color: plan.featured ? '#FFFFFF' : headingColor }}>
                  {plan.name}
                </h3>
                <p className="text-xs font-body" style={{ color: plan.featured ? '#A3A3A3' : subColor }}>
                  {plan.desc}
                </p>
                <div className="mt-5 text-4xl font-extrabold font-heading" style={{ color: plan.featured ? '#FFFFFF' : headingColor }}>
                  {plan.price}
                  <span className="text-sm font-normal ml-1" style={{ color: plan.featured ? '#A3A3A3' : subColor }}>
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: 1, backgroundColor: plan.featured ? 'rgba(255,255,255,0.1)' : dividerColor }} />

              {/* Features */}
              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-xs font-body">
                    <CheckCircle2
                      size={14}
                      className="shrink-0"
                      style={{ color: plan.featured ? '#C5B39E' : '#7B6A58' }}
                    />
                    <span style={{ color: plan.featured ? '#D4D4D4' : featureColor }}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link to="/signup" className="block">
                <Button
                  variant={plan.featured ? 'accent' : 'secondary'}
                  size="md"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
