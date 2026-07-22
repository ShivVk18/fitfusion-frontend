import React from 'react';

export const AiMessageItem = ({ msg, onActionClick }) => {
  const isUser = msg.sender === 'user';

  return (
    <div className={`flex space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] flex items-center justify-center font-bold text-xs shrink-0 font-heading">
          AI
        </div>
      )}

      <div
        className={`max-w-xl p-4 rounded-2xl text-sm leading-relaxed font-body ${
          isUser
            ? 'bg-[#171717] dark:bg-white text-[#F7F6F3] dark:text-[#171717] rounded-tr-none'
            : 'bg-[#F7F6F3] dark:bg-[#262626] text-[#171717] dark:text-white border border-[#E8E6E2] dark:border-[#333333] rounded-tl-none'
        }`}
      >
        <p className="whitespace-pre-wrap">{msg.text}</p>

        {msg.structuredData && (
          <div className="mt-3 p-3 bg-white dark:bg-[#333333] border border-[#E8E6E2] dark:border-[#404040] rounded-xl text-xs space-y-2">
            <pre className="overflow-x-auto text-[11px] text-[#171717] dark:text-white">
              {JSON.stringify(msg.structuredData, null, 2)}
            </pre>
          </div>
        )}

        {msg.suggestedActions && msg.suggestedActions.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[#E8E6E2] dark:border-[#333333] flex flex-wrap gap-2">
            {msg.suggestedActions.map((action, i) => (
              <button
                key={i}
                onClick={() => onActionClick(action)}
                className="px-2.5 py-1 bg-white dark:bg-[#333333] border border-[#E8E6E2] dark:border-[#404040] text-[#171717] dark:text-white text-xs font-medium rounded-full hover:bg-[#7B6A58] hover:text-white transition-colors cursor-pointer"
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-[#7B6A58] text-white flex items-center justify-center font-bold text-xs shrink-0 font-heading">
          U
        </div>
      )}
    </div>
  );
};

export default AiMessageItem;
