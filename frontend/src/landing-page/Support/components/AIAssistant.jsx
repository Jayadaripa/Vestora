import React, { useState } from "react";
import { faqs } from "../data/supportData";

const AIAssistant = () => {

  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! 👋 I'm Vestora AI. I can help you understand Vestora, paper trading and our platform features.",
    },
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const suggestedQuestions = [
    "How does paper trading work?",
    "What is Vestora AI?",
    "How do I place an order?",
  ];

  const findAnswer = (question) => {

    const query = question.toLowerCase();

    let bestMatch = null;
    let bestScore = 0;

    faqs.forEach((faq) => {

      let score = 0;

      if (faq.question.toLowerCase().includes(query)) {
        score += 10;
      }

      faq.keywords.forEach((keyword) => {

        if (query.includes(keyword.toLowerCase())) {
          score += 2;
        }

      });

      if (faq.category.toLowerCase().includes(query)) {
        score += 3;
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }

    });

    if (bestMatch && bestScore >= 2) {
      return bestMatch.answer;
    }

    return null;
  };

  const sendMessage = (question = input) => {

    const cleanQuestion = question.trim();

    if (!cleanQuestion || typing) return;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: cleanQuestion,
      },
    ]);

    setInput("");
    setTyping(true);

    setTimeout(() => {

      const answer = findAnswer(cleanQuestion);

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text:
            answer ||
            "I'm not sure about that yet. I can currently help with Vestora, paper trading, accounts, portfolios and our platform features.",
          fallback: !answer,
        },
      ]);

      setTyping(false);

    }, 800);

  };

  return (
    <>
      {/* Floating Button */}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#00d09c] text-[#06100d] shadow-2xl hover:scale-105 transition flex items-center justify-center text-2xl"
        >
          🤖
        </button>
      )}

      {/* Chat Panel */}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-32px)] sm:w-[390px] h-[600px] max-h-[calc(100vh-48px)] bg-[#101620] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          {/* Header */}

          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-[#0c1118]">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-[#00d09c]/10 flex items-center justify-center">
                🤖
              </div>

              <div>
                <h3 className="font-semibold">
                  Vestora AI
                </h3>

                <p className="text-xs text-[#00d09c]">
                  ● Online
                </p>
              </div>

            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-[#697386] hover:text-white text-xl"
            >
              ×
            </button>

          </div>

          {/* Messages */}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {messages.map((message, index) => (

              <div
                key={index}
                className={`flex ${
                  message.type === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-6 ${
                    message.type === "user"
                      ? "bg-[#00d09c] text-[#06100d] rounded-br-sm"
                      : "bg-[#080b11] text-[#c4cad4] border border-white/5 rounded-bl-sm"
                  }`}
                >
                  {message.text}

                  {message.fallback && (
                    <button
                      className="block mt-3 text-[#00d09c] hover:underline text-xs"
                      onClick={() => {
                        setMessages((prev) => [
                          ...prev,
                          {
                            type: "bot",
                            text: "You can contact our support team through the support form on this page.",
                          },
                        ]);
                      }}
                    >
                      Contact Support →
                    </button>
                  )}
                </div>

              </div>

            ))}

            {/* Suggested questions */}

            {messages.length === 1 && (
              <div className="space-y-2 pt-2">

                <p className="text-xs text-[#697386]">
                  Try asking:
                </p>

                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => sendMessage(question)}
                    className="w-full text-left px-3 py-2 rounded-lg border border-white/10 text-xs text-[#aab2bf] hover:border-[#00d09c]/40 hover:text-[#00d09c] transition"
                  >
                    {question}
                  </button>
                ))}

              </div>
            )}

            {/* Typing */}

            {typing && (
              <div className="flex">

                <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#080b11] border border-white/5">

                  <div className="flex gap-1">

                    <span className="w-2 h-2 rounded-full bg-[#697386] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#697386] animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#697386] animate-bounce [animation-delay:300ms]" />

                  </div>

                </div>

              </div>
            )}

          </div>

          {/* Input */}

          <div className="p-4 border-t border-white/5">

            <div className="flex gap-2">

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask Vestora AI..."
                className="flex-1 h-11 px-4 rounded-xl bg-[#080b11] border border-white/10 text-sm outline-none focus:border-[#00d09c]"
              />

              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || typing}
                className="w-11 h-11 rounded-xl bg-[#00d09c] text-[#06100d] font-bold disabled:opacity-30"
              >
                →
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default AIAssistant;