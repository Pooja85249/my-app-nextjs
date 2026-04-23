"use client";

import { useEffect, useRef, useState } from "react";
import DashboardShell from "@/components/layout/dashboard-shell";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { createChatSocket, type ChatPayload } from "@/app/lib/socket";

function PresenceBadge({
  label,
  online,
}: {
  label: string;
  online: boolean;
}) {
  return (
    <span className={`chat-badge ${online ? "online" : "offline"}`}>
      {label}: {online ? "Online" : "Offline"}
    </span>
  );
}

export default function DashboardChatPage() {
  const { user, loading, error, logout } = useAuth();
  const socketRef = useRef<ReturnType<typeof createChatSocket> | null>(null);
  const [receiverId, setReceiverId] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatPayload[]>([]);
  const [socketState, setSocketState] = useState("Socket not connected");
  const [socketError, setSocketError] = useState("");
  const [selfOnline, setSelfOnline] = useState(false);
  const [receiverOnline, setReceiverOnline] = useState(false);

  useEffect(() => {
    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, []);

  const connectSocket = () => {
    if (!user?.id) {
      return;
    }

    socketRef.current?.disconnect();
    const socket = createChatSocket(user.id);
    socketRef.current = socket;
    setSocketError("");

    socket.on("connect", () => {
      setSocketState(`Connected as user ${user.id}`);
      setSelfOnline(true);

      if (receiverId.trim()) {
        socket.emit("check_presence", { userId: receiverId.trim() });
      }
    });

    socket.on("disconnect", () => {
      setSocketState("Socket disconnected");
      setSelfOnline(false);
    });

    socket.on("connect_error", (event) => {
      setSocketError(event.message);
      setSocketState("Socket connection failed");
    });

    socket.on("receive_message", (payload: ChatPayload) => {
      setMessages((prev) => [...prev, payload]);
    });

    socket.on("message_sent", () => {
      setSocketState(`Message accepted by server for user ${receiverId || "-"}`);
    });

    socket.on("presence_update", (payload: { userId: string; online: boolean }) => {
      if (payload.userId === String(user.id)) {
        setSelfOnline(payload.online);
      }

      if (payload.userId === receiverId.trim()) {
        setReceiverOnline(payload.online);
      }
    });
  };

  const disconnectSocket = () => {
    socketRef.current?.disconnect();
    socketRef.current = null;
    setSocketState("Socket disconnected");
    setSelfOnline(false);
  };

  useEffect(() => {
    if (!socketRef.current || !receiverId.trim()) {
      setReceiverOnline(false);
      return;
    }

    socketRef.current.emit("check_presence", { userId: receiverId.trim() });
  }, [receiverId]);

  const sendMessage = () => {
    if (!socketRef.current || !user?.id || !receiverId.trim() || !message.trim()) {
      return;
    }

    const payload: ChatPayload = {
      senderId: String(user.id),
      receiverId: receiverId.trim(),
      message: message.trim(),
    };

    socketRef.current.emit("send_message", payload);
    setMessages((prev) => [...prev, payload]);
    setMessage("");
  };

  return (
    <DashboardShell
      title="Chat"
      eyebrow="Realtime Messaging"
      description="Use live messaging with presence updates pushed over WebSocket from your actual Next.js dashboard."
      onLogout={logout}
    >
      {loading ? (
        <p>Loading profile...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="chat-layout">
          <section className="page-card">
            <div className="chat-section-title">
              <h2>Connection</h2>
              <p className="muted">Logged in as {user?.email} (ID: {user?.id})</p>
            </div>
            <div className="chat-form-grid">
              <label className="field">
                <span>Receiver User ID</span>
                <input
                  value={receiverId}
                  onChange={(e) => setReceiverId(e.target.value)}
                  placeholder="Enter the other user's numeric id"
                />
              </label>
              <div className="chat-actions">
                <button className="submit" type="button" onClick={connectSocket}>
                  Connect
                </button>
                <button className="button secondary" type="button" onClick={disconnectSocket}>
                  Disconnect
                </button>
              </div>
            </div>
            <p className="muted">{socketState}</p>
            {socketError ? <p className="error">{socketError}</p> : null}
            <div className="chat-badges">
              <PresenceBadge label="Me" online={selfOnline} />
              <PresenceBadge label="Receiver" online={receiverOnline} />
            </div>
          </section>

          <section className="page-card">
            <div className="chat-section-title">
              <h2>Messages</h2>
              <p className="muted">Send from one browser session and receive in another.</p>
            </div>
            <div className="chat-thread">
              {messages.length ? (
                messages.map((item, index) => (
                  <article
                    className={`chat-bubble ${
                      item.senderId === String(user?.id) ? "mine" : "theirs"
                    }`}
                    key={`${item.senderId}-${item.receiverId}-${index}`}
                  >
                    <strong>
                      {item.senderId === String(user?.id) ? "You" : `User ${item.senderId}`}
                    </strong>
                    <p>{item.message}</p>
                  </article>
                ))
              ) : (
                <p className="muted">No messages yet. Connect and send one to start testing.</p>
              )}
            </div>
            <div className="chat-compose">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message"
              />
              <button className="submit" type="button" onClick={sendMessage}>
                Send
              </button>
            </div>
          </section>
        </div>
      )}
    </DashboardShell>
  );
}
