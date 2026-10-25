import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/button';
import { RotateCw, History, ChevronDown, ChevronUp, Bot } from 'lucide-react';

export const AiHistoryLogTable = ({ history = [], onRefresh }) => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle className="text-lg">Coaching History & Recommendations</CardTitle>
          <CardDescription className="text-xs">Review your past recommendations and coaching conversations</CardDescription>
        </div>
        {onRefresh && (
          <Button variant="outline" size="sm" onClick={onRefresh} className="text-xs h-8">
            <RotateCw size={13} className="mr-1.5" /> Refresh
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {history && history.length > 0 ? (
          history.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="p-4 bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] rounded-xl text-xs space-y-2.5 font-body"
              >
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="accent">{item.requestType}</Badge>
                    <span className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {(item.responseData || item.requestData) && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="text-[11px] text-[#7B6A58] dark:text-[#C5B39E] font-medium hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>
                  )}
                </div>

                <p className="font-medium text-[#171717] dark:text-white leading-relaxed">
                  <span className="font-bold text-[#7B6A58] dark:text-[#C5B39E]">Question / Goal:</span> {item.prompt}
                </p>

                {isExpanded && (
                  <div className="pt-2 border-t border-[#E8E6E2] dark:border-[#333333] space-y-2 text-[11px]">
                    {item.requestData && (
                      <div>
                        <span className="font-bold text-[#6B6B6B] dark:text-[#A3A3A3] block mb-1">Your Details:</span>
                        <pre className="p-2.5 rounded-lg bg-white dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#333333] overflow-x-auto text-[10px] text-[#171717] dark:text-white">
                          {JSON.stringify(item.requestData, null, 2)}
                        </pre>
                      </div>
                    )}
                    {item.responseData && (
                      <div>
                        <span className="font-bold text-[#6B6B6B] dark:text-[#A3A3A3] block mb-1">Recommendation Details:</span>
                        <pre className="p-2.5 rounded-lg bg-white dark:bg-[#1A1A1A] border border-[#E8E6E2] dark:border-[#333333] overflow-x-auto text-[10px] text-[#171717] dark:text-white">
                          {JSON.stringify(item.responseData, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] font-body space-y-2">
            <History size={28} className="mx-auto text-[#7B6A58]/50 mb-2" />
            <p className="font-medium">No coaching history yet.</p>
            <p className="text-[11px]">Chat with your Fitness Coach or generate a workout plan to see your history.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AiHistoryLogTable;
