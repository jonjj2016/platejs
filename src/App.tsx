import { Plate, usePlateEditor } from "platejs/react";

// import { FixedToolbar } from "@/src/components/ui/fixed-toolbar";
// import { MarkToolbarButton } from "@/src/components/ui/mark-toolbar-button";
import { Editor, EditorContainer } from '@/components/ui/editor';


const App = () => {
  const editor = usePlateEditor(); // Initializes the editor instance

  return (
    <Plate editor={editor}>
      <EditorContainer>
        <Editor placeholder="Type your amazing content here..." />
      </EditorContainer>
    </Plate>
  )
}

export default App