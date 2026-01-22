"use client";

import {
  Plus,
  Search,
  MessageSquare,
  Settings,
  Trash2,
  Edit,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SidebarProps {
  selectedChat: string;
  onSelectChat: (chatId: string) => void;
  onClose?: () => void;
}

const conversations = [
  { id: "ui-ux-design", title: "UI UX Design là gì?" },
  { id: "pos-system", title: "Tạo Hệ thống POS" },
  {
    id: "create-chatbot-gpt",
    title: "Tạo Chatbot GPT...",
    highlighted: true,
  },
  { id: "chat-gpt-work", title: "Chat GPT hoạt động như thế nào?" },
  { id: "react-hooks", title: "React Hooks Best Practices" },
];

const olderConversations = [
  { id: "crypto-lending", title: "Ứng dụng cho vay Crypto" },
  { id: "operator-grammar", title: "Các loại ngữ pháp toán tử" },
  { id: "min-states", title: "Min States cho Binary DFA" },
];

export function Sidebar({ selectedChat, onSelectChat, onClose }: SidebarProps) {
  const handleSelectChat = (chatId: string) => {
    onSelectChat(chatId);
    // Close sidebar on mobile after selecting a chat
    if (onClose) {
      onClose();
    }
  };
  return (
    <div className="w-full md:w-80 h-full border-r border-border bg-card flex flex-col md:rounded-r-3xl overflow-hidden">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-border">
        <h1 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 bg-gradient-to-r from-galaxy-purple via-galaxy-blue to-galaxy-pink bg-clip-text text-transparent">
          HAND TALK A.I+
        </h1>
        <div className="flex gap-2">
          <Button className="flex-1 bg-gradient-to-r from-galaxy-purple to-galaxy-blue hover:from-galaxy-purple/90 hover:to-galaxy-blue/90 text-primary-foreground rounded-2xl shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4 mr-2" />
            Trò chuyện mới
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-gradient-to-br from-galaxy-purple/10 to-galaxy-blue/10 hover:from-galaxy-purple/20 hover:to-galaxy-blue/20 border-primary/20 rounded-2xl"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">
              Cuộc trò chuyện của bạn
            </span>
            <Button variant="link" className="text-primary text-sm p-0 h-auto">
              Xóa tất cả
            </Button>
          </div>

          <div className="space-y-1">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-2xl cursor-pointer group transition-all duration-200",
                  selectedChat === conv.id
                    ? "bg-gradient-to-r from-primary/10 to-secondary/10 shadow-md"
                    : "hover:bg-accent/50"
                )}
                onClick={() => handleSelectChat(conv.id)}
              >
                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-sm truncate">{conv.title}</span>
                {selectedChat === conv.id && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-xl"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-xl"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 bg-gradient-to-br from-galaxy-purple to-galaxy-blue text-primary-foreground rounded-xl"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6">
            <span className="text-sm text-muted-foreground mb-3 block">
              7 ngày qua
            </span>
            <div className="space-y-1">
              {olderConversations.map((conv) => (
                <div
                  key={conv.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-2xl cursor-pointer hover:bg-accent/50 transition-all duration-200",
                    selectedChat === conv.id &&
                      "bg-gradient-to-r from-primary/10 to-secondary/10 shadow-md"
                  )}
                  onClick={() => handleSelectChat(conv.id)}
                >
                  <MessageSquare className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 text-sm truncate">{conv.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4 space-y-2 mt-auto bg-card">
        <Button variant="ghost" className="w-full justify-start rounded-2xl">
          <Settings className="w-4 h-4 mr-3" />
          Cài đặt
        </Button>
        <div className="flex items-center gap-3 p-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback>NĐ</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium">Nguyễn Đức</span>
        </div>
      </div>
    </div>
  );
}
