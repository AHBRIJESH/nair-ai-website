const isList = (block) => /^- /.test(block);

/** Shows article text: "## " starts a heading, "- " a list and "> " a quote. */
export function ArticleText({ text }) {
  const blocks = (text || '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  return blocks.map((block, index) => {
    if (block.startsWith('## ')) {
      return (
        <h2 key={index} className="h3" style={{ fontSize: '30px', marginTop: '38px' }}>
          {block.slice(3)}
        </h2>
      );
    }
    if (isList(block)) {
      return (
        <ul key={index} style={{ listStyle: 'disc', paddingLeft: '24px', marginTop: '14px' }}>
          {block.split('\n').map((line, position) => (
            <li key={position} style={{ padding: '4px 0' }}>
              {line.replace(/^- /, '')}
            </li>
          ))}
        </ul>
      );
    }
    if (block.startsWith('> ')) {
      return (
        <blockquote
          key={index}
          style={{ margin: '30px 0', font: '700 27px/1.4 Manrope,sans-serif', color: '#0D2A6B' }}
        >
          {block.slice(2)}
        </blockquote>
      );
    }
    return (
      <p key={index} style={{ marginTop: '16px', whiteSpace: 'pre-line' }}>
        {block}
      </p>
    );
  });
}
