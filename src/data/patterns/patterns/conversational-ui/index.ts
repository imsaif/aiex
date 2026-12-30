import { Pattern } from '../../../../types';
import { codeExamples } from './code-examples';

export const conversationalui: Pattern = {
  id: "conversational-ui",
  title: "Conversational UI",
  slug: "conversational-ui",
  category: "Natural Interaction",
  description: "Design intuitive, engaging, human-like interactions via chat and voice interfaces.",
  tags: [
    "conversational interface",
    "chat interface",
    "chatbot design",
    "voice assistant",
    "conversational UX",
    "natural language interface",
    "chat design patterns",
    "conversational AI",
  ],
  thumbnail: "/images/examples/conversational-ui/slackbot-chat.gif",
  introduction: "Conversational UI is a design pattern where users interact with AI through natural language (text or voice) instead of traditional menus, forms, and buttons. Rather than learning a product's interface, users simply describe what they need and the AI interprets their intent.\n\nConversational interfaces come in many forms: text-based chatbots like ChatGPT and Claude, voice assistants like Siri and Alexa, embedded AI assistants like Slack AI and Microsoft Copilot, and hybrid interfaces that combine chat with traditional UI elements.",
  datePublished: "2024-01-15",
  dateModified: "2026-12-30",
  hideFAQ: true,
  content: {
    skillDescription:
      "Use when designing or building chat or voice interaction for an AI product: chatbots, assistants, message threads, composer design, 'talk to the app in plain language', turn-taking and context in conversation. Conversational UI makes dialogue feel natural instead of robotic.",
    problem: "Traditional graphical interfaces require users to learn specific navigation patterns, menu hierarchies, and form layouts. As AI products grow more capable, the gap between what the system can do and what users can discover widens. Users prefer asking for what they need in plain language, but poorly designed conversational interfaces frustrate them with robotic responses, lost context, and dead-end conversations.",
    solution: "Design conversational interfaces that understand natural language, maintain context across multiple turns, and respond in a natural, human-like way. Support both text and voice input where appropriate.",
    examples: [
      {
        title: "ChatGPT",
        description: "OpenAI's ChatGPT made the multi-turn chat the default way to use AI. Since October 2026, its answers can mix text with charts, diagrams, buttons, and forms that people use inside the reply. **Why it works:** ChatGPT picks the format to fit the question, so a simple question still gets plain text while a complex one gets something to explore. Follow-ups build on earlier turns, and the visuals stay in the conversation instead of opening a separate tool.",
        image: "/images/examples/conversational-ui/chatgpt-interactive-answer.gif",
        altText: "ChatGPT conversational interface with multi-turn dialogue"
      },
      {
        title: "Claude",
        description: "Anthropic's Claude keeps a quiet, text-first chat and adds interface only when it helps. It can ask a question with options to click or tap, and on web and desktop it can draw interactive charts and diagrams inside its replies. **Why it works:** Asking before answering beats guessing when a request is unclear, and tapping an option is faster than typing one. People can still type their own answer, so the options never box them in.",
        image: "/images/examples/conversational-ui/claude-inline-visual.gif",
        altText: "Claude chat with an interactive periodic table inside the reply"
      },
      {
        title: "Slack AI (Slackbot)",
        description: "Slackbot was rebuilt in January 2026 as Slack's personal AI agent. People on supported plans ask it in plain language to find answers, summarize discussions, draft content, or organize their work. **Why it works:** It lives where the team already talks, so there is nothing new to install. Answers draw on the conversations, files, and channels that person can already see, which means less explaining up front and no access to anything they couldn't open themselves.",
        image: "/images/examples/conversational-ui/slackbot-chat.gif",
        altText: "Slack AI feature inside a Slack workspace"
      },
      {
        title: "Microsoft Copilot",
        description: "Microsoft Copilot brings chat into Word, Excel, PowerPoint, Outlook, and Teams. In the May 2026 redesign, the prompt box grows as people type and controls appear when the prompt calls for them. In Word, Excel, and PowerPoint, chat sits in a side panel or starts from a paragraph, cell, or slide. **Why it works:** The conversation stays next to the work and already has the open file as context. Copilot can change the document directly, and people can keep, discard, or refine what it drafts.",
        image: "/images/examples/conversational-ui/copilot-excel.gif",
        altText: "Microsoft Copilot chat panel beside an Excel workbook"
      },
      {
        title: "Gemini Live",
        description: "Gemini Live is Google's spoken conversation mode in the Gemini mobile app. People talk naturally, interrupt mid-answer, and share their camera or screen so Gemini can see what they mean. It can also work on several requests during the chat and finish them after the conversation ends. **Why it works:** Interrupting feels like normal conversation, and showing something is often easier than describing it. Captions and transcripts give a spoken exchange a written record, and Gemini is designed to ask before actions like sending an email.",
        image: "/images/examples/conversational-ui/gemini-live.gif",
        altText: "Google Gemini voice conversational interface"
      },
      {
        title: "Siri",
        description: "Apple rebuilt Siri in iOS 27 (September 2026). On iPhone 15 Pro and later, in supported languages and regions, people can speak or type, ask follow-up questions, and return to past conversations in a new Siri app. **Why it works:** Siri can use what's on the screen and personal context such as messages, mail, and photos, so requests can be short. It also takes action inside apps, and brief answers appear in the Dynamic Island, so they take up little of the screen.",
        image: "/images/examples/conversational-ui/siri-ios-27.webp",
        altText: "Siri voice assistant conversational interface on iOS"
      }
    ],
    codeExamples,
    guidelines: [
      "Write in natural language. Avoid robotic, overly formal phrasing. Match the tone users expect from a helpful colleague, not a manual.",
      "Maintain conversation context across turns. Reference what the user said earlier and avoid asking them to repeat information.",
      "Provide conversation starters and suggested prompts so users aren't staring at a blank input. Show 3-4 example queries relevant to the current context.",
      "Handle misunderstandings gracefully. When the AI doesn't understand, ask a specific clarifying question rather than giving a generic error.",
      "Use typing indicators, streaming responses, and status cues (thinking, searching, generating) so users know the system is working.",
      "Blend chat with structured UI elements. Use buttons for quick choices, cards for rich results, and carousels for browsing. Don't force everything into plain text.",
      "Support both text and voice input where appropriate. Voice interfaces need different conversation design than text: shorter responses, confirmation prompts, and interruption handling.",
      "Design for conversation history. Users should be able to scroll back, search past conversations, and resume threads.",
      "Handle topic changes smoothly. Users will jump between subjects, and the AI should follow without losing context from earlier in the conversation.",
      "Set clear expectations about what the AI can and can't do. A brief onboarding message or capability description prevents frustration from impossible requests."
    ],
    considerations: [
      "Conversational UI vs chatbot UI: A chatbot typically follows scripted flows with predefined options, while conversational UI accepts free-form natural language. Choose based on whether your use case needs flexibility (conversational) or reliability (scripted).",
      "Text vs voice: Text interfaces allow complex queries, code, and formatted output. Voice interfaces are better for hands-free, quick-action scenarios. Many products support both; design each modality's strengths independently.",
      "Balance personality with professionalism. Customer support bots need different tone than creative writing assistants. Define your AI's voice guidelines early.",
      "Consider cultural and language differences. Conversational patterns vary across cultures. Directness, formality, and humor all need localization beyond simple translation.",
      "Plan for multilingual support from the start. Language detection, code-switching (users mixing languages), and character-set handling affect the entire conversation stack.",
      "Design appropriate fallback mechanisms. When the AI doesn't understand, offer: clarifying questions, suggested rephrasing, or escalation to human support.",
      "Privacy matters in conversation history. Users may share sensitive information in chat. Make data retention policies clear and give users control over conversation deletion.",
      "Accessibility is critical for both text and voice. Text interfaces need screen reader support, keyboard navigation, and sufficient contrast. Voice interfaces need visual alternatives and transcription.",
      "Plan for conversation handoffs between AI and human agents. When the AI reaches its limits, the transition should preserve context so users don't have to repeat themselves.",
      "Test with diverse user groups. Different users have vastly different expectations for conversational AI, from power users who chain complex prompts to first-time users who don't know what to ask."
    ],
    relatedPatterns: [
      "Contextual Assistance",
      "Human-in-the-Loop",
      "Progressive Disclosure",
      "Multimodal Interaction",
      "Graceful Handoff",
      "Context Switching"
    ],
    figmaPrompt: {
      prompt: `Design a conversational AI interface that feels natural and engaging:

Create a chat interface showing:
1. **Message Area**: Clear distinction between user and AI messages with appropriate spacing, timestamps, and read indicators
2. **AI Personality**: Subtle visual elements that reflect brand personality (avatar, colors, tone) without being distracting
3. **Context Indicators**: Show when AI is typing, thinking, searching, or generating. Each state should look distinct
4. **Rich Content**: AI responses that include formatted text, code blocks, images, buttons, and cards within the conversation flow
5. **Input Options**: Text input with suggested prompts, quick action buttons, file attachments, and voice input toggle
6. **Conversation History**: Sidebar or dropdown showing past conversations with search and resume functionality

Design for three scenarios:
- **First-time user**: Empty state with welcome message and 4 suggested prompts
- **Active conversation**: Multi-turn dialogue with mixed content types (text, code, image)
- **Error state**: AI doesn't understand. Show clarifying question with suggested rephrasing`,
      tips: [
        "Use distinct message bubbles for user vs AI with clear visual hierarchy",
        "Add typing indicators and streaming text animation for natural pacing",
        "Include quick action buttons for common follow-ups (copy, regenerate, share)",
        "Show conversation history with search and organized by date/topic",
        "Provide suggested prompts that update based on conversation context",
        "Design mobile-responsive. Chat interfaces are heavily used on phones",
        "Show a subtle capability description in the empty state so users know what to ask"
      ]
    },
    judgmentCall: {
      explainWhen: [
        "The task is open-ended or hard to express through a form or menu: the user doesn't know the exact term, or the input space is too large to enumerate (support, search, generation).",
        "Intent genuinely varies turn to turn and benefits from follow-up, clarification, and memory of what was just said.",
        "Plain language is actually faster than the UI alternative, e.g. 'find the invoice from Acme last March' beats five filters."
      ],
      dontWhen: [
        "The task is a known, finite set of choices. A button, toggle, or form is faster and less error-prone than parsing a sentence. A chat box wrapped around a 3-option workflow is worse UX, not better.",
        "The action is high-frequency and precise (changing a setting, picking a date). Typing a request is slower than a direct control.",
        "The model is slow or unreliable for this task. Conversation amplifies latency and errors; a deterministic UI degrades more gracefully than a chat that stalls or hallucinates."
      ],
      trap: "The blank chat box. A bare text input with no guidance looks magical in a demo and strands real users who have no idea what to type or what the system can do. Its cousin is the over-conversational UI, where core features get buried behind 'just ask' and become undiscoverable. A conversation is an input method, not an excuse to delete the interface."
    },
    installPrompt: `You are implementing the Conversational UI design pattern in this codebase.

The pattern in one line: let users express intent in natural language, but never make conversation the only way to get something done.

Apply the following moves wherever this codebase exposes a chat or natural-language surface. DO NOT convert finite, high-frequency, or precision tasks (settings, date pickers, single-choice flows) into chat. There, a control beats a sentence.

1. Kill the blank slate.
   Every empty chat state must render 3-4 suggested prompts derived from the real top tasks for that surface, not lorem-ipsum examples. If you can't name the top tasks, find them before shipping the input. A blank input with a blinking cursor is a usability cliff.

2. Show the work: stream and status.
   Every AI response must stream tokens, never appear all at once after a frozen spinner. Surface distinct states (typing, thinking, searching, generating). If a response will take >1s with no output, render a status cue, not silence. Silence reads as broken.

3. Render choices as UI, not prose.
   When the model's next step is a finite set of options, emit buttons or cards, not a "reply 1, 2, or 3" message. Let users click OR type at every step. Do not force structured decisions through free-text parsing.

4. Design the failure turn.
   On low confidence or a parse failure, return a specific clarifying question with options ("Did you mean the March or April invoice?"), never a generic "I didn't understand." Cap clarification retries (2), then offer a structured fallback or human handoff.

5. Preserve context on handoff.
   When the conversation escalates to a human or another flow, pass the transcript and extracted intent so the user never repeats themselves. A conversation that dead-ends is worse than a form.

The trap to avoid: the blank chat box and the over-conversational UI. If a task is faster as a button, ship the button. Conversation is an input method, not a replacement for the interface.

When you're done, output a Markdown report with three sections:
- Surfaces updated: file path + which of the five moves you applied at each
- Surfaces flagged but not converted: file path + why (e.g. finite choice, precision task, better as a control)
- New components / states you added (empty-state prompts, streaming, status cues, clarification UI, handoff payload) and what still needs human sign-off

Ask before adding dependencies.`,
    takeaways: [
      {
        heading: "Never ship a blank chat box.",
        body: "The empty state is the whole game. Suggested prompts turn 'what can this even do?' into a single click, and they teach users the system's range without a manual. A blank input is not minimalism, it's an unfinished feature."
      },
      {
        heading: "Show the work: typing, thinking, streaming.",
        body: "Silence reads as broken. Streamed tokens and honest status cues (searching, generating) make latency tolerable and the system feel alive. A frozen spinner is the fastest way to make a capable model feel dead."
      },
      {
        heading: "Mix chat with buttons and cards. Don't force everything into text.",
        body: "When the next step is a finite choice, render a button, not a sentence the user has to compose and the model has to parse. The best conversational UIs let people click or type at every turn, whichever is faster."
      },
      {
        heading: "Design the misunderstanding, not just the happy path.",
        body: "A specific clarifying question beats a generic error every time. 'Did you mean X or Y?' keeps the user moving; 'I didn't understand that' sends them away. The recovery turn is where trust is won or lost."
      },
      {
        heading: "Always give an exit.",
        body: "When the AI hits its limit, hand off to a human or a structured flow with the context preserved. A conversation the user can't escape, and has to restart by repeating themselves, is worse than the form you replaced."
      }
    ]
  }
};
