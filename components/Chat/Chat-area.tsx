"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Menu, Video, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { videoService } from "@/api/videoService";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  videoUrl?: string;
  videoName?: string;
  processedVideoUrl?: string;
  timestamp: Date;
}

interface ChatAreaProps {
  chatId: string;
  onMenuClick?: () => void;
}

export function ChatArea({ chatId, onMenuClick }: ChatAreaProps) {
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setSelectedVideo(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleRemoveVideo = () => {
    setSelectedVideo(null);
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview);
      setVideoPreview(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = async () => {
    if (selectedVideo && videoPreview) {
      // Thêm user message
      const userMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        content: "Đã gửi video ngôn ngữ ký hiệu",
        videoUrl: videoPreview,
        videoName: selectedVideo.name,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsProcessing(true);

      // Clear input
      setSelectedVideo(null);
      setVideoPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      try {
        // Gọi API để xử lý video
        const response = await videoService.processVideo(selectedVideo);

        if (response && response.success) {
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: "ai",
            content: `Video đã được xử lý thành công!`,
            processedVideoUrl:
              response.video_url || response.transcription?.video_url,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, aiMessage]);
        } else {
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            type: "ai",
            content: `Lỗi: Server không trả về dữ liệu hợp lệ`,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, errorMessage]);
        }
      } catch (error) {
        console.error("Error processing video:", error);
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "ai",
          content: "Đã có lỗi xảy ra khi xử lý video. Vui lòng thử lại.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Mobile Header */}
      <div className="md:hidden border-b border-border p-4 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="rounded-xl"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold bg-gradient-to-r from-galaxy-purple via-galaxy-blue to-galaxy-pink bg-clip-text text-transparent">
          HAND TALK A.I+
        </h1>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center min-h-[400px]">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-galaxy-purple/20 to-galaxy-blue/20 rounded-full flex items-center justify-center">
                  <Video className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold bg-gradient-to-r from-galaxy-purple via-galaxy-blue to-galaxy-pink bg-clip-text text-transparent">
                    Tải lên Video Ngôn ngữ Ký hiệu
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Tải lên video ngôn ngữ ký hiệu của bạn và AI sẽ dịch nó
                    thành văn bản cho bạn.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 md:space-y-8">
              {messages.map((message) => (
                <div key={message.id} className="flex gap-3 md:gap-4">
                  {message.type === "ai" && (
                    <div className="h-8 w-8 flex-shrink-0 bg-gradient-to-br from-galaxy-purple to-galaxy-blue rounded-full flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    {message.type === "ai" && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium bg-gradient-to-r from-galaxy-purple to-galaxy-blue bg-clip-text text-transparent">
                          HAND TALK A.I+
                        </span>
                        <Badge
                          variant="secondary"
                          className="h-5 px-1.5 rounded-full"
                        >
                          <svg
                            className="w-3 h-3"
                            viewBox="0 0 12 12"
                            fill="currentColor"
                          >
                            <path
                              d="M10.5 3L4.5 9L1.5 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Badge>
                      </div>
                    )}
                    {message.videoUrl && (
                      <div className="relative bg-card border border-border rounded-xl overflow-hidden max-w-sm">
                        <video
                          src={message.videoUrl}
                          className="w-full h-48 object-cover"
                          controls
                        />
                        <div className="p-2 bg-muted/50">
                          <p className="text-xs text-muted-foreground truncate">
                            {message.videoName}
                          </p>
                        </div>
                      </div>
                    )}
                    {message.processedVideoUrl && (
                      <div className="relative bg-card border border-border rounded-xl overflow-hidden max-w-sm">
                        <video
                          src={message.processedVideoUrl}
                          className="w-full h-48 object-cover"
                          controls
                        />
                        <div className="p-2 bg-muted/50">
                          <p className="text-xs text-muted-foreground truncate">
                            Video đã được xử lý
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="prose prose-sm max-w-none">
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {message.content}
                      </p>
                    </div>
                  </div>
                  {message.type === "user" && (
                    <div className="h-8 w-8 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold">B</span>
                    </div>
                  )}
                </div>
              ))}
              {isProcessing && (
                <div className="flex gap-3 md:gap-4">
                  <div className="h-8 w-8 flex-shrink-0 bg-gradient-to-br from-galaxy-purple to-galaxy-blue rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium bg-gradient-to-r from-galaxy-purple to-galaxy-blue bg-clip-text text-transparent">
                        HAND TALK A.I+
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-3 md:p-6">
        <div className="max-w-4xl mx-auto space-y-3">
          {/* Video Preview */}
          {videoPreview && (
            <div className="relative bg-card border-2 border-primary/20 rounded-2xl p-3 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="relative flex-shrink-0">
                  <video
                    src={videoPreview}
                    className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl"
                    controls={false}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {selectedVideo?.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedVideo &&
                      `${(selectedVideo.size / 1024 / 1024).toFixed(2)} MB`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleRemoveVideo}
                  className="flex-shrink-0 h-8 w-8 rounded-xl hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Input Controls */}
          <div className="relative flex items-center gap-2 md:gap-3 bg-card border-2 border-primary/20 rounded-3xl p-3 md:p-4 shadow-lg shadow-primary/5">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoSelect}
              className="hidden"
              id="video-upload"
            />

            <label
              htmlFor="video-upload"
              className="flex-1 flex items-center gap-3 cursor-pointer py-2 px-3 hover:bg-accent/50 rounded-2xl transition-colors"
            >
              <Video className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm text-muted-foreground">
                {selectedVideo
                  ? "Đã chọn video, nhấn gửi hoặc đổi video khác"
                  : "Nhấn để tải lên video ngôn ngữ ký hiệu..."}
              </span>
            </label>

            <Button
              size="icon"
              onClick={handleSend}
              disabled={!selectedVideo || isProcessing}
              className="flex-shrink-0 bg-gradient-to-br from-galaxy-purple to-galaxy-blue hover:from-galaxy-purple/90 hover:to-galaxy-blue/90 rounded-full h-10 w-10 md:h-11 md:w-11 shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
