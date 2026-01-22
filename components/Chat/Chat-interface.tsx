"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Chat/Sidebar";
import { ChatArea } from "@/components/Chat/Chat-area";

export default function ChatInterface() {
  const [selectedChat, setSelectedChat] = useState("create-chatbot-gpt");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative inset-y-0 left-0 z-50 md:z-0 transform transition-transform duration-300 ease-in-out md:transform-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Chat Area */}
      <ChatArea
        chatId={selectedChat}
        onMenuClick={() => setSidebarOpen(true)}
      />
    </div>
  );
}
