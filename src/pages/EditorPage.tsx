import WysiwygEditor from "../components/WysiwygEditor";

export default function EditorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-900 dark:to-slate-950 p-8">
      <h1 className="text-3xl font-bold mb-4 text-center">📝 WYSIWYG Premium</h1>
      <WysiwygEditor />
    </div>
  );
}
