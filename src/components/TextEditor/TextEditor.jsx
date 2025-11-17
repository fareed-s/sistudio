import { useEditorStore } from "../../store/editorStore";

export default function TextEditor() {
  const { addObject } = useEditorStore();

  const addText = () => {
    addObject({
      id: Date.now(),
      type: "text",
      text: "My Text",
      x: 100,
      y: 100,
      width: 150,
      height: 50,
      rotate: 0,
      fontSize: 22,
    });
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="font-semibold mb-3">Text Editor</h2>
      <button
        className="bg-purple-600 text-white px-3 py-2 rounded-xl"
        onClick={addText}
      >
        Add Text
      </button>
    </div>
  );
}
