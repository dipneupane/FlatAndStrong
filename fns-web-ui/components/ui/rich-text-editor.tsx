"use client";

import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";
import {
  $isListNode,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  ListItemNode,
  ListNode,
  REMOVE_LIST_COMMAND,
} from "@lexical/list";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { EditorRefPlugin } from "@lexical/react/LexicalEditorRefPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { $isLinkNode, LinkNode, TOGGLE_LINK_COMMAND } from "@lexical/link";
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
  $isQuoteNode,
  HeadingNode,
  QuoteNode,
  type HeadingTagType,
} from "@lexical/rich-text";
import { $setBlocksType } from "@lexical/selection";
import {
  $createParagraphNode,
  $getRoot,
  $getSelection,
  $insertNodes,
  $isRangeSelection,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  COMMAND_PRIORITY_EDITOR,
  createCommand,
  DecoratorNode,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
  type EditorState,
  type LexicalEditor,
  type NodeKey,
  type SerializedLexicalNode,
  type Spread,
  type TextFormatType,
} from "lexical";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Code2,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import {
  type ChangeEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

// ── ImageNode ─────────────────────────────────────────────────────────────────

type SerializedImageNode = Spread<
  { src: string; alt: string },
  SerializedLexicalNode
>;

export class ImageNode extends DecoratorNode<ReactNode> {
  __src: string;
  __alt: string;

  static getType(): string {
    return "image";
  }

  static clone(node: ImageNode): ImageNode {
    return new ImageNode(node.__src, node.__alt, node.__key);
  }

  constructor(src: string, alt: string, key?: NodeKey) {
    super(key);
    this.__src = src;
    this.__alt = alt;
  }

  createDOM(): HTMLElement {
    return document.createElement("span");
  }

  updateDOM(): boolean {
    return false;
  }

  static importJSON(data: SerializedImageNode): ImageNode {
    return new ImageNode(data.src, data.alt);
  }

  exportJSON(): SerializedImageNode {
    return {
      ...super.exportJSON(),
      type: "image",
      version: 1,
      src: this.__src,
      alt: this.__alt,
    };
  }

  decorate(): ReactNode {
    return (
      <img
        src={this.__src}
        alt={this.__alt}
        className="my-1 inline-block max-h-64 max-w-full rounded align-middle"
      />
    );
  }
}

function $createImageNode(src: string, alt: string): ImageNode {
  return new ImageNode(src, alt);
}

// ── Commands ──────────────────────────────────────────────────────────────────

const INSERT_IMAGE_COMMAND = createCommand<{ src: string; alt: string }>(
  "INSERT_IMAGE_COMMAND"
);

// ── Plugins ───────────────────────────────────────────────────────────────────

function InitialValuePlugin({ value }: { value: string }) {
  const [editor] = useLexicalComposerContext();
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && value) {
      initialized.current = true;
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(value, "text/html");
        const nodes = $generateNodesFromDOM(editor, dom);
        const root = $getRoot();
        root.clear();
        root.select();
        $insertNodes(nodes);
      });
    }
  }, [value, editor]);

  return null;
}

function ImagesPlugin() {
  const [editor] = useLexicalComposerContext();
  useEffect(() => {
    return editor.registerCommand(
      INSERT_IMAGE_COMMAND,
      ({ src, alt }) => {
        $insertNodes([$createImageNode(src, alt)]);
        return true;
      },
      COMMAND_PRIORITY_EDITOR
    );
  }, [editor]);
  return null;
}

// ── Toolbar ───────────────────────────────────────────────────────────────────

const BLOCK_OPTIONS = [
  { value: "paragraph", label: "Paragraph" },
  { value: "h1", label: "Heading 1" },
  { value: "h2", label: "Heading 2" },
  { value: "h3", label: "Heading 3" },
  { value: "quote", label: "Quote" },
] as const;

function ToolbarPlugin({
  isHtmlMode,
  onToggleHtml,
}: {
  isHtmlMode: boolean;
  onToggleHtml: () => void;
}) {
  const [editor] = useLexicalComposerContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [blockType, setBlockType] = useState("paragraph");

  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");

  useEffect(() => {
    const offUndo = editor.registerCommand(
      CAN_UNDO_COMMAND,
      (can) => { setCanUndo(can); return false; },
      COMMAND_PRIORITY_CRITICAL
    );
    const offRedo = editor.registerCommand(
      CAN_REDO_COMMAND,
      (can) => { setCanRedo(can); return false; },
      COMMAND_PRIORITY_CRITICAL
    );
    return () => { offUndo(); offRedo(); };
  }, [editor]);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;

        setIsBold(selection.hasFormat("bold"));
        setIsItalic(selection.hasFormat("italic"));
        setIsUnderline(selection.hasFormat("underline"));
        setIsStrikethrough(selection.hasFormat("strikethrough"));
        setIsCode(selection.hasFormat("code"));

        const anchorNode = selection.anchor.getNode();

        if (anchorNode.getKey() === "root") {
          setBlockType("paragraph");
        } else {
          const element = anchorNode.getTopLevelElement();
          if (!element) {
            setBlockType("paragraph");
          } else if ($isListNode(element)) {
            setBlockType(element.getListType() === "bullet" ? "bullet" : "number");
          } else if ($isHeadingNode(element)) {
            setBlockType(element.getTag());
          } else if ($isQuoteNode(element)) {
            setBlockType("quote");
          } else {
            setBlockType("paragraph");
          }
        }

        const parent = anchorNode.getParent();
        setIsLink($isLinkNode(parent) || $isLinkNode(anchorNode));
      });
    });
  }, [editor]);

  const fmt = (type: TextFormatType) =>
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, type);

  function changeBlockType(value: string) {
    editor.update(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) return;
      if (value === "paragraph") {
        $setBlocksType(selection, () => $createParagraphNode());
      } else if (value === "quote") {
        $setBlocksType(selection, () => $createQuoteNode());
      } else {
        $setBlocksType(selection, () => $createHeadingNode(value as HeadingTagType));
      }
    });
  }

  function handleImageFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = ev.target?.result as string;
      editor.dispatchCommand(INSERT_IMAGE_COMMAND, { src, alt: file.name });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function applyLink() {
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, linkUrl || null);
    setShowLinkInput(false);
    setLinkUrl("");
  }

  const tbtn =
    "rounded p-1 hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
  const active = (on: boolean) =>
    cn(tbtn, on && "bg-accent text-accent-foreground");

  const selectValue = ["paragraph", "h1", "h2", "h3", "quote"].includes(blockType)
    ? blockType
    : "paragraph";

  return (
    <div className="border-b">
      <div className="flex flex-wrap items-center gap-0.5 px-2 py-1.5">

        {/* Undo / Redo */}
        <button type="button" title="Undo" disabled={!canUndo} className={tbtn}
          onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}>
          <Undo2 className="h-4 w-4" />
        </button>
        <button type="button" title="Redo" disabled={!canRedo} className={tbtn}
          onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}>
          <Redo2 className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-border" />

        {/* Block type */}
        <select
          value={selectValue}
          onChange={(e) => changeBlockType(e.target.value)}
          className="h-7 rounded border border-input bg-background px-1.5 text-xs focus:outline-none"
        >
          {BLOCK_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <div className="mx-1 h-4 w-px bg-border" />

        {/* Text formatting */}
        <button type="button" title="Bold" className={active(isBold)} onClick={() => fmt("bold")}>
          <Bold className="h-4 w-4" />
        </button>
        <button type="button" title="Italic" className={active(isItalic)} onClick={() => fmt("italic")}>
          <Italic className="h-4 w-4" />
        </button>
        <button type="button" title="Underline" className={active(isUnderline)} onClick={() => fmt("underline")}>
          <Underline className="h-4 w-4" />
        </button>
        <button type="button" title="Strikethrough" className={active(isStrikethrough)} onClick={() => fmt("strikethrough")}>
          <Strikethrough className="h-4 w-4" />
        </button>
        <button type="button" title="Inline Code" className={active(isCode)} onClick={() => fmt("code")}>
          <Code className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-border" />

        {/* Lists */}
        <button
          type="button"
          title="Bullet List"
          className={active(blockType === "bullet")}
          onClick={() =>
            blockType === "bullet"
              ? editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined)
              : editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)
          }
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          title="Numbered List"
          className={active(blockType === "number")}
          onClick={() =>
            blockType === "number"
              ? editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined)
              : editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)
          }
        >
          <ListOrdered className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-border" />

        {/* Alignment */}
        <button type="button" title="Align Left" className={tbtn}
          onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "left")}>
          <AlignLeft className="h-4 w-4" />
        </button>
        <button type="button" title="Align Center" className={tbtn}
          onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "center")}>
          <AlignCenter className="h-4 w-4" />
        </button>
        <button type="button" title="Align Right" className={tbtn}
          onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "right")}>
          <AlignRight className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-border" />

        {/* Link */}
        <button
          type="button"
          title={isLink ? "Remove Link" : "Insert Link"}
          className={active(isLink || showLinkInput)}
          onClick={() =>
            isLink
              ? editor.dispatchCommand(TOGGLE_LINK_COMMAND, null)
              : setShowLinkInput((v) => !v)
          }
        >
          <LinkIcon className="h-4 w-4" />
        </button>

        {/* Image upload */}
        <button type="button" title="Insert Image" className={tbtn}
          onClick={() => fileInputRef.current?.click()}>
          <ImageIcon className="h-4 w-4" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageFile}
        />

        {/* HTML source */}
        <button type="button" title="View / Edit HTML Source" className={active(isHtmlMode)}
          onClick={onToggleHtml}>
          <Code2 className="h-4 w-4" />
        </button>
      </div>

      {/* Link input row */}
      {showLinkInput && (
        <div className="flex items-center gap-2 border-t px-2 py-1.5">
          <input
            type="url"
            placeholder="https://example.com"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyLink()}
            autoFocus
            className="h-7 flex-1 rounded border border-input bg-background px-2 text-xs focus:outline-none"
          />
          <button
            type="button"
            onClick={applyLink}
            className="rounded bg-primary px-2 py-1 text-xs text-primary-foreground hover:bg-primary/90"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => { setShowLinkInput(false); setLinkUrl(""); }}
            className="rounded p-0.5 hover:bg-accent"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  autoFocus?: boolean;
}

export function RichTextEditor({
  value,
  onChange,
  className,
  autoFocus,
}: RichTextEditorProps) {
  const [isHtmlMode, setIsHtmlMode] = useState(false);
  const [htmlText, setHtmlText] = useState("");
  const currentHtmlRef = useRef("");
  const editorRef = useRef<LexicalEditor | null>(null);

  const initialConfig = {
    namespace: "RichTextEditor",
    nodes: [ListNode, ListItemNode, LinkNode, ImageNode, HeadingNode, QuoteNode],
    onError: (error: Error) => console.error(error),
    theme: {
      text: {
        bold: "font-bold",
        italic: "italic",
        underline: "underline",
        strikethrough: "line-through",
        code: "bg-muted rounded px-1 py-0.5 font-mono text-[0.875em]",
      },
      list: {
        ul: "list-disc pl-5",
        ol: "list-decimal pl-5",
        listitem: "my-0.5",
      },
      heading: {
        h1: "text-2xl font-bold my-1",
        h2: "text-xl font-semibold my-1",
        h3: "text-lg font-semibold my-1",
      },
      quote: "border-l-4 border-border pl-4 italic text-muted-foreground my-1",
      link: "text-primary underline cursor-pointer hover:text-primary/80",
    },
  };

  function toggleHtmlMode() {
    if (!isHtmlMode) {
      setHtmlText(currentHtmlRef.current);
      setIsHtmlMode(true);
    } else {
      const html = htmlText;
      const editor = editorRef.current;
      if (editor) {
        editor.update(() => {
          const parser = new DOMParser();
          const dom = parser.parseFromString(html, "text/html");
          const nodes = $generateNodesFromDOM(editor, dom);
          const root = $getRoot();
          root.clear();
          root.select();
          $insertNodes(nodes);
        });
        currentHtmlRef.current = html;
        onChange?.(html);
      }
      setIsHtmlMode(false);
    }
  }

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className={cn("rounded-md border bg-background", className)}>
        <ToolbarPlugin isHtmlMode={isHtmlMode} onToggleHtml={toggleHtmlMode} />

        {/* Rich text area — hidden in HTML mode but kept mounted so editor state is preserved */}
        <div className={cn(isHtmlMode && "hidden")}>
          <div className="relative">
            <RichTextPlugin
              contentEditable={
                <ContentEditable className=" min-h-[140px] p-3 text-sm outline-none" />
              }
              placeholder={
                <div className="pointer-events-none absolute left-3 top-3 text-sm text-muted-foreground">
                  Enter text...
                </div>
              }
              ErrorBoundary={LexicalErrorBoundary}
            />
          </div>
        </div>

        {/* HTML source editor */}
        {isHtmlMode && (
          <textarea
            value={htmlText}
            onChange={(e) => setHtmlText(e.target.value)}
            className="min-h-[150px] w-full resize-y p-3 font-mono text-xs outline-none"
            spellCheck={false}
          />
        )}

        <HistoryPlugin />
        <ListPlugin />
        <LinkPlugin />
        <OnChangePlugin
          onChange={(editorState: EditorState, editor: LexicalEditor) => {
            editorState.read(() => {
              const html = $generateHtmlFromNodes(editor);
              currentHtmlRef.current = html;
              if (!isHtmlMode) onChange?.(html);
            });
          }}
        />
        <InitialValuePlugin value={value ?? ""} />
        <ImagesPlugin />
        <EditorRefPlugin editorRef={editorRef} />
        {autoFocus && <AutoFocusPlugin />}
      </div>
    </LexicalComposer>
  );
}
