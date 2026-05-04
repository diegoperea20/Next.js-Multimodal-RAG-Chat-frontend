"use client";

import Image from "next/image";

export interface Message {
  type:
    | "user_message"
    | "agent_message"
    | "sources"
    | "stream_start"
    | "stream_chunk"
    | "stream_complete"
    | "error"
    | "image";
  message?: string;
  query?: string;
  sources?: string[];
  context_preview?: string;
  chunk?: string;
  text_sources?: TextSource[];
  image_sources?: ImageSource[];
  source?: string;
  base64?: string;
  has_image?: boolean;
}

export interface TextSource {
  source: string;
  content: string;
  chunk_index?: number;
}

export interface ImageSource {
  source: string;
  base64?: string;
  page?: number;
  parent_pdf?: string;
  has_image?: boolean;
}

interface ChatMessageProps {
  message: Message;
  currentStream?: string;
}

export default function ChatMessage({ message, currentStream }: ChatMessageProps) {
  const renderMessage = () => {
    switch (message.type) {
      case "user_message":
        return (
          <div className="bg-blue-500 text-white px-4 py-2 rounded-lg max-w-2xl">
            <div className="font-semibold text-sm mb-1 text-blue-200">
              You:
            </div>
            <div>{message.message}</div>
          </div>
        );

      case "agent_message":
        return (
          <div className="bg-gray-700 text-white px-4 py-2 rounded-lg max-w-2xl">
            <div className="font-semibold text-sm mb-1 text-gray-300">
              Assistant:
            </div>
            <div className="whitespace-pre-wrap">{message.message}</div>
          </div>
        );

      case "sources":
        return (
          <div className="bg-emerald-900 text-emerald-100 border border-emerald-600 px-4 py-2 rounded-lg max-w-2xl">
            <div className="font-semibold text-sm mb-2 text-emerald-200">
              📚 Fuentes encontradas:
            </div>
            
            {/* Text sources */}
            {message.text_sources && message.text_sources.length > 0 && (
              <div className="mb-3">
                <div className="text-xs text-emerald-300 mb-1">Documentos de texto:</div>
                {message.text_sources.map((src, i) => (
                  <div key={i} className="ml-2 text-sm mb-1">
                    <span className="font-medium">{src.source}</span>
                    {src.chunk_index !== undefined && (
                      <span className="text-emerald-400 text-xs ml-1">
                        (chunk {src.chunk_index})
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            {/* Image sources indicator */}
            {message.image_sources && message.image_sources.length > 0 && (
              <div className="mt-2">
                <div className="text-xs text-emerald-300 mb-1">Imágenes relevantes:</div>
                {message.image_sources.map((src, i) => (
                  <div key={i} className="ml-2 text-sm">
                    <span className="font-medium">{src.source}</span>
                    {src.has_image && (
                      <span className="text-emerald-400 text-xs ml-1">📷</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case "image":
        return (
          <div className="bg-gray-800 border border-gray-600 px-3 py-2 rounded-lg max-w-md">
            <div className="text-xs text-gray-400 mb-1">
              📷 {message.source}
            </div>
            {message.base64 && (
              <div className="relative w-full h-48 rounded overflow-hidden">
                <Image
                  src={`data:image/jpeg;base64,${message.base64}`}
                  alt={message.source || "Retrieved image"}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            )}
          </div>
        );

      case "error":
        return (
          <div className="bg-red-900 text-red-100 border border-red-600 px-4 py-2 rounded-lg max-w-2xl">
            <div className="font-semibold text-sm mb-1 text-red-200">
              ⚠️ Error:
            </div>
            <div>{message.message}</div>
          </div>
        );

      case "stream_chunk":
        return null; // Handled separately

      default:
        return null;
    }
  };

  return (
    <div className={`flex ${message.type === "user_message" ? "justify-end" : "justify-start"}`}>
      {renderMessage()}
    </div>
  );
}
