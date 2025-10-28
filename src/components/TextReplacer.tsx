import { useState } from "react";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

export default function TextReplacer() {
  const [originalText, setOriginalText] = useState("");
  const [phraseToFind, setPhraseToFind] = useState("Your Trusted Partner in Cutting-Edge Backup, Data Resiliency and Cybersecurity");
  const [replacementText, setReplacementText] = useState("");
  const [appliedText, setAppliedText] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  const handleApply = () => {
    if (!originalText || !phraseToFind || !replacementText) return;
    
    const regex = new RegExp(phraseToFind, "gi");
    const replaced = originalText.replace(regex, replacementText);
    setAppliedText(replaced);
  };

  const handleCopyToClipboard = async () => {
    try {
      // Try modern clipboard API first
      await navigator.clipboard.writeText(appliedText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      // Fallback for when clipboard API is blocked
      const textArea = document.createElement("textarea");
      textArea.value = appliedText;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      } catch (fallbackErr) {
        console.error("Failed to copy text:", fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const getPreviewWithHighlights = () => {
    if (!originalText || !phraseToFind) return originalText;
    
    const regex = new RegExp(`(${phraseToFind})`, "gi");
    const parts = originalText.split(regex);
    
    return parts.map((part, index) => {
      if (part.toLowerCase() === phraseToFind.toLowerCase()) {
        return (
          <span key={index} className="bg-yellow-200 dark:bg-yellow-900 px-1 rounded">
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const matchCount = originalText && phraseToFind 
    ? (originalText.match(new RegExp(phraseToFind, "gi")) || []).length 
    : 0;

  const isFormValid = originalText && phraseToFind && replacementText;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
            Text Replacement Tool
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Find and replace specific phrases in your text with ease
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card className="p-6 space-y-6 bg-white dark:bg-slate-800 shadow-lg">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="original-text" className="text-base font-semibold">
                  Original Text
                </Label>
                <Badge variant="secondary" className="text-xs">
                  {originalText.length} characters
                </Badge>
              </div>
              <Textarea
                id="original-text"
                placeholder="Enter or paste your text here..."
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                className="min-h-[200px] resize-none"
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="phrase-to-find" className="text-base font-semibold">
                    Phrase to Find
                  </Label>
                  {matchCount > 0 && (
                    <Badge className="text-xs">
                      {matchCount} {matchCount === 1 ? "match" : "matches"}
                    </Badge>
                  )}
                </div>
                <Input
                  id="phrase-to-find"
                  placeholder="Enter the phrase you want to replace"
                  value={phraseToFind}
                  onChange={(e) => setPhraseToFind(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="replacement-text" className="text-base font-semibold">
                  Replacement Text
                </Label>
                <Input
                  id="replacement-text"
                  placeholder="Enter the replacement text"
                  value={replacementText}
                  onChange={(e) => setReplacementText(e.target.value)}
                />
              </div>
            </div>

            <Button 
              onClick={handleApply} 
              disabled={!isFormValid}
              className="w-full"
              size="lg"
            >
              Apply Replacement
            </Button>
          </Card>

          {/* Preview Section */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4 bg-white dark:bg-slate-800 shadow-lg">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">
                  Preview (Matches Highlighted)
                </Label>
                {matchCount > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-200 dark:bg-yellow-900 rounded"></div>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      Highlighted
                    </span>
                  </div>
                )}
              </div>
              <div className="min-h-[200px] p-4 bg-slate-50 dark:bg-slate-900 rounded-md border border-slate-200 dark:border-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                {originalText ? getPreviewWithHighlights() : (
                  <span className="text-slate-400 dark:text-slate-500 italic">
                    Your preview will appear here...
                  </span>
                )}
              </div>
            </Card>

            {appliedText && (
              <Card className="p-6 space-y-4 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-900 shadow-lg">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold text-green-900 dark:text-green-100">
                    Result
                  </Label>
                  <Badge variant="outline" className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                    Replaced
                  </Badge>
                </div>
                <div className="min-h-[200px] p-4 bg-white dark:bg-slate-900 rounded-md border border-green-200 dark:border-green-800 text-sm leading-relaxed whitespace-pre-wrap">
                  {appliedText}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyToClipboard}
                  className="w-full"
                >
                  {copySuccess ? "✓ Copied!" : "Copy to Clipboard"}
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}