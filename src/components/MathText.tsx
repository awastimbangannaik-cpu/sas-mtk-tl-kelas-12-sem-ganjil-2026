import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Token {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const len = input.length;

  while (i < len) {
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        tokens.push({ type: 'display', content: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        tokens.push({ type: 'inline', content: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    const nextDollar = input.indexOf('$', i);
    if (nextDollar === -1) {
      tokens.push({ type: 'text', content: input.slice(i) });
      break;
    } else {
      if (nextDollar > i) {
        tokens.push({ type: 'text', content: input.slice(i, nextDollar) });
      } else {
        // Unmatched single '$' literal
        tokens.push({ type: 'text', content: '$' });
        i += 1;
        continue;
      }
      i = nextDollar;
    }
  }

  return tokens;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const paragraphs = text.split('\n');

  return (
    <div className={`math-prose space-y-2 ${className}`}>
      {paragraphs.map((para, pIdx) => {
        if (!para.trim()) return null;
        const tokens = tokenizeMath(para);
        return (
          <p key={pIdx} className="leading-relaxed">
            {tokens.map((tok, tIdx) => {
              if (tok.type === 'text') {
                return <React.Fragment key={tIdx}>{tok.content}</React.Fragment>;
              }
              try {
                const html = katex.renderToString(tok.content, {
                  displayMode: tok.type === 'display',
                  throwOnError: false,
                  strict: false,
                });
                if (tok.type === 'display') {
                  return (
                    <span
                      key={tIdx}
                      className="block my-2 max-w-full overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />
                  );
                }
                return (
                  <span
                    key={tIdx}
                    className="inline-block max-w-full align-middle"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              } catch {
                return <span key={tIdx}>{tok.content}</span>;
              }
            })}
          </p>
        );
      })}
    </div>
  );
};
