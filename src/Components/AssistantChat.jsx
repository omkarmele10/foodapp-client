import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaComments, FaPaperPlane, FaSpinner, FaTimes } from "react-icons/fa";
import useAuth from "../hook/useAuth";
import useAxiosSecure from "../hook/useAxiosSecure";
import { notify } from "./ToastNotification";

const cleanAssistantText = (text) => text
  .replace(/\*\*(.*?)\*\*/gs, "$1")
  .replace(/__(.*?)__/gs, "$1")
  .replace(/(?<!\*)\*(?!\s)(.*?)\*(?!\*)/gs, "$1")
  .replace(/^\s*[-*]\s+/gm, "• ");

const getSearchLabel = (text) => {
  if (/\b(order|status|tracking|delivered|delivery status)\b/i.test(text)) return "Checking your latest orders";
  if (/\b(food|dish|menu|eat|vegetarian|vegan|recommend|available|biryani|price)\b/i.test(text)) return "Searching the menu";
  if (/\b(refund|cancel|cancellation|policy|support|fee)\b/i.test(text)) return "Checking store information";
  return "Preparing a reply";
};

const AssistantChat = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I’m your Assistant. Ask me to find dishes, check delivery and refund policies, or look up your orders.",
    },
  ]);
  const [busy, setBusy] = useState(false);
  const [pendingQuery, setPendingQuery] = useState("");
  const { user } = useAuth();
  const api = useAxiosSecure();
  const navigate = useNavigate();
  const location = useLocation();
  const history = useMemo(
    () =>
      messages
        .filter((message, index) => index > 0 || message.role !== "assistant")
        .slice(-8)
        .map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          text: message.text,
        })),
    [messages],
  );

  const sendMessage = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    if (!user) {
      notify("error", "Please log in to chat with the assistant.");
      navigate("/login", { state: { from: location } });
      return;
    }
    setInput("");
    setMessages((current) => [...current, { role: "user", text }]);
    setPendingQuery(text);
    setBusy(true);
    try {
      const response = await api.post("/api/assistant/chat", {
        message: text,
        history,
      });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: response.data.reply,
          dishes: response.data.dishes || [],
        },
      ]);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "I could not connect right now. Please try again.";
      setMessages((current) => [
        ...current,
        { role: "assistant", text: message },
      ]);
    } finally {
      setPendingQuery("");
      setBusy(false);
    }
  };

  const addToCart = async (dish) => {
    try {
      await api.post("/carts", {
        menuItemId: dish._id,
        name: dish.name,
        recipe: dish.recipe,
        quantity: 1,
        image: dish.image,
        price: dish.price,
        email: user.email,
      });
      notify("success", `${dish.name} added to cart`);
    } catch {
      notify("error", "Unable to add this dish to your cart.");
    }
  };

  return (
    <div className="fixed bottom-5 right-4 z-[10002] sm:bottom-6 sm:right-6">
      {open && (
        <section
          className="mb-3 flex h-[min(620px,78vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
          aria-label="AI food assistant chat"
        >
          <header className="flex items-center justify-between bg-blue px-4 py-3 text-white">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold">AI Assistant</h2>
              </div>
            </div>
            <button
              aria-label="Close AI assistant"
              className="rounded p-2 hover:bg-white/15"
              onClick={() => setOpen(false)}
            >
              <FaTimes />
            </button>
          </header>
          <div
            className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-3"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`max-w-[92%] rounded-xl px-3 py-2 text-sm ${message.role === "user" ? "ml-auto bg-blue text-white" : "bg-white text-gray-800 shadow-sm"}`}
              >
                <p className="whitespace-pre-wrap">{message.role === "assistant" ? cleanAssistantText(message.text) : message.text}</p>
                {message.dishes?.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {message.dishes.map((dish) => (
                      <article
                        key={dish._id}
                        className="flex items-center gap-2 rounded-lg border bg-white p-2 text-gray-900"
                      >
                        {dish.image && (
                          <img
                            src={dish.image}
                            alt=""
                            className="h-12 w-12 rounded object-cover"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold">{dish.name}</p>
                          <p className="text-xs text-gray-600">₹{dish.price}</p>
                        </div>
                        <button
                          className="btn btn-xs bg-blue text-white"
                          onClick={() => addToCart(dish)}
                        >
                          Add
                        </button>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="flex w-fit items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs text-gray-700 shadow-sm" role="status" aria-live="polite">
                <FaSpinner className="animate-spin text-blue" aria-hidden="true" />
                <span>{getSearchLabel(pendingQuery)}</span>
                <span className="flex gap-0.5" aria-hidden="true"><i className="h-1 w-1 animate-bounce rounded-full bg-blue [animation-delay:-0.2s]" /><i className="h-1 w-1 animate-bounce rounded-full bg-blue [animation-delay:-0.1s]" /><i className="h-1 w-1 animate-bounce rounded-full bg-blue" /></span>
              </div>
            )}
          </div>
          {!user && (
            <p className="bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Log in to use the assistant and check your orders.
            </p>
          )}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              aria-label="Message the food assistant"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
              placeholder="Ask about food or your order…"
              maxLength={1000}
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <button
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="btn border-0 bg-blue text-white disabled:opacity-50"
            >
              <FaPaperPlane />
            </button>
          </form>
        </section>
      )}
      <button
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close AI food assistant" : "Open AI food assistant"}
        aria-expanded={open}
        className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-blue px-5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/80 transition-colors hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue/30"
      >
        {open ? (
          <FaTimes className="text-base" />
        ) : (
          <FaComments className="text-lg" />
        )}
        <span>{open ? "Close" : "AI Assistant"}</span>
      </button>
    </div>
  );
};

export default AssistantChat;
