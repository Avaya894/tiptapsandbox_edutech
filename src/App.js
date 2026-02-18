import "./styles.scss";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import jsonData from "./semantic.json";

export default function App() {
  const jsonString = `[
    {
      "chapter_id": "502f9909-4052-46b7-ae7c-748484c756c7",
      "topic_id": "08149474-3074-4fd5-ad4e-7dc8b1c8ca6e",
      "chapter_name": "Me and My Family",
      "content": {
        "content": [
          { "type": "heading", "attrs": { "level": 2, "textAlign": "left" }, "content": [ { "type": "text", "text": "Me and My Family" } ] },
          { "type": "paragraph", "attrs": { "textAlign": "left", "class": null }, "content": [ { "type": "text", "text": "60 minutes (1 period)" } ] }
        ]
      }
    }
  ]`;

  // const chapters = JSON.parse(jsonString);
  const chapters = jsonData;

  // Initial JSON content
  const initialJson = {
    type: "doc",
    content: chapters[2].content.content,
  };

  // Editor instance
  const editor = useEditor({
    extensions: [StarterKit],
    content: initialJson, // load initial JSON
    editorProps: {
      attributes: {
        class: "Editor",
      },
    },
  });

  return (
    <div className="App">
      <EditorContent editor={editor} />
    </div>
  );
}
