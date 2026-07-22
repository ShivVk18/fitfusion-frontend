import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/Badge';

export const AiHistoryLogTable = ({ history = [] }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recorded AI History Logs</CardTitle>
        <CardDescription>Saved requests and responses in AIHistory database table</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {history.length > 0 ? (
          history.map((item) => (
            <div key={item.id} className="p-4 bg-[#F7F6F3] dark:bg-[#262626] border border-[#E8E6E2] dark:border-[#333333] rounded-xl text-xs space-y-2 font-body">
              <div className="flex justify-between items-center">
                <Badge variant="accent">{item.requestType}</Badge>
                <span className="text-[11px] text-[#6B6B6B] dark:text-[#A3A3A3]">{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              <p className="font-bold text-[#171717] dark:text-white">Prompt: {item.prompt}</p>
            </div>
          ))
        ) : (
          <p className="p-6 text-center text-xs text-[#6B6B6B] dark:text-[#A3A3A3] font-body">No AI request history logged yet.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default AiHistoryLogTable;
