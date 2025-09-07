"use client";

import { Textarea } from "@/components/ui/textarea";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function CodeEditor({ value, onChange }: CodeEditorProps) {
  return (
    <div className="relative">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-code h-64 resize-none bg-muted/50 text-sm"
        placeholder="Write your code here..."
      />
    </div>
  );
}
