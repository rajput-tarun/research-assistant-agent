import React, { useRef, useEffect } from 'react';
import { Send, MessageSquare, Brain, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // Import react-markdown
import remarkGfm from 'remark-gfm'; // Optional: for GitHub Flavored Markdown

const ChatSection = ({ messages, input, isProcessing, setInput, handleSubmit, onStop, onExport }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const Message = ({ message }) => {
    const isUser = message.type === 'user';

    return (
      <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
            isUser ? 'bg-blue-600 text-white' : 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
          }`}
        >
          {isUser ? <div className="w-4 h-4 bg-white rounded-full" /> : <Brain className="w-4 h-4" />}
        </div>
        <div className={`flex-1 ${isUser ? 'flex justify-end' : ''}`}>
          <div
            className={`max-w-[80%] p-3 rounded-2xl ${
              isUser
                ? 'bg-blue-600 text-white rounded-br-md'
                : 'bg-gray-800/70 border border-gray-600/50 rounded-bl-md shadow-lg text-white'
            }`}
          >
            <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {/* Replace plain text rendering with ReactMarkdown */}
              <ReactMarkdown
                remarkPlugins={[remarkGfm]} // Optional: enables GFM features like tables
                components={{
                  // Customize rendering of Markdown elements if needed
                  code({ node, inline, className, children, ...props }) {
                    return inline ? (
                      <code className="bg-gray-700/50 px-1 py-0.5 rounded text-sm" {...props}>
                        {children}
                      </code>
                    ) : (
                      <pre className="bg-gray-700/50 p-3 rounded-lg overflow-x-auto">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    );
                  },
                  a({ href, children }) {
                    return (
                      <a
                        href={href}
                        className="text-blue-400 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {children}
                      </a>
                    );
                  },
                  ul({ children }) {
                    return <ul className="list-disc list-inside my-2">{children}</ul>;
                  },
                  ol({ children }) {
                    return <ol className="list-decimal list-inside my-2">{children}</ol>;
                  },
                  h1({ children }) {
                    return <h1 className="text-2xl font-bold my-2">{children}</h1>;
                  },
                  h2({ children }) {
                    return <h2 className="text-xl font-semibold my-2">{children}</h2>;
                  },
                  h3({ children }) {
                    return <h3 className="text-lg font-medium my-2">{children}</h3>;
                  },
                  p({ children }) {
                    return <p className="my-1">{children}</p>;
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>

            {message.hasChart && (
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-900/50 to-gray-800/50 rounded-lg border border-blue-700/30">
                <div className="text-sm text-blue-200 mb-2">Publication Trends</div>
                <Chart data={message.chartData} />
              </div>
            )}

            {message.sources && (
              <div className="mt-3 pt-3 border-t border-gray-600/30">
                <p className="text-xs text-gray-400 mb-2">Sources:</p>
                <div className="flex flex-wrap gap-2">
                  {message.sources.map((source, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-gray-700/70 text-gray-300 text-xs rounded-full border border-gray-600/30"
                    >
                      {source.title} ({source.count})
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className={`text-xs mt-2 ${isUser ? 'text-blue-200' : 'text-gray-400'}`}>
              {message.timestamp.toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const ProcessingIndicator = () => (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-700 text-white">
        <Brain className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <div className="max-w-[80%] p-3 rounded-2xl bg-gray-800/70 border border-gray-600/50 rounded-bl-md shadow-lg text-white">
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
            <span className="text-sm text-gray-300">Agent is processing your request...</span>
          </div>
          <div className="mt-2 flex gap-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );

  const Chart = ({ data }) => {
    const entries = Object.entries(data || {}).sort((a,b) => Number(a[0]) - Number(b[0]));
    const values = entries.map(([,v]) => Number(v));
    const maxVal = Math.max(1, ...values);
    const width = 500;
    const height = 180;
    const padding = 32;
    const barWidth = (width - padding * 2) / Math.max(1, entries.length);
    return (
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="bg-gray-900/50 rounded border border-gray-600/30">
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#4B5563" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#4B5563" />
        {/* Bars */}
        {entries.map(([year, value], idx) => {
          const barHeight = ((value / maxVal) * (height - padding * 2));
          const x = padding + idx * barWidth + barWidth * 0.1;
          const y = (height - padding) - barHeight;
          const w = barWidth * 0.8;
          return (
            <g key={year}>
              <rect x={x} y={y} width={w} height={barHeight} fill="#60A5FA" />
              <text x={x + w / 2} y={height - padding + 14} textAnchor="middle" fontSize="10" fill="#9CA3AF">{year}</text>
              <text x={x + w / 2} y={y - 4} textAnchor="middle" fontSize="10" fill="#E5E7EB">{value}</text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="bg-gray-900/70 backdrop-blur-sm rounded-2xl border border-blue-800/30 shadow-2xl h-[calc(100vh-70px)] flex flex-col">
      <div className="p-4 border-b border-gray-700/50 flex items-center gap-2">
        <MessageSquare className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold text-white">Research Assistant</h3>
        <div className="ml-auto flex items-center gap-2">
          {isProcessing && (
            <button onClick={onStop} className="px-3 py-1.5 text-xs bg-red-700/60 hover:bg-red-700/80 text-white rounded">Stop</button>
          )}
          <button onClick={onExport} className="px-3 py-1.5 text-xs bg-gray-700/60 hover:bg-gray-700/80 text-white rounded">Export</button>
          {isProcessing && (
            <div className="flex items-center gap-2 text-sm text-blue-400 ml-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Processing...</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-900/50 to-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-700/30">
              <MessageSquare className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Start a Conversation</h3>
            <p className="text-sm text-gray-400 max-w-md mx-auto">
              Ask me about research papers, trends, datasets, or any academic topic. I'll use various tools to provide comprehensive answers.
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <Message key={message.id} message={message} />
            ))}
            {isProcessing && <ProcessingIndicator />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-700/50">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me about research papers, trends, datasets..."
            className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
          >
            {isProcessing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isProcessing ? 'Processing...' : 'Send'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatSection;