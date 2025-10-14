import React, { useCallback, useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Heading from "@tiptap/extension-heading";
import Image from "@tiptap/extension-image";
import Highlight from "@tiptap/extension-highlight";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code,
  Quote, Link as LinkIcon, Image as ImageIcon, List, ListOrdered,
  Undo2, Redo2, Highlighter, Eraser, Upload, Download
} from "lucide-react";

const Btn = ({ onClick, active, label, Icon }: {onClick:()=>void;active?:boolean;label:string;Icon:any}) => (
  <button
    onClick={onClick}
    title={label}
    className={`p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800
                ${active ? "bg-gray-200 dark:bg-gray-700" : ""}`}
  >
    <Icon className="w-4 h-4" />
  </button>
);

export default function WysiwygEditor() {
  const [html, setHtml] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: false }),
      Heading.configure({ levels: [1, 2, 3] }),
      Underline, TextStyle, Color, Highlight, Image,
      Link.configure({ openOnClick: true, autolink: true, linkOnPaste: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Escreva algo incrível…" })
    ],
    content: localStorage.getItem("sharkwys-content") || "<p>Comece a digitar…</p>",
    onUpdate: ({ editor }) => {
      const current = editor.getHTML();
      setHtml(current);
      localStorage.setItem("sharkwys-content", current);
    }
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href;
    const url = window.prompt("Cole o link:", previous || "https://");
    if (url === null) return;
    if (url === "") editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  const addImageByUrl = useCallback(() => {
    const url = window.prompt("URL da imagem:");
    if (url) editor?.chain().focus().setImage({ src: url }).run();
  }, [editor]);

  const pickImage = () => fileRef.current?.click();
  const onPicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => editor?.chain().focus().setImage({ src: reader.result as string }).run();
    reader.readAsDataURL(file);
  };

  const exportHTML = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sharkwys-export.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const data = editor?.getJSON();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sharkwys-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!editor) return <div className="text-gray-500">Carregando editor...</div>;

  return (
    <div className="space-y-5 text-gray-800 dark:text-gray-100">
      <div className="flex flex-wrap gap-1 border rounded-xl p-2 bg-gray-50 dark:bg-gray-900 shadow-sm">
        <Btn label="Negrito" onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} Icon={Bold}/>
        <Btn label="Itálico" onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} Icon={Italic}/>
        <Btn label="Sublinhado" onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} Icon={UnderlineIcon}/>
        <Btn label="Tachado" onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} Icon={Strikethrough}/>
        <Btn label="Citação" onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} Icon={Quote}/>
        <Btn label="Código" onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive("codeBlock")} Icon={Code}/>
        <Btn label="Lista" onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} Icon={List}/>
        <Btn label="Ordenada" onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} Icon={ListOrdered}/>
        <Btn label="Link" onClick={setLink} Icon={LinkIcon}/>
        <Btn label="Imagem URL" onClick={addImageByUrl} Icon={ImageIcon}/>
        <Btn label="Imagem arquivo" onClick={pickImage} Icon={Upload}/>
        <input ref={fileRef} type="file" accept="image/*" onChange={onPicked} className="hidden"/>
        <Btn label="Marca-texto" onClick={() => editor.chain().focus().toggleHighlight().run()} active={editor.isActive("highlight")} Icon={Highlighter}/>
        <Btn label="Limpar" onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()} Icon={Eraser}/>
        <Btn label="Undo" onClick={() => editor.chain().focus().undo().run()} Icon={Undo2}/>
        <Btn label="Redo" onClick={() => editor.chain().focus().redo().run()} Icon={Redo2}/>
      </div>

      <div className="border rounded-xl p-4 min-h-[300px] sm:min-h-[400px] md:min-h-[500px]
                      bg-white dark:bg-gray-950 prose dark:prose-invert max-w-none">
        <EditorContent editor={editor} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={exportHTML} className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm bg-sky-600 text-white hover:bg-sky-700">
          <Download className="w-4 h-4" /> Exportar HTML
        </button>
        <button onClick={exportJSON} className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm border hover:bg-gray-100 dark:hover:bg-gray-800">
          <Download className="w-4 h-4" /> Exportar JSON
        </button>
      </div>
    </div>
  );
}
