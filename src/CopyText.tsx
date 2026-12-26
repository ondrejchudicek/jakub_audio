import { useState } from "react";

export default function CopyText({ text }: { text: string }) {
  const [currentText, setCurrentText] = useState(text);

  return (
    <p
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCurrentText("Zkopírováno");
        setTimeout(() => setCurrentText(text), 2000);
      }}
      className="cursor-pointer"
    >
      <h3>{currentText}</h3>
    </p>
  );
}
