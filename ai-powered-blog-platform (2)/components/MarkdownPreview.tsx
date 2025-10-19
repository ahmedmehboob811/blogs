
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownPreviewProps {
  content: string;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content }) => {
  return (
    <ReactMarkdown
      children={content}
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({node, ...props}) => <h1 className="text-4xl font-bold my-6 border-b border-gray-700 pb-2" {...props} />,
        h2: ({node, ...props}) => <h2 className="text-3xl font-bold my-5 border-b border-gray-700 pb-2" {...props} />,
        h3: ({node, ...props}) => <h3 className="text-2xl font-bold my-4" {...props} />,
        p: ({node, ...props}) => <p className="my-4 leading-relaxed" {...props} />,
        a: ({node, ...props}) => <a className="text-primary-400 hover:underline" {...props} />,
        ul: ({node, ...props}) => <ul className="list-disc list-inside my-4 pl-4 space-y-2" {...props} />,
        ol: ({node, ...props}) => <ol className="list-decimal list-inside my-4 pl-4 space-y-2" {...props} />,
        li: ({node, ...props}) => <li className="pl-2" {...props} />,
        blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-primary-500 pl-4 my-4 italic text-gray-400" {...props} />,
        code: ({node, inline, className, children, ...props}) => {
          const match = /language-(\w+)/.exec(className || '')
          return !inline ? (
            <pre className="bg-gray-800 p-4 rounded-md my-4 overflow-x-auto">
              <code className={className} {...props}>{children}</code>
            </pre>
          ) : (
            <code className="bg-gray-700 text-primary-300 px-1 py-0.5 rounded-md" {...props}>
              {children}
            </code>
          )
        },
        table: ({node, ...props}) => <table className="table-auto my-6 w-full border-collapse border border-gray-700" {...props} />,
        thead: ({node, ...props}) => <thead className="bg-gray-800" {...props} />,
        th: ({node, ...props}) => <th className="border border-gray-600 px-4 py-2 text-left" {...props} />,
        td: ({node, ...props}) => <td className="border border-gray-600 px-4 py-2" {...props} />,
      }}
    />
  );
};

export default MarkdownPreview;
