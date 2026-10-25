import React from 'react';
import { Badge } from '../../ui/Badge';
import { Accordion } from '../../ui/Accordion';

export const FaqSection = () => {
  const faqs = [
    {
      q: "How does FitFusion AI generate custom workout splits?",
      a: "FitFusion analyzes your biometric profile, physical goals, injuries, and available days per week to create scientifically structured hypertrophy or strength splits."
    },
    {
      q: "How does real-time plateau detection work?",
      a: "FitFusion tracks weight loss velocity and muscle measurement trends across consecutive logs. If progress stalls over a 2-week window, it suggests tailored workout and diet adjustments."
    },
    {
      q: "Can I customize macro targets manually?",
      a: "Yes. You can use our personalized nutrition planner or manually specify exact daily calorie, protein, carb, and fat goals in the Diet Studio."
    },
    {
      q: "How is the Recovery Score calculated?",
      a: "Recovery readiness is calculated from sleep hours, soreness, fatigue, stress levels, and hydration to give you a clear daily readiness score."
    }
  ];

  return (
    <section id="faq" className="py-24 max-w-3xl mx-auto px-6 space-y-12">
      <div className="text-center space-y-2">
        <Badge variant="accent">Questions &amp; Answers</Badge>
        <h2 className="text-3xl font-bold text-[#171717] dark:text-white font-heading">Frequently Asked Questions</h2>
      </div>

      <Accordion items={faqs} />
    </section>
  );
};

export default FaqSection;
