import { useState } from "react";
import remarkBreaks from "remark-breaks";
import ReactMarkdown from "react-markdown";
import "./index.css";

const markdown = `# Welcome to my React Markdown Previewer

## This is a sub-heading...

There's also [links](https://www.freecodecamp.org)

Heres some code, \`<div></div>\`, between 2 backticks.

- And of course there are list
  - Some are bulleted.
    - With different indentation levels. 
      - That look like this.
      
You can also make text **bold**... whoa!
Or _italic_.
> Block Quotes!


![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)
  

\`\`\`javascript
  const saludo = "Hola mundo";
  console.log(saludo);
  \`\`\`

`;
function Markdown() {
  const [initialMarkdown, setMarkdown] = useState(markdown);

  return (
    <div className="container">
      <div className="editorWrap">
        <div className="toolbar">
          <h1>Markdown Editor</h1>
        </div>
        <textarea
          name="editor"
          id="editor"
          value={initialMarkdown}
          onChange={(e) => setMarkdown(e.target.value)}
        ></textarea>
      </div>
      <div className="previewWrap">
        <div className="toolbar">
          <h1>Preview</h1>
        </div>
        <div id="preview">
          <ReactMarkdown remarkPlugins={[remarkBreaks]}>
            {initialMarkdown}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export default Markdown;
