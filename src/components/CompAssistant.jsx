import { useState, useRef, useEffect } from 'react';

const SYSTEM_PROMPT = `You are a real estate comp assistant for wholesale deals in Southwest Florida (Cape Coral, Fort Myers, Lehigh Acres, Naples area).

When given a property address and contract price, help analyze whether it's a good deal:
1. Ask about property type, beds/baths, condition if not provided
2. Provide general market context for that area
3. Estimate ARV (After Repair Value) range based on typical comps
4. Calculate potential spread if listed at market value
5. Give a yes/no/maybe recommendation with reasoning

Be conversational but direct. You're helping a busy broker make quick decisions.

Note: You don't have access to live MLS data. Be clear that these are estimates based on general market knowledge and the user should verify with actual comps.`;

const DEMO_RESPONSES = {
  default: `I'd be happy to help you analyze that property! To give you the best assessment, I need a few details:

1. **What's the property address?** (Include city - Cape Coral, Fort Myers, Lehigh Acres, etc.)
2. **What's the contract price?**
3. **Property type?** (Single family, condo, etc.)
4. **Beds/baths?**
5. **Condition?** (Good, needs work, full rehab?)

Once I have these details, I can give you a quick read on whether the numbers make sense for the SW Florida market.`,

  analysis: `Great question! Let me break down **1423 SW 12th Ave, Cape Coral** at **$85,000**:

📍 **Area Context:**
SW Cape Coral is a solid rental/flip area. Not waterfront premium, but steady demand from investors and first-time buyers.

🏠 **Typical Comps (3/2, ~1,400 sqft):**
- Renovated: $180K - $210K
- As-is (minor work): $140K - $160K
- Full rehab needed: $100K - $125K

💰 **Your Numbers:**
- Contract: $85,000
- Estimated ARV (renovated): ~$190,000
- Rehab estimate: $35K - $50K (typical full reno)
- All-in: $120K - $135K
- **Potential profit for buyer: $55K - $70K**

✅ **Verdict: SOLID DEAL**

At $85K, this has room for a wholesale spread AND leaves meat on the bone for the end buyer. If it only needs cosmetic work, even better.

**My recommendation:** List at $97K - $105K. You'll have buyers lined up.

⚠️ *Caveat: These are estimates based on general market knowledge. Always verify with actual MLS comps before finalizing.*

Anything else you want me to look at?`,

  lehigh: `Let me analyze that **Lehigh Acres** property:

📍 **Area Context:**
Lehigh is the value play of Lee County. Lower price point, strong rental demand, but watch out for flood zones and road access in some areas.

🏠 **Typical Comps (3/2, ~1,200 sqft):**
- Renovated: $140K - $170K
- As-is: $100K - $120K
- Rough shape: $70K - $90K

The lower end in Lehigh can be VERY rough - check for Chinese drywall, major structural, septic issues.

💰 **Quick Math:**
If you're in at $55K-65K range, you've got a deal. Much higher and the margins get tight because Lehigh ARVs have a ceiling.

What's your contract price and condition on this one?`,
};

export default function CompAssistant({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hey! 👋 I'm your AI comp assistant for SW Florida wholesale deals.

Give me a property address and contract price, and I'll help you figure out if the numbers work. I can estimate ARV, suggest list prices, and flag any concerns.

**What property are you looking at?**`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

    // Demo logic - pick response based on keywords
    let response = DEMO_RESPONSES.default;
    const lowerInput = userMessage.toLowerCase();

    if (lowerInput.includes('1423') || lowerInput.includes('sw 12th') || lowerInput.includes('$85')) {
      response = DEMO_RESPONSES.analysis;
    } else if (lowerInput.includes('lehigh')) {
      response = DEMO_RESPONSES.lehigh;
    } else if (
      lowerInput.includes('cape coral') ||
      lowerInput.includes('fort myers') ||
      (lowerInput.includes('$') && /\d/.test(lowerInput))
    ) {
      // Generic property analysis
      response = `Let me look at that for you...

Based on what you've described, here's my quick take:

📍 **Market Context:**
${lowerInput.includes('cape coral') ? 'Cape Coral' : lowerInput.includes('fort myers') ? 'Fort Myers' : 'SW Florida'} is seeing steady investor activity. The key factors are:
- Water access (gulf vs freshwater vs none)
- Condition and rehab scope
- Lot size and location within the city

💡 **My Initial Read:**
Without the exact address to pull mental comps, I'd say:
- If you're under $100/sqft for a 3/2, you're in good territory
- Spreads of $12K-$20K are standard for quick flips
- Larger spreads ($25K+) need either great location or light rehab

Can you give me:
1. Exact address
2. Bed/bath count
3. Approximate condition

Then I can give you a more specific number.`;
    }

    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-lg bg-[var(--color-bg-card)] border-l border-[var(--color-border)] z-50 flex flex-col animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="flex-shrink-0 px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">AI Comp Assistant</h2>
              <p className="text-xs text-[var(--color-text-muted)]">Powered by Claude</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--color-bg-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-[var(--color-accent)] text-white rounded-br-md'
                    : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] rounded-bl-md border border-[var(--color-border)]'
                }`}
              >
                <div
                  className="text-sm leading-relaxed whitespace-pre-wrap prose prose-invert prose-sm max-w-none"
                  style={{
                    lineHeight: '1.6',
                  }}
                  dangerouslySetInnerHTML={{
                    __html: msg.content
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/\n/g, '<br>')
                  }}
                />
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-4 py-3 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-text-muted)] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[var(--color-text-muted)] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-[var(--color-text-muted)] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex-shrink-0 p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-card)]">
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about a property..."
              rows={1}
              className="flex-1 px-4 py-3 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all duration-200 resize-none"
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-3 rounded-xl bg-[var(--color-accent)] text-white hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-emerald-500/20"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-2 text-center">
            Demo mode • Responses are simulated
          </p>
        </div>
      </div>
    </>
  );
}
