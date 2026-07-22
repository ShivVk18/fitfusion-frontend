import React from 'react';
import { Link } from 'react-router';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TrendingUp, ShieldCheck, Utensils, Clock } from 'lucide-react';

export const QuickLogWidget = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Log Entry</CardTitle>
        <CardDescription>Update daily physical metrics</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2">
        <Link to="/progress">
          <Button variant="ghost" size="sm" className="w-full justify-start border border-[#E8E6E2] dark:border-[#333333]">
            <TrendingUp size={14} className="mr-1.5 text-[#7B6A58]" /> Weight Log
          </Button>
        </Link>
        <Link to="/recovery">
          <Button variant="ghost" size="sm" className="w-full justify-start border border-[#E8E6E2] dark:border-[#333333]">
            <ShieldCheck size={14} className="mr-1.5 text-[#7B6A58]" /> Sleep Log
          </Button>
        </Link>
        <Link to="/diet">
          <Button variant="ghost" size="sm" className="w-full justify-start border border-[#E8E6E2] dark:border-[#333333]">
            <Utensils size={14} className="mr-1.5 text-[#7B6A58]" /> Macro Log
          </Button>
        </Link>
        <Link to="/analytics">
          <Button variant="ghost" size="sm" className="w-full justify-start border border-[#E8E6E2] dark:border-[#333333]">
            <Clock size={14} className="mr-1.5 text-[#7B6A58]" /> Analytics
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default QuickLogWidget;
