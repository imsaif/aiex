import { Guide, GuideFilter } from '@/types';
import { PATTERN_COUNT } from '@/data/pattern-count';

/**
 * Complete Claude Code Learning Path Course for Designers
 * Combines all lessons from Setup, First Prototype, GitHub, and Best Practices
 * into one comprehensive learning experience with 18 sequential lessons.
 */
export const guides: Guide[] = [
  {
    id: 'claude-code-course',
    slug: 'claude-code-learning-path',
    title: "Claude Code Course for Designers",
    description:
      'Master Claude Code for design and prototyping with AI-powered assistance. Now with bidirectional Figma MCP integration: design-to-code and code-to-design.',
    excerpt:
      'Your complete Claude Code education: 24 sequential lessons covering setup, bidirectional Figma workflows, prototyping, version control, professional best practices, and customizing Claude Code with mods. Go from zero to confident in one comprehensive course.',
    tool: 'Claude Code',
    useCase: 'Learning Path',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 41,
    author: 'Design Team',
    publishedDate: '2025-10-28',
    lastUpdatedDate: '2026-10-02',
    status: 'ready',
    thumbnail: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_AI_symbol.svg',
    tags: ['claude-code', 'learning-path', 'getting-started', 'course', 'comprehensive', 'figma-mcp', 'design-to-code', 'mods'],
    lessons: [
      // Setup Lessons (1-3)
      {
        id: 'lesson-1',
        title: 'Sign In to Claude Code',
        duration: 2,
        order: 1,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Claude Code connects to Claude using your Anthropic account. There are two ways to sign in. Pick whichever fits you; most individual designers use Option A.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option A: Sign in with your Claude subscription (simplest)',
          },
          {
            type: 'text',
            content: 'If you have a Claude Pro or Max plan, you don\'t need an API key at all. Right after you install Claude Code (Lesson 3), you\'ll run the claude command, a browser window opens, and you sign in with the same Claude.ai account you already use. That\'s it: nothing to copy, store, or bill separately.',
          },
          {
            type: 'callout',
            calloutType: 'info',
            content: 'Claude Code is included with Pro, Max, Team, and Enterprise plans. Note: the free Claude.ai plan does not include Claude Code. If you\'re on Pro or Max, you can skip straight to Lesson 2; you\'ll sign in during setup.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option B: Use an API key (usage-based billing)',
          },
          {
            type: 'text',
            content: 'Prefer pay-as-you-go billing, or on a team that provisions keys through the Console? Create an API key instead:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Create an Anthropic Account',
                content: [
                  'Go to console.anthropic.com in your web browser',
                  'Click "Sign up" in the top right',
                  'Create an account using your email and password',
                  'Check your email for a verification link and click it',
                ],
                icon: 'user',
              },
              {
                number: 2,
                title: 'Generate Your API Key',
                content: [
                  'Once logged in, find "API Keys" in the left menu',
                  'Click "Create Key"',
                  'Name it something like "Claude Code for Design"',
                  'Click "Create"',
                  'Copy your key immediately and save it somewhere safe (like a password manager)',
                ],
                icon: 'key',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-code-learning-path/lesson-1/claudeapikey.gif',
            alt: 'Anthropic Console API Key Screenshot',
            label: 'Anthropic Console showing where to create and copy API keys',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Keep Your Key Secure',
            content:
              'Your API key is like a password. Never share it with anyone, post it in Slack/email/public docs, commit it to GitHub, or store it in plain text files in your projects.',
            icon: 'warning',
          },
          {
            type: 'completion',
            title: 'Ready to sign in',
            items: [
              'Chose how you\'ll sign in: Claude subscription or an API key',
              'If using an API key: generated it and stored it somewhere safe, out of any code files',
              'If using a subscription: nothing to do yet, you\'ll sign in during setup',
            ],
            message: 'Next up: getting Node.js installed so the prototypes you build have somewhere to run.',
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'Install Node.js',
        duration: 2,
        order: 2,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Node.js runs the prototypes and web apps you\'ll build with Claude Code. (The native installer means Claude Code itself doesn\'t need it, but your projects will.) If you\'ve never installed it before, that\'s fine, most designers haven\'t. You\'ll either confirm it\'s already there or grab it in two minutes.',
            icon: 'download',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Check if You Already Have Node.js',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'On Mac',
                content: [
                  'Press Command + Space, type "Terminal", and hit Enter',
                  'Paste this and press Enter: node --version',
                  'If you see a version number, you\'re done with this section!',
                ],
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'On Windows',
                content: [
                  'Click the Windows logo, type "Command Prompt", and hit Enter',
                  'Paste this and press Enter: node --version',
                  'If you see a version number, skip to the next lesson!',
                ],
                icon: 'monitor',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Install Node.js (If You Need It)',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Go to nodejs.org',
                content: 'Visit the official Node.js website',
                icon: 'download',
              },
              {
                number: 2,
                title: 'Download the "LTS" version',
                content: 'This is the stable, recommended version for production use',
                icon: 'download',
              },
              {
                number: 3,
                title: 'Run the installer and follow the instructions',
                content: 'Just click "Next" on everything - the defaults are perfect for you',
                icon: 'cog',
              },
              {
                number: 4,
                title: 'Verify the installation',
                content: 'Open Terminal/Command Prompt again and run node --version to confirm it worked',
                icon: 'check',
              },
            ],
          },
          {
            type: 'completion',
            title: 'Node.js is in place',
            items: [
              'Checked whether Node.js was already installed',
              'Downloaded the LTS version from nodejs.org if needed',
              'Verified the install with node --version',
            ],
            message: 'One more install and your environment is ready. Next: Claude Code itself.',
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Install Claude Code',
        duration: 2,
        order: 3,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Now that Node.js is in place, getting Claude Code is a single command. By the end of this lesson the CLI will be installed, verified, and waiting for your first prompt.',
            icon: 'terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open Terminal/Command Prompt',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'On Mac',
                content: 'Press Command + Space, type "Terminal", and hit Enter',
                icon: 'terminal',
              },
              {
                number: 2,
                title: 'On Windows',
                content: 'Click Windows logo, type "Command Prompt", and hit Enter',
                icon: 'terminal',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Install Claude Code',
          },
          {
            type: 'text',
            content: 'The recommended way to install is the native installer: one command, and it keeps itself up to date automatically. Copy the line for your system, paste it, and press Enter:',
          },
          {
            type: 'code',
            code: 'curl -fsSL https://claude.ai/install.sh | bash',
            language: 'bash',
            label: 'Terminal (Mac / Linux)',
          },
          {
            type: 'code',
            code: 'irm https://claude.ai/install.ps1 | iex',
            language: 'powershell',
            label: 'Windows (PowerShell)',
          },
          {
            type: 'callout',
            calloutType: 'info',
            content: 'This takes 1-2 minutes. You\'ll see lots of text in the terminal. That\'s completely normal and means it\'s working! Already use Node.js and prefer npm? npm install -g @anthropic-ai/claude-code also works (Node.js 22+).',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Verify Installation',
          },
          {
            type: 'text',
            content: 'Run this command to confirm Claude Code is installed:',
          },
          {
            type: 'code',
            code: 'claude --version',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'You should see a version number. If you do, you\'re ready to sign in!',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Sign In',
          },
          {
            type: 'text',
            content: 'Start Claude Code from your terminal with the claude command. What happens next depends on the sign-in method you picked in Lesson 1:',
          },
          {
            type: 'code',
            code: 'claude',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'list',
            items: [
              '**Claude subscription (Option A):** a browser window opens. Sign in with your Claude.ai account, then return to the terminal. Done.',
              '**API key (Option B):** if you\'ve set your key as the ANTHROPIC_API_KEY environment variable, Claude Code asks you to approve it once instead of opening a browser.',
            ],
          },
          {
            type: 'completion',
            title: 'Setup Complete!',
            items: [
              'A Claude subscription or an Anthropic API key',
              'Node.js installed on your computer',
              'Claude Code installed, verified, and signed in',
            ],
            message: 'You\'re ready to start building! Let\'s move on to creating your first prototype.',
          },
        ],
      },
      // Figma ↔ Code Lessons (4-8)
      {
        id: 'lesson-19',
        title: 'Set Up Figma MCP',
        duration: 2,
        order: 4,
        module: 'figma',
        sections: [
          {
            type: 'intro',
            content: 'The Figma MCP server connects your Figma designs directly to Claude Code. Instead of describing your designs in words, Claude Code can read your actual Figma files (components, colors, spacing, layout) and generate accurate code from them.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What is MCP?',
            content: 'MCP (Model Context Protocol) is a standard that lets AI tools like Claude Code connect to external services. The Figma MCP server gives Claude Code direct access to your design files.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option A: Desktop MCP Server (Dev or Full seat)',
          },
          {
            type: 'text',
            content: 'The desktop server runs locally and lets you select frames directly in the Figma app, the fastest workflow. It requires a Dev or Full seat on a paid Figma plan. If you\'re on Free or Pro, skip to Option B, which works on any plan.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Update the Figma Desktop App',
                content: 'Open the Figma desktop app and make sure it\'s updated to the latest version. The MCP server requires a recent update.',
                icon: 'download',
              },
              {
                number: 2,
                title: 'Open a Design File',
                content: 'Open any Design file in the Figma desktop app (not FigJam; you need a Design file for the MCP toggle).',
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'Switch to Dev Mode',
                content: 'Press Shift + D or click the Dev Mode toggle in the toolbar. The MCP server option lives in Dev Mode.',
                icon: 'code',
              },
              {
                number: 4,
                title: 'Enable the MCP Server',
                content: 'In the Dev Mode panel, find the "MCP" section and click "Enable desktop MCP server." The server will start running locally.',
                icon: 'cog',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Connect Claude Code to the Desktop Server',
          },
          {
            type: 'text',
            content: 'Add the Figma MCP server to your Claude Code configuration. Run this command in your terminal:',
          },
          {
            type: 'code',
            code: 'claude mcp add figma-desktop --transport http http://127.0.0.1:3845/mcp',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option B: Remote MCP Server (works on any plan, recommended starting point)',
          },
          {
            type: 'text',
            content: 'The remote server is Figma\'s preferred method and works on every seat and plan, including Free and Pro. It\'s the simplest way to start: no desktop app required. You reference designs by pasting Figma URLs instead of selecting frames.',
          },
          {
            type: 'code',
            code: 'claude mcp add figma-remote --transport http https://mcp.figma.com/mcp',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Desktop vs Remote',
            content: 'Start with Remote: it works on any plan and needs no setup beyond the command above. Upgrade to Desktop if you have a Dev or Full seat and want to select frames directly in the app instead of pasting URLs, which is the faster workflow.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Verify the Connection',
          },
          {
            type: 'text',
            content: 'Start a new Claude Code session and ask it to check the Figma connection:',
          },
          {
            type: 'code',
            code: 'claude\n\n> Can you see my Figma MCP server? List the available tools.',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'Claude Code should respond listing Figma-related tools like reading files, getting design data, and extracting components.',
          },
          {
            type: 'completion',
            title: 'Figma MCP connected',
            items: [
              'Connected a Figma MCP server: remote (any plan) or desktop (Dev/Full seat)',
              'Added the server to Claude Code with claude mcp add',
              'Verified the connection by listing the available Figma tools',
            ],
            message: 'Claude Code can now read your actual Figma files. Next: turning a selected frame into working code.',
          },
        ],
      },
      {
        id: 'lesson-20',
        title: 'Turn Figma Frames into Code',
        duration: 3,
        order: 5,
        module: 'figma',
        sections: [
          {
            type: 'intro',
            content: 'Now that Figma is connected, you can select any frame in Figma and ask Claude Code to turn it into working code. No more describing hex codes and spacing. Claude Code reads your actual design.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Select a Frame in Figma',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open Your Design File',
                content: 'In the Figma desktop app, open the design file you want to turn into code.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Select a Frame or Component',
                content: 'Click on the frame, component, or screen you want to implement. You can select an entire page layout or just a single component like a button or card.',
                icon: 'check',
              },
              {
                number: 3,
                title: 'Ask Claude Code to Implement It',
                content: [
                  'Switch to your Claude Code terminal',
                  'Tell Claude Code what you want, it can see your Figma selection',
                ],
                icon: 'terminal',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example Prompts',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Simple component',
            content: 'Implement the card component I have selected in Figma using React and Tailwind CSS.',
            icon: 'check',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Full page layout',
            content: 'Build the landing page I have selected in Figma. Use Next.js with Tailwind CSS. Make it responsive.',
            icon: 'check',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'With specifications',
            content: 'Implement my selected Figma frame. Use the exact colors, spacing, and typography from the design. Add hover states for all buttons.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Claude Code Extracts',
          },
          {
            type: 'text',
            content: 'When you point Claude Code at a Figma frame, it reads:',
          },
          {
            type: 'list',
            items: [
              'Layout structure: how elements are arranged (rows, columns, grids)',
              'Colors: exact hex/RGB values from your design tokens',
              'Typography: font family, size, weight, line height',
              'Spacing: padding, margins, gaps between elements',
              'Components: reusable design system components',
              'Design variables: your Figma variables and styles',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Start Small',
            content: 'Begin with a single component (a button, a card) before asking Claude Code to implement an entire page. This helps you learn the workflow and check the output quality.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Frame to code, working',
            items: [
              'Selected a frame in Figma and asked Claude Code to implement it',
              'Saw how Claude Code reads layout, colors, type, spacing, and components',
              'Started small with a single component before scaling up to a full page',
            ],
            message: 'Selecting frames is the fast path. Next: when to use Figma URLs in your prompts instead.',
          },
        ],
      },
      {
        id: 'lesson-21',
        title: 'Using Figma Links in Prompts',
        duration: 2,
        order: 6,
        module: 'figma',
        sections: [
          {
            type: 'intro',
            content: 'You can also share specific Figma designs with Claude Code by pasting links. This is useful when using the remote MCP server or when you want to reference a specific layer or frame.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Copy a Figma Link',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Select a Frame or Layer',
                content: 'In Figma, click on the frame, component, or layer you want to reference.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Copy the Link',
                content: [
                  'Right-click the selection and choose "Copy link to selection"',
                  'Or use the shortcut: Cmd + L (Mac) / Ctrl + L (Windows)',
                ],
                icon: 'code',
              },
              {
                number: 3,
                title: 'Paste in Claude Code',
                content: 'Paste the Figma URL directly into your Claude Code prompt along with your instructions.',
                icon: 'terminal',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example Prompts with Links',
          },
          {
            type: 'code',
            code: '> Implement this Figma component as a React component:\n> https://www.figma.com/design/abc123/MyProject?node-id=42-1337\n> Use Tailwind CSS and make it responsive.',
            language: 'text',
            label: 'Claude Code prompt',
          },
          {
            type: 'code',
            code: '> Here are two Figma frames, the mobile and desktop versions:\n> Mobile: https://www.figma.com/design/abc123/MyProject?node-id=10-200\n> Desktop: https://www.figma.com/design/abc123/MyProject?node-id=10-300\n> Build a responsive component that matches both layouts.',
            language: 'text',
            label: 'Claude Code prompt',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Multiple Links Work Too',
            content: 'You can paste multiple Figma links in one prompt. This is great for showing Claude Code different states (default, hover, active) or responsive breakpoints (mobile, tablet, desktop).',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When to Use Links vs Selection',
          },
          {
            type: 'list',
            items: [
              'Use frame selection (desktop MCP) for quick iteration: select, prompt, repeat',
              'Use links when sharing a specific part of a complex file',
              'Use links when working with the remote MCP server (no desktop app)',
              'Use links when referencing multiple frames or states in one prompt',
            ],
          },
          {
            type: 'completion',
            title: 'Sharing frames with links',
            items: [
              'Copied a Figma URL straight to a specific frame or layer',
              'Pasted multiple links in one prompt to show responsive states',
              'Learned when links beat selection (complex files, remote MCP, multi-frame references)',
            ],
            message: 'Two ways to point Claude Code at a frame. Next: tips for getting cleaner output from both.',
          },
        ],
      },
      {
        id: 'lesson-22',
        title: 'Figma to Code Best Practices',
        duration: 4,
        order: 7,
        module: 'figma',
        sections: [
          {
            type: 'intro',
            content: 'Get the best results from the Figma + Claude Code workflow with these practical tips learned from real designer workflows.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Organize Your Figma File for Better Output',
          },
          {
            type: 'list',
            items: [
              'Use Auto Layout: Claude Code translates Auto Layout directly to Flexbox/Grid, giving much cleaner code than absolute positioning',
              'Name your layers clearly: "hero-section" and "cta-button" produce better code than "Frame 437" and "Rectangle 12"',
              'Use Figma variables for colors and spacing: Claude Code picks these up and can generate consistent design tokens',
              'Group related elements into components: Claude Code will create reusable React components from Figma components',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Prompting Tips for Figma + Claude Code',
          },
          {
            type: 'callout',
            calloutType: 'error',
            title: 'Too vague:',
            content: 'Build this Figma design.',
            icon: 'error',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Better:',
            content: 'Implement my selected Figma frame as a React component with Tailwind CSS. Use the exact colors and spacing from the design. The button should have a hover state that darkens the background by 10%.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Iterate Between Figma and Code',
          },
          {
            type: 'text',
            content: 'The best workflow is a loop between design and code:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Design in Figma',
                content: 'Create or refine your design in Figma as you normally would.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Generate Code',
                content: 'Select the frame and ask Claude Code to implement it.',
                icon: 'code',
              },
              {
                number: 3,
                title: 'Review in Browser',
                content: 'Check the result in your browser. Note what needs adjusting.',
                icon: 'check',
              },
              {
                number: 4,
                title: 'Refine',
                content: 'Either update the Figma design and regenerate, or ask Claude Code to adjust the code directly.',
                icon: 'cog',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Use Code Connect for Design Systems',
          },
          {
            type: 'text',
            content: 'If your team has a component library, Figma\'s Code Connect feature links Figma components to their code equivalents. When Claude Code encounters a connected component, it uses your existing code instead of generating new code from scratch.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Design System Consistency',
            content: 'Code Connect ensures that a "Primary Button" in Figma maps to your team\'s actual <Button variant="primary" /> component, not a generic button with hardcoded styles.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Vague Layer Names Actually Cost You',
          },
          {
            type: 'text',
            content: 'This is the single biggest difference between output you can use and output you have to redo. Claude Code reads your layer names as a description of what each thing is.',
          },
          {
            type: 'list',
            items: [
              '"Frame 437" around your header becomes a generic container with no meaning. Nothing tells Claude it is a header, so it will not be reusable and it will not be labelled properly for screen readers.',
              '"hero-section" becomes a named, reusable block, and Claude usually labels it correctly for screen readers without being asked.',
              '"Rectangle 12" behind a card becomes a bare coloured box sitting on its own. "card-background" becomes part of the card itself.',
              '"Group 8" holding your nav links becomes a shapeless wrapper. "primary-nav" becomes a proper navigation list.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Three Things That Break Auto Layout Translation',
          },
          {
            type: 'text',
            content: 'Auto Layout usually converts cleanly. These are the three cases where it does not, and where you should expect to correct the result.',
          },
          {
            type: 'list',
            items: [
              'Elements positioned by hand inside an Auto Layout frame. Claude has to guess whether that position is deliberate or left over from earlier. Say which it is in your prompt.',
              'Fixed-width text boxes. These become text that will not reflow on a phone. Set text to hug or fill before you generate.',
              'Layers that overlap on purpose, like a badge sitting half outside a card. Auto Layout has no way to express this, so mention it explicitly or it will be flattened.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Four Things to Check in the First Result',
          },
          {
            type: 'text',
            content: 'You do not need to read the code. Open the result in your browser and check these four things, in this order.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Narrow the window',
                content: 'Drag the browser window down to phone width. Most first attempts break here before they break anywhere else.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Compare the spacing',
                content: 'Put your design and the result side by side. Spacing drift is the most common gap and the easiest to describe back to Claude.',
                icon: 'check',
              },
              {
                number: 3,
                title: 'Hover and click everything',
                content: 'Hover and pressed states are rarely in the Figma file, so they are rarely in the first result. Ask for them by name.',
                icon: 'cog',
              },
              {
                number: 4,
                title: 'Try your longest real sentence',
                content: 'Swap the placeholder copy for the longest text this screen will really carry. Layouts that only work with short filler are the classic failure.',
                icon: 'edit',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Describe the gap, not the fix',
            content: 'When something looks off, tell Claude what you see rather than how to correct it. "The gap between the cards is tighter than the design" gets a better result than "set the gap to 24 pixels", because Claude can read the design and check its own work.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Cleaner prompts, cleaner output',
            items: [
              'Organized Figma files (Auto Layout, named layers, variables) for better code',
              'Wrote specific prompts that describe exact framework, colors, and interactions',
              'Set up the Figma → code → review → refine loop as a working rhythm',
              'Learned how Code Connect maps Figma components to your real component library',
              'Learned which Figma habits produce clean code and which produce work you have to redo',
              'Got a four-step check for the first result, before reading a single line of code',
            ],
            message: 'You know the moves now. Last lesson in this module: closing the loop by bringing code back to Figma.',
          },
        ],
      },
      {
        id: 'lesson-23',
        title: 'Bring Code Back to Figma',
        duration: 3,
        order: 8,
        module: 'figma',
        sections: [
          {
            type: 'intro',
            content: 'Figma\'s Code to Canvas feature closes the loop: build UI in Claude Code, then bring it back to Figma as editable frames. This makes the Figma ↔ Code workflow truly bidirectional, not just design-to-code, but code-to-design too.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Not Screenshots: Real Editable Frames',
            content: 'Code to Canvas doesn\'t just paste images. It converts your built UI into real Figma layers: editable text, vector shapes, and auto-layout frames that your design team can modify directly.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The 4-Step Code to Canvas Workflow',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Build Your UI in Claude Code',
                content: 'Create or update your component in Claude Code as you normally would. Run it locally so you can see the rendered output in your browser.',
                icon: 'code',
              },
              {
                number: 2,
                title: 'Capture the Screen',
                content: 'Ask Claude Code to capture the current UI state. It takes a structured snapshot of the rendered output: layout, styles, text content, and hierarchy.',
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'Paste into Figma',
                content: 'Use the Figma MCP connection to push the captured UI into your Figma file. It arrives as editable frames with proper auto-layout, not flat images.',
                icon: 'download',
              },
              {
                number: 4,
                title: 'Collaborate and Refine',
                content: 'Your design team can now review, annotate, and refine the built UI directly in Figma. Leave comments, adjust spacing, or propose changes, all in the familiar Figma workflow.',
                icon: 'user',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example Prompts for Code to Canvas',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Capture a single screen',
            content: 'Capture the current state of my dashboard page and push it to Figma as an editable frame.',
            icon: 'check',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Capture a multi-step flow',
            content: 'Capture the signup flow: show the email step, the password step, and the confirmation screen as three separate Figma frames.',
            icon: 'check',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Compare design variants',
            content: 'I built two versions of the pricing card. Capture both and put them side by side in Figma so the team can compare.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Round-Trip Workflow',
          },
          {
            type: 'text',
            content: 'With Code to Canvas, the full design-development loop looks like this:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Design in Figma',
                content: 'Start with your design in Figma as usual.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Generate Code',
                content: 'Use Figma MCP to turn your design into working code via Claude Code.',
                icon: 'code',
              },
              {
                number: 3,
                title: 'Capture Back to Figma',
                content: 'Push the built UI back into Figma as editable frames using Code to Canvas.',
                icon: 'download',
              },
              {
                number: 4,
                title: 'Refine in Figma',
                content: 'Designers review the built result, leave feedback, and propose adjustments in Figma.',
                icon: 'check',
              },
              {
                number: 5,
                title: 'Push Updates',
                content: 'Apply the feedback in code and iterate. The loop continues until the design and code are perfectly aligned.',
                icon: 'cog',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When to Use Code to Canvas',
          },
          {
            type: 'list',
            items: [
              'Team review: share built UI with designers who prefer reviewing in Figma over a browser',
              'Comparing variants: capture multiple implementations side by side for design critique',
              'Designer feedback on built UI: let the team annotate and comment on actual code output',
              'Documentation: keep Figma files up to date with what\'s actually been built',
              'Handoff verification: confirm the code matches the original design by overlaying them in Figma',
            ],
          },
          {
            type: 'completion',
            title: 'Figma ↔ Code Complete!',
            items: [
              'How to connect Figma to Claude Code via MCP',
              'How to turn Figma frames into working code',
              'How to use Figma links for precise references',
              'Best practices for the Figma + Claude Code workflow',
              'How to bring code back to Figma with Code to Canvas',
            ],
            message: 'You now have a truly bidirectional design-to-code workflow. Design in Figma, build in Claude Code, and bring it back to Figma for review. The loop is complete.',
          },
        ],
      },
      // First Prototype Lessons (9-13)
      {
        id: 'lesson-4',
        title: 'Start Your First Claude Code Session',
        duration: 2,
        order: 9,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Time to actually launch Claude Code. You\'ll open a terminal, run one command, sign in, and pick a model. Three minutes from here to a working session.',
            icon: 'terminal',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Start Your First Claude Code Session',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open Terminal',
          },
          {
            type: 'list',
            items: [
              'Mac: Command + Space → "Terminal" → Enter',
              'Windows: Windows logo → "Command Prompt" → Enter',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Launch Claude Code',
          },
          {
            type: 'text',
            content: 'Type this command and press Enter:',
          },
          {
            type: 'code',
            code: 'claude',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Sign In (if you haven\'t already)',
          },
          {
            type: 'text',
            content: 'The first time you run claude, you\'ll sign in, either through the browser with your Claude subscription or by pasting the API key you saved. After that, Claude Code remembers you.',
          },
          {
            type: 'callout',
            calloutType: 'info',
            content: 'If you\'re pasting an API key, it won\'t appear as you type. That\'s normal for security!',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Choose a Model',
          },
          {
            type: 'text',
            content: 'Claude Code uses the sonnet model (Claude Sonnet 5) by default, the best balance of speed and quality for design work. Switch anytime with the /model command; try opus (Claude Opus 4.8) for heavier reasoning, or haiku for quick, simple tasks.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Handy Claude Code Commands',
            content: 'A few built-in shortcuts worth knowing. Type /model to switch models, /clear to start a fresh chat while keeping your project, /code-review to have Claude Code check your code for issues, and /help to see everything. Press Shift + Tab to toggle plan mode, where Claude Code shows its plan before it changes any files, which is great while you are learning.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'You\'re inside Claude Code',
            items: [
              'Opened a terminal session',
              'Launched Claude Code with the claude command',
              'Signed in and chose your model',
            ],
            message: 'Next: giving Claude Code a project folder to work in so your files don\'t end up scattered.',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'Create Your Project Folder',
        duration: 1,
        order: 10,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Every project Claude Code touches lives in a folder. You\'ll create one, step into it, and re-launch Claude Code so it knows where home is for the rest of this lesson.',
            icon: 'cog',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Create Your Project Folder',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Exit Claude Code Temporarily',
          },
          {
            type: 'text',
            content: 'Type exit and press Enter. You\'ll return to your regular Terminal.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create a Project Folder',
          },
          {
            type: 'text',
            content: 'Run this command:',
          },
          {
            type: 'code',
            code: 'mkdir my-first-prototype',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'Then navigate into it:',
          },
          {
            type: 'code',
            code: 'cd my-first-prototype',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Start Claude Code in Your Project',
          },
          {
            type: 'text',
            content: 'Run:',
          },
          {
            type: 'code',
            code: 'claude',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'Sign in again if Claude Code prompts you. Now you\'re inside Claude Code, with your project as the working folder.',
          },
          {
            type: 'completion',
            title: 'Project folder ready',
            items: [
              'Created a my-first-prototype folder with mkdir',
              'Stepped into it with cd',
              'Re-launched Claude Code so it\'s scoped to your new project',
            ],
            message: 'You have an empty project. Time to ask Claude Code to fill it.',
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Generate Your First Prototype',
        duration: 2,
        order: 11,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'This is the moment Claude Code earns its keep. You\'ll write a single sentence describing what you want, hit Enter, and watch a working component appear in your project folder.',
            icon: 'code',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Generate Your First Prototype',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Ask Claude Code to Create Something',
          },
          {
            type: 'text',
            content: 'Try this simple request:',
          },
          {
            type: 'code',
            code: 'Create a React button component with a blue background and white text. Add a hover effect that makes the button slightly larger. Use Tailwind CSS for styling.',
            language: 'text',
            label: 'Claude Code',
          },
          {
            type: 'text',
            content: 'Press Enter and watch Claude Code generate code!',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Review What It Created',
          },
          {
            type: 'text',
            content: 'Claude Code will show you the files it made. Read through them to understand what happened.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Ask for Changes (Optional)',
          },
          {
            type: 'text',
            content: 'If you want to modify something, just ask:',
          },
          {
            type: 'code',
            code: 'Make the button green instead of blue and add rounded corners.',
            language: 'text',
            label: 'Claude Code',
          },
          {
            type: 'text',
            content: 'Claude Code will update the files immediately!',
          },
          {
            type: 'completion',
            title: 'First prototype generated',
            items: [
              'Wrote a specific prompt describing the component you wanted',
              'Watched Claude Code create the actual files',
              'Asked for a follow-up change and saw the files update in place',
            ],
            message: 'The files exist. Next: actually rendering them in a browser so you can see what you built.',
          },
        ],
      },
      {
        id: 'lesson-7',
        title: 'See Your Prototype Live',
        duration: 2,
        order: 12,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Code without a preview is just text. You\'ll have Claude Code set up a local project, spin up a dev server, and open localhost:5173 in your browser to see your prototype rendered in real-time, refreshing automatically every time Claude Code makes a change.',
            icon: 'monitor',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'See Your Prototype Live',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Let Claude Code Set Up the Project',
          },
          {
            type: 'text',
            content: 'Still inside Claude Code, ask it to make your folder runnable:',
          },
          {
            type: 'code',
            code: 'Set up this folder as a React + Vite project with Tailwind CSS, install the dependencies, and make sure my button component shows on the page.',
            language: 'text',
            label: 'Claude Code',
          },
          {
            type: 'text',
            content: 'Claude Code scaffolds the project, installs what it needs, and wires in your component. Approve the commands if it asks. (Vite is the modern, fast replacement for older tools like create-react-app.)',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Start Your Development Server',
          },
          {
            type: 'text',
            content: 'Now exit Claude Code (type exit) and start the dev server:',
          },
          {
            type: 'code',
            code: 'npm run dev',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'Your prototype opens in your browser at localhost:5173. Leave this terminal running.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Watch for Live Updates',
          },
          {
            type: 'text',
            content: 'When Claude Code makes changes, your browser automatically updates. No manual refresh needed!',
          },
          {
            type: 'completion',
            title: 'Live preview running',
            items: [
              'Had Claude Code scaffold a React + Vite + Tailwind project',
              'Started the dev server with npm run dev',
              'Confirmed the prototype renders at localhost:5173 with live reload',
            ],
            message: 'Two windows, one workflow. Last lesson in this module: keeping the dev server running while you keep editing.',
          },
        ],
      },
      {
        id: 'lesson-8',
        title: 'Get Back to Editing',
        duration: 1,
        order: 13,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Your dev server needs its own terminal to keep running. The fix is simple: open a second terminal and put Claude Code there. From now on, the loop is "edit in one window, watch the browser update from the other."',
            icon: 'terminal',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Get Back to Editing',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open Another Terminal Window',
          },
          {
            type: 'text',
            content: 'To keep editing with Claude Code while your prototype runs, open a new Terminal window:',
          },
          {
            type: 'list',
            items: [
              'Mac: Command + T (in Terminal app)',
              'Windows: Ctrl + Shift + 2 (in Command Prompt)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Navigate to Your Project',
          },
          {
            type: 'text',
            content: 'In the new Terminal, run:',
          },
          {
            type: 'code',
            code: 'cd my-first-prototype',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Start Claude Code Again',
          },
          {
            type: 'text',
            content: 'Run:',
          },
          {
            type: 'code',
            code: 'claude',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'Now you have:',
          },
          {
            type: 'list',
            items: [
              'Terminal #1: Your dev server (showing localhost:5173)',
              'Terminal #2: Claude Code (where you edit)',
              'Browser: Your live prototype updating in real-time',
            ],
          },
          {
            type: 'completion',
            title: 'Congratulations!',
            items: [
              'Created your first prototype with Claude Code',
              'Saw it live on your machine',
              'Understand the foundation of design workflows with Claude Code',
            ],
            message: 'You\'ve created your first prototype with Claude Code and seen it live on your machine. This is the foundation of everything you can do with Claude Code as a designer.',
          },
        ],
      },
      // GitHub Lessons (14-18)
      {
        id: 'lesson-9',
        title: 'Create a GitHub Account',
        duration: 1,
        order: 14,
        module: 'github',
        sections: [
          {
            type: 'intro',
            content: 'GitHub is where your code lives in the cloud: backup, history, and collaboration in one place. If you don\'t already have an account, this lesson is sixty seconds of clicking. If you do, skip ahead to the next one.',
            icon: 'github',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Create a GitHub Account',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why GitHub?',
          },
          {
            type: 'list',
            items: [
              'Backup: Your code is safe in the cloud, not just on your computer',
              'History: You can see every change you made and go back if needed',
              'Collaboration: Easy to share with developers and teammates',
              'Portfolio: Show your work and design-to-code process',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Sign Up',
          },
          {
            type: 'list',
            items: [
              'Go to github.com',
              'Click "Sign up"',
              'Create an account with your email (you can use your work or personal email)',
              'Verify your email by clicking the link they send you',
            ],
            ordered: true,
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'You\'re Ready!',
          },
          {
            type: 'text',
            content: 'GitHub account created. Let\'s connect your prototype.',
          },
          {
            type: 'completion',
            title: 'GitHub account ready',
            items: [
              'Created a github.com account',
              'Verified your email',
              'Understood why GitHub matters: backup, history, collaboration, portfolio',
            ],
            message: 'An account is just an empty room. Next: creating a repository to store your prototype.',
          },
        ],
      },
      {
        id: 'lesson-10',
        title: 'Create a Repository on GitHub',
        duration: 1,
        order: 15,
        module: 'github',
        sections: [
          {
            type: 'intro',
            content: 'A repository is a project folder that lives on GitHub. You\'ll create one with the same name as your local prototype folder, then keep the setup page open; you\'ll need its commands in the next lesson.',
            icon: 'github',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Create a Repository on GitHub',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create a New Repo',
          },
          {
            type: 'list',
            items: [
              'Click the "+" icon in the top right of GitHub',
              'Select "New repository"',
              'Name it "my-first-prototype" (same as your local folder)',
              'Add a description: "Design prototype created with Claude Code"',
              'Leave other settings as default',
              'Click "Create repository"',
            ],
            ordered: true,
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Copy the Setup Instructions',
          },
          {
            type: 'text',
            content: 'GitHub will show you commands. Keep this page open; you\'ll need the commands soon!',
          },
          {
            type: 'completion',
            title: 'Empty repo, waiting',
            items: [
              'Created a new repo named my-first-prototype',
              'Added a one-line description',
              'Kept the setup page open with the connection commands',
            ],
            message: 'The cloud side is set up. Next: connecting your local project to it.',
          },
        ],
      },
      {
        id: 'lesson-11',
        title: 'Connect Your Local Project to GitHub',
        duration: 2,
        order: 16,
        module: 'github',
        sections: [
          {
            type: 'intro',
            content: 'Three git commands to initialize your folder, three more to push it to GitHub. Follow them in order and your prototype will be in the cloud by the end of the lesson.',
            icon: 'terminal',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Connect Your Local Project to GitHub',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open Terminal (Not Claude Code)',
          },
          {
            type: 'text',
            content: 'You should be in your project folder. Check with:',
          },
          {
            type: 'code',
            code: 'pwd',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'You should see something like .../my-first-prototype',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Initialize Git',
          },
          {
            type: 'text',
            content: 'Run these commands one by one:',
          },
          {
            type: 'code',
            code: 'git init\ngit add .\ngit commit -m "Initial prototype created with Claude Code"',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Connect to GitHub',
          },
          {
            type: 'text',
            content: 'Copy the commands from GitHub\'s instructions. They\'ll look like:',
          },
          {
            type: 'code',
            code: 'git branch -M main\ngit remote add origin https://github.com/YOUR-USERNAME/my-first-prototype.git\ngit push -u origin main',
            language: 'bash',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Check GitHub',
          },
          {
            type: 'text',
            content: 'Refresh your GitHub repo page. Your files should now be there!',
          },
          {
            type: 'completion',
            title: 'Local project linked to GitHub',
            items: [
              'Initialized git in your project folder',
              'Made your first commit',
              'Connected the local repo to your GitHub remote and pushed',
            ],
            message: 'Your prototype is in the cloud. Next: how to keep it there as you make changes.',
          },
        ],
      },
      {
        id: 'lesson-12',
        title: 'Save Your Changes Going Forward',
        duration: 2,
        order: 17,
        module: 'github',
        sections: [
          {
            type: 'intro',
            content: 'Connecting once isn\'t enough; every meaningful change needs a commit and a push. You\'ll learn the four-step save loop and how to write commit messages your future self will actually thank you for.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Save Your Changes Going Forward',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Regular Save Workflow',
          },
          {
            type: 'text',
            content: 'Every time you make changes in Claude Code that you want to keep:',
          },
          {
            type: 'list',
            items: [
              'Exit Claude Code (type exit)',
              'Run: git add .',
              'Run: git commit -m "Description of what you changed"',
              'Run: git push',
            ],
            ordered: true,
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Write Good Commit Messages',
          },
          {
            type: 'text',
            content: 'Instead of "Updated stuff", try:',
          },
          {
            type: 'list',
            items: [
              'Changed button color from blue to green',
              'Added hover effect to navigation menu',
              'Fixed button padding on mobile',
            ],
          },
          {
            type: 'text',
            content: 'Good messages help you remember what you did and help teammates understand changes.',
          },
          {
            type: 'completion',
            title: 'Save loop, internalized',
            items: [
              'Learned the add → commit → push loop for every meaningful change',
              'Practiced writing commit messages that describe what changed, not just "stuff"',
              'Treated commits as documentation, not paperwork',
            ],
            message: 'Manual saves work, but Claude Code can handle most of this for you. Last lesson: letting Claude Code do the git work.',
          },
        ],
      },
      {
        id: 'lesson-13',
        title: 'Share Your Work (Let Claude Code Handle Git)',
        duration: 1,
        order: 18,
        module: 'github',
        sections: [
          {
            type: 'intro',
            content: 'You don\'t actually have to remember the four-step git loop every time. Just ask Claude Code in plain English to save your work, and your repo URL is the only thing you need to share it with anyone.',
            icon: 'github',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Share Your Work (Let Claude Code Handle Git)',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Pro Tip: Let Claude Code Save for You',
          },
          {
            type: 'text',
            content: 'You don\'t need a special command. Inside Claude Code, just ask in plain English:',
          },
          {
            type: 'code',
            code: 'Commit my changes and push to GitHub with a clear message.',
            language: 'text',
            label: 'Claude Code',
          },
          {
            type: 'text',
            content: 'Claude Code runs git add, commit, and push for you and writes a meaningful commit message. It may ask you to approve the commands first. No git syntax to memorize.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Sharing Your Work',
          },
          {
            type: 'text',
            content: 'Just send them the GitHub link, like:',
          },
          {
            type: 'code',
            code: 'https://github.com/YOUR-USERNAME/my-first-prototype',
            language: 'text',
            label: 'GitHub',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'They Can:',
          },
          {
            type: 'list',
            items: [
              'See your code and understand your design decisions',
              'Clone your project to run locally',
              'Leave comments or suggestions',
              'Collaborate on the prototype',
            ],
          },
          {
            type: 'completion',
            title: 'You\'re Now a Designer with Git Skills!',
            items: [
              'Save your work safely to the cloud',
              'Track every change you make',
              'Collaborate with developers',
              'Showcase your process on GitHub',
            ],
            message: 'You can save your work safely to the cloud, track every change you make, collaborate with developers, and showcase your process on GitHub.',
          },
        ],
      },
      // Best Practices Lessons (19-23)
      {
        id: 'lesson-14',
        title: 'How to Describe Your Design to Claude Code',
        duration: 2,
        order: 19,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'The single biggest factor in code quality is how you describe what you want. Vague prompts get vague output. This lesson teaches you the level of detail Claude Code actually needs (colors, sizes, interactions, framework) and what to leave out.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'How to Describe Your Design to Claude Code',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Even Better: Use Figma MCP',
            content: 'If you use Figma, you can skip manual descriptions entirely. Connect Figma to Claude Code via MCP and let it read your actual designs: colors, spacing, components, everything. See Module 2: Figma ↔ Code for setup instructions.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Be Specific, Not Vague',
          },
          {
            type: 'callout',
            calloutType: 'error',
            title: 'Not this:',
            content: 'Create a nice button',
            icon: 'error',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Do this:',
            content: 'Create a button with a #2563EB background, white text, 12px border radius, 16px padding, and a hover effect that makes it 5% larger',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Include Design Details',
          },
          {
            type: 'list',
            items: [
              'Colors: Use hex codes (#2563EB, not "blue")',
              'Sizes: Specify padding, margins, font sizes (16px, not "normal")',
              'Interactions: Describe what happens on hover, click, etc.',
              'Responsiveness: Mention if it needs to work on mobile/tablet',
              'Framework: Say "Use React and Tailwind CSS"',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Good Prompt Examples',
          },
          {
            type: 'list',
            items: [
              'Create a form with email and password fields. Use #1F2937 text, light gray background, and make it responsive.',
              'Build a product card showing: image on top, title below, price, and a \'Buy Now\' button. Make it 300px wide.',
              'Design a navigation bar with a logo on the left and 4 menu items on the right. Make it sticky (stays at top when scrolling).',
            ],
          },
          {
            type: 'completion',
            title: 'Specific beats vague, every time',
            items: [
              'Replaced "nice button" with concrete colors, sizes, and interactions',
              'Always specified the framework (React + Tailwind)',
              'Built a mental template for prompts: structure → colors → sizes → interactions → responsiveness',
            ],
            message: 'Better prompts in. Better code out. Next: testing whether the code actually does what you wanted.',
          },
        ],
      },
      {
        id: 'lesson-15',
        title: 'Testing Your Prototype',
        duration: 1,
        order: 20,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Looking good in one browser doesn\'t mean it works for everyone. You\'ll learn the three things to check before sharing a prototype: cross-browser rendering, basic accessibility, and whether the interactions actually feel right.',
            icon: 'monitor',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Testing Your Prototype',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Test in Different Browsers',
          },
          {
            type: 'list',
            items: [
              'Test in Chrome, Safari, Firefox (not every browser shows things the same)',
              'In your browser, press F12 to open "Developer Tools"',
              'You can simulate phones and tablets to test responsiveness',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Check Accessibility',
          },
          {
            type: 'text',
            content: 'Ask yourself:',
          },
          {
            type: 'list',
            items: [
              'Can I use this with just my keyboard? (Tab through elements)',
              'Is the text readable? (Good contrast between text and background)',
              'Does it work on small screens? (Phone, tablet, desktop)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Test Interactions',
          },
          {
            type: 'list',
            items: [
              'Hover over buttons: does the effect work smoothly?',
              'Click buttons: do they do what you expect?',
              'Try animations: are they fast enough? Too slow?',
            ],
          },
          {
            type: 'completion',
            title: 'Tested across the basics',
            items: [
              'Checked the prototype in multiple browsers',
              'Ran a basic accessibility pass: keyboard, contrast, small screens',
              'Felt the interactions yourself instead of trusting the screenshot',
            ],
            message: 'Working prototype, real feedback coming. Next: how to ask for changes without rewriting from scratch.',
          },
        ],
      },
      {
        id: 'lesson-16',
        title: 'Iterating Based on Feedback',
        duration: 1,
        order: 21,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Saying "redo it" gets you a different version of the same problem. Saying "make the button taller and add more space between the inputs" gets you exactly what you wanted. This lesson is about that difference, plus using git to safely try things you might want to undo.',
            icon: 'cog',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Iterating Based on Feedback',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Ask for Small Changes, Not Rewrites',
          },
          {
            type: 'callout',
            calloutType: 'error',
            title: 'Don\'t:',
            content: 'I don\'t like this design, redo it',
            icon: 'error',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Do:',
            content: 'Make the button taller and add more space between the inputs',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Use Version History',
          },
          {
            type: 'text',
            content: 'If you don\'t like a change, you can always go back to a previous version on GitHub:',
          },
          {
            type: 'list',
            items: [
              'View your commit history on GitHub',
              'Click on an old version',
              'Compare what changed',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Collaborate Effectively',
          },
          {
            type: 'list',
            items: [
              'Show your prototype to teammates early (don\'t wait for perfection)',
              'Ask specific questions: "Does this button feel clickable to you?"',
              'Document design decisions in code comments',
            ],
          },
          {
            type: 'completion',
            title: 'Iteration as a habit',
            items: [
              'Made small surgical changes instead of asking for full rewrites',
              'Used git history as a safety net for risky experiments',
              'Showed work early and asked specific questions instead of "what do you think?"',
            ],
            message: 'You can refine. Now the question is how to hand it off cleanly. Next lesson.',
          },
        ],
      },
      {
        id: 'lesson-17',
        title: 'Handing Off Work to Developers',
        duration: 1,
        order: 22,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'A prototype that ships well to a developer is a prototype that gets built. You\'ll learn what to put on GitHub, what belongs in a README, and how to use Figma MCP so the handoff conversation is about decisions, not pixel pushing.',
            icon: 'user',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Handing Off Work to Developers',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Prepare Your Code for Handoff',
          },
          {
            type: 'list',
            items: [
              'Push to GitHub: Make sure all your latest work is on GitHub',
              'Add comments: Explain why you made certain design choices in the code',
              'Create a README: A simple document explaining what the prototype does and how to run it',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Write a Good README',
          },
          {
            type: 'text',
            content: 'Create a file called README.md with:',
          },
          {
            type: 'list',
            items: [
              'What the prototype is for',
              'How to run it (e.g., "Run npm install, then npm run dev to see the prototype")',
              'Design notes (e.g., "Button interactions should feel snappy")',
              'Links to design files (Figma, etc.)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Be Available for Questions',
          },
          {
            type: 'text',
            content: 'Developers will have questions about your design. Be ready to:',
          },
          {
            type: 'list',
            items: [
              'Explain why you made certain choices',
              'Show design references or inspiration',
              'Discuss trade-offs (e.g., why animation smoothness matters)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Streamline Handoff with Figma MCP',
          },
          {
            type: 'text',
            content: 'If your team uses Figma, the Figma MCP server makes handoff seamless. Developers can connect Claude Code to your Figma files and generate code that matches your designs exactly: same colors, spacing, and components. No more "the padding looks off" back-and-forth.',
          },
          {
            type: 'list',
            items: [
              'Share your Figma file link with the developer',
              'They can connect Claude Code to Figma MCP and reference your frames directly',
              'Code Connect can map your Figma components to the team\'s existing component library',
              'Design tokens and variables from Figma carry over to code automatically',
            ],
          },
          {
            type: 'completion',
            title: 'Handoff, ready',
            items: [
              'Prepared the repo with comments, a README, and a recent push',
              'Documented design intent so developers know the why, not just the what',
              'Used Figma MCP to short-circuit the "the padding looks off" loop',
            ],
            message: 'Next up: make Claude Code itself work the way you do, with mods.',
          },
        ],
      },
      {
        id: 'lesson-24',
        title: 'Customize Claude Code with Mods',
        duration: 2,
        order: 23,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Mods change how Claude Code itself looks and behaves: a panel beside the conversation, a line above the prompt box, a new slash command, or a check that pauses before something risky. You don\'t need to code to use one. Install one in a few keystrokes, or describe the one you want and Claude builds it for you.',
            icon: 'cog',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Customize Claude Code with Mods',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What a Mod Can Do',
          },
          {
            type: 'text',
            content: 'Think of a mod as a small add-on for Claude Code\'s own interface. Skills change what Claude knows. Mods change the tool you\'re working in. Some of Claude Code\'s built-in features are already mods, such as the /diff view of what changed.',
          },
          {
            type: 'list',
            items: [
              'Add a panel beside the conversation, with tabs and buttons',
              'Show a live line above the prompt box, like how full the conversation is getting',
              'Restyle parts of the interface Claude Code draws, such as the spinner',
              'Add your own slash command that answers instantly',
              'Pause a risky action and ask you first, with buttons to go ahead or cancel',
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Check your version first',
            content: 'Mods need Claude Code v2.1.287 or later. Run claude --version in your Terminal to check, and claude update if yours is older. They work in the Terminal and in the Code tab of the Claude Desktop app. The VS Code chat panel runs them but doesn\'t show their panels.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option A: Ask Claude to Make One',
          },
          {
            type: 'text',
            content: 'This is the fastest way in, and it fits how you already work: describe the outcome, let Claude handle the build.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Describe the mod',
                content: [
                  'In a Claude Code session, ask in plain words, for example: "make a mod that shows the current git branch above the prompt"',
                  'Claude Code asks before Claude saves each of the mod\'s files, because they go in a protected settings folder. Approve each one',
                ],
                icon: 'chat',
              },
              {
                number: 2,
                title: 'Turn it on',
                content: [
                  'When the first file is saved, Claude Code asks whether to enable hot reloading for the session',
                  'Choose "Enable for this session". The mod loads as soon as Claude finishes its turn',
                ],
                icon: 'check',
              },
              {
                number: 3,
                title: 'Try it and refine it',
                content: [
                  'Use what you asked for. If it\'s not quite right, tell Claude what to change',
                  'The mod reloads after every change, so you can review it straight away, like iterating on a component',
                ],
                icon: 'edit',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-code-learning-path/lesson-24/mods-build.mp4',
            alt: 'A Claude Code session. The prompt "make a mod that shows the current git branch above the prompt" is sent, Claude Code asks "Enable hot reloading for this session?" and Enable for this session is chosen, Claude finishes and a line reading main appears above the prompt, then /plugin opens with "1 mod active · git-branch-band" under the tabs.',
            label: 'One prompt to a working mod. Approve hot reloading, and the branch appears above the prompt; /plugin confirms it is active.',
          },
          {
            type: 'text',
            content: 'A few prompts to start from:',
          },
          {
            type: 'code',
            code: 'make a mod that shows how full the conversation is above the prompt\n\nmake a mod that asks me before you delete any file\n\nmake a mod that adds a /changes command listing every file you edited in this session',
            language: 'text',
            label: 'Claude Code',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'A mod Claude writes lasts for one session',
            content: 'It loads only in the session that made it, and Claude Code clears it out later. If you want to keep it, ask Claude to copy the mod to a folder of your own, such as ~/mods, and to tell you how to load it next time.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Option B: Install One Someone Else Made',
          },
          {
            type: 'text',
            content: 'Mods are packaged as plugins, so you install them the same way as any Claude Code plugin.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open the plugin browser',
                content: [
                  'In the Terminal: type /plugin and press Enter. It opens on the Discover tab',
                  'In the Desktop app\'s Code tab: click the + next to the prompt box, then Plugins, then Add plugin',
                ],
                icon: 'terminal',
              },
              {
                number: 2,
                title: 'Find the mod',
                content: [
                  'Type to search, then press Enter on a result to open its details',
                  'If someone sent you an install command instead, paste it, for example /plugin install name@marketplace',
                ],
                icon: 'select',
              },
              {
                number: 3,
                title: 'Read before you install',
                content: [
                  'The details show what the plugin will add',
                  'Choose "Install for you" to have it in every project, or limit it to the current one',
                ],
                icon: 'download',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Only install mods from people you trust',
            content: 'A mod isn\'t a theme. It runs with the same access you have: it can read your files, see what you type, and act without asking. Treat installing one like handing someone your laptop. Stick to Anthropic and authors you know.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'See, Pause, or Remove a Mod',
          },
          {
            type: 'list',
            items: [
              'See what\'s running: type /plugin. A dim line under the tabs reads something like "1 mod active · git-branch"',
              'Turn one off: in /plugin, press Tab to reach Installed, select the mod and press Space',
              'Remove one: on the Installed tab, press Enter on the mod and choose Uninstall',
              'Something feels off? Start Claude Code with claude --safe-mode to run a session with every mod you installed, and your other customizations, switched off',
            ],
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Mods overview',
                url: 'https://code.claude.com/docs/en/plugins/mods',
                source: 'Claude Code docs',
                description: 'What mods can reach, where they run, and the mods built into Claude Code.',
              },
              {
                title: 'Install and manage plugins',
                url: 'https://code.claude.com/docs/en/plugins/install',
                source: 'Claude Code docs',
                description: 'The full /plugin flow in the Terminal, Desktop app, and VS Code.',
              },
            ],
          },
          {
            type: 'completion',
            title: 'Claude Code, customized',
            items: [
              'Know what a mod is and how it differs from a skill',
              'Asked Claude to build a mod and refined it in the same session',
              'Can install, pause, and remove mods from /plugin',
              'Know to install only from authors you trust',
            ],
            message: 'Last lesson coming up. Things will go wrong eventually; knowing how to fix them keeps the workflow running.',
          },
        ],
      },
      {
        id: 'lesson-18',
        title: 'Troubleshooting Common Issues',
        duration: 1,
        order: 24,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Three things break most often: Claude Code refusing to start, the dev server failing to launch, and git getting confused. Here are the fixes for each. Bookmark this lesson; you\'ll come back to it.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Troubleshooting Common Issues',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Claude Code Won\'t Start',
          },
          {
            type: 'list',
            items: [
              'Check that you\'re signed in (run claude and sign in again if needed)',
              'Update Claude Code: claude update',
              'Reinstall with the native installer: curl -fsSL https://claude.ai/install.sh | bash (Mac/Linux) or irm https://claude.ai/install.ps1 | iex (Windows PowerShell)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Development Server Won\'t Start',
          },
          {
            type: 'list',
            items: [
              'Press Ctrl + C to stop it',
              'Run npm run dev again',
              'Check if port 5173 is already in use by another program',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Git/GitHub Issues',
          },
          {
            type: 'list',
            items: [
              'Forgot to initialize git? Run git init',
              'Wrong remote? Check with git remote -v',
              'Need a fresh start? Delete the .git folder and start over',
            ],
          },
          {
            type: 'heading',
            level: 'h2',
            content: 'Key Takeaways',
          },
          {
            type: 'list',
            items: [
              'Specific is better than vague. The more detail you give Claude Code, the better the result.',
              'Test early and often. Don\'t wait until the end to see if something works.',
              'Iterate in small steps. Ask for one thing at a time, not everything at once.',
              'Document your decisions. Help future you and your teammates understand why you made choices.',
              'Use git effectively. Meaningful commit messages are your documentation.',
            ],
          },
          {
            type: 'completion',
            title: 'You\'re Ready!',
            items: [
              'How to set up Claude Code',
              'How to create prototypes',
              'How to save your work on GitHub',
              'Best practices for working with Claude Code',
            ],
            message: 'Congratulations! Start building! Create a prototype, share it with your team, and iterate. Claude Code is a tool to speed up your ideas, have fun with it!',
          },
        ],
      },
    ],
    lessonCount: 24,
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Welcome to Claude Code Learning Path for Designers</h2>
      <p class="text-lg text-gray-700 mb-8">Claude Code is an AI-powered development tool that lets you build interactive prototypes, test design ideas in code, and collaborate with developers. Now with bidirectional Figma MCP integration: design-to-code and code-to-design. <strong>Complete this course in 41 minutes and go from zero to confident.</strong></p>

      <h3 class="text-3xl font-bold text-gray-900 mt-12 mb-3">What You'll Learn</h3>
      <p class="text-lg text-gray-700 mb-8">This learning path is structured in 5 sequential modules that build on each other. Complete all lessons in order for the best learning experience.</p>

      <!-- Enhanced Module Flow with Visual Hierarchy - Black & White Design -->
      <div class="mb-12">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <!-- Module 1: Setup -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">1</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Setup</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Prepare your environment and get your API key ready</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Foundation</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 2: Figma ↔ Code -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">2</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Figma ↔ Code</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Design-to-code and code-to-design with Figma MCP</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Design-to-Code</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 3: Prototype -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">3</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Prototype</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Create your first interactive prototype with AI</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Build</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 4: GitHub -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">4</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">GitHub</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Save and share your work with version control</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Collaborate</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 5: Best Practices -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">5</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Best Practices</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Learn professional workflows and optimization techniques</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Master</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Progress Info - Black & White -->
        <div class="mt-8 p-6 bg-gray-50 rounded-lg border-2 border-gray-900">
          <div class="flex items-center justify-center flex-wrap gap-12">
            <div class="text-center">
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Modules</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">5</p>
            </div>
            <div class="text-center">
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Lessons</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">24</p>
            </div>
          </div>
        </div>
      </div>

      <h3 class="text-2xl font-bold text-gray-900 mt-12 mb-6">What's in Each Module?</h3>
      <div class="overflow-x-auto mb-12">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b-2 border-gray-900">
              <th class="text-left py-3 px-4 font-bold text-gray-900">Module</th>
              <th class="text-left py-3 px-4 font-bold text-gray-900">Description</th>
              <th class="text-left py-3 px-4 font-bold text-gray-900">Key Topics</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">1. Setup</td>
              <td class="py-4 px-4 text-gray-700 align-top">Prepare your environment for success</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Create an Anthropic account and get your API key</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Install Node.js on your computer</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Install and verify Claude Code</span></li>
                </ul>
              </td>
            </tr>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">2. Figma ↔ Code</td>
              <td class="py-4 px-4 text-gray-700 align-top">Design-to-code and code-to-design with Figma MCP</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Set up the Figma MCP server (desktop and remote)</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Turn Figma frames into working code</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Bring code back to Figma with Code to Canvas</span></li>
                </ul>
              </td>
            </tr>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">3. Prototype</td>
              <td class="py-4 px-4 text-gray-700 align-top">Build your first interactive project</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Launch Claude Code and start your first session</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Create a working prototype from scratch</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Test and iterate on your design</span></li>
                </ul>
              </td>
            </tr>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">4. GitHub</td>
              <td class="py-4 px-4 text-gray-700 align-top">Save and collaborate on your work</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Initialize Git and create a GitHub repository</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Commit and push your prototype code</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Learn version control best practices</span></li>
                </ul>
              </td>
            </tr>
            <tr>
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">5. Best Practices</td>
              <td class="py-4 px-4 text-gray-700 align-top">Master professional workflows</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Write clear, specific prompts for better results</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Test across browsers and devices</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Hand off work to developers professionally</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Customize Claude Code with mods</span></li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="text-2xl font-bold text-gray-900 mt-12 mb-4">Getting Started</h3>
      <p class="text-gray-700 mb-4">Choose the path that fits your needs:</p>
      <ul class="space-y-3 mb-8">
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">New to Claude Code?</strong> Start at the beginning and follow through sequentially to complete all lessons.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Already have Claude Code installed?</strong> Jump straight to "Your First Prototype" and get hands-on immediately.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Use Figma?</strong> Jump to Module 2 to connect your Figma designs directly to Claude Code via MCP: both design-to-code and code-to-design.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Learn at your own pace</strong>: Pause between sections to practice and experiment with what you learned.</li>
      </ul>

      <div class="p-6 bg-gray-900 text-white rounded-lg">
        <h3 class="text-xl font-bold mb-2">Ready to Get Started?</h3>
        <p>Jump in and begin your Claude Code journey! Start with the first module or jump to where you need help.</p>
      </div>
    `,
    relatedPatterns: ['Contextual Assistance', 'Augmented Creation'],
    // Page views (Sep 2026) showed most visitors leave at lesson 1 and Figma
    // users skip straight to the Figma module, so the page offers three ways in.
    startPoints: [
      {
        level: 'Beginner',
        label: 'I\'m new to Claude Code',
        lessonId: 'lesson-1',
      },
      {
        level: 'Intermediate',
        label: 'I design in Figma',
        lessonId: 'lesson-19',
      },
      {
        level: 'Advanced',
        label: 'I use it already',
        lessonId: 'lesson-14',
      },
    ],
    moduleLevels: {
      setup: 'Beginner',
      figma: 'Intermediate',
      prototype: 'Beginner',
      github: 'Beginner',
      practices: 'Advanced',
    },
  },
  {
    id: 'cursor-course',
    slug: 'cursor-learning-path',
    title: 'Cursor Course for Designers',
    description: 'Master Cursor, the AI-powered code editor for designers.',
    excerpt: 'Twelve lessons on Cursor 3 for designers: the Agents Window, the agent and its modes, Design Mode, building from Figma, and rules for your design system.',
    tool: 'Cursor',
    useCase: 'Learning Path',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 20,
    author: 'Design Team',
    publishedDate: '2025-10-28',
    status: 'ready',
    thumbnail: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cursor_logo.png',
    tags: ['cursor', 'learning-path', 'getting-started', 'course', 'ai-editor'],
    lessons: [
      {
        id: 'lesson-1',
        title: 'Download and Install Cursor',
        duration: 2,
        order: 1,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Cursor is a modern code editor built on VS Code, with AI superpowers built right in. Getting it installed is quick and easy. By the end of this lesson, you\'ll have Cursor ready to use.',
            icon: 'download',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'System Requirements',
          },
          {
            type: 'text',
            content: 'Cursor runs on macOS 12 or later, Windows 10 or later, and Linux. If your computer can run VS Code, it can run Cursor.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Step 1: Download Cursor',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Go to cursor.com',
                content: 'Visit the official Cursor website in your web browser.',
                icon: 'download',
              },
              {
                number: 2,
                title: 'Choose Your Platform',
                content: 'Click the button for your operating system: Windows, macOS (ARM64 for Apple Silicon or x64 for Intel), or Linux.',
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'Wait for Download',
                content: 'The installer will download (usually 200-300 MB). This takes 1-5 minutes depending on your internet speed.',
                icon: 'download',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Step 2: Install Cursor',
          },
          {
            type: 'text',
            content: 'Once downloaded, the installation process depends on your operating system:',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'On macOS',
          },
          {
            type: 'list',
            items: [
              'Double-click the .dmg file you downloaded',
              'Drag the Cursor icon to the Applications folder',
              'Wait for the copy to complete',
              'Open Applications folder and double-click Cursor to launch',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'On Windows',
          },
          {
            type: 'list',
            items: [
              'Double-click the .exe installer file',
              'Click "Install" when the installer opens',
              'Choose your installation location (default is fine)',
              'Wait for the installation to complete',
              'Click "Launch" to open Cursor',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'On Linux',
          },
          {
            type: 'list',
            items: [
              'Pick the download for your system: .deb (Ubuntu, Debian), .rpm (Fedora) or AppImage',
              'Install the .deb or .rpm by opening it, or with your package manager',
              'For the AppImage: run chmod +x on the file, then open it'
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Step 3: Set Up Your Account',
          },
          {
            type: 'text',
            content: 'When Cursor launches for the first time, you\'ll see a welcome screen.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Create or Sign In',
                content: 'Click "Sign up" to create a free Cursor account, or log in if you already have one.',
                icon: 'user',
              },
              {
                number: 2,
                title: 'Verify Your Email',
                content: 'Check your email inbox and click the verification link.',
                icon: 'mail',
              },
              {
                number: 3,
                title: 'Choose Your Plan',
                content: 'Cursor starts you on the free Hobby plan, with no credit card needed and a limited number of agent requests. If you hit the limit, Pro is $20/month. In India there is also a Start plan at ₹649/month, payable by UPI, which covers Cursor\'s own models.',
                icon: 'star',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Welcome to Cursor!',
            content: 'You now have Cursor installed on the free Hobby plan. Use it to work through the lessons ahead and see what\'s possible with AI-powered development before deciding whether you need Pro.',
            icon: 'success',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Optional: Bring Over Your VS Code Settings',
          },
          {
            type: 'text',
            content: 'If you use VS Code already, you can import your settings, keybindings, and extensions:',
          },
          {
            type: 'list',
            items: [
              'Open Cursor',
              'Go to Settings (Cmd+, on Mac, Ctrl+, on Windows)',
              'Search for "Import"',
              'Follow the prompts to import from VS Code',
            ],
          },
          {
            type: 'completion',
            title: 'Installation Complete!',
            items: [
              'Cursor is installed on your computer',
              'Your account is set up and verified',
              'You are on the free Hobby plan',
              'All AI features are ready to use',
            ],
            message: 'Congratulations! You\'re ready to meet the Cursor interface and start learning AI-powered coding.',
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'Find Your Way: Agents Window and Editor',
        duration: 5,
        order: 2,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Cursor has two windows. The Agents Window is where you talk to the agent and see your app running. The editor is the classic code view. You will spend most of this course in the first one.',
            icon: 'book',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Agents Window',
          },
          {
            type: 'text',
            content: 'This is what opens when you start Cursor. It is built around one thing: describing what you want and watching the agent do it.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-2/agents-window.webp',
            alt: 'The Cursor Agents Window: a sidebar with New Chat, Search, Automations, Customize, Projects and Repositories on the left, and a prompt box in the middle with the project, branch and This Mac selected above it',
            label: 'The Agents Window, with a project selected above the prompt box',
          },
          {
            type: 'table',
            rows: [
              { label: 'Sidebar', content: 'New Chat starts a conversation. Search finds past ones. Customize holds rules, skills and plugins. Repositories lists your projects, each with its chats underneath.' },
              { label: 'Above the prompt', content: 'Three menus: which project, which branch, and where the agent runs. **This Mac** means on your computer.' },
              { label: 'The prompt box', content: 'Type what you want. Type **/** for skills or **@** to point at a file. The model name sits underneath, and the mic lets you speak instead of type.' },
              { label: 'Quick starts', content: '**Plan New Idea** (or Shift+Tab) plans before building. Suggestions such as Build from a design and Start with a plan set up a first message for you.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open your project',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Add it to Repositories', content: 'Click the folder icon with a plus next to Repositories, then type your project\'s name and pick it.' },
              { number: 2, title: 'If it is not listed', content: 'A brand-new folder may not show up yet. Use **File → Open Folder** in the menu bar and choose it once. After that it appears under Repositories.' },
              { number: 3, title: 'Select it', content: 'Pick the project in the menu above the prompt box. Everything you ask now happens in that project.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Once the agent is working',
          },
          {
            type: 'text',
            content: 'After your first message the window splits. The conversation sits on the left. On the right, tabs show **Changes** (every file the agent edited) and a browser with your app. Under the conversation, buttons open the **Terminal**, **Design Mode** and **Commit & Push**, and a box takes your next message.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The editor',
          },
          {
            type: 'text',
            content: 'The editor is Cursor\'s classic view: your files on the left, the code in the middle, and the agent in a panel on the right. Use it when you want to read or tweak code yourself. Tab completions and inline edits (lessons 4 and 6) live here.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-2/editor.webp',
            alt: 'The Cursor editor: a file tree on the left, an empty code area in the middle listing shortcuts, and the agent panel on the right with the Agent mode menu and the model name',
            label: 'The editor, with the agent panel on the right',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Switching between them',
          },
          {
            type: 'list',
            items: [
              '**To the editor:** click **IDE** at the top right of the Agents Window. It opens your current project in the editor.',
              '**Back to the Agents Window:** both windows stay open. Pick it from the **Window** menu, or press **Cmd+`** (backtick) to move between Cursor windows.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Same keys, different jobs',
          },
          {
            type: 'text',
            content: 'A few shortcuts do different things depending on which window you are in. This catches people out early.',
          },
          {
            type: 'table',
            rows: [
              { label: 'Cmd+K', content: 'In the editor: edit the selected code by describing the change. In the Agents Window: search.' },
              { label: 'Cmd+L', content: 'In the editor: open the agent panel. In Design Mode: add the selected element to the chat.' },
              { label: 'Cmd+Shift+D', content: 'Turns Design Mode on and off. It only works in the Agents Window browser.' },
            ],
          },
          {
            type: 'list',
            items: [
              '**Cmd+N:** new chat',
              '**Cmd+P:** find a file by name',
              '**Cmd+J:** show the terminal (editor)',
              '**Shift+Tab:** switch the agent between modes (lesson 5)',
            ],
          },
          {
            type: 'text',
            content: 'On Windows, use Ctrl in place of Cmd.',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Start every task in the Agents Window. Drop into the editor only when you want to look at the code yourself, then switch back.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'You know your way around',
            items: [
              'You know what the Agents Window and the editor are each for',
              'You can add a project and select it',
              'You can switch between the two windows',
              'You know which shortcuts change meaning between them',
            ],
            message: 'Next, you will make your first AI-assisted edit.',
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Edit Code with AI Assistance',
        duration: 2,
        order: 3,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'Now that you\'re comfortable in Cursor, let\'s learn the basics of editing code. You\'ll use the same tools as VS Code—but with AI magic behind the scenes.',
            icon: 'code',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Creating Your First File',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open a project folder',
                content: 'File → Open Folder, then select a project or create a new folder',
                icon: 'folder',
              },
              {
                number: 2,
                title: 'Create a new file',
                content: 'In the left sidebar, right-click in the file explorer and select "New File"',
                icon: 'file',
              },
              {
                number: 3,
                title: 'Name it',
                content: 'Type a filename like "app.js" or "component.jsx". Cursor recognizes the file type by the extension.',
                icon: 'edit',
              },
              {
                number: 4,
                title: 'Start typing',
                content: 'Start writing code. You\'ll see autocomplete suggestions appear.',
                icon: 'keyboard',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Basic Editing Features (Just Like VS Code)',
          },
          {
            type: 'text',
            content: 'Cursor inherits all of VS Code\'s powerful editing features:',
          },
          {
            type: 'list',
            items: [
              '**Multi-cursor editing**: Hold Alt and click to place multiple cursors, then type once and edit multiple lines at once',
              '**Find and Replace**: Cmd+F (Mac) or Ctrl+F (Windows) to find text, Cmd+H to find and replace',
              '**Select code blocks**: Click the icon next to a function/class to expand/collapse it',
              '**Split view**: Drag a tab to the right edge to see two files side-by-side',
              '**Multiple tabs**: Open as many files as you want. Click tabs to switch between them',
              '**Auto-save**: By default, files save automatically (look for the dot on the tab to see unsaved changes)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Git Integration (Version Control)',
          },
          {
            type: 'text',
            content: 'Cursor includes built-in Git support. Click the Git icon (branch symbol) in the left sidebar:',
          },
          {
            type: 'list',
            items: [
              'See which files changed (Source Control panel)',
              'Stage files by clicking the + button',
              'Write a commit message',
              'Click the checkmark to commit',
              'Push or pull from the command palette (Cmd+Shift+P)',
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What\'s Git?',
            content: 'Git tracks changes to your code over time. Think of it like "save history" for programming. It\'s essential for collaboration and backup.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Extensions (Add-ons)',
          },
          {
            type: 'text',
            content: 'Cursor uses the same VS Code extensions. Popular ones for designers include:',
          },
          {
            type: 'list',
            items: [
              '**Prettier**: Auto-formats your code to look clean',
              '**ESLint**: Catches code mistakes before they cause problems',
              '**Live Server**: Preview your code in a browser automatically',
              '**Thunder Client**: Test APIs without leaving the editor',
              '**Tailwind CSS IntelliSense**: Smart suggestions for Tailwind classes',
            ],
          },
          {
            type: 'text',
            content: 'To install extensions, click the Extensions icon (puzzle piece) on the left sidebar and search for what you need.',
          },
          {
            type: 'completion',
            title: 'Editing Fundamentals Ready!',
            items: [
              'You can create and edit files in Cursor',
              'You understand multi-cursor editing and find/replace',
              'You know how to use split view to see multiple files',
              'You\'re aware of Git for version control',
              'You can install extensions to customize your environment',
            ],
            message: 'Great! You now have the foundation to work with code. Next, we\'ll explore the AI features that make Cursor special.',
          },
        ],
      },
      {
        id: 'lesson-4',
        title: 'Use Tab Completions',
        duration: 2,
        order: 4,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Tab autocomplete is Cursor\'s most powerful feature for speed. As you type, it predicts what comes next—often multiple lines at a time. The AI learns from your code and patterns.',
            icon: 'zap',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'How Tab Autocomplete Works',
          },
          {
            type: 'text',
            content: 'Start typing code. After a few characters, a suggestion appears grayed out. This is Cursor\'s AI predicting your next line(s). Press Tab to accept it.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-4/tab-completion.png',
            alt: 'Cursor editor showing multi-line gray text suggestion as you type, demonstrating Tab autocomplete feature',
            label: 'Real Cursor Tab autocomplete with multi-line gray suggestions',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Accepting and Rejecting Suggestions',
          },
          {
            type: 'list',
            items: [
              '**Tab**: Accept the entire suggestion',
              '**Escape**: Reject and dismiss the suggestion',
              '**Ctrl+→ (or Cmd+→)**: Accept just the next word',
              '**Delete**: Clear the suggestion and keep typing your own code',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Pro Tips for Better Suggestions',
          },
          {
            type: 'text',
            content: 'The better context Cursor has, the better its suggestions:',
          },
          {
            type: 'list',
            items: [
              '**Write clear comments**: If you write "// Create a button with onClick handler", Cursor will suggest the code to match',
              '**Follow naming patterns**: Consistent names help Cursor predict what you\'re building',
              '**Keep related code nearby**: Don\'t spread imports and usage far apart',
              '**Write function signatures first**: Define the function name and parameters, Cursor suggests the body',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example: React Component',
          },
          {
            type: 'text',
            content: 'Type this and watch Cursor autocomplete the component:',
          },
          {
            type: 'code',
            code: 'function Button({ label, onClick }) {',
            language: 'javascript',
            label: 'Start typing this...',
          },
          {
            type: 'text',
            content: 'Cursor will suggest the rest: return statement, Tailwind classes, etc.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Free vs Pro: Autocomplete Limits',
          },
          {
            type: 'text',
            content: 'On the free Hobby plan, Tab is included with limited usage. Paid plans from Pro ($20/month) include unlimited Tab completions.',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Tab autocomplete works best on straightforward, predictable code (components, loops, API calls). For bigger changes, ask the agent instead (lesson 5).',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'Autocomplete Mastered!',
            items: [
              'You understand how Tab autocomplete predicts code',
              'You can accept, reject, and control suggestions',
              'You know how to write code that gets better suggestions',
              'You\'ve seen real examples of autocomplete in action',
            ],
            message: 'Tab completion is your speed tool. Next, the agent: describing what you want and letting it build.',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'Talk to the Agent: Choose the Right Mode',
        duration: 6,
        order: 5,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'The agent is how you build in Cursor. You describe what you want, it reads your project, changes the files and runs what it needs. Its modes decide how much it does on its own, and how.',
            icon: 'chat',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where you talk to it',
          },
          {
            type: 'list',
            items: [
              '**In the Agents Window:** the prompt box in the middle (lesson 2). This is the main place.',
              '**In the editor:** the agent panel on the right. Press **Cmd+I** or **Cmd+L** to open or close it.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The modes',
          },
          {
            type: 'table',
            rows: [
              { label: 'Agent', content: 'The default. It builds: creates and edits files, runs commands, checks the result. Use it for most work.' },
              { label: 'Ask', content: 'Read-only. It explains and answers but changes nothing. Use it to understand code before touching it.' },
              { label: 'Plan', content: 'It asks you questions, then writes a plan you can read and edit. Nothing is built until you approve. Use it for anything bigger than a small change.' },
              { label: 'Debug', content: 'For bugs that are hard to pin down. It adds logging, asks you to make the bug happen, then fixes it from what it saw.' },
              { label: 'Multitask', content: 'Splits a bigger request into independent parts and hands them to several agents working at the same time. Use it when the parts do not depend on each other.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Switching modes',
          },
          {
            type: 'list',
            items: [
              '**Shift+Tab** in the prompt box steps through the modes.',
              'In the editor panel, click the mode name under the prompt box (it starts as **Agent**) and pick one.',
              'In the Agents Window, **Plan New Idea** under the prompt box starts in Plan mode.',
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-5/mode-menu.webp',
            alt: 'The mode menu open under the prompt box in the Cursor agent panel, listing Agent (Cmd+I), Plan, Debug, Multitask and Ask',
            label: 'The mode menu in the agent panel',
          },
          {
            type: 'text',
            content: 'Each mode starts a fresh conversation, so switching clears what the agent was holding in mind. Switch at the start of a task, not halfway through.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Plan first, then build',
          },
          {
            type: 'text',
            content: 'Plan mode is the closest thing to a design review before any code is written. You see the approach, change it, and only then let the agent build.',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Switch to Plan', content: 'Press Shift+Tab until the mode reads Plan, or click Plan New Idea.' },
              { number: 2, title: 'Describe the goal', content: 'Say what you want and who it is for. Answer the questions it comes back with.' },
              { number: 3, title: 'Read the plan', content: 'It opens in its own tab: the approach, the changes it will make, how it will check them, and a to-do list at the end. Edit anything you disagree with, directly or by replying in the chat.' },
              { number: 4, title: 'Build', content: 'Click Build, on the plan or on the Review Plan card in the chat (or press Cmd+Return). The arrow next to Build offers Build in Parallel, which runs independent steps at the same time.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-5/plan-result.webp',
            alt: 'Cursor after Plan mode: the chat on the left shows a Created Plan card and a Review Plan card with a Build button; the plan for a dark mode toggle is open in its own tab on the right with Approach, Header UI, Theming, Verify and a to-do list',
            label: 'A finished plan in its own tab, with Build ready in the chat and on the plan',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'If the build goes wrong',
            content: 'Go back to the plan instead of piling on fixes. Click Revert on an earlier message, sharpen the plan, and build again. A better plan beats ten follow-up corrections.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Give it context',
          },
          {
            type: 'list',
            items: [
              '**@ a file or folder** to point at it, for example @App.jsx.',
              '**Paste or drag a screenshot** into the prompt box. It reads images, so a mockup or a bug screenshot works.',
              '**@Browser** shares what is open in Cursor\'s browser.',
              'If you are not sure which file matters, skip the @. The agent searches the project on its own.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'While it works',
          },
          {
            type: 'list',
            items: [
              'Type your next message and press **Return**. It waits its turn.',
              'Press **Cmd+Return** to send it right away and steer what the agent is doing.',
              'To undo, hover an earlier message and click **Restore Checkpoint**. Your files go back to how they were at that point.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Write requests it can act on',
          },
          {
            type: 'code',
            code: 'Vague:\nMake a button.\n\nSpecific:\nAdd a secondary button next to "View project" on each card.\nSame height, outlined instead of filled, label "Share".\nKeep the existing spacing between cards.',
            language: 'text',
            label: 'The same request, vague and specific',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Describe the outcome and the constraints, the way you would brief a developer. Leave out how to code it. The agent is better at that part than at guessing what you meant.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'You can direct the agent',
            items: [
              'You know the modes and when to use each',
              'You can switch modes with Shift+Tab or the mode menu',
              'You can plan a change before anything is built',
              'You can add context and undo with checkpoints',
            ],
            message: 'Next, quick edits in the editor with Cmd+K.',
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Make Inline Edits (Cmd+K)',
        duration: 2,
        order: 6,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Cmd+K is your quick-edit tool in the editor. Highlight code and press Cmd+K to change it by describing what you want. No agent conversation needed. In the Agents Window, Cmd+K searches instead.',
            icon: 'edit',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Cmd+K Workflow',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Highlight code in your editor',
                content: 'Select the code you want to change.',
                icon: 'select',
              },
              {
                number: 2,
                title: 'Press Cmd+K (Mac) or Ctrl+K (Windows)',
                content: 'A prompt bar appears right above your code.',
                icon: 'keyboard',
              },
              {
                number: 3,
                title: 'Type your instruction',
                content: 'Tell the AI what to do: "Make it faster", "Add error handling", "Use Tailwind instead"',
                icon: 'edit',
              },
              {
                number: 4,
                title: 'Press Enter',
                content: 'Cursor edits the code inline and shows you the result.',
                icon: 'check',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-6/cmdk-inline-edit.png',
            alt: 'Cursor editor showing smart rewrite feature with inline code transformation',
            label: 'Cmd+K inline editing: Smart rewrite transforming selected code',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example Edits',
          },
          {
            type: 'text',
            content: 'Here\'s what Cmd+K can do. Select the code and try:',
          },
          {
            type: 'code',
            code: 'if (user) { alert("Welcome"); }',
            language: 'javascript',
            label: 'Original code',
          },
          {
            type: 'text',
            content: 'Cmd+K → "Convert to console.log instead of alert"',
          },
          {
            type: 'code',
            code: 'if (user) { console.log("Welcome"); }',
            language: 'javascript',
            label: 'After Cmd+K',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Cmd+K or the agent: when to use which',
          },
          {
            type: 'text',
            content: 'Both use AI, but for different situations:',
          },
          {
            type: 'list',
            items: [
              '**Cmd+K**: Quick changes to existing code (refactor, fix, adjust)',
              '**The agent (lesson 5)**: New features, changes across several files, explanations (Ask mode) and debugging',
              '**Cmd+L** with code selected sends it to the agent if a quick edit turns out to be bigger',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Bonus: Cmd+K in Terminal',
          },
          {
            type: 'text',
            content: 'You can also use Cmd+K in the Terminal (bottom of Cursor) to generate shell commands from natural language:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Click in the Terminal',
                content: 'Focus the terminal at the bottom of the screen.',
                icon: 'terminal',
              },
              {
                number: 2,
                title: 'Press Cmd+K (Mac) or Ctrl+K (Windows)',
                content: 'A prompt appears in the terminal.',
                icon: 'keyboard',
              },
              {
                number: 3,
                title: 'Describe what you want',
                content: '"Remove all node_modules folders" or "Restart the dev server"',
                icon: 'edit',
              },
              {
                number: 4,
                title: 'Press Enter',
                content: 'Cursor generates and runs the command.',
                icon: 'check',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Review Terminal Commands',
            content: 'Always review terminal commands before pressing Enter. The AI might misunderstand, and bad terminal commands can cause problems.',
            icon: 'warning',
          },
          {
            type: 'completion',
            title: 'Inline Editing Mastered!',
            items: [
              'You can select code and use Cmd+K to edit it',
              'You know when to use Cmd+K and when to use the agent',
              'You know how to use Cmd+K in the terminal',
              'You\'re confident with quick, targeted edits',
            ],
            message: 'Cmd+K is your quick tool for small edits in the editor. Next, Design Mode: changing a running prototype by pointing at it.',
          },
        ],
      },
      {
        id: 'lesson-7',
        title: 'Edit Your Prototype with Design Mode',
        duration: 6,
        order: 7,
        module: 'prototype',
        sections: [
          {
            type: 'intro',
            content: 'Design Mode lets you change a running prototype by pointing at it. Click a button, circle a section or say what is wrong, and the agent edits the code behind it while you watch the page update.',
            icon: 'sparkles',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Design Mode is',
          },
          {
            type: 'text',
            content: 'Describing a UI change in words is slow: "the second card, the grey label under the title, make it a bit smaller". Design Mode replaces that sentence with a click. You select the element on the live page, and Cursor sends the agent exactly which component it is, its styles and a screenshot of where it sits. You only say what should change.',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Where it lives',
            content: 'Design Mode works in the browser inside the **Agents Window**, the window Cursor opens on startup. It is not available in the classic editor view yet. If you are in the editor, press **Cmd+Shift+P** and choose **Open Agents Window**.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Before you start',
          },
          {
            type: 'list',
            items: [
              '**A project open in the Agents Window.** Any prototype you have built in earlier lessons works.',
              '**The app running.** Design Mode edits a live page, so your project needs to be running on your computer (a local address such as localhost:3000).',
              '**A React app gets the most precise results.** Cursor reads component details from React apps. Other pages still get a screenshot of what you selected.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Open your app in Cursor\'s browser',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Ask the agent to run it', content: 'In the Agents Window, type: "Start the dev server for this project and open it in the browser." The agent finds the right command and the right port.' },
              { number: 2, title: 'Check the browser pane', content: 'Your app opens in a browser pane on the right, next to the chat. Its address is a local one, such as localhost:5173.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-7/app-in-browser.webp',
            alt: 'The Cursor Agents Window with a prototype running in the built-in browser pane next to the agent chat',
            label: 'Your prototype running in the browser inside the Agents Window',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Turn on Design Mode',
          },
          {
            type: 'text',
            content: 'Click **Design Mode** in the row of buttons under the chat, or press **Cmd+Shift+D** with the browser focused. A **Design** label appears in the browser\'s toolbar, and clicking the page now selects elements instead of pressing them. To go back to normal browsing, click the × on that label. On Windows, use Ctrl in place of Cmd and Alt in place of Option.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-7/design-mode-select.webp',
            alt: 'Design Mode on in Cursor: the Pricing page card is outlined in blue, with a request box under it, and the chat on the left shows an earlier edit and the files it changed',
            label: 'Select an element and a request box appears right under it',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Four ways to point',
          },
          {
            type: 'table',
            rows: [
              { label: 'Click', content: 'Click one element. Use it for a single fix: this button, this heading.' },
              { label: 'Multi-select', content: 'Select two or more elements. Use it for consistency: "make this card match that one".' },
              { label: 'Area', content: 'Shift+drag a box, or draw a circle on the page. Use it for a whole region: "tighten the spacing in this section".' },
              { label: 'Voice', content: 'Click the mic and say the change. Use it to keep iterating while your eyes stay on the page.' },
            ],
          },
          {
            type: 'text',
            content: 'When you select something, a small box appears under it saying **Describe the change**. Type what should change there and press Return. The agent picks it up, and the chat on the left shows its progress and which files it edited. To discuss the element in the main chat instead, press **Cmd+L**.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-7/design-mode-edit.mp4',
            alt: 'Screen recording: Design Mode is on, the Settings panel card is selected, the request "add an icon here too" is typed in the box under it, and after the agent works the card gets an icon matching the other two',
            label: 'One request in Design Mode: select the card, describe the change, watch it land',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What the agent receives',
          },
          {
            type: 'list',
            items: [
              '**Which element it is:** the component, its attributes and its current styles, so the agent edits the right file and the right line.',
              '**A screenshot:** the element in place, with what surrounds it, so changes fit the layout around them.',
            ],
          },
          {
            type: 'text',
            content: 'This is why short requests work. "Smaller" is enough when the agent can see exactly what you selected.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Try it: tidy a card',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Select the label', content: 'Turn on Design Mode and click the small label above a card title.' },
              { number: 2, title: 'Say the change', content: 'In the Describe the change box, type: "Make this 2px smaller and use our secondary text colour." Press Return and watch the page update.' },
              { number: 3, title: 'Match the others', content: 'Select two cards with different padding and type: "Make both cards use the same padding as the first one."' },
              { number: 4, title: 'Keep going', content: 'Select the next thing while the agent works. Edits can run side by side, so you do not have to wait for each one.' },
            ],
          },
          {
            type: 'code',
            code: 'Make this 2px smaller and use our secondary text colour.\nMake both cards use the same padding as the first one.\nThis section feels cramped. Add more space between the heading and the list.',
            language: 'text',
            label: 'Example Design Mode requests',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Cursor recommends its **Composer 2.5** model for Design Mode. Pick it from the model menu at the top of the chat if edits feel slow.',
            icon: 'success',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'If selections land in the wrong place',
            content: 'On scaled displays the screenshot can be offset from what you clicked. Set your main display to its default scaling and press **Cmd+0** in the browser to reset zoom to 100%.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Design Mode or the chat?',
          },
          {
            type: 'list',
            items: [
              '**Use Design Mode** for visual fixes you can point at: spacing, sizes, colours, alignment, copy on the page.',
              '**Use the chat** for things you cannot point at: new pages, data, logic, or "add a settings screen".',
            ],
          },
          {
            type: 'completion',
            title: 'You can edit by pointing',
            items: [
              'You can open your running app in the Agents Window browser',
              'You can turn Design Mode on and off with Cmd+Shift+D',
              'You know the four ways to point: click, multi-select, area and voice',
              'You know when to use Design Mode and when to use the chat',
            ],
            message: 'Next, we go from design files to code: turning Figma frames and screenshots into working components.',
          },
        ],
      },
      {
        id: 'lesson-8',
        title: 'From Figma Frame to Working Code',
        duration: 7,
        order: 8,
        module: 'design-to-code',
        sections: [
          {
            type: 'intro',
            content: 'Connect Figma once, then paste a frame link into Cursor. The agent reads the frame itself (layers, colours, sizes and spacing) instead of guessing from a picture, and builds it into your project.',
            icon: 'sparkles',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why a link beats a screenshot',
          },
          {
            type: 'text',
            content: 'A screenshot is pixels. The agent has to estimate that a gap is 24px or that a grey is #EEEEEE. A Figma link gives it the actual values from your file, so the first build is much closer to the design and you spend less time correcting it.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Connect Figma (once)',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Open MCPs', content: 'In the Agents Window sidebar, click Customize, then the MCPs tab. Figma is listed as a plugin. If it is not there, click Browse Marketplace, find Figma and install it.' },
              { number: 2, title: 'Authenticate', content: 'Next to figma, click Authenticate. Your browser opens a Figma page.' },
              { number: 3, title: 'Allow access', content: 'Check it is the Figma account you want, then click Agree & Allow Access. When the page says Authorization complete, click Open Cursor.' },
              { number: 4, title: 'Check it is connected', content: 'Back in Cursor, figma moves under Connected with its tools enabled.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-authenticate.webp',
            alt: 'Cursor Customize, MCPs tab: figma listed under Needs Attention, waiting for authentication',
            label: 'Figma waiting to be authenticated',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-allow-access.webp',
            alt: 'Figma browser page: Cursor MCP Client would like to access your account, with an Agree & Allow Access button',
            label: 'Allow Cursor to read your Figma files',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-connected.webp',
            alt: 'Cursor MCPs tab with figma under Connected, 40 tools and 117 resources enabled',
            label: 'Connected',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What you are agreeing to',
            content: 'Allowing access gives Cursor read and write access to your Figma account through this connection. You can disconnect any time: click figma in MCPs and choose Logout.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Build a frame',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Copy the frame link', content: 'In Figma, right-click the frame and choose Copy link to selection. Keep frames small to start: one card, one section, one screen.' },
              { number: 2, title: 'Paste it with a request', content: 'In the Agents Window, with your project selected, paste the link and say where it goes: "Build this Figma frame as a new section under the cards."' },
              { number: 3, title: 'Let it work', content: 'The agent pulls the design from Figma, finds where it fits in your code, builds it and checks it in the browser. It may ask before running a browser action; click Run.' },
              { number: 4, title: 'Review the result', content: 'Compare the browser with Figma. The chat lists the files it changed and what it matched.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-link-prompt.webp',
            alt: 'The Cursor prompt box with a Figma frame link pasted, followed by "build this Figma frame as a new section under the cards"',
            label: 'A Figma link and one sentence is enough',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-build.mp4',
            alt: 'Screen recording, sped up: the agent reads the Figma frame, explores the project, asks to run a browser check, then edits two files',
            label: 'The agent reading the frame and building it (sped up)',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-8/figma-result.webp',
            alt: 'Result: the agent\'s summary on the left lists the exact colours and sizes it matched; on the right, the page shows the new section of two teal action buttons under the project cards',
            label: 'The frame built under the cards, with the values it matched',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Refine it',
          },
          {
            type: 'list',
            items: [
              '**Small visual fixes:** use Design Mode (lesson 7). Select the element and describe the change.',
              '**Mismatch with Figma:** say what differs: "The buttons should be 48px, not 56px, as in the frame."',
              '**Use your components:** "Rebuild this with our Button component instead of new markup." A design-system rule (lesson 10) makes this the default.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'No Figma? Use a screenshot',
          },
          {
            type: 'text',
            content: 'Paste or drag a screenshot into the prompt box and describe it: "Build this as a responsive section. Match the spacing and colours as closely as you can." It works, but expect a few more rounds of refining, because the agent is reading pixels instead of real values.',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Name your Figma layers and use variables for colours and spacing. The agent reads those names, so "Card/Title" and a colour variable turn into clearer code than "Frame 412" and a loose hex value.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'From frame to code',
            items: [
              'You can connect Figma to Cursor',
              'You can build a frame from a Figma link',
              'You know how to refine the result',
              'You can fall back to a screenshot when there is no Figma file',
            ],
            message: 'Next, building interfaces with React and Tailwind.',
          },
        ],
      },
      {
        id: 'lesson-9',
        title: 'Build Frontend with React and Tailwind',
        duration: 2,
        order: 9,
        module: 'design-to-code',
        sections: [
          {
            type: 'intro',
            content: 'React and Tailwind are your power tools for modern web design. Cursor understands both deeply and can generate production-ready components with responsive design.',
            icon: 'rocket',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'React Fundamentals (For Designers)',
          },
          {
            type: 'text',
            content: 'React is JavaScript for building interactive user interfaces. Think of it like components in a design system:',
          },
          {
            type: 'list',
            items: [
              '**Components**: Reusable pieces (Button, Card, Header, etc.)',
              '**Props**: Data you pass to components (like component parameters)',
              '**State**: Data that changes and triggers UI updates',
              '**Events**: Click, hover, submit—interactive behaviors',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Example: Create a React Component with Cursor',
          },
          {
            type: 'text',
            content: 'Ask the agent to generate:',
          },
          {
            type: 'code',
            code: 'Create a React button component with label prop, onClick handler, and styling with Tailwind CSS. Make it blue by default, with red variant. Include hover effects.',
            language: 'text',
            label: 'Your request to Cursor',
          },
          {
            type: 'text',
            content: 'Cursor generates working code immediately. No need to memorize React syntax.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Tailwind CSS: Utility-First Styling',
          },
          {
            type: 'text',
            content: 'Tailwind is CSS made easy for designers. Instead of writing custom CSS, use class names:',
          },
          {
            type: 'code',
            code: '<button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">\n  Click me\n</button>',
            language: 'jsx',
            label: 'Tailwind classes for styling',
          },
          {
            type: 'text',
            content: 'bg-blue-500 = blue background, text-white = white text, px-4 = horizontal padding, hover:bg-blue-600 = darker on hover.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: '"Vibe Coding": Describe, Don\'t Code',
          },
          {
            type: 'text',
            content: 'The beauty of AI development: describe what you want, not how to code it.',
          },
          {
            type: 'list',
            items: [
              'Bad: "Use flexbox with justify-content center"',
              'Good: "Center items horizontally"',
              'Better: "Create a responsive grid of cards that show 3 columns on desktop, 2 on tablet, 1 on mobile"',
            ],
          },
          {
            type: 'text',
            content: 'Cursor translates your intent into Tailwind classes automatically.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Responsive Design (Mobile-First)',
          },
          {
            type: 'text',
            content: 'Build for mobile first, then enhance for bigger screens. Tailwind makes this easy:',
          },
          {
            type: 'code',
            code: '<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">\n  {/* Cards go here */}\n</div>',
            language: 'jsx',
            label: 'Responsive grid: 1 column base, 2 on medium, 3 on large',
          },
          {
            type: 'code',
            code: 'export default function ProductCard({ image, title, price }) {\n  return (\n    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">\n      <img src={image} alt={title} className="w-full h-48 object-cover" />\n      <div className="p-4">\n        <h3 className="text-lg font-bold text-gray-900">{title}</h3>\n        <p className="text-2xl text-blue-600 font-semibold mt-2">${price}</p>\n        <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">\n          Add to Cart\n        </button>\n      </div>\n    </div>\n  );\n}',
            language: 'jsx',
            label: 'Complete product card component with Tailwind styling',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-9/react-tailwind.png',
            alt: 'Cursor editor showing generated React code example with syntax highlighting and component structure',
            label: 'Cursor generating React component code with Tailwind styling',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Accessibility: Important!',
          },
          {
            type: 'text',
            content: 'Cursor can generate accessible code. Just ask:',
          },
          {
            type: 'list',
            items: [
              '"Make sure this component is accessible (WCAG)"',
              '"Add proper alt text to images"',
              '"Ensure keyboard navigation works"',
              'Cursor adds aria labels, semantic HTML, and proper contrast',
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Design system in a rule',
            content: 'Put your design tokens (colours, spacing, fonts) in a project rule or AGENTS.md, as in lesson 10. The agent then follows them in every component it generates.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'React & Tailwind Mastered!',
            items: [
              'You understand React components and props',
              'You know Tailwind utility classes for styling',
              'You can generate responsive, accessible components',
              'You\'re comfortable with "vibe coding"',
            ],
            message: 'Great! You can now build responsive, production-ready frontends with AI. Next, let\'s customize Cursor for your specific needs.',
          },
        ],
      },
      {
        id: 'lesson-10',
        title: 'Teach Cursor Your Design System with Rules',
        duration: 6,
        order: 10,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Rules are a standing brief for the agent. Write your colours, spacing and component choices down once, and every request follows them without you repeating yourself.',
            icon: 'settings',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why rules matter for designers',
          },
          {
            type: 'text',
            content: 'Without rules, the agent makes sensible guesses: a blue button here, 15px of padding there. Each guess is reasonable and together they drift from your system. A rule turns your design decisions into instructions the agent reads before it writes anything.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where rules live',
          },
          {
            type: 'table',
            rows: [
              { label: 'Project rules', content: 'Files in a .cursor/rules folder inside your project, ending in .mdc. They travel with the project, so anyone who opens it gets the same rules. This is where a design system belongs.' },
              { label: 'AGENTS.md', content: 'One plain Markdown file in the project root. The simplest option: no settings, just write. Other AI tools read it too.' },
              { label: 'User rules', content: 'Short personal preferences that apply to every chat in every project, such as "explain changes in plain language". You add them in Customize → Rules.' },
              { label: 'Team rules', content: 'Set once for a whole team in Cursor\'s dashboard. Teams and Enterprise plans only.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Add a user rule',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Open Rules', content: 'In the Agents Window sidebar, click Customize, then the Rules tab.' },
              { number: 2, title: 'Click + New', content: 'A small box opens: New User Rule. Type one instruction, such as "Explain every change in plain language, no jargon."' },
              { number: 3, title: 'Confirm', content: 'The rule appears in the list. Use the menu on its right to edit or remove it later.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-10/rules-new-user-rule.webp',
            alt: 'The New User Rule box in Cursor: a heading saying User Rules apply to all of your chats, a text field with the placeholder Style request, response language, tone, and Cancel and Confirm buttons',
            label: 'Adding a user rule',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-10/rules-screen.webp',
            alt: 'The Rules tab in Cursor Customize, between Subagents and Commands, listing a user rule with a + New button',
            label: 'Customize → Rules, with a user rule added',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create a project rule',
          },
          {
            type: 'text',
            content: 'Your design system belongs in a project rule, so it travels with the project. Type **/create-rule** in the prompt box with your project selected, and describe what the rule should cover, for example: "a design-system rule with our colours, spacing scale and components". The agent writes the file into .cursor/rules for you. You can also ask in plain words: "Create a project rule for our design system."',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'A design-system rule to start from',
          },
          {
            type: 'code',
            code: '---\ndescription: Design system for all UI work\nalwaysApply: true\n---\n\n# Design system\n\n## Colour\n- Use the CSS variables in @src/index.css. Never hard-code hex values.\n- Primary actions use --color-primary. One primary button per view.\n\n## Spacing\n- Spacing scale: 4, 8, 12, 16, 24, 32, 48. Nothing in between.\n- Cards use 24px padding and 16px gaps.\n\n## Components\n- Reuse what is in @src/components before creating anything new.\n- Buttons: Button component only, variants primary, secondary, ghost.\n\n## Accessibility\n- Text contrast at least 4.5:1.\n- Every interactive element reachable by keyboard, with a visible focus state.',
            language: 'markdown',
            label: '.cursor/rules/design-system.mdc',
          },
          {
            type: 'text',
            content: 'The part between the --- lines is settings. alwaysApply: true means the agent reads this rule on every request. The @ references point the agent at real files instead of copying their contents into the rule.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When a rule applies',
          },
          {
            type: 'table',
            rows: [
              { label: 'Always Apply', content: 'Read on every request. Right for a design system.' },
              { label: 'Apply Intelligently', content: 'The agent reads the rule\'s description and decides when it is relevant. Good for "how we write empty states".' },
              { label: 'Apply to Specific Files', content: 'Used when matching files are involved, for example only components. You set this with a file pattern.' },
              { label: 'Apply Manually', content: 'Only when you mention it, for example @launch-checklist.' },
            ],
          },
          {
            type: 'text',
            content: 'The type is set in the settings lines at the top of the rule file. When the agent creates a rule for you, tell it which behaviour you want, for example "apply this to every request".',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The quick version: AGENTS.md',
          },
          {
            type: 'text',
            content: 'If one file of guidance is enough, create AGENTS.md in the root of your project and write plain instructions. No settings needed. The agent reads it on every request.',
          },
          {
            type: 'code',
            code: '# Notes for the agent\n\n- This is a prototype for usability testing, so favour clarity over completeness.\n- Use the colours and spacing in src/index.css.\n- Keep copy short and in sentence case.',
            language: 'markdown',
            label: 'AGENTS.md',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Two things that trip people up',
            content: 'Rules in .cursor/rules must end in .mdc. A plain .md file there is ignored. And if an older project has a .cursorrules file, it is the legacy format and is being phased out. Move its contents into .cursor/rules or AGENTS.md.',
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Try it',
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Add the rule', content: 'Create a design-system rule with your real spacing scale and colours.' },
              { number: 2, title: 'Ask for something new', content: 'In the Agents Window, ask: "Add a newsletter sign-up section under the cards."' },
              { number: 3, title: 'Check it', content: 'The new section should use your spacing steps and colour variables. If it does not, make the rule more specific and ask again.' },
            ],
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Keep each rule short and specific. Cursor recommends staying under 500 lines. Several focused rules work better than one long document.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'The agent knows your system',
            items: [
              'You know the difference between project rules, AGENTS.md and user rules',
              'You can add a user rule in Customize and a project rule with /create-rule',
              'You have a design-system rule to adapt',
              'You know when each type of rule applies',
            ],
            message: 'Next, choosing models and controlling what the agent can do on its own.',
          },
        ],
      },
      {
        id: 'lesson-11',
        title: 'Models, Approvals and the Browser',
        duration: 6,
        order: 11,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'Three settings shape how the agent works for you: which model does the thinking, what it may run without asking, and how it checks its work in the browser.',
            icon: 'settings',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Picking a model',
          },
          {
            type: 'text',
            content: 'The model name sits under the prompt box. Click it to switch, or press **Cmd+/** to cycle through models. Set your default in Cursor Settings → Models.',
          },
          {
            type: 'table',
            rows: [
              { label: 'Free plan', content: 'Cursor picks from its own models, such as Composer 2.5 and Grok. Clicking the model name shows Upgrade to unlock more models.' },
              { label: 'Paid plans', content: 'The full list, including Claude, GPT and Gemini models. **Auto** picks a model for each request.' },
              { label: 'Teams', content: 'Auto can be set to favour cost, balance or intelligence.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-11/model-locked.webp',
            alt: 'The model name under the Cursor prompt box with a lock icon, and a popover reading Upgrade to unlock more models, More models are only available on paid plans, with an Upgrade to Pro button',
            label: 'On the free plan the model is fixed',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Which one to use',
            content: 'Start with the default. Cursor recommends Composer 2.5 for Design Mode and quick visual edits. Switch to a stronger model only when a task keeps going wrong, such as a tricky layout or a bug the agent cannot pin down.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What the agent may do without asking',
          },
          {
            type: 'text',
            content: 'The agent edits files in your project freely. Running commands, opening pages and using connected tools such as Figma are different: by default it stops and asks.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-11/approval-prompt.webp',
            alt: 'An approval card in the Cursor chat: Running navigate_page in chrome-devtools, with the page address it wants to open, and Skip, Always Run and Run buttons',
            label: 'The agent asking before it opens a page to check its work',
          },
          {
            type: 'table',
            rows: [
              { label: 'Run', content: 'Allow this one action.' },
              { label: 'Always Run', content: 'Allow it now and from now on. Use it for actions you will see again and trust, like opening your local app.' },
              { label: 'Skip', content: 'Refuse. The agent carries on without it or tries another way.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Run Mode: setting the default',
          },
          {
            type: 'text',
            content: 'Open Cursor Settings (the gear at the bottom of the sidebar), choose **Agents** and scroll to **Execution and Approvals**. **Run Mode** decides how much runs without a prompt.',
          },
          {
            type: 'image',
            src: '/images/guides/cursor-learning-path/lesson-11/run-mode.webp',
            alt: 'Cursor Settings, Agents, Execution and Approvals: the Run Mode menu open with Allowlist, Allowlist (with Sandbox) selected, Auto-Review (with Sandbox) and Run Everything (Unsandboxed)',
            label: 'Run Mode in Cursor Settings',
          },
          {
            type: 'table',
            rows: [
              { label: 'Allowlist', content: 'Only commands on your allowlist run on their own. Everything else asks you.' },
              { label: 'Allowlist (with Sandbox)', content: 'The same, but many other commands also run on their own inside a sandbox, a fenced-off space where they cannot touch the rest of your computer.' },
              { label: 'Auto-Review (with Sandbox)', content: 'Cursor checks each action itself and only asks you when something looks risky. Fewest interruptions with a safety net.' },
              { label: 'Run Everything (Unsandboxed)', content: 'Nothing asks. Avoid this one on your main computer.' },
            ],
          },
          {
            type: 'text',
            content: 'For prototyping, either sandboxed option is a good balance. If prompts get in your way, add the commands you trust to the **Command Allowlist** on the same page, or click Always Run when the prompt appears.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The browser checks the agent\'s work',
          },
          {
            type: 'list',
            items: [
              'When you ask the agent to run your app, it opens it in a browser tab inside Cursor (lesson 7).',
              'The agent can use that browser itself: open pages, click, type, take screenshots and read errors. That is how it checks its own work, as in the Figma build in lesson 8.',
              'Type **@Browser** in a message to share what is on screen with the agent.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Privacy',
          },
          {
            type: 'text',
            content: 'In Cursor Settings → General, **Privacy Mode** stops your code from being used to train models. It is on by default for teams. Turn it on if you work on client or unreleased projects.',
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'Pro Tip',
            content: 'Read approval prompts before clicking Run. They show exactly what the agent wants to do, such as the address it will open or the command it will run. That habit matters more than any setting.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'You are in control',
            items: [
              'You can see and switch the model, and know what the free plan includes',
              'You know what Run, Always Run and Skip do',
              'You can choose a Run Mode that suits how you work',
              'You know how the agent uses the browser to check its work',
            ],
            message: 'Last lesson: best practices and working with your team.',
          },
        ],
      },
      {
        id: 'lesson-12',
        title: 'Best Practices and Team Workflows',
        duration: 2,
        order: 12,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'You\'ve learned the tools. Now, the philosophy: how to work WITH AI, not just use it. This is about sustainable, high-quality development.',
            icon: 'lightbulb',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Write Effective Prompts',
          },
          {
            type: 'text',
            content: 'Good prompts = better code. Structure:',
          },
          {
            type: 'list',
            items: [
              '**What**: What do you want? Be specific.',
              '**Context**: What technology/framework? Any constraints?',
              '**Details**: Colors, layout, behavior—the specifics matter.',
              '**Format**: Where should the code go? (component file, inline, etc.)',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Example of a Great Prompt',
          },
          {
            type: 'code',
            code: 'Create a React modal component that:\n- Shows a title and description\n- Has a Close button and a primary action button\n- Uses Tailwind CSS with blue primary button\n- Includes fade-in animation (use framer-motion if available)\n- Is accessible (keyboard support, aria-labels)\n- Saves as Modal.jsx in /components directory',
            language: 'text',
            label: 'Specific, detailed prompt',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Review AI Code Always',
          },
          {
            type: 'text',
            content: 'Never blindly accept AI-generated code:',
          },
          {
            type: 'list',
            items: [
              'Read the code. Understand what it does.',
              'Test it. Does it work as expected?',
              'Check for security: no hardcoded secrets, no SQL injection risks',
              'Performance: Is it efficient? Will it scale?',
              'Accessibility: Can keyboard users navigate? Do images have alt text?',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Test-Driven Development (TDD)',
          },
          {
            type: 'text',
            content: 'Write tests first, let AI implement:',
          },
          {
            type: 'list',
            items: [
              'Write test cases (what your code should do)',
              'Ask Cursor: "Write code that passes these tests"',
              'AI generates implementation',
              'Tests pass? You\'re done. Tests fail? Iterate.',
            ],
          },
          {
            type: 'text',
            content: 'This forces clarity and prevents AI mistakes.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Version Control: Git for Safety',
          },
          {
            type: 'text',
            content: 'Use Git to track changes:',
          },
          {
            type: 'list',
            items: [
              'Commit after each feature, not continuous',
              'Write clear commit messages ("Add Modal component" not "stuff")',
              'Push to GitHub regularly (backup and team visibility)',
              'Use branches for new features (don\'t work on main)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Treat AI as a Pair Programmer',
          },
          {
            type: 'text',
            content: 'Best workflow: iterative dialogue',
          },
          {
            type: 'list',
            items: [
              'You: "Create a form with name and email fields"',
              'AI: Generates form',
              'You: "Add validation for email format"',
              'AI: Updates code',
              'You: "Make it mobile-responsive"',
              'AI: Refines the code',
            ],
          },
          {
            type: 'text',
            content: 'You\'re the driver. AI is the assistant. Never let AI make decisions without your direction.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Team Workflows',
          },
          {
            type: 'text',
            content: 'For teams using Cursor:',
          },
          {
            type: 'list',
            items: [
              'Share project rules or AGENTS.md (design system, code standards)',
              'PR reviews: Have humans and Bugbot review PRs',
              'Code pairing: Use Cursor together for better decisions',
              'Documentation: Let AI generate docs, humans refine them',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When NOT to Use AI',
          },
          {
            type: 'text',
            content: 'AI isn\'t always the right tool:',
          },
          {
            type: 'list',
            items: [
              'Complex algorithms: AI struggles with novel logic. Think first.',
              'Security-critical code: Always hand-review before deployment',
              'Novel patterns: If you\'re pioneering something, guide AI more carefully',
              'Learning: Sometimes, you should code manually to learn',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Continuous Learning',
          },
          {
            type: 'text',
            content: 'Stay updated:',
          },
          {
            type: 'list',
            items: [
              'Check Cursor changelog (cursor.com/changelog)',
              'Try new features when released',
              'Experiment with different models and prompts',
              'Share learnings with your team',
            ],
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'You\'re Ready!',
            content: 'You\'ve mastered Cursor. You understand the tools, the workflows, and the mindset. Now go build something amazing.',
            icon: 'success',
          },
          {
            type: 'completion',
            title: 'Cursor Mastery Complete!',
            items: [
              'You write effective, specific prompts',
              'You review and test all AI-generated code',
              'You use TDD and Git for quality and safety',
              'You treat AI as a partner, not a replacement',
              'You understand team workflows and best practices',
            ],
            message: 'Congratulations! You\'ve completed the Cursor Learning Path. You\'re now equipped to be a productive, responsible AI developer. Keep experimenting, stay curious, and build amazing things.',
          },
        ],
      },
    ],
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Welcome to Cursor Learning Path for Designers</h2>
      <p class="text-lg text-gray-700 mb-8">Cursor is the AI-powered code editor that lets you prototype, code, and collaborate with AI as your pair programmer. <strong>Complete this guide in 24 minutes and go from zero to confident building with AI.</strong></p>

      <h3 class="text-3xl font-bold text-gray-900 mt-12 mb-3">What You'll Learn</h3>
      <p class="text-lg text-gray-700 mb-8">This learning path is structured in 4 sequential modules that build on each other. Complete all lessons in order for the best learning experience.</p>

      <!-- Enhanced Module Flow with Visual Hierarchy - Black & White Design -->
      <div class="mb-12">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Module 1: Setup -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">1</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Setup</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Download, install, and explore Cursor</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Foundation</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 2: Prototype -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">2</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">AI Features</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Tab, Cmd+K, the agent and Design Mode</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Build</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 3: Design-to-Code -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">3</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Design-to-Code</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Convert designs to React with Tailwind</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Create</div>
              </div>
            </div>
            <div class="hidden lg:flex absolute -right-5 top-1/2 transform -translate-y-1/2 -translate-x-1/2 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 1.5rem; height: 1.5rem;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <!-- Module 4: Advanced -->
          <div class="group relative">
            <div class="flex flex-col h-full p-6 bg-white border-2 border-gray-900 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white font-bold text-lg mb-6 mx-auto">4</div>
              <h4 class="text-lg font-bold text-gray-900 mb-3 text-center">Advanced</h4>
              <p class="text-sm text-gray-700 flex-grow text-center">Master customization and best practices</p>
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs font-semibold uppercase tracking-wide text-gray-900 border border-gray-900 px-3 py-1 rounded text-center block">Master</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Progress Info - Black & White -->
        <div class="mt-8 p-6 bg-gray-50 rounded-lg border-2 border-gray-900">
          <div class="flex items-center justify-center flex-wrap gap-12">
            <div class="text-center">
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Modules</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">4</p>
            </div>
            <div class="text-center">
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Lessons</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">12</p>
            </div>
            <div class="text-center">
              <p class="text-xs font-semibold uppercase tracking-wide text-gray-600">Duration</p>
              <p class="text-3xl font-bold text-gray-900 mt-1">24 min</p>
            </div>
          </div>
        </div>
      </div>

      <h3 class="text-2xl font-bold text-gray-900 mt-12 mb-6">What's in Each Module?</h3>
      <div class="overflow-x-auto mb-12">
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b-2 border-gray-900">
              <th class="text-left py-3 px-4 font-bold text-gray-900">Module</th>
              <th class="text-left py-3 px-4 font-bold text-gray-900">Description</th>
              <th class="text-left py-3 px-4 font-bold text-gray-900">Key Topics</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">1. Setup</td>
              <td class="py-4 px-4 text-gray-700 align-top">Get Cursor installed and explore the interface</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Download and install Cursor for your OS</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Find your way around the Agents Window and the editor</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Learn basic code editing and Git</span></li>
                </ul>
              </td>
            </tr>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">2. AI Features</td>
              <td class="py-4 px-4 text-gray-700 align-top">Master Cursor's four core AI tools</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Tab completions for instant code suggestions</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>The agent and its modes, including Plan</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Cmd+K for quick edits and Design Mode for visual changes</span></li>
                </ul>
              </td>
            </tr>
            <tr class="border-b border-gray-200">
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">3. Design-to-Code</td>
              <td class="py-4 px-4 text-gray-700 align-top">Convert designs to working code</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Build Figma frames into working code</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Build responsive frontends with React and Tailwind</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Rapid prototyping and design iteration</span></li>
                </ul>
              </td>
            </tr>
            <tr>
              <td class="py-4 px-4 text-gray-900 font-semibold align-top">4. Advanced</td>
              <td class="py-4 px-4 text-gray-700 align-top">Leverage advanced Cursor capabilities</td>
              <td class="py-4 px-4 text-gray-700 align-top">
                <ul class="space-y-1">
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Teach Cursor your design system with rules</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Codebase indexing and @-mentions for smart context</span></li>
                  <li class="flex items-start gap-2"><span class="text-gray-400 flex-shrink-0">•</span> <span>Best practices for sustainable AI development</span></li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="text-2xl font-bold text-gray-900 mt-12 mb-4">Getting Started</h3>
      <p class="text-gray-700 mb-4">Choose the path that fits your needs:</p>
      <ul class="space-y-3 mb-8">
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">New to Cursor?</strong> Start from the beginning and follow sequentially. You'll be building with AI in less than 30 minutes.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Already have Cursor installed?</strong> Jump to Module 2 (AI Features) and start with the agent and Design Mode right away.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Want to design-to-code?</strong> Skip to Module 3 (Design-to-Code) to convert Figma designs to React components immediately.</li>
        <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Build at your own pace</strong> — Each lesson takes 2 minutes. Pause between modules to practice and experiment.</li>
      </ul>

      <div class="p-6 bg-gray-900 text-white rounded-lg">
        <h3 class="text-xl font-bold mb-2">Ready to Get Started?</h3>
        <p>Jump in and begin your Cursor journey! Download Cursor, open the first lesson, and start building with AI.</p>
      </div>
    `,
    relatedPatterns: ['Contextual Assistance', 'Augmented Creation'],
  },
  {
    id: 'copilot-course',
    slug: 'github-copilot-learning-path',
    title: 'GitHub Copilot Course for Designers',
    description: 'Master GitHub Copilot as a designer—learn to code faster, prototype interactively, and collaborate with developers.',
    excerpt: 'Your complete GitHub Copilot guide for designers: 10 lessons across 4 modules covering setup, code suggestions, prototyping workflows, and developer collaboration.',
    tool: 'GitHub Copilot',
    useCase: 'Learning Path',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 18,
    author: 'Design Team',
    publishedDate: '2025-10-28',
    status: 'ready',
    thumbnail: 'https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft_365_Copilot_Icon_one-color.svg',
    tags: ['copilot', 'learning-path', 'github', 'ai-coding', 'design-to-code', 'prototyping'],
    lessons: [
      {
        id: 'lesson-1',
        title: 'Install GitHub Copilot',
        duration: 2,
        order: 1,
        module: 'setup',
        sections: [
          { type: 'intro', content: 'Get GitHub Copilot running in minutes. Learn how to install the extension in VS Code and set up your account.', icon: 'download' },
          { type: 'text', content: 'GitHub Copilot is an AI pair programmer that helps you write code faster. As a designer, it\'s a powerful tool for turning your design ideas into interactive prototypes. Let\'s get it installed!' },
          { type: 'heading', level: 'h3', content: 'What You\'ll Need' },
          { type: 'list', items: ['VS Code (free download from code.visualstudio.com)', 'A GitHub account (free at github.com)', 'About 5 minutes'] },
          { type: 'heading', level: 'h3', content: 'Installation Steps' },
          { type: 'steps', steps: [
            { number: 1, title: 'Open VS Code Extensions', content: 'Click the Extensions icon in the left sidebar (looks like four squares), or press Ctrl+Shift+X (Windows) / Cmd+Shift+X (Mac)' },
            { number: 2, title: 'Search for GitHub Copilot', content: 'Type "GitHub Copilot" in the search box and click the first result from GitHub' },
            { number: 3, title: 'Click Install', content: 'Click the green "Install" button. VS Code will download and install the extension.' },
            { number: 4, title: 'Sign in with GitHub', content: 'After installation, you\'ll be prompted to sign in. Click "Sign in with GitHub" and authorize Copilot to use your account.' },
            { number: 5, title: 'You\'re Ready!', content: 'Once signed in, you\'ll see a small Copilot icon in VS Code. You\'re now ready to use AI-powered code suggestions!' }
          ] },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-1/marketplace.png', alt: 'GitHub Copilot extension in VS Code marketplace with Install button visible', label: 'VS Code Extensions marketplace showing GitHub Copilot extension' },
          { type: 'callout', calloutType: 'info', title: 'About Copilot Plans', content: 'Copilot Free costs nothing and includes 2,000 code completions a month plus a limited allowance for chat. Paid plans are Pro ($10/month), Pro+ ($39/month) and Max ($100/month). Check github.com/features/copilot/plans for current pricing.' }
        ]
      },
      {
        id: 'lesson-2',
        title: 'Your First Code Suggestion',
        duration: 2,
        order: 2,
        module: 'setup',
        sections: [
          { type: 'intro', content: 'Experience the magic of AI-powered code completions. Get your first suggestion in just a few seconds.', icon: 'code' },
          { type: 'text', content: 'GitHub Copilot learns from what you\'re typing and suggests complete code in real-time. It works best when you give it context—add a comment describing what you want to do.' },
          { type: 'heading', level: 'h3', content: 'Your First AI Suggestion' },
          { type: 'steps', steps: [
            { number: 1, title: 'Create a New File', content: 'In VS Code, click File > New File, or press Ctrl+N (Windows) / Cmd+N (Mac)' },
            { number: 2, title: 'Save as HTML', content: 'Save the file as "index.html" (press Ctrl+S / Cmd+S, type the name, and hit Enter)' },
            { number: 3, title: 'Start with a Comment', content: 'Type this comment: // basic HTML page for a design portfolio' },
            { number: 4, title: 'Press Enter and Wait', content: 'Move to the next line. Copilot will automatically suggest HTML code. You should see gray suggestion text appear.' },
            { number: 5, title: 'Accept the Suggestion', content: 'Press Tab to accept the suggestion, or press Escape to reject it. Try a few suggestions to see what Copilot offers!' }
          ] },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-2/suggestion.png', alt: 'VS Code editor showing Copilot suggestion for HTML page structure in gray text', label: 'Copilot suggesting HTML structure as you type' },
          { type: 'callout', calloutType: 'tip', title: 'Pro Tip: Better Comments = Better Suggestions', content: 'Copilot works best with clear, descriptive comments. Instead of "make a button," try "create a blue call-to-action button with hover effect." The more detail you provide, the better Copilot\'s suggestions.' }
        ]
      },
      {
        id: 'lesson-3',
        title: 'Workspace Setup for Designers',
        duration: 2,
        order: 3,
        module: 'setup',
        sections: [
          { type: 'intro', content: 'Configure Copilot for your design workflow. Learn settings and shortcuts that make coding faster.', icon: 'cog' },
          { type: 'text', content: 'Every designer codes differently. Let\'s customize VS Code and Copilot to match how you work. We\'ll enable keyboard shortcuts and adjust settings for comfort.' },
          { type: 'heading', level: 'h3', content: 'Essential Settings' },
          { type: 'steps', steps: [
            { number: 1, title: 'Open Settings', content: 'Click File > Preferences > Settings (or Ctrl+, / Cmd+,)' },
            { number: 2, title: 'Search for Copilot', content: 'Type "copilot" in the settings search box' },
            { number: 3, title: 'Enable Inline Suggestions', content: 'Make sure "Copilot: Inline Suggest: Enabled" is checked. This shows gray suggestions as you type.' },
            { number: 4, title: 'Customize Auto-suggestions', content: 'Look for "Copilot: Auto Suggest" and set it to your preference (on, off, or only on demand)' },
            { number: 5, title: 'Save and Restart', content: 'Settings save automatically. Restart VS Code for all changes to take effect.' }
          ] },
          { type: 'code', language: 'json', label: 'Recommended VS Code Settings', code: '{\n  "github.copilot.enable": {\n    "*": true,\n    "plaintext": false,\n    "markdown": false\n  },\n  "editor.inlineSuggest.enabled": true,\n  "editor.inlineSuggest.suppressSuggestions": false,\n  "editor.tabCompletion": "on"\n}' },
          { type: 'heading', level: 'h3', content: 'Key Keyboard Shortcuts' },
          { type: 'list', items: ['Tab = Accept suggestion', 'Escape = Reject suggestion', 'Alt+[ = See previous suggestion', 'Alt+] = See next suggestion', 'Ctrl+Enter (Windows and Mac) = Open a panel with more suggestions'] },
          { type: 'callout', calloutType: 'warning', title: 'Privacy Tip', content: 'On Copilot Free, Pro and Pro+, GitHub uses your prompts, code snippets and Copilot\'s replies to train its AI models unless you opt out. If you work on sensitive projects, turn this off under Privacy at github.com/settings/copilot.' }
        ]
      },
      {
        id: 'lesson-4',
        title: 'Autocomplete & Code Completions',
        duration: 2,
        order: 4,
        module: 'features',
        sections: [
          { type: 'intro', content: 'Master inline code completions. Let Copilot finish your code while you keep typing.', icon: 'code' },
          { type: 'text', content: 'Autocomplete is Copilot\'s superpower. As you type HTML, CSS, or JavaScript, Copilot predicts what comes next and suggests it in gray. You can accept it (Tab), skip it (Escape), or keep typing to see other suggestions.' },
          { type: 'heading', level: 'h3', content: 'How Autocomplete Works' },
          { type: 'text', content: 'Copilot watches for patterns and context clues: your file type, existing code, comments, and even variable names. The more context you give it, the smarter its suggestions.' },
          { type: 'steps', steps: [
            { number: 1, title: 'Write Clear Comments', content: 'Start with a comment describing what you want to build, like "// responsive navigation bar with hover effects"' },
            { number: 2, title: 'Start the Code', content: 'Type the opening tag or function name: <nav class="navbar">' },
            { number: 3, title: 'Let Copilot Complete It', content: 'Wait a moment. Copilot will suggest the full structure. Use Tab to accept or cycle through suggestions with Alt+]' },
            { number: 4, title: 'Refine If Needed', content: 'If a suggestion isn\'t perfect, edit it. Copilot learns from your edits and improves next time.' }
          ] },
          { type: 'code', language: 'html', label: 'Example: Copilot Completing a Hero Section', code: '<!-- hero section with background image and centered text -->\n<section class="hero">\n  <div class="hero-content">\n    <h1>Welcome to My Design Portfolio</h1>\n    <p>Explore my latest projects and design work</p>\n    <button class="cta-button">View My Work</button>\n  </div>\n</section>\n\n<style>\n  .hero {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    min-height: 400px;\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  }\n</style>' },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-4/autocomplete.png', alt: 'VS Code showing autocomplete suggestion for CSS grid layout styling', label: 'Copilot autocomplete for CSS Grid patterns' },
          { type: 'callout', calloutType: 'success', title: 'Designer Win', content: 'This is huge for prototyping. You describe your design in comments, and Copilot builds the HTML/CSS. From design sketch to code in minutes!' }
        ]
      },
      {
        id: 'lesson-5',
        title: 'Chat for Design Questions',
        duration: 2,
        order: 5,
        module: 'features',
        sections: [
          { type: 'intro', content: 'Ask Copilot questions about code and design. Get instant explanations and suggestions.', icon: 'info' },
          { type: 'text', content: 'Copilot Chat is like having a developer in your editor. When you see code you don\'t understand, or need advice on implementation, open Chat and ask. Copilot will explain code, answer questions, and help you learn.' },
          { type: 'heading', level: 'h3', content: 'Opening Copilot Chat' },
          { type: 'steps', steps: [
            { number: 1, title: 'Open the Chat Panel', content: 'Press Ctrl+Alt+I (Windows) or Ctrl+Cmd+I (Mac), or click the Copilot icon in the top-right corner of the editor' },
            { number: 2, title: 'Ask Your Question', content: 'Type your question in the chat box at the bottom. Examples: "Explain this CSS Grid code" or "How do I make this button accessible?"' },
            { number: 3, title: 'Get Instant Help', content: 'Copilot responds with an explanation, code snippet, or suggestion. You can ask follow-up questions in the same chat.' }
          ] },
          { type: 'heading', level: 'h3', content: 'Great Questions to Ask as a Designer' },
          { type: 'list', items: [
            'What does this JavaScript code do?',
            'How do I create a responsive layout with Flexbox?',
            'Explain this CSS animation',
            'What\'s the difference between CSS Grid and Flexbox?',
            'How can I make this more accessible to screen readers?',
            'Generate a form with proper validation'
          ] },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-5/chat-view.png', alt: 'GitHub Copilot Chat interface showing question about flexbox responsive design', label: 'Copilot Chat helping you understand design patterns' },
          { type: 'callout', calloutType: 'tip', title: 'Chat Tips for Designers', content: 'Copilot Chat is perfect for learning. You can ask "why" questions, request code explanations, or ask how to implement specific design patterns. It\'s like having a patient developer to teach you!' }
        ]
      },
      {
        id: 'lesson-6',
        title: 'Inline Code Explanations',
        duration: 2,
        order: 6,
        module: 'features',
        sections: [
          { type: 'intro', content: 'Understand developer code instantly. Ask Copilot to explain what code does.', icon: 'monitor' },
          { type: 'text', content: 'When reviewing code from developers or looking at examples, sometimes the code is confusing. Copilot can break it down into simple terms, perfect for designers who need to understand what developers are building.' },
          { type: 'heading', level: 'h3', content: 'How to Get Explanations' },
          { type: 'steps', steps: [
            { number: 1, title: 'Highlight the Code', content: 'Select (highlight) the code you don\'t understand' },
            { number: 2, title: 'Right-Click and Explain', content: 'Right-click on the selection and look for "Copilot: Explain This" option' },
            { number: 3, title: 'Read the Explanation', content: 'Copilot will break down what the code does in simple language, line by line' },
            { number: 4, title: 'Ask Follow-ups', content: 'If you still have questions, ask them in Copilot Chat (Ctrl+Alt+I on Windows, Ctrl+Cmd+I on Mac)' }
          ] },
          { type: 'code', language: 'javascript', label: 'Example Code That Needs Explanation', code: 'const handleFormSubmit = (e) => {\n  e.preventDefault();\n  const formData = new FormData(e.target);\n  const data = Object.fromEntries(formData);\n  fetch(\'/api/submit\', {\n    method: \'POST\',\n    headers: { \'Content-Type\': \'application/json\' },\n    body: JSON.stringify(data)\n  });\n};\n\n// Step by step:\n// 1. e.preventDefault() stops the form from refreshing the page\n// 2. FormData captures all the input values\n// 3. fetch sends the data to the server\n// 4. The server responds with confirmation' },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-6/explanation.png', alt: 'VS Code showing Copilot explanation of JavaScript function alongside the code', label: 'Copilot explaining complex code in simple terms' },
          { type: 'heading', level: 'h3', content: 'Why This Matters for Designer-Developer Collaboration' },
          { type: 'text', content: 'Understanding what code does helps you make better design decisions. You\'ll know what\'s possible to build, what might take longer, and how to communicate with developers about implementation.' },
          { type: 'callout', calloutType: 'success', title: 'Skill Building', content: 'Every time you ask Copilot to explain code, you\'re learning. Over time, you\'ll understand more code patterns and be able to collaborate more effectively with developers.' }
        ]
      },
      {
        id: 'lesson-7',
        title: 'From Design to Interactive Prototype',
        duration: 2,
        order: 7,
        module: 'prototyping',
        sections: [
          { type: 'intro', content: 'Turn your Figma designs into clickable HTML/CSS prototypes. Learn the design-to-code workflow.', icon: 'download' },
          { type: 'text', content: 'This is the magic moment: you can now build interactive prototypes in minutes instead of hours. Using Copilot, you\'ll describe your design in code comments, and Copilot will generate the HTML/CSS to match.' },
          { type: 'heading', level: 'h3', content: 'The Designer-Friendly Workflow' },
          { type: 'steps', steps: [
            { number: 1, title: 'Create Your Design Brief', content: 'In VS Code, create a new HTML file. Add a detailed comment describing your design, including layout, colors, typography, and interactive elements.' },
            { number: 2, title: 'Let Copilot Generate HTML', content: 'Copilot will suggest semantic HTML. Review and refine it if needed. Accept with Tab and keep iterating.' },
            { number: 3, title: 'Add Your Styles', content: 'In a <style> tag or CSS file, add comments describing your design aesthetics: colors, spacing, fonts. Let Copilot generate CSS.' },
            { number: 4, title: 'Create Interactions', content: 'Use Copilot Chat to generate JavaScript for buttons, forms, animations, and hover effects.' },
            { number: 5, title: 'Test in Browser', content: 'Open your HTML file in a browser and test the prototype. Make adjustments to match your design.' }
          ] },
          { type: 'code', language: 'html', label: 'Design Brief as a Comment', code: '<!--\n  Hero section design:\n  - Full-width background with gradient (purple to blue)\n  - Centered headline and tagline\n  - Two buttons: primary (solid blue) and secondary (outline)\n  - Mobile: single column, buttons stack vertically\n  - Desktop: side-by-side buttons\n-->\n\n<section class="hero">\n  <!-- Copilot will complete this based on the brief -->\n</section>' },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-7/design-to-code.png', alt: 'Split-screen showing Figma design on left and VS Code prototype on right matching the design', label: 'From design concept to working code prototype' },
          { type: 'callout', calloutType: 'success', title: 'Game Changer for Design', content: 'You\'re no longer waiting for developers to build your prototypes. You can iterate faster, test interactions yourself, and come to developers with working code that matches your vision.' }
        ]
      },
      {
        id: 'lesson-8',
        title: 'Building Responsive & Interactive Layouts',
        duration: 2,
        order: 8,
        module: 'prototyping',
        sections: [
          { type: 'intro', content: 'Create responsive designs that work on phones, tablets, and desktops. Add animations and interactions.', icon: 'monitor' },
          { type: 'text', content: 'Great designs work everywhere. Copilot can help you build responsive layouts with Flexbox and CSS Grid, plus smooth animations that impress stakeholders.' },
          { type: 'heading', level: 'h3', content: 'Responsive Design with Copilot' },
          { type: 'steps', steps: [
            { number: 1, title: 'Start with Mobile First', content: 'Design the mobile layout first. Use comments: "Mobile layout: single column, stacked cards, full width"' },
            { number: 2, title: 'Add Media Queries', content: 'In your CSS, add comments for each breakpoint: "Tablet (768px): two-column layout" and "Desktop (1024px): three-column grid"' },
            { number: 3, title: 'Use Flexbox or Grid', content: 'Copilot will suggest modern CSS layouts. Don\'t worry about browser compatibility—modern browsers support both!' },
            { number: 4, title: 'Add Animations', content: 'Use Copilot Chat: ask for CSS animations (fade in, slide up, bounce) or JavaScript for interactive effects.' }
          ] },
          { type: 'code', language: 'css', label: 'Responsive Layout with Copilot Help', code: '/* Mobile: single column */\n.card-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n/* Tablet: 2 columns */\n@media (min-width: 768px) {\n  .card-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n/* Desktop: 3 columns */\n@media (min-width: 1024px) {\n  .card-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}' },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-8/responsive.png', alt: 'Three browser windows showing the same design responsive on mobile, tablet, and desktop', label: 'Responsive design working across all device sizes' },
          { type: 'heading', level: 'h3', content: 'Adding Animations & Interactions' },
          { type: 'code', language: 'css', label: 'CSS Animations That Impress Stakeholders', code: '/* Smooth fade-in on page load */\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n.card {\n  animation: fadeIn 0.6s ease-in-out;\n}\n\n/* Hover effect with smooth transition */\n.button {\n  transition: all 0.3s ease;\n}\n\n.button:hover {\n  background-color: #0052cc;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n  transform: translateY(-2px);\n}' },
          { type: 'heading', level: 'h3', content: 'Popular Interactions to Try' },
          { type: 'list', items: [
            'Hover effects: color change, shadow, scale transform',
            'Smooth scroll behavior',
            'CSS animations: fade in, slide from left, bounce',
            'JavaScript: dropdown menus, modal dialogs, tabs',
            'Form validation with real-time feedback'
          ] },
          { type: 'callout', calloutType: 'tip', title: 'Testing Your Prototype', content: 'Use a free tool like Vercel, Netlify, or GitHub Pages to share your prototype online. Get feedback from stakeholders and team members before handing off to developers!' }
        ]
      },
      {
        id: 'lesson-9',
        title: 'Reviewing Developer Code',
        duration: 2,
        order: 9,
        module: 'collaboration',
        sections: [
          { type: 'intro', content: 'Understand what developers built. Review pull requests and code with confidence.', icon: 'github' },
          { type: 'text', content: 'When developers implement your designs, they might add features, fix bugs, or optimize code. Copilot helps you understand their changes and provide thoughtful feedback.' },
          { type: 'heading', level: 'h3', content: 'How to Review Code' },
          { type: 'steps', steps: [
            { number: 1, title: 'Read the PR Description', content: 'Developers will explain what changed. Read this first to understand the "why."' },
            { number: 2, title: 'Look at the Changes', content: 'GitHub shows green (added) and red (removed) lines. Scan for anything that looks off.' },
            { number: 3, title: 'Use Copilot to Understand', content: 'If your plan includes Copilot code review, request Copilot from the Reviewers list on the pull request and it comments on what changed. To dig into one file, open it in VS Code, select the confusing code and press Cmd+I (Mac) or Ctrl+I (Windows) to ask Copilot to explain it.' },
            { number: 4, title: 'Ask Smart Questions', content: 'Use Copilot Chat to generate thoughtful questions: "Will this animation work on older phones?" or "How does this form validation work?"' },
            { number: 5, title: 'Leave Feedback', content: 'Comment on the PR with specific feedback. Developers appreciate designers who understand the code!' }
          ] },
          { type: 'heading', level: 'h3', content: 'Questions to Ask During Code Review' },
          { type: 'list', items: [
            'Does this match the design I provided?',
            'Will this animation work on slow networks?',
            'How does this handle mobile screens?',
            'Is this accessible to screen readers?',
            'What happens if a user clicks this quickly twice?'
          ] },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-9/pr-review.png', alt: 'GitHub pull request review screen showing code changes with Copilot Chat open', label: 'Using Copilot Chat to understand code changes in PRs' },
          { type: 'callout', calloutType: 'success', title: 'Level Up Your Collaboration', content: 'Developers will respect you more when you understand their code. You\'ll spot bugs earlier, prevent rework, and build trust as a collaborative partner.' }
        ]
      },
      {
        id: 'lesson-10',
        title: 'Communicating with Your Dev Team',
        duration: 2,
        order: 10,
        module: 'collaboration',
        sections: [
          { type: 'intro', content: 'Speak the developer\'s language. Share ideas, specs, and feedback clearly using code.', icon: 'user' },
          { type: 'text', content: 'The best designer-developer partnerships have clear communication. Copilot helps you write specs, generate code examples, and explain what you want built—in their language.' },
          { type: 'heading', level: 'h3', content: 'Using Code in Your Specs' },
          { type: 'steps', steps: [
            { number: 1, title: 'Write Clear Requirements', content: 'Instead of "make it look better," write: "Add 1rem padding inside the button and change the background color to #0066FF"' },
            { number: 2, title: 'Include Code Snippets', content: 'Use Copilot Chat to generate example code of what you want. Example: "Generate a loading spinner with a pulsing animation"' },
            { number: 3, title: 'Show Before & After', content: 'Create quick prototypes in CodePen or Figma that show the current state and desired state' },
            { number: 4, title: 'Document Edge Cases', content: 'Think through mobile, loading states, errors, and accessibility. Share these with developers upfront.' }
          ] },
          { type: 'code', language: 'markdown', label: 'Design Spec with Code Examples', code: '# Button Component Specification\n\n## States\n- **Default**: Blue background, white text, 1rem padding\n- **Hover**: Darker blue background, slight shadow\n- **Active**: Even darker, scale down slightly (0.98)\n- **Disabled**: Gray background, 50% opacity\n\n## Accessibility\n- Focus state: 2px outline with 2px offset\n- Minimum touch target: 44x44px\n- Color contrast: 4.5:1 or higher\n\n## Code Example\n```css\n.button {\n  background: #0066FF;\n  color: white;\n  padding: 1rem 1.5rem;\n  border-radius: 0.5rem;\n  transition: all 0.2s ease;\n}\n```' },
          { type: 'image', src: '/images/guides/github-copilot-learning-path/lesson-10/slack-spec.png', alt: 'Slack message from designer sharing design spec with code examples and screenshots', label: 'Sharing clear design specs with developers' },
          { type: 'heading', level: 'h3', content: 'After Building: What You\'ve Accomplished' },
          { type: 'completion', title: 'Congratulations!', items: [
            'You can install and configure GitHub Copilot',
            'You understand how AI code suggestions work',
            'You can write comments that generate good code',
            'You can ask Copilot questions and learn from answers',
            'You can build interactive prototypes independently',
            'You can review developer code with confidence',
            'You can communicate clearly with your dev team',
            'You\'re ready to speed up your design-to-code workflow!'
          ], message: 'You\'ve completed the GitHub Copilot guide for designers! You now have the skills to code prototypes, understand developer work, and collaborate more effectively with your team. Keep practicing and you\'ll be amazed at how much faster you can work.' }
        ]
      }
    ],
    content: `
      <div class="space-y-12">
        <!-- Hero Section -->
        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">Master GitHub Copilot for Design & Prototyping</h2>
          <p class="text-xl text-gray-600 mb-6">
            Learn to code prototypes, understand developer code, and collaborate with your team like never before.
            Whether you're a designer who codes or learning to code for the first time, Copilot makes it possible.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">✨ 10 Lessons</h3>
              <p>From setup to collaboration, all in about 18 minutes</p>
            </div>
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">🎯 Beginner-Friendly</h3>
              <p>No coding experience needed. Learn at your own pace</p>
            </div>
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">🚀 Practical Skills</h3>
              <p>Build prototypes, review code, and work better with devs</p>
            </div>
          </div>
        </section>

        <!-- Module Breakdown -->
        <section class="mb-12">
          <h3 class="text-2xl font-bold mb-8">What You'll Learn</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Module 1 -->
            <div class="border-l-4 border-blue-500 pl-6 py-4">
              <h4 class="text-xl font-bold mb-3">📦 Module 1: Setup & Installation (6 min)</h4>
              <ul class="space-y-2 text-gray-700">
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 1: Install GitHub Copilot</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 2: Your First Code Suggestion</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 3: Workspace Setup for Designers</span></li>
              </ul>
            </div>

            <!-- Module 2 -->
            <div class="border-l-4 border-green-500 pl-6 py-4">
              <h4 class="text-xl font-bold mb-3">⚙️ Module 2: Core Features (6 min)</h4>
              <ul class="space-y-2 text-gray-700">
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 4: Autocomplete & Code Completions</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 5: Chat for Design Questions</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 6: Inline Code Explanations</span></li>
              </ul>
            </div>

            <!-- Module 3 -->
            <div class="border-l-4 border-purple-500 pl-6 py-4">
              <h4 class="text-xl font-bold mb-3">🎨 Module 3: Prototyping Workflows (4 min)</h4>
              <ul class="space-y-2 text-gray-700">
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 7: From Design to Interactive Prototype</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 8: Building Responsive & Interactive Layouts</span></li>
              </ul>
            </div>

            <!-- Module 4 -->
            <div class="border-l-4 border-orange-500 pl-6 py-4">
              <h4 class="text-xl font-bold mb-3">🤝 Module 4: Developer Collaboration (2 min)</h4>
              <ul class="space-y-2 text-gray-700">
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 9: Reviewing Developer Code</span></li>
                <li class="flex items-start"><span class="mr-3">→</span> <span>Lesson 10: Communicating with Your Dev Team</span></li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Why Designers Need This -->
        <section class="mb-12 bg-gray-50 p-8 rounded-lg">
          <h3 class="text-2xl font-bold mb-6">Why This Matters for Designers</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-bold text-lg mb-2">🚀 Build Prototypes in Minutes</h4>
              <p class="text-gray-700">Stop waiting for developers. Create clickable, interactive prototypes yourself. Test ideas faster and iterate based on real feedback.</p>
            </div>
            <div>
              <h4 class="font-bold text-lg mb-2">💬 Speak the Developer Language</h4>
              <p class="text-gray-700">Understand what developers build. Review code, ask smart questions, and collaborate as true partners—not just handoff specialists.</p>
            </div>
            <div>
              <h4 class="font-bold text-lg mb-2">✨ Better Design Decisions</h4>
              <p class="text-gray-700">Know what's possible to build, what takes effort, and how to design for implementation. Make smarter choices upfront.</p>
            </div>
            <div>
              <h4 class="font-bold text-lg mb-2">🎯 Stand Out in Your Role</h4>
              <p class="text-gray-700">Design + coding skills make you invaluable. From UX design to technical design, these skills open doors to career growth.</p>
            </div>
          </div>
        </section>

        <!-- Getting Started -->
        <section class="mb-12">
          <h3 class="text-2xl font-bold mb-6">Ready to Get Started?</h3>
          <p class="text-lg text-gray-700 mb-6">
            You'll need VS Code installed (free at code.visualstudio.com). GitHub Copilot has a free plan with 2,000 code completions a month and limited chat, so you can start without paying.
            That's enough to get started and see the value before deciding to upgrade.
          </p>
          <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
            <p class="font-bold mb-2">💡 Pro Tip</p>
            <p class="text-gray-700">Start with Lesson 1. You'll have Copilot installed and working within 5 minutes. Then jump into Lesson 2 to see your first AI suggestion in action!</p>
          </div>
        </section>
      </div>
    `,
    relatedPatterns: ['Contextual Assistance', 'Augmented Creation', 'Guided Learning'],
  },
  {
    id: 'github-course',
    slug: 'github-learning-path',
    title: 'GitHub Course for Designers',
    description: 'Master GitHub for version control and collaboration with your development team.',
    excerpt: 'Your complete GitHub guide: 10 lessons covering account setup, repositories, version control basics, branching, pull requests, and design team workflows.',
    tool: 'GitHub',
    useCase: 'Learning Path',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 18,
    author: 'Design Team',
    publishedDate: '2025-10-28',
    status: 'ready',
    thumbnail: 'https://commons.wikimedia.org/wiki/Special:FilePath/GitHub_Invertocat_Logo.svg',
    tags: ['github', 'learning-path', 'version-control', 'course', 'collaboration'],
    lessons: [
      // Setup Module (Lessons 1-3)
      {
        id: 'lesson-1',
        title: 'Create Your GitHub Account',
        duration: 2,
        order: 1,
        module: 'setup',
        iconType: 'user',
        sections: [
          {
            type: 'intro',
            content: 'GitHub is where developers and designers collaborate on code. As a designer, having a GitHub account lets you review code, track changes, and work more effectively with your development team.',
            icon: 'info',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Go to GitHub.com',
                content: [
                  'Open your web browser and go to github.com',
                  'Click the "Sign up" button in the top right corner',
                  'You\'ll see a form to create your account',
                ],
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Enter Your Information',
                content: [
                  'Enter your email address (use your work email for team projects)',
                  'Create a strong password',
                  'Choose a username (this will be visible publicly)',
                  'Complete the verification puzzle',
                ],
                icon: 'user',
              },
              {
                number: 3,
                title: 'Verify Your Email',
                content: [
                  'Check your email inbox for a verification message from GitHub',
                  'Click the verification link in the email',
                  'You\'ll be redirected back to GitHub',
                ],
                icon: 'check',
              },
              {
                number: 4,
                title: 'Complete Your Profile',
                content: [
                  'Add a profile photo so teammates can recognize you',
                  'Fill in your name and bio',
                  'Add your company or organization if applicable',
                ],
                icon: 'user',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Pro Tip',
            content: 'Use the same email as your work Slack or communication tools. This makes it easier for teammates to find and add you to repositories.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Created a GitHub account',
              'Verified your email address',
              'Set up your profile',
            ],
            message: 'You now have a GitHub account. Next, we\'ll install Git on your computer.',
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'Install Git on Your Computer',
        duration: 2,
        order: 2,
        module: 'setup',
        iconType: 'download',
        sections: [
          {
            type: 'intro',
            content: 'Git is the version control software that powers GitHub. You need Git installed locally to clone repositories, make changes, and push updates.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'For Mac Users',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open Terminal',
                content: [
                  'Press Cmd + Space to open Spotlight',
                  'Type "Terminal" and press Enter',
                  'A command line window will open',
                ],
                icon: 'terminal',
              },
              {
                number: 2,
                title: 'Check if Git is Installed',
                content: 'Type this command and press Enter to see if Git is already installed:',
                icon: 'code',
              },
            ],
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git --version',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'If you see a version number, Git is already installed. If not, macOS will prompt you to install the Xcode Command Line Tools which includes Git.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'For Windows Users',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Download Git',
                content: [
                  'Go to git-scm.com/download/win',
                  'The download should start automatically',
                  'If not, click the download link for your Windows version',
                ],
                icon: 'download',
              },
              {
                number: 2,
                title: 'Run the Installer',
                content: [
                  'Open the downloaded .exe file',
                  'Accept the license agreement',
                  'Use the default settings (just click Next)',
                  'Click Install when ready',
                ],
                icon: 'cog',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Configure Git with Your Identity',
          },
          {
            type: 'text',
            content: 'After installing Git, you need to tell it who you are. This information appears in your commits.',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git config --global user.name "Your Name"\ngit config --global user.email "your.email@example.com"',
            label: 'Terminal',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Use the Same Email',
            content: 'Make sure to use the same email address you used for your GitHub account. This links your commits to your GitHub profile.',
            icon: 'warning',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Installed Git on your computer',
              'Configured your name and email',
              'Ready to clone repositories',
            ],
            message: 'Git is now set up on your machine. Next, we\'ll learn the basic Git concepts.',
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Understanding Git Basics',
        duration: 2,
        order: 3,
        module: 'setup',
        iconType: 'code',
        sections: [
          {
            type: 'intro',
            content: 'Before diving into GitHub, let\'s understand the core concepts of Git. These fundamentals will help you navigate version control with confidence.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Key Concepts',
          },
          {
            type: 'list',
            items: [
              'Repository (Repo): A folder containing your project files and their entire version history',
              'Commit: A snapshot of your project at a specific point in time, like saving a version',
              'Branch: A parallel version of your code for working on features without affecting the main code',
              'Clone: Creating a local copy of a remote repository on your computer',
              'Push: Uploading your local changes to the remote repository on GitHub',
              'Pull: Downloading the latest changes from GitHub to your local copy',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Git Workflow',
          },
          {
            type: 'text',
            content: 'Here\'s the typical flow when working with Git:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Clone or Pull',
                content: 'Get the latest code from GitHub to your computer',
                icon: 'download',
              },
              {
                number: 2,
                title: 'Make Changes',
                content: 'Edit files, add features, or fix bugs in your local copy',
                icon: 'code',
              },
              {
                number: 3,
                title: 'Stage Changes',
                content: 'Select which changes you want to include in your next commit',
                icon: 'check',
              },
              {
                number: 4,
                title: 'Commit',
                content: 'Save a snapshot with a message describing what you changed',
                icon: 'check',
              },
              {
                number: 5,
                title: 'Push',
                content: 'Upload your commits to GitHub so others can see them',
                icon: 'upload',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Why Version Control Matters for Designers',
            content: 'Version control lets you track every change, revert mistakes, and collaborate without overwriting others\' work. It\'s like having unlimited undo history that works across your entire team.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Understand repositories, commits, and branches',
              'Know the basic Git workflow',
              'Ready to start working with GitHub',
            ],
            message: 'You now understand the fundamentals. Let\'s put this into practice!',
          },
        ],
      },
      // Core Features Module (Lessons 4-6)
      {
        id: 'lesson-4',
        title: 'Clone Your First Repository',
        duration: 2,
        order: 4,
        module: 'features',
        iconType: 'download',
        sections: [
          {
            type: 'intro',
            content: 'Cloning creates a local copy of a repository on your computer. This is usually the first step when joining a project or starting to work on existing code.',
            icon: 'info',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Find a Repository on GitHub',
                content: [
                  'Go to the repository page on GitHub',
                  'Look for the green "Code" button',
                  'Click it to see cloning options',
                ],
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Copy the Repository URL',
                content: [
                  'Make sure "HTTPS" is selected',
                  'Click the copy button next to the URL',
                  'The URL looks like: https://github.com/username/repository.git',
                ],
                icon: 'code',
              },
              {
                number: 3,
                title: 'Clone in Terminal',
                content: 'Open Terminal, navigate to where you want the project, and run:',
                icon: 'terminal',
              },
            ],
          },
          {
            type: 'code',
            language: 'bash',
            code: 'cd ~/Projects\ngit clone https://github.com/username/repository.git',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'This creates a new folder with the repository name containing all the project files.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Using GitHub Desktop (Visual Alternative)',
          },
          {
            type: 'text',
            content: 'If you prefer a visual interface, GitHub Desktop makes cloning even easier:',
          },
          {
            type: 'list',
            items: [
              'Download GitHub Desktop from desktop.github.com',
              'Sign in with your GitHub account',
              'Click "Clone a Repository from the Internet"',
              'Select the repository and choose where to save it',
              'Click "Clone"',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Organize Your Projects',
            content: 'Create a dedicated folder like ~/Projects or ~/Code for all your repositories. This keeps everything organized and easy to find.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Cloned a repository to your computer',
              'Understand HTTPS cloning',
              'Know about GitHub Desktop as an alternative',
            ],
            message: 'You can now get any repository onto your local machine!',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'Making and Committing Changes',
        duration: 2,
        order: 5,
        module: 'features',
        iconType: 'code',
        sections: [
          {
            type: 'intro',
            content: 'Now that you have a local repository, let\'s learn how to make changes and save them as commits. Each commit is a checkpoint you can return to later.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Check Repository Status',
          },
          {
            type: 'text',
            content: 'First, see what\'s changed in your repository:',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git status',
            label: 'Terminal',
          },
          {
            type: 'text',
            content: 'This shows modified files, new files, and files ready to commit.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Stage Your Changes',
          },
          {
            type: 'text',
            content: 'Before committing, you need to "stage" the changes you want to include:',
          },
          {
            type: 'code',
            language: 'bash',
            code: '# Stage a specific file\ngit add filename.txt\n\n# Stage all changed files\ngit add .',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create a Commit',
          },
          {
            type: 'text',
            content: 'Now save your staged changes with a descriptive message:',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git commit -m "Add new button styles to navigation"',
            label: 'Terminal',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Writing Good Commit Messages',
            content: 'Good commit messages describe WHAT changed and WHY. Start with a verb: "Add", "Fix", "Update", "Remove". Keep the first line under 50 characters.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Push to GitHub',
          },
          {
            type: 'text',
            content: 'Upload your commits to GitHub so others can see them:',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git push',
            label: 'Terminal',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Check status with git status',
              'Stage changes with git add',
              'Commit with git commit -m',
              'Push to GitHub with git push',
            ],
            message: 'You can now track and share your changes!',
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Working with Branches',
        duration: 2,
        order: 6,
        module: 'features',
        iconType: 'code',
        sections: [
          {
            type: 'intro',
            content: 'Branches let you work on new features or experiments without affecting the main codebase. Think of them as parallel timelines for your project.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why Use Branches?',
          },
          {
            type: 'list',
            items: [
              'Work on features without breaking the main code',
              'Multiple people can work on different things simultaneously',
              'Easy to discard experiments that don\'t work out',
              'Clean history when merging completed features',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create a New Branch',
          },
          {
            type: 'code',
            language: 'bash',
            code: '# Create and switch to a new branch\ngit checkout -b feature/new-navigation\n\n# Or with newer Git versions\ngit switch -c feature/new-navigation',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Switch Between Branches',
          },
          {
            type: 'code',
            language: 'bash',
            code: '# Switch to an existing branch\ngit checkout main\n\n# See all branches\ngit branch',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Branch Naming Conventions',
          },
          {
            type: 'text',
            content: 'Most teams use prefixes to categorize branches:',
          },
          {
            type: 'list',
            items: [
              'feature/ - New features (feature/user-profile)',
              'fix/ - Bug fixes (fix/login-error)',
              'design/ - Design changes (design/new-color-scheme)',
              'docs/ - Documentation (docs/api-guide)',
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Always Know Your Branch',
            content: 'Before making changes, always check which branch you\'re on with "git branch" or look at your terminal prompt. Committing to the wrong branch is a common mistake!',
            icon: 'warning',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Create branches for new work',
              'Switch between branches',
              'Understand branch naming conventions',
            ],
            message: 'You\'re ready to work safely with branches!',
          },
        ],
      },
      // Collaboration Module (Lessons 7-8)
      {
        id: 'lesson-7',
        title: 'Creating Pull Requests',
        duration: 2,
        order: 7,
        module: 'collaboration',
        iconType: 'user',
        sections: [
          {
            type: 'intro',
            content: 'Pull Requests (PRs) are how you propose changes and get them reviewed before merging into the main codebase. They\'re central to team collaboration on GitHub.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Push Your Branch to GitHub',
          },
          {
            type: 'text',
            content: 'First, push your branch with its commits to GitHub:',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git push -u origin feature/new-navigation',
            label: 'Terminal',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Create the Pull Request',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Go to GitHub',
                content: [
                  'Navigate to your repository on GitHub',
                  'You\'ll see a prompt to create a PR for your recently pushed branch',
                  'Click "Compare & pull request"',
                ],
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Fill in the Details',
                content: [
                  'Write a clear title describing the change',
                  'Add a description explaining what you did and why',
                  'Reference any related issues (e.g., "Fixes #123")',
                  'Add reviewers if you know who should review',
                ],
                icon: 'code',
              },
              {
                number: 3,
                title: 'Create the PR',
                content: [
                  'Review your changes in the "Files changed" tab',
                  'Make sure everything looks correct',
                  'Click "Create pull request"',
                ],
                icon: 'check',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Makes a Good PR',
          },
          {
            type: 'list',
            items: [
              'Small and focused - one feature or fix per PR',
              'Clear description of what changed and why',
              'Screenshots for visual changes',
              'Links to related design files or issues',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Add Screenshots for Design Changes',
            content: 'When your PR includes visual changes, add before/after screenshots. Drag and drop images directly into the PR description. This helps reviewers understand the impact.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Push branches to GitHub',
              'Create pull requests',
              'Write good PR descriptions',
            ],
            message: 'You can now propose changes for review!',
          },
        ],
      },
      {
        id: 'lesson-8',
        title: 'Reviewing and Merging PRs',
        duration: 2,
        order: 8,
        module: 'collaboration',
        iconType: 'check',
        sections: [
          {
            type: 'intro',
            content: 'Code review is a collaborative process where team members check each other\'s work. As a designer, you can review design-related changes and provide valuable feedback.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Reviewing a Pull Request',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open the PR',
                content: [
                  'Go to the "Pull requests" tab in the repository',
                  'Click on the PR you want to review',
                  'Read the description to understand the changes',
                ],
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Review the Code',
                content: [
                  'Click "Files changed" to see all modifications',
                  'Green lines are additions, red lines are deletions',
                  'Click on a line to add a comment',
                ],
                icon: 'code',
              },
              {
                number: 3,
                title: 'Submit Your Review',
                content: [
                  'Click "Review changes" button',
                  'Choose: Comment, Approve, or Request changes',
                  'Add a summary of your feedback',
                  'Click "Submit review"',
                ],
                icon: 'check',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Merging a Pull Request',
          },
          {
            type: 'text',
            content: 'Once approved and all checks pass, the PR can be merged:',
          },
          {
            type: 'list',
            items: [
              'Click the green "Merge pull request" button',
              'Choose merge method (usually "Squash and merge" for cleaner history)',
              'Click "Confirm merge"',
              'Optionally delete the branch after merging',
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What Designers Should Review',
            content: 'Focus on CSS changes, component styling, spacing, colors, and anything that affects the visual appearance. You don\'t need to understand all the code - your design eye is valuable!',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Review pull requests',
              'Leave helpful comments',
              'Merge approved changes',
            ],
            message: 'You\'re now part of the code review process!',
          },
        ],
      },
      // Best Practices Module (Lessons 9-10)
      {
        id: 'lesson-9',
        title: 'Handling Merge Conflicts',
        duration: 2,
        order: 9,
        module: 'practices',
        iconType: 'warning',
        sections: [
          {
            type: 'intro',
            content: 'Merge conflicts happen when two people edit the same part of a file. They\'re normal and not scary once you understand how to resolve them.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why Conflicts Happen',
          },
          {
            type: 'text',
            content: 'Git is smart about merging changes, but it can\'t decide when two people modify the same lines. You need to tell Git which changes to keep.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What a Conflict Looks Like',
          },
          {
            type: 'code',
            language: 'text',
            code: '<<<<<<< HEAD\nYour changes here\n=======\nTheir changes here\n>>>>>>> feature-branch',
            label: 'Conflict markers in file',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Resolving Conflicts',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Identify Conflicted Files',
                content: 'Git will tell you which files have conflicts. Look for files marked as "both modified".',
                icon: 'code',
              },
              {
                number: 2,
                title: 'Edit the File',
                content: [
                  'Open the conflicted file',
                  'Find the conflict markers (<<<<<<, =======, >>>>>>)',
                  'Decide which changes to keep (or combine both)',
                  'Remove the conflict markers',
                ],
                icon: 'code',
              },
              {
                number: 3,
                title: 'Save and Commit',
                content: 'After resolving, stage the file and commit:',
                icon: 'check',
              },
            ],
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git add resolved-file.css\ngit commit -m "Resolve merge conflict in styles"',
            label: 'Terminal',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Use Visual Tools',
            content: 'VS Code and GitHub Desktop have built-in merge conflict resolvers that make this process much easier. They show changes side-by-side and let you click to choose which version to keep.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Lesson Complete!',
            items: [
              'Understand why conflicts happen',
              'Recognize conflict markers',
              'Resolve conflicts manually or with tools',
            ],
            message: 'Conflicts are no longer scary!',
          },
        ],
      },
      {
        id: 'lesson-10',
        title: 'GitHub Workflow for Design Teams',
        duration: 2,
        order: 10,
        module: 'practices',
        iconType: 'check',
        sections: [
          {
            type: 'intro',
            content: 'Now that you understand GitHub basics, let\'s look at how design teams can use GitHub effectively in their daily workflow.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Design Team Best Practices',
          },
          {
            type: 'list',
            items: [
              'Use Issues to track design tasks and bug reports',
              'Link Figma files in PR descriptions for context',
              'Review CSS and style changes in pull requests',
              'Use GitHub Projects for design sprint planning',
              'Create a design-system repository for shared components',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Useful GitHub Features for Designers',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'GitHub Issues',
                content: 'Create tickets for design tasks, attach mockups, and track progress. Use labels like "design", "needs-review", or "approved".',
                icon: 'code',
              },
              {
                number: 2,
                title: 'GitHub Projects',
                content: 'Kanban-style boards to organize work. Create columns like "Design", "In Development", "Review", "Done".',
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'GitHub Pages',
                content: 'Host design documentation, style guides, or component libraries directly from your repository.',
                icon: 'monitor',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Staying in Sync',
          },
          {
            type: 'text',
            content: 'Before starting work each day, pull the latest changes:',
          },
          {
            type: 'code',
            language: 'bash',
            code: 'git checkout main\ngit pull\ngit checkout your-branch\ngit merge main',
            label: 'Terminal',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Communication is Key',
            content: 'GitHub works best when combined with good team communication. Use Slack or your team chat to discuss PRs, mention when you\'re working on something, and ask for reviews.',
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'Course Complete!',
            items: [
              'Know GitHub best practices for designers',
              'Can use Issues and Projects',
              'Understand daily Git workflow',
              'Ready to collaborate with your dev team',
            ],
            message: 'Congratulations! You\'ve completed the GitHub Guide for Designers. You\'re now equipped to collaborate effectively with your development team using version control.',
          },
        ],
      },
    ],
    content: `
      <div class="space-y-12">
        <!-- Hero Section -->
        <section class="mb-12">
          <h2 class="text-3xl font-bold mb-4">Master GitHub for Design Collaboration</h2>
          <p class="text-xl text-gray-600 mb-6">
            Learn to collaborate with developers, track design changes, and participate in code reviews.
            GitHub is essential for modern design teams working alongside development.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">📚 10 Lessons</h3>
              <p>From account setup to team workflows, all in about 18 minutes</p>
            </div>
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">🎯 Designer Focused</h3>
              <p>Learn what matters for design collaboration</p>
            </div>
            <div class="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 class="font-bold text-lg mb-2">🤝 Team Ready</h3>
              <p>Work effectively with your dev team</p>
            </div>
          </div>
        </section>

        <!-- What You'll Learn -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold mb-6">What You'll Learn</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="border-l-4 border-blue-500 pl-4">
              <h3 class="font-bold mb-2">📦 Module 1: Setup (6 min)</h3>
              <ul class="space-y-1 text-gray-600">
                <li>→ Lesson 1: Create Your GitHub Account</li>
                <li>→ Lesson 2: Install Git on Your Computer</li>
                <li>→ Lesson 3: Understanding Git Basics</li>
              </ul>
            </div>
            <div class="border-l-4 border-green-500 pl-4">
              <h3 class="font-bold mb-2">⚙️ Module 2: Core Features (6 min)</h3>
              <ul class="space-y-1 text-gray-600">
                <li>→ Lesson 4: Clone Your First Repository</li>
                <li>→ Lesson 5: Making and Committing Changes</li>
                <li>→ Lesson 6: Working with Branches</li>
              </ul>
            </div>
            <div class="border-l-4 border-yellow-500 pl-4">
              <h3 class="font-bold mb-2">🤝 Module 3: Collaboration (4 min)</h3>
              <ul class="space-y-1 text-gray-600">
                <li>→ Lesson 7: Creating Pull Requests</li>
                <li>→ Lesson 8: Reviewing and Merging PRs</li>
              </ul>
            </div>
            <div class="border-l-4 border-purple-500 pl-4">
              <h3 class="font-bold mb-2">✅ Module 4: Best Practices (4 min)</h3>
              <ul class="space-y-1 text-gray-600">
                <li>→ Lesson 9: Handling Merge Conflicts</li>
                <li>→ Lesson 10: GitHub Workflow for Design Teams</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Getting Started -->
        <section>
          <h2 class="text-2xl font-bold mb-4">Getting Started</h2>
          <p class="text-gray-600 mb-4">Choose the path that fits your needs:</p>
          <div class="bg-white p-4 rounded-lg border border-gray-200 mb-3">
            <p class="text-gray-700">• <strong>Complete Beginner:</strong> Start at Lesson 1 and follow through sequentially.</p>
          </div>
          <div class="bg-white p-4 rounded-lg border border-gray-200 mb-3">
            <p class="text-gray-700">• <strong>Have Git Installed:</strong> Jump to Lesson 3 to learn the concepts.</p>
          </div>
          <div class="bg-white p-4 rounded-lg border border-gray-200 mb-3">
            <p class="text-gray-700">• <strong>Know the Basics:</strong> Skip to Module 3 for collaboration workflows.</p>
          </div>
          <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-600 mt-6">
            <h3 class="font-bold mb-2">Ready to Get Started?</h3>
            <p class="text-gray-700">Click on the Setup module below to begin your GitHub journey!</p>
          </div>
        </section>
      </div>
    `,
    relatedPatterns: ['Collaborative AI', 'Contextual Assistance'],
  },
  {
    id: 'conversational-ui-guide',
    slug: 'conversational-ui-guide',
    title: 'Build a Conversational UI',
    description:
      'Learn how to design and build conversational interfaces - from chat message bubbles and typing indicators to voice interaction, context management, and suggested prompts.',
    excerpt:
      'A practical guide to building conversational UIs: 11 lessons covering chat interfaces, voice assistants, streaming responses, conversation context, error recovery, agentic AI patterns, and accessibility. Includes code examples in React and design patterns used by ChatGPT, Claude, Slack, and Siri.',
    tool: 'Conversational UI' as const,
    // After the interface, the agents course; it then hands on to evals
    // (2026-12-14). Links only; nothing SEO-facing changed.
    nextCourseSlug: 'designing-ai-agents',
    useCase: 'Learning Path',
    skillLevel: 'Intermediate' as const,
    designDomain: 'UX Design',
    readTime: 39,
    author: 'Design Team',
    publishedDate: '2026-03-26',
    lastUpdatedDate: '2026-04-02',
    status: 'ready' as const,
    thumbnail: '/images/og/og-pattern-default.png',
    tags: [
      'conversational-ui',
      'chat-interface',
      'chatbot-design',
      'voice-assistant',
      'conversational-interface',
      'react-chat',
      'ai-chat',
      'conversational-ux',
      'learning-path',
    ],
    relatedPatterns: ['conversational-ui', 'contextual-assistance', 'progressive-disclosure', 'graceful-handoff', 'context-switching', 'multimodal-interaction'],
    lessons: [
      // Module 1: Foundations
      {
        id: 'lesson-1',
        title: 'What Is Conversational UI? (And What It Isn\'t)',
        duration: 6,
        order: 1,
        module: 'foundations',
        sections: [
          {
            type: 'intro',
            content: 'A conversational UI is any interface where users shape outcomes through natural-language turns: typing, speaking, or gesturing back and forth with a system. Not every chat widget qualifies, and most product moments are better served by a button or command than by chat at all.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Conversation is overhead, not value',
          },
          {
            type: 'text',
            content: 'Before getting into how to build chat interfaces, here\'s a reframe worth keeping underneath every decision in this guide: conversation is overhead, not value. Every word a user types or reads is friction between their intent and the outcome they actually want. Chat is one tool, sometimes the right one, but never the goal.\n\nMost modern AI products are quietly moving away from chat-as-default. Vercel applies code suggestions with one click instead of a dialogue. GitHub Copilot offers slash commands like /fix and /explain. Google\'s Personal Intelligence works ambiently across Gmail and Photos without a chat surface at all. The lesson: the best AI experiences often eliminate the conversation entirely.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Conversational UI Spectrum',
          },
          {
            type: 'text',
            content: 'Conversational interfaces exist on a spectrum from scripted to free-form:\n\nScripted chatbots follow predefined flows - decision trees with buttons and quick replies. Think customer support bots that ask "What can I help you with?" and give you 4 options. These are reliable but rigid.\n\nAI-powered conversational UI accepts free-form natural language input. Users type or speak whatever they want, and the AI interprets intent. ChatGPT, Claude, and Google Gemini are examples. These are flexible but require careful error handling.\n\nHybrid interfaces combine both - free-form input with suggested prompts, buttons for common actions, and structured cards within the chat flow. This is where most modern AI products land, and it\'s the approach this guide focuses on.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Conversational UI vs Traditional UI - When to Use Which',
          },
          {
            type: 'text',
            content: 'Use conversational UI when:\n• The user\'s task is hard to express through forms and menus (e.g., "summarize this document focusing on the financial impact")\n• The interaction benefits from back-and-forth refinement (e.g., writing, brainstorming, debugging)\n• Users have varying levels of expertise and need different interaction depths\n• The system needs to ask clarifying questions before acting\n\nStick with traditional UI when:\n• The task has a fixed, predictable structure (e.g., filling out a shipping address)\n• Speed matters more than flexibility (e.g., toggling a setting)\n• The action space is small and well-defined (e.g., sorting a list)',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Intent-Clarity Spectrum',
          },
          {
            type: 'text',
            content: 'When intent is clear, conversation gets in the way. When intent is ambiguous, conversation is essential. This spectrum maps the four interaction models you should reach for, from least to most conversational. Reach for chat last, not first. Most product moments live on the left side of this spectrum.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'One-click actions',
                content: 'Clear intent, single action. Vercel\'s "Apply" button on AI code suggestions is the canonical example: the user\'s intent is "fix this", there\'s nothing to discuss.',
              },
              {
                label: 'Structured commands',
                content: 'Clear intent, variable parameters. GitHub Copilot\'s /fix, /explain, /test. The user names the operation; the AI executes within scope.',
              },
              {
                label: 'Guided prompts',
                content: 'Clear intent, complex execution. Wizard-style flows where AI walks the user through structured choices. Better than open chat when there\'s a known shape to the work.',
              },
              {
                label: 'Open chat',
                content: 'Ambiguous or exploratory intent: brainstorming, writing, debugging, learning. This is where conversational UI genuinely earns its place.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Should this even be conversational?',
          },
          {
            type: 'text',
            content: 'Five questions to ask before defaulting to chat. If three or more answers point away from chat, design something else.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Can intent be inferred from context?',
                content: 'If the AI already knows what the user is trying to do, asking is overhead.',
              },
              {
                label: 'Is this a repeated or one-time interaction?',
                content: 'Repeated interactions reward shortcuts; one-offs can tolerate dialogue.',
              },
              {
                label: 'Must users understand the AI\'s reasoning?',
                content: 'If yes, surface explanation. If no, deliver the outcome.',
              },
              {
                label: 'How high are the stakes of failure?',
                content: 'High stakes call for reversible actions or explicit confirmation, not silent assumptions.',
              },
              {
                label: 'Is the context already available to the AI?',
                content: 'If you\'re asking the user to type information the AI could read from the surrounding app, you\'ve designed the wrong interface.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Text vs Voice vs Multimodal',
          },
          {
            type: 'text',
            content: 'Text interfaces (ChatGPT, Claude, Slack AI) are best when:\n• Users need to input complex, specific requests\n• The output includes code, tables, or formatted content\n• Users want to review and edit the conversation\n\nVoice interfaces (Siri, Alexa, Gemini Voice) work best when:\n• Users\' hands or eyes are occupied (driving, cooking)\n• The interaction is quick and action-oriented ("set a timer")\n• The user is on a mobile device in a casual context\n\nMultimodal (Gemini, GPT-4V) combine text, voice, images, and structured UI - this is where the industry is heading. Design for one modality first, then expand.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Three patterns that quietly ruin conversational UX',
            content: 'The accordion effect: users iterate prompts repeatedly to coax the right output, each cycle adding cognitive cost without proportional value.\n\nThe articulation barrier: the gap between what users want and the language they need to ask for it. Suggested prompts and structured commands exist to bridge this gap.\n\nThe context-switching tax: moving from app to chat and back drops productivity by up to 40% and takes around 23 minutes to refocus. Embedded AI beats destination AI almost every time.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'Don\'t start by choosing a technology - start by understanding what your users need to accomplish and how they naturally describe those tasks. Watch 5 users try to use your product and note what they type or say. That tells you whether conversational UI is the right pattern.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'AI is finally learning to shut up',
                url: 'https://medium.com/design-bootcamp/ai-is-finally-learning-to-shut-up-62af1d2c01c8',
                source: 'Medium',
                description:
                  'Why the best AI products often eliminate chat: the full argument behind the Intent-Clarity Spectrum and the cost-of-conversation framing.',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'Anatomy of a Chat Interface',
        duration: 7,
        order: 2,
        module: 'foundations',
        sections: [
          {
            type: 'intro',
            content: 'A chat interface is six stacked components: message area, input bar, suggested prompts, status indicators, header, and a disclosure surface for sources and context. The first five are the shell every team builds. The sixth is where most AI products quietly fail.',
            icon: 'layout',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Core Components',
          },
          {
            type: 'text',
            content: 'A chat interface has six essential components. The first five are the chat shell most teams already build; the sixth, the disclosure surface, is where most products quietly fail.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Message area',
                content: 'The scrollable container showing the conversation history. User messages align right, AI messages align left. Each message has a bubble, optional avatar, and timestamp.',
              },
              {
                label: 'Input bar',
                content: 'Where users type their message. Includes a text field, send button, and optionally: file upload, voice input toggle, and character count.',
              },
              {
                label: 'Suggested prompts',
                content: 'Clickable chips or buttons showing example queries. These appear in the empty state (to help users start) and after AI responses (as follow-up suggestions).',
              },
              {
                label: 'Status indicators',
                content: 'Typing dots, "thinking" spinners, or streaming text that show the AI is processing. Critical for perceived responsiveness.',
              },
              {
                label: 'Header / toolbar',
                content: 'Shows the AI\'s name/avatar, conversation title, and actions (new chat, settings, history).',
              },
              {
                label: 'Disclosure surface',
                content: 'The always-visible signals that tell the user what the AI is, what it can see right now, and what it\'s authorized to do. Identity badge in the header, context indicators in the input bar, and an audit trail under each AI action. Without this surface, users feel surveilled rather than helped, and the product gets pulled.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Message Bubble Design',
          },
          {
            type: 'text',
            content: 'Message bubbles are the visual backbone of your chat UI. Key decisions:\n\nAlignment: User messages right-aligned, AI messages left-aligned. This is a universal convention - don\'t break it.\n\nColor: User messages get the primary/accent color (filled). AI messages get a neutral background (white/gray or surface color). This creates instant visual scanning.\n\nWidth: Messages should have a max-width (60-75% of container). Full-width messages are hard to read. On mobile, allow up to 85%.\n\nRich content: AI responses often include code blocks, tables, lists, images, and buttons. Design these as first-class elements within the bubble - not as plain text dumped into a container.\n\nSpacing: 8-12px between messages from the same sender, 16-20px between sender changes. This creates natural visual grouping.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Empty State',
          },
          {
            type: 'text',
            content: 'The empty state (first visit, no messages) is the most important screen in your conversational UI. Users who don\'t know what to type will leave.\n\nInclude:\n• A welcome message explaining what the AI can do (1-2 sentences, not a paragraph)\n• 3-4 suggested prompts relevant to common use cases\n• A subtle capability list or examples section\n\nReal-world examples:\n• ChatGPT shows "How can I help you?" with prompt suggestions organized by capability\n• Claude shows a clean input with suggested starters\n• Perplexity shows trending topics and example queries',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: 'Don\'t overload the empty state with features, tutorials, or marketing. Users came to chat - get them typing within 3 seconds of landing on the page.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Designing the First Message',
          },
          {
            type: 'text',
            content: 'The empty state is the container. The first message is the thing inside it people actually read, and it is where most chat products waste their only chance to explain themselves. "Hi! I\'m an AI assistant. How can I help you today?" is the default, and it tells the user nothing they did not already know.\n\nA first message has three jobs, and it should do all three inside two sentences.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Say what this one is for',
                content: 'Not "I am an AI assistant" but what this particular assistant does that a general one does not. "I can answer questions about your account, billing and orders" beats "How can I help?" because it draws the boundary the user is about to test anyway.',
              },
              {
                label: 'Say what it can already see',
                content: 'If the assistant can see the current page, an uploaded file, or the user\'s order history, say so in the first message. People who do not know what it can see either under-ask or feel watched. This is the disclosure surface doing its job at message one.',
              },
              {
                label: 'Show one thing worth trying',
                content: 'One concrete example beats a capability list. "Try: why was I charged twice in March" gets typed. "I can help with billing questions" gets ignored.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What to Say About Limits, and When',
          },
          {
            type: 'text',
            content: 'Do not open with limitations. A first message that leads with what the assistant cannot do reads as a disclaimer, and gets skipped along with everything around it.\n\nName each limit at the moment it becomes relevant instead: when someone asks for something out of scope, when the assistant is about to act rather than answer, or when it is working from information that may be out of date. A limit stated at the point of use gets read. The same limit stated in the greeting does not.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: 'The first message is not a welcome. Treat it as the assistant introducing its job, not greeting a guest. Warmth without information is the most common failure here, and it is why so many chat products feel identical in the first five seconds.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'AI learned to shut up. It forgot to say what it was doing.',
                url: 'https://medium.com/p/91df21ad2742',
                source: 'Medium',
                description:
                  'Why disclosure is a first-class component of chat anatomy, and what happens to products that skip it (Microsoft Copilot, Meta internal agent, Deutsche Telekom + ElevenLabs).',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Building Message Bubbles in React',
        duration: 4,
        order: 3,
        module: 'building',
        sections: [
          {
            type: 'intro',
            content: 'A message bubble in React is a styled div inside a scrollable list, rendered from a { role, content, timestamp } data shape. This lesson builds one from scratch with auto-scroll, avatars, and status states: the foundation under every chat UI.',
            icon: 'code',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Data Model',
          },
          {
            type: 'text',
            content: 'Start with a clean message type:',
          },
          {
            type: 'code',
            language: 'typescript',
            label: 'Message type definition',
            code: 'interface Message {\n  id: string;\n  role: \'user\' | \'assistant\';\n  content: string;\n  timestamp: Date;\n  status?: \'sending\' | \'sent\' | \'error\';\n}',
          },
          {
            type: 'text',
            content: 'Keep the model simple. You can extend it later with attachments, metadata, or citations, but the core is: who said what, and when.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Message Component',
          },
          {
            type: 'text',
            content: 'Each message is a flex container with conditional alignment:',
          },
          {
            type: 'code-preview',
            language: 'tsx',
            label: 'ChatMessage component',
            previewId: 'chat-message-bubbles',
            code: 'function ChatMessage({ message }: { message: Message }) {\n  const isUser = message.role === \'user\';\n  \n  return (\n    <div className={`flex gap-2 ${isUser ? \'justify-end\' : \'justify-start\'}`}>\n      {!isUser && <Avatar role="assistant" />}\n      <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${\n        isUser \n          ? \'bg-blue-500 text-white\' \n          : \'bg-gray-100 text-gray-900\'\n      }`}>\n        <div className="text-sm whitespace-pre-wrap">{message.content}</div>\n        <time className={`text-xs mt-1 block ${\n          isUser ? \'text-blue-200\' : \'text-gray-400\'\n        }`}>\n          {formatTime(message.timestamp)}\n        </time>\n      </div>\n      {isUser && <Avatar role="user" />}\n    </div>\n  );\n}',
          },
          {
            type: 'list',
            items: [
              'max-w-[75%] prevents full-width blobs that are hard to read',
              'rounded-2xl gives the modern bubble shape',
              'whitespace-pre-wrap preserves AI formatting and line breaks',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Auto-Scrolling',
          },
          {
            type: 'text',
            content: 'Chat interfaces must auto-scroll to the latest message - but only when the user is already at the bottom. If they\'ve scrolled up to read history, don\'t yank them down.',
          },
          {
            type: 'code',
            language: 'tsx',
            label: 'Smart auto-scroll hook',
            code: 'const messagesEndRef = useRef<HTMLDivElement>(null);\nconst containerRef = useRef<HTMLDivElement>(null);\n\nconst isNearBottom = () => {\n  const el = containerRef.current;\n  if (!el) return true;\n  return el.scrollHeight - el.scrollTop - el.clientHeight < 100;\n};\n\nuseEffect(() => {\n  if (isNearBottom()) {\n    messagesEndRef.current?.scrollIntoView({ behavior: \'smooth\' });\n  }\n}, [messages]);',
          },
          {
            type: 'text',
            content: 'The < 100 threshold gives a small buffer - users scrolled up slightly still get auto-scroll.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'Test auto-scroll on mobile especially. Touch scrolling has momentum - users may still be "scrolling" when a new message arrives. Use `behavior: \'smooth\'` to avoid jarring jumps.',
          },
        ],
      },
      {
        id: 'lesson-4',
        title: 'Typing Indicators & Streaming Responses',
        duration: 4,
        order: 4,
        module: 'building',
        sections: [
          {
            type: 'intro',
            content: 'Typing indicators and streaming responses solve the same problem: never make a user stare at a blank screen while the AI works. Indicators are right for waits under three seconds; streaming is the modern default everywhere else. This lesson covers both, with code.',
            icon: 'loading',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Three Response Patterns',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Typing Indicator (Three Bouncing Dots)',
                content: 'Use for short waits (< 3 seconds). Shows "the AI is thinking" without committing to a response format. This is what Slack and iMessage use. Build it with three small circles using animate-bounce with staggered delays.',
              },
              {
                number: 2,
                title: 'Streaming Text',
                content: 'The modern standard for AI chat. Tokens appear as they\'re generated, giving users something to read immediately. ChatGPT and Claude both use this. You consume a Server-Sent Events (SSE) stream and append tokens to the message.',
              },
              {
                number: 3,
                title: 'Status Phases',
                content: 'For complex tasks, show distinct phases: "Searching..." then "Reading 3 documents..." then "Writing response..." This is what Perplexity and research-focused AIs use. Each phase reassures the user that progress is happening.',
              },
            ],
          },
          {
            type: 'code-preview',
            language: 'tsx',
            label: 'Typing indicator (three bouncing dots)',
            previewId: 'typing-indicator',
            code: '<div className="flex gap-1.5 items-center">\n  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"\n       style={{ animationDelay: \'0ms\' }} />\n  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"\n       style={{ animationDelay: \'150ms\' }} />\n  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"\n       style={{ animationDelay: \'300ms\' }} />\n</div>',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Implementing Streaming',
          },
          {
            type: 'text',
            content: 'Most AI APIs (OpenAI, Anthropic, Google) support streaming via Server-Sent Events. Here\'s the pattern:',
          },
          {
            type: 'code',
            language: 'tsx',
            label: 'Stream response handler',
            code: 'async function streamResponse(userMessage: string, onToken: (token: string) => void) {\n  const response = await fetch(\'/api/chat\', {\n    method: \'POST\',\n    body: JSON.stringify({ message: userMessage }),\n  });\n\n  const reader = response.body?.getReader();\n  const decoder = new TextDecoder();\n\n  while (reader) {\n    const { done, value } = await reader.read();\n    if (done) break;\n    const text = decoder.decode(value);\n    onToken(text);\n  }\n}',
          },
          {
            type: 'text',
            content: 'In your component, create a "streaming" message and append tokens to it:',
          },
          {
            type: 'code-preview',
            language: 'tsx',
            label: 'Streaming text with cursor',
            previewId: 'streaming-text',
            code: 'const [streamingContent, setStreamingContent] = useState(\'\');\n\nawait streamResponse(input, (token) => {\n  setStreamingContent(prev => prev + token);\n});\n\n// In JSX:\n<div className="text-sm">\n  {streamingContent}\n  {isStreaming && <span className="animate-pulse">▊</span>}\n</div>',
          },
          {
            type: 'text',
            content: 'The message bubble shows streamingContent with a blinking cursor at the end.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'Add a subtle blinking cursor (▊) at the end of streaming text. It signals "more is coming" and prevents users from thinking the response is done mid-sentence.',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'Suggested Prompts & Conversation Starters',
        duration: 4,
        order: 5,
        module: 'building',
        sections: [
          {
            type: 'intro',
            content: 'A blank input field is the biggest usability problem in conversational UI: users know what they want but not the words that produce it. Suggested prompts close that gap by offering the vocabulary inline. Done well, they become a navigation mechanism, not training wheels.',
            icon: 'lightbulb',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Prompts as articulation bridge',
          },
          {
            type: 'text',
            content: 'There\'s a gap users run into with every free-form AI interface: they know what they want, but not the exact words that will produce it. The "articulation barrier" is the cognitive distance between intent and prompt language, and it\'s the single biggest reason new users churn on chat-first products.\n\nSuggested prompts exist to close that gap. They show the vocabulary, the shape, and the granularity of a well-formed request, not by teaching it, but by offering it inline. The best prompt sets feel less like tutorials and more like visible commands: scannable options that turn an open text field into a guided surface without removing the user\'s freedom to type anything else.\n\nStructured commands like /fix and /explain are the precise end of this spectrum. They give power users a low-ambiguity shortcut once they\'ve figured out the articulation.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Three Types of Prompts',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Conversation Starters (Empty State)',
                content: [
                  'Shown when the chat is empty. Showcase the AI\'s range of capabilities:',
                  '"Summarize this document" (demonstrates analysis)',
                  '"Help me write an email to my team" (demonstrates creation)',
                  '"What are the pros and cons of..." (demonstrates reasoning)',
                  'Limit to 3-4 starters. More creates decision paralysis.',
                ],
              },
              {
                number: 2,
                title: 'Follow-Up Suggestions (After AI Responds)',
                content: [
                  'Shown after each AI message. These should be contextual - based on what was just discussed:',
                  'After a code explanation: "Show me an example", "What about edge cases?"',
                  'After a summary: "Go deeper on point 3", "Turn this into bullet points"',
                ],
              },
              {
                number: 3,
                title: 'Quick Actions (Persistent)',
                content: 'Always-visible buttons for common tasks: "New conversation", "Upload file", "Switch mode". These are traditional UI elements embedded in the conversational flow.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Dynamic Prompt Generation',
          },
          {
            type: 'text',
            content: 'Static prompts get stale. The best conversational UIs update suggestions based on context:',
          },
          {
            type: 'code-preview',
            language: 'tsx',
            label: 'Suggested prompts with input bar',
            previewId: 'suggested-prompts',
            code: 'function getSuggestions(lastAiMessage: string, conversationTopic: string): string[] {\n  // After a code response, suggest code-related follow-ups\n  if (lastAiMessage.includes(\'```\')) {\n    return ["Explain this code", "Optimize this", "Add error handling"];\n  }\n  // After a list, suggest drilling deeper\n  if (lastAiMessage.includes(\'1.\') || lastAiMessage.includes(\'•\')) {\n    return ["Tell me more about #1", "Compare these options", "Which do you recommend?"];\n  }\n  // Default follow-ups\n  return ["Can you elaborate?", "Give me an example", "What should I do next?"];\n}',
          },
          {
            type: 'text',
            content: 'More sophisticated approaches: send the conversation to your AI with a meta-prompt asking it to generate 3 relevant follow-up questions.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'Place suggested prompts directly above the input bar, not below the AI\'s response. Users\' eyes naturally move from reading the response down to the input - prompts in that path get clicked 3-4x more than prompts near the message.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'AI is finally learning to shut up',
                url: 'https://medium.com/design-bootcamp/ai-is-finally-learning-to-shut-up-62af1d2c01c8',
                source: 'Medium',
                description:
                  'The articulation barrier in depth, and why structured commands like /fix often outperform open prompts for repeat users.',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Managing Conversation Context',
        duration: 5,
        order: 6,
        module: 'advanced',
        sections: [
          {
            type: 'intro',
            content: 'Context management is how a chat remembers what was said five messages ago. Every AI model has a context window (GPT-4 holds ~128K tokens, Claude ~200K), but the design work is deciding what to keep verbatim, summarize, or drop without users noticing.',
            icon: 'brain',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'How AI Context Windows Work',
          },
          {
            type: 'text',
            content: 'Every AI model has a context window - the maximum amount of text it can "see" at once. GPT-4 handles ~128K tokens, Claude handles ~200K tokens. But larger context doesn\'t mean you should dump everything in.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'System Prompt',
                content: 'Keep the personality and instructions - always included in every request.',
              },
              {
                number: 2,
                title: 'Recent Messages',
                content: 'Include the last N messages verbatim for immediate context.',
              },
              {
                number: 3,
                title: 'Compressed History',
                content: 'Summarize older messages to preserve context without using all the tokens.',
              },
              {
                number: 4,
                title: 'Retrieved Context (RAG)',
                content: 'Inject relevant search results or document snippets when the user references specific information.',
              },
            ],
          },
          {
            type: 'text',
            content: 'This sliding window approach keeps responses relevant without hitting token limits or increasing latency.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Designing for Multi-Turn Conversations',
          },
          {
            type: 'text',
            content: 'Users expect conversational AI to handle:\n\nPronoun resolution: "Write a function to sort a list" → "Now make it handle duplicates" - the AI must know "it" refers to the sorting function.\n\nTopic branching: A user discusses topic A, switches to topic B, then says "going back to what we were discussing before" - the AI should recall topic A.\n\nCorrection: "Actually, I meant Python not JavaScript" - the AI should reinterpret the previous request without re-asking for all the other details.\n\nDesign your context passing to preserve these conversation dynamics. The simplest approach: always send the full conversation history (up to the context limit) as the messages array to the API.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Conversation History UX',
          },
          {
            type: 'text',
            content: 'For products with persistent conversations, design the history experience:\n\nSidebar list: Show past conversations with auto-generated titles (ChatGPT pattern). The title should be derived from the first user message or the conversation topic, not "Conversation 1, Conversation 2."\n\nSearch: Let users search across all conversations. This is table stakes for any product where users will accumulate 50+ conversations.\n\nBranching: Some products (like ChatGPT) allow editing a previous message and regenerating from that point, creating a conversation branch. This is powerful but adds UI complexity - start without it.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Selective memory: make what you retain visible',
          },
          {
            type: 'text',
            content: 'Context is a system-design concern. Memory is a UX concern. Users must always be able to answer three questions about the AI in front of them: what can it see right now, what is it retaining for later, and how do I see or change that?\n\nWhen products get this wrong, the failure mode isn\'t usually "the AI remembered something it shouldn\'t". It\'s "the AI retained state and never surfaced it." Users feel watched rather than helped, and the product gets pulled from the default surface. A well-designed conversational UI makes memory legible, not silent.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Notion AI Meeting Notes',
                content: 'Sees audio + transcript during the session. Retains session-scoped context only. Shows a real-time waveform while listening, and a post-session panel with full transcript + conclusions + sources. Disclosure is continuous, not upfront.',
              },
              {
                label: 'Microsoft Copilot (screen AI)',
                content: 'Sees the current screen and voice input. Retains context across sessions. Only reveals context during active conversation. When the chat closes, the retention becomes invisible. This is the gap that led to the March 2026 feature rollback.',
              },
              {
                label: 'Meta internal agent',
                content: 'Saw engineer data beyond authorized scope. Retained indefinitely. Provided no visible permission boundary. An extreme case, but a useful contrast: when the disclosure surface is missing entirely, "capability" becomes surveillance.',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Anti-pattern: Silent Context Retention',
            content: 'If the AI remembers something between turns or between sessions, say so, in the UI, not in the terms of service. Every retention you don\'t surface becomes a trust debt, and users cannot tell the difference between "remembers helpfully" and "watches quietly" without a visible signal.',
          },
          {
            type: 'text',
            content: 'Related AIUX patterns: The [Context Switching](/patterns/context-switching) pattern covers how to help users move between multiple AI conversations without losing state. [Selective Memory](/patterns/selective-memory) addresses giving users control over what the AI remembers across sessions. For preventing quality degradation in long conversations, see [Session Degradation Prevention](/patterns/session-degradation-prevention).',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'AI learned to shut up. It forgot to say what it was doing.',
                url: 'https://medium.com/p/91df21ad2742',
                source: 'Medium',
                description:
                  'The disclosure layer framework (Before / During / Controls / After), with side-by-side product teardowns showing where memory visibility lives in the UI.',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-7',
        title: 'Error Handling & Fallback Design',
        duration: 4,
        order: 7,
        module: 'advanced',
        sections: [
          {
            type: 'intro',
            content: 'AI will fail. Responses come back wrong, APIs time out, and users ask for things the model can\'t do. This lesson walks through the four failure modes (misunderstanding, refusal, timeout, hallucination) and how to design each one so the conversation stays productive.',
            icon: 'shield',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Four Failure Modes',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: '"I Don\'t Understand"',
                content: [
                  'The AI can\'t interpret the user\'s request.',
                  'Ask a specific clarifying question: "I\'m not sure what you mean. Are you asking about X or Y?"',
                  'Never show a generic "I didn\'t understand that" without a next step.',
                ],
              },
              {
                number: 2,
                title: '"I Can\'t Do That"',
                content: [
                  'The request is outside the AI\'s capabilities.',
                  'Be honest and specific: "I can\'t access your calendar, but I can help you draft the meeting invite."',
                  'Always suggest an alternative that IS possible.',
                ],
              },
              {
                number: 3,
                title: '"Something Went Wrong"',
                content: [
                  'API error, timeout, or rate limit.',
                  'Show a retry button with the original message pre-filled.',
                  'If persistent, suggest: "Try again in a moment" with a countdown.',
                  'Never lose the user\'s message - save it in the input field.',
                ],
              },
              {
                number: 4,
                title: '"The Response Is Wrong"',
                content: [
                  'AI hallucination or incorrect answer.',
                  'Make it easy to regenerate: a "try again" button on every AI message.',
                  'Add feedback buttons (thumbs up/down) so users can flag bad responses.',
                  'If your product supports it, offer "edit and resend" on user messages.',
                ],
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Designing the Retry Pattern',
          },
          {
            type: 'code-preview',
            language: 'tsx',
            label: 'Error message with retry button',
            previewId: 'error-message-retry',
            code: 'function ErrorMessage({ error, onRetry, originalMessage }: {\n  error: string;\n  onRetry: () => void;\n  originalMessage: string;\n}) {\n  return (\n    <div className="flex gap-2 items-start">\n      <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 max-w-[75%]">\n        <p className="text-sm text-red-800">{error}</p>\n        <button\n          onClick={onRetry}\n          className="mt-2 text-sm text-red-600 hover:underline"\n        >\n          ↻ Try again\n        </button>\n      </div>\n    </div>\n  );\n}',
          },
          {
            type: 'text',
            content: 'The key UX principle: errors should feel like a natural part of the conversation, not a system crash. Style them as messages, not modal dialogs.',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            content: 'Never silently swallow errors. A message that disappears into a void with no response is the worst user experience. Even "Something went wrong - click to retry" is infinitely better than silence.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When the AI doesn\'t know what it doesn\'t know',
          },
          {
            type: 'text',
            content: 'The four failure modes above assume the AI knows it failed. A harder class of error is when the AI gives a confident-sounding answer that happens to be wrong. These are the worst errors for conversational UI because users have no visible signal to distrust them, and the same interface used for correct answers is used for the confident-wrong ones.\n\nThree specific sub-patterns are worth naming:',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Competitor blending',
                content: 'When the AI can\'t read your product\'s content, it fills the gap with a rival\'s methodology, presented as if it were yours. No disclosure that content was substituted.',
              },
              {
                label: 'Narrative recycling',
                content: 'The AI surfaces outdated content (old blog posts, stale LinkedIn posts, prior-year pricing) as current. The timestamp is usually available but doesn\'t make it into the response.',
              },
              {
                label: 'Confident falsification',
                content: 'The AI generates plausible-looking but incorrect details (fake API endpoints, fabricated citations, invented features) with the same tone and confidence as accurate ones.',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Pattern: Honest Uncertainty',
            content: 'Claude\'s approach to these failures is the design target: state access limits explicitly ("I can\'t read that page. Paste the content and I\'ll help"), cite sources when available, and prefer a shorter honest answer over a longer fabricated one. In conversational UX: surface uncertainty as a first-class message element, not a disclaimer. A visible "I\'m inferring this from..." line is worth more than 400 confidently wrong words.',
          },
          {
            type: 'text',
            content: 'Related AIUX patterns: The [Error Recovery](/patterns/error-recovery) pattern covers graceful failure strategies in depth - including undo, retry, and fallback mechanisms with examples from ChatGPT, GitHub Copilot, and more. For situations where the AI should hand off to a human, see [Graceful Handoff](/patterns/graceful-handoff) and [Escalation Pathways](/patterns/escalation-pathways).',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Your design is invisible now',
                url: 'https://medium.com/p/c50e3695f01a',
                source: 'Medium',
                description:
                  'How AI agents fill content gaps by blending competitors, why "honest uncertainty" beats confident wrongness, and what designing for dual audiences (humans + agents) actually means.',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-8',
        title: 'Voice Interface Design Patterns',
        duration: 4,
        order: 8,
        module: 'advanced',
        sections: [
          {
            type: 'intro',
            content: 'Voice interfaces break most of the assumptions text chat makes. Responses need to be two or three sentences, not paragraphs; users will interrupt mid-reply; and screen-based feedback shifts to audio cues plus a pulsing-orb affordance. This lesson covers the patterns unique to voice.',
            icon: 'microphone',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Voice-Specific Design Principles',
          },
          {
            type: 'list',
            items: [
              'Keep responses short - 2-3 sentences max. If complex, chunk it: "Here\'s a quick answer. Want me to go deeper?"',
              'Confirm before acting - In voice, the AI hears what it hears. For destructive actions: "I\'ll delete the Monday meeting. Should I go ahead?"',
              'Handle interruptions - Users will cut the AI off mid-sentence. Stop immediately and listen - don\'t finish the response first.',
              'Provide visual feedback - Even voice-first interfaces need visual cues: a pulsing orb while listening, a spinner while processing, text transcription of what was heard.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Voice Interaction Loop',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Wake / Trigger',
                content: 'User activates voice input via button press, wake word, or always-on listening.',
              },
              {
                number: 2,
                title: 'Listening',
                content: 'Show visual feedback (pulsing animation, waveform). Capture audio.',
              },
              {
                number: 3,
                title: 'Transcription',
                content: 'Show the transcribed text so users can verify what was heard.',
              },
              {
                number: 4,
                title: 'Processing',
                content: 'Show "thinking" state. Keep it short - voice users are less patient than text users.',
              },
              {
                number: 5,
                title: 'Response',
                content: 'Speak the response + show visual companion (text, card, image).',
              },
              {
                number: 6,
                title: 'Follow-up',
                content: 'Offer next actions or stay in listening mode for follow-up.',
              },
            ],
          },
          {
            type: 'text',
            content: 'Design each state explicitly. The transition between listening, processing, and responding should feel smooth, not jarring.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When Voice Needs a Visual Companion',
          },
          {
            type: 'text',
            content: 'Some information doesn\'t work in voice-only:',
          },
          {
            type: 'list',
            items: [
              'Lists longer than 3 items ("Here are the 7 restaurants near you..." - no one remembers all 7)',
              'Anything with numbers, URLs, or code',
              'Comparisons ("Option A costs $45/month with 10GB, Option B costs...")',
            ],
          },
          {
            type: 'text',
            content: 'For these, the voice says a summary and the visual shows the detail: "I found 7 restaurants nearby. Here they are on your screen." This is the pattern Siri and Google Assistant use - voice for the headline, screen for the data.',
          },
        ],
      },
      {
        id: 'lesson-9',
        title: 'Accessibility in Conversational UI',
        duration: 3,
        order: 9,
        module: 'polish',
        sections: [
          {
            type: 'intro',
            content: 'Accessibility in chat UI comes down to four things: ARIA live regions so screen readers announce new messages, keyboard paths into every control (including prompt chips), focus management after sending, and WCAG AA contrast on bubble colors. This lesson covers each.',
            icon: 'accessibility',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Screen Reader Support',
          },
          {
            type: 'text',
            content: 'Chat interfaces are dynamic - messages appear, typing indicators pulse, and content streams in. Screen readers need explicit guidance.',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'ARIA Live Regions for New Messages',
          },
          {
            type: 'code-preview',
            language: 'html',
            label: 'ARIA roles and live regions visualized',
            previewId: 'accessibility-annotations',
            code: '<div role="log" aria-live="polite" aria-label="Chat messages">\n  {messages.map(msg => <ChatMessage key={msg.id} ... />)}\n</div>',
          },
          {
            type: 'text',
            content: 'role="log" tells screen readers this is a chronological message list. aria-live="polite" announces new messages without interrupting current reading.',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Label Message Roles Clearly',
          },
          {
            type: 'code',
            language: 'html',
            label: 'Accessible message role labeling',
            code: '<div aria-label={`${message.role === \'user\' ? \'You\' : \'AI Assistant\'} said`}>\n  {message.content}\n</div>',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Announce Status Changes',
          },
          {
            type: 'code',
            language: 'html',
            label: 'Typing indicator announcement',
            code: '<div role="status" aria-live="assertive">\n  {isTyping ? \'AI is typing...\' : \'\'}\n</div>',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Keyboard Navigation',
          },
          {
            type: 'list',
            items: [
              'Input focus: Auto-focus the text input on page load. After sending a message, focus returns to the input.',
              'Message navigation: Let users Tab to messages for copy/action access. Arrow keys to navigate between messages.',
              'Suggested prompts: Make prompt chips keyboard-navigable with arrow keys and Enter to select.',
              'Send on Enter: Standard convention. Shift+Enter for newline. Make this configurable.',
            ],
          },
          {
            type: 'code',
            language: 'tsx',
            label: 'Enter to send, Shift+Enter for newline',
            code: 'const handleKeyDown = (e: React.KeyboardEvent) => {\n  if (e.key === \'Enter\' && !e.shiftKey) {\n    e.preventDefault();\n    handleSend();\n  }\n};',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Visual Accessibility',
          },
          {
            type: 'list',
            items: [
              'Contrast: Message bubbles must meet WCAG AA contrast ratios (4.5:1 for text). White text on light blue fails - use dark text on light backgrounds.',
              'Don\'t rely on color alone: Distinguish user vs AI by position (left/right), avatar, and label - not just color. Color-blind users may not see the difference.',
              'Readable font sizes: Chat text should be at least 14px. Timestamps can be 12px. Never go below 11px for any text.',
              'Motion sensitivity: Respect prefers-reduced-motion for animations (message slide-in, typing dots) and provide static alternatives.',
            ],
          },
        ],
      },
      {
        id: 'lesson-10',
        title: 'Putting It All Together - Architecture Checklist',
        duration: 5,
        order: 10,
        module: 'polish',
        sections: [
          {
            type: 'intro',
            content: 'A production-ready chat UI is eight components, three runtime concerns, and a short list of decisions you make before writing any code. This lesson lays out the component tree, architecture trade-offs, and the checklist that separates shipped prototypes from polished products.',
            icon: 'checklist',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Component Architecture',
          },
          {
            type: 'text',
            content: 'Organize your chat UI into these components:',
          },
          {
            type: 'code',
            language: 'tsx',
            label: 'Recommended component tree',
            code: '<ChatContainer>\n  <ChatHeader />           // Title, avatar, actions\n  <MessageList>            // Scrollable message area\n    <ChatMessage />        // Individual message bubble\n    <TypingIndicator />    // Three dots or streaming cursor\n  </MessageList>\n  <SuggestedPrompts />     // Contextual prompt chips\n  <ChatInput />            // Text field + send button\n</ChatContainer>',
          },
          {
            type: 'text',
            content: 'Keep state in ChatContainer. Messages, loading state, and suggestions flow down as props. User actions (send, retry, select prompt) flow up as callbacks.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Production Checklist',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Core Functionality',
          },
          {
            type: 'list',
            items: [
              'Message sending and receiving',
              'Streaming/typing indicator',
              'Auto-scroll (respecting user scroll position)',
              'Suggested prompts (empty state + contextual)',
              'Error handling with retry',
              'Conversation history (if multi-session)',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Polish',
          },
          {
            type: 'list',
            items: [
              'Keyboard shortcuts (Enter to send, Shift+Enter for newline)',
              'Message copy button',
              'Regenerate response button',
              'Mobile responsive layout',
              'Dark mode support',
              'Loading skeleton on initial load',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Accessibility',
          },
          {
            type: 'list',
            items: [
              'ARIA live regions for new messages',
              'Screen reader labels for message roles',
              'Keyboard navigation for all interactive elements',
              'WCAG AA contrast on message bubbles',
              'Reduced motion support',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Performance',
          },
          {
            type: 'list',
            items: [
              'Virtualized message list for long conversations (react-window)',
              'Debounced input for "user is typing" indicators',
              'Lazy load conversation history',
              'Optimistic UI for sent messages',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What to Build Next',
          },
          {
            type: 'text',
            content: 'Once your core chat UI is solid, these AIUX design patterns will take it to the next level. Each one is a documented pattern with real-world examples, code demos, and implementation guidelines:\n\n[Multimodal Interaction](/patterns/multimodal-interaction) - Let users drag images, PDFs, or code files into the chat. Design for voice + text + visual input simultaneously.\n\n[Graceful Handoff](/patterns/graceful-handoff) - When the AI can\'t help, transfer to a human agent with full conversation context preserved. Critical for customer support.\n\n[Progressive Disclosure](/patterns/progressive-disclosure) - Start with a simple chat, then reveal advanced features (system prompts, temperature controls, model selection) as users become power users.\n\n[Context Switching](/patterns/context-switching) - Help users manage multiple conversations and switch between them without losing context.\n\n[Confidence Visualization](/patterns/confidence-visualization) - Show users how confident the AI is in its response. Especially important for high-stakes domains like healthcare or finance.\n\n[Feedback Loops](/patterns/feedback-loops) - Add thumbs up/down, regenerate, and edit mechanisms that help users correct the AI and improve responses over time.\n\nWant to see how your conversational UI stacks up? Use the free [AI UX Audit Tool](/audit) to score your interface against all ' + PATTERN_COUNT + ' patterns.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Pre-launch questions',
          },
          {
            type: 'text',
            content: 'Before you ship, walk through these two checklists. The first covers boundary design (what the AI can and can\'t do). The second covers disclosure design (what the user knows about the AI). Most AI products that fail post-launch fail one of these, not the core capability.',
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Boundary design',
          },
          {
            type: 'list',
            items: [
              'Where on the permission spectrum does this sit: human decides, shared decision, or AI decides? Map it in the actual interface, not the spec doc.',
              'Is the boundary designed or patched? If the "Cancel" button was added after a review raised concerns, it\'s patched.',
              'Who else does this affect? If the AI acts on behalf of one user but touches another user\'s data, consent design extends beyond the invoking user.',
              'What happens at 15x? If the AI gets faster or runs more often, does the human review step still work, or does it become rubber-stamping?',
            ],
          },
          {
            type: 'heading',
            level: 'h4',
            content: 'Disclosure design',
          },
          {
            type: 'list',
            items: [
              'Does the user know the AI is present? Not in the terms of service, at the moment of use, every time.',
              'Does the user know what context the AI accesses? What data is being read, why, and for how long?',
              'Does the user know what the AI is authorized to do? What actions can it take, on whose behalf, within what boundaries?',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'Ship the simplest version first: message bubbles, input, send, streaming response, and 4 suggested prompts. Every feature after that should be validated by watching real users interact with your chat UI.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Who is designing the boundary for AI?',
                url: 'https://medium.com/p/3a51b18b5fc7',
                source: 'Medium',
                description:
                  'The permission spectrum in detail, the three conditions for safe autonomy (scope / stakes / reversibility), and why designed boundaries outperform patched ones.',
              },
              {
                title: 'AI learned to shut up. It forgot to say what it was doing.',
                url: 'https://medium.com/p/91df21ad2742',
                source: 'Medium',
                description:
                  'The Disclosure Layer Framework (Before / During / Controls / After) with the Notion Meeting Notes worked example that the disclosure checklist above is derived from.',
              },
            ],
          },
        ],
      },
      {
        id: 'lesson-11',
        title: 'Agentic Conversational UI - When AI Takes Actions',
        duration: 8,
        order: 11,
        module: 'polish',
        sections: [
          {
            type: 'intro',
            content: 'An agentic chat doesn\'t just answer: it sends emails, runs code, or modifies files on the user\'s behalf. That changes the interface fundamentally: irreversibility, trust calibration, and consent all become design problems. This lesson covers the patterns that make agentic AI safe to use.',
            icon: 'robot',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Makes Agentic UI Different',
          },
          {
            type: 'text',
            content: 'A regular chatbot generates text. An agentic AI generates text AND takes actions - sending emails, running code, making API calls, modifying documents. This creates new UX challenges:',
          },
          {
            type: 'list',
            items: [
              'Irreversibility - A wrong text response can be regenerated. A wrong email sent to your boss can\'t be unsent.',
              'Trust calibration - Users need to know when to trust the AI\'s judgment and when to verify.',
              'Transparency - Users need to see what the AI is doing, not just what it says.',
              'Control spectrum - Some users want full autonomy, others want approval on every action.',
            ],
          },
          {
            type: 'text',
            content: 'These aren\'t abstract concerns - they\'re the design challenges facing every AI coding assistant (Cursor, GitHub Copilot), AI email tool (Superhuman, Spark), and AI agent platform (ChatGPT with plugins, Claude with tools).',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Destination AI vs Ambient AI',
          },
          {
            type: 'text',
            content: 'The first design decision is not what the agent does. It\'s where it lives. A destination AI is a place users go to get help. An ambient AI is present where the work is already happening, and surfaces only when it\'s useful. Most agentic products work better ambient than destination, because the context-switching tax of "go to AI → get help → come back" eats into the productivity gain the agent was supposed to provide.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Destination AI',
                content: 'A dedicated surface the user visits ("open ChatGPT", "go to the chat tab"). Good for exploratory tasks, brainstorming, and long sessions. Costly for repetitive actions embedded in daily workflows.',
              },
              {
                label: 'Ambient AI',
                content: 'The agent lives inside the tools the user is already in: Google Personal Intelligence across Gmail/Photos, Figma\'s Make embeds inline with designs, Vercel\'s apply-fix button inside the editor. Lower interaction cost, but demands stronger disclosure because users haven\'t "summoned" the AI.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Permission Spectrum',
          },
          {
            type: 'text',
            content: 'Every agentic feature sits somewhere on a spectrum from "human decides" to "AI decides." Your job as a designer is to know where on the spectrum the feature lives, and whether the interface reflects that honestly. The most common failure is shipping something on the right end of the spectrum with an interface that implies the middle.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Human decides',
                content: 'The user makes the call; the AI proposes or ranks. Perplexity Model Council (3 responses, user picks), Google Photos "Ask" suggestions, Gemini Deep Think research summaries. Safest default, lowest velocity.',
              },
              {
                label: 'Shared decision',
                content: 'The AI drafts, the user reviews before execution. Uber Eats cart assistant, Vercel feature flags, Figma Claude-produced code that designers keep or reject. This is the middle of the spectrum, and in practice, the middle is nearly empty. Most products skip straight from "AI suggests" to "AI acts."',
              },
              {
                label: 'AI decides',
                content: 'The agent acts inside a defined scope without per-action approval. Cursor autonomous coding agents, GitHub Agentic Workflows, Codex-Spark 15x code generation. Needs strong boundaries, strong disclosure, and genuine reversibility to be safe.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Three conditions for safe autonomy',
          },
          {
            type: 'text',
            content: 'When you move a feature toward the right end of the spectrum, the three conditions below are what make autonomy safe rather than reckless. If any one of them breaks, pull the feature back toward "shared decision" before ship.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Scope',
                content: 'Is the boundary of what the agent can touch explicit and visible to the user? Safe: "this agent can only modify files inside this repository." Unsafe: "this agent can read anything the logged-in user can read."',
              },
              {
                label: 'Stakes',
                content: 'Does the user understand the consequences of a wrong action at this point? Safe: a documentation update the agent can revert. Unsafe: sending an email, spending money, or modifying shared state without a preview.',
              },
              {
                label: 'Reversibility',
                content: 'Can the action be undone, and does the UI surface the undo? Safe: git revert, draft-that-never-sent, one-click rollback. Unsafe: data shared externally, message posted to a channel, payment processed.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Designed boundaries vs patched boundaries',
          },
          {
            type: 'text',
            content: 'The most important design decision on any agentic feature is what the AI shouldn\'t do. If you find yourself adding confirmation dialogs after a review meeting flagged the risk, you\'re patching boundaries rather than designing them, and users can feel the difference.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Designed boundary',
                content: 'Built in from the start. The boundary is the feature. "The repository boundary is the permission: the agent can\'t reach outside it, but inside that boundary it acts without asking." Feels integral, not additive.',
              },
              {
                label: 'Patched boundary',
                content: 'Added after the capability shipped (or after a review surfaced a concern). Confirmation modals, warning banners, off-by-default toggles. Feels like a speed bump, not a feature, and users learn to click through them.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Disclosure Layer Framework',
          },
          {
            type: 'text',
            content: 'When the agent is ambient and partially autonomous, a single "consent event" at the start is not enough. Disclosure has to happen at four moments (before, during, controls, and after), and the design job is to make sure each moment has a real UI surface, not a buried settings toggle.',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Before',
                content: 'What will the AI do? What will it access? Named action + consent confirmation at the point of use, not in the onboarding flow. Notion AI Meeting Notes asks "Record this meeting?" each time, not once at account creation.',
              },
              {
                label: 'During',
                content: 'Persistent visible signal of active operation. Pulsing waveform while listening, real-time transcript, "AI is working" badge on the cursor. The user should never wonder whether the agent is active right now.',
              },
              {
                label: 'Controls',
                content: 'User visibility into, and adjustment of, what the agent can see and do. Consent toggles per data source, per mode, or per session. Cursor context retention visible from the sidebar, not buried under Settings > Advanced.',
              },
              {
                label: 'After',
                content: 'A structured record of what was used, what was produced, and how to undo. Notion\'s post-session panel shows the source transcript, the extracted conclusions, and the follow-up actions the agent took. This is where audit trail and reversibility meet disclosure.',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Anti-pattern: Consent Theater',
            content: 'A terms-of-service checkbox is not consent design. Consent needs to match the actual scope of the action, and it needs to extend to people other than the invoking user when their data or attention is affected. Meta\'s smart-glasses name tag feature was a textbook case: the wearer opted in; the people being identified didn\'t. If your AI\'s actions reach beyond the person in front of it, the disclosure design has to reach there too.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Five Agentic Design Patterns',
          },
          {
            type: 'text',
            content: 'These patterns from the AIUX framework are essential for agentic conversational UIs:',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Intent Preview',
                content: 'Before the AI acts, show what it plans to do and let the user approve. "I\'m going to send this email to Sarah with the Q3 report attached. Should I proceed?" This is the most critical pattern for building trust.',
              },
              {
                number: 2,
                title: 'Plan Summary',
                content: 'For multi-step tasks, show the full plan upfront. Users can approve, modify, or reject the plan before execution begins.',
              },
              {
                number: 3,
                title: 'Agent Status Monitoring',
                content: 'While the AI works on a multi-step task, show real-time progress. Step indicators, current action, time estimates, and the ability to pause or cancel.',
              },
              {
                number: 4,
                title: 'Escalation Pathways',
                content: 'Define when the AI should stop acting autonomously and ask for human input. High-stakes decisions, ambiguous requests, and unfamiliar territory should trigger escalation.',
              },
              {
                number: 5,
                title: 'Trust Calibration',
                content: 'Gradually increase the AI\'s autonomy as users build trust. Start with "ask before every action" and let users unlock "act then notify" for routine tasks.',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Designing the Action Confirmation Flow',
          },
          {
            type: 'text',
            content: 'The most common agentic pattern in conversational UI is the confirmation flow:',
          },
          {
            type: 'code-preview',
            language: 'text',
            label: 'Intent Preview: action confirmation',
            previewId: 'intent-preview-card',
            code: 'User: "Schedule a meeting with Sarah for next Tuesday"\n\nAI: [Intent Preview Card]\n    Create Meeting\n    - With: Sarah Johnson\n    - Date: Tuesday, April 1 at 10:00 AM\n    - Duration: 30 minutes\n    - Location: Google Meet\n    \n    [Confirm]  [Edit]  [Cancel]',
          },
          {
            type: 'text',
            content: 'This is a structured card within the conversation flow - not a modal dialog. The user can confirm with one click, edit details inline, or cancel and rephrase.',
          },
          {
            type: 'code-preview',
            language: 'text',
            label: 'Plan Summary: multi-step execution',
            previewId: 'plan-summary-card',
            code: 'AI: [Plan Summary]\n    I\'ll refactor the auth module in 3 steps:\n    \n    Step 1: Extract token validation into utils/auth.ts\n    Step 2: Update 12 import statements\n    Step 3: Add unit tests for the new module\n    \n    Estimated time: ~2 minutes\n    \n    [Start]  [Modify Plan]  [Cancel]',
          },
          {
            type: 'text',
            content: 'As steps complete, checkboxes fill in and the current step highlights - giving users real-time visibility into agent progress.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The Action Audit Trail',
          },
          {
            type: 'text',
            content: 'Every action the AI takes should be logged and reviewable. The Action Audit Trail pattern shows users exactly what happened:',
          },
          {
            type: 'list',
            items: [
              'What action was taken',
              'When it happened',
              'What data was affected',
              'How to undo it (if possible)',
            ],
          },
          {
            type: 'text',
            content: 'In a conversational UI, this can be a collapsible section under each AI action message: "View details" expands to show the full action log. For products with many automated actions, consider a dedicated activity feed or history panel.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            content: 'The golden rule of agentic conversational UI: the AI should never take an irreversible action without explicit user confirmation. For reversible actions (like drafting text), act first and let users undo. For irreversible actions (like sending an email), always preview and confirm.',
          },
          {
            type: 'text',
            content: 'Test your conversational UI: Use the free [AI UX Audit Tool](/audit) to score your interface against all ' + PATTERN_COUNT + ' AIUX design patterns - including the agentic patterns covered in this lesson. Upload a screenshot and get instant feedback on which patterns are strong, weak, or missing.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Who is designing the boundary for AI?',
                url: 'https://medium.com/p/3a51b18b5fc7',
                source: 'Medium',
                description:
                  'The permission spectrum mapped against 12 real products, the three conditions for safe autonomy, and why patched boundaries keep failing.',
              },
              {
                title: 'AI learned to shut up. It forgot to say what it was doing.',
                url: 'https://medium.com/p/91df21ad2742',
                source: 'Medium',
                description:
                  'The four disclosure moments (Before / During / Controls / After) with Notion Meeting Notes as the worked example and Microsoft Copilot as the failure case study.',
              },
              {
                title: 'AI is finally learning to shut up',
                url: 'https://medium.com/design-bootcamp/ai-is-finally-learning-to-shut-up-62af1d2c01c8',
                source: 'Medium',
                description:
                  'Why ambient AI beats destination AI for most agentic tasks: the context-switching tax and the economics of interaction cost.',
              },
            ],
          },
        ],
      },
      // Lesson 12 (2026-10-28): a short bridge from building the interface to
      // checking its answers, pointing at the AI Evals for Designers course.
      // The course title stays pinned at "(11 Lessons)" for SEO; see
      // TITLE_LESSON_COUNT_PINS in src/app/guides/[slug]/page.tsx.
      {
        id: 'lesson-12',
        title: "Next Step: Check Your Chat's Answers With Evals",
        duration: 3,
        order: 12,
        module: 'polish',
        sections: [
          {
            type: 'intro',
            content: 'The interface is built. The question that matters after launch is whether the answers inside it are any good. This lesson introduces evals, the method teams use to check AI answers against a written standard, and points to a full course on running one.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why a chat interface needs more than a design review',
          },
          {
            type: 'text',
            content: 'Every lesson so far designs the container: the bubbles, the streaming, the errors, the controls. What appears inside it is generated fresh every time. Ask the same question twice and the wording, the order and sometimes the conclusion can change. Ask something nobody planned for and the AI will still answer confidently.\n\nA design review checks a screen once. The answers in a chat need checking again and again, against a standard someone has written down. That repeatable check is an **eval**.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What an eval is',
          },
          {
            type: 'text',
            content: 'An eval has two parts: a written standard for what a good answer is, in plain words, and a repeatable way to check real answers against it. With both in place you can count how often the chat meets the standard, and see whether a change to the prompt or the model made it better or worse.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Collect real conversations',
                content: [
                  'Start with 30 to 50 real or realistic chats, including awkward ones: off-topic requests, frustrated users, questions the product cannot answer.',
                ],
              },
              {
                number: 2,
                title: 'Read each answer and mark it',
                content: [
                  'Pass or fail, plus one line in plain words on the first thing that is wrong. No categories yet.',
                ],
              },
              {
                number: 3,
                title: 'Group the notes and count',
                content: [
                  'Cluster the notes the way you would affinity-map research findings. The biggest group is the first thing to fix, and the first rule to write down.',
                ],
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'The patterns in this course become checks',
            content: 'Several earlier lessons turn into yes or no rules an eval can test on every release: the AI says what it cannot do and offers an alternative (Lesson 7), voice replies stay to two or three sentences (Lesson 8), and the AI asks before any irreversible action (Lesson 11).',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'From a real study',
            content: 'An eval of an AI audit tool found it kept asking for confidence scores on ordinary chat replies, where nothing was being researched and certainty did not change what the user did next. Once that was written down as a rule and the tool was told when confidence actually matters, the wrong flags went from 8 to 0. Not every chat reply needs a confidence indicator; an eval is how you find out which ones do.',
          },
          {
            type: 'further-reading',
            title: 'Keep going',
            links: [
              {
                title: 'AI Evals for Designers',
                url: '/guides/ai-evals-for-designers',
                source: 'aiuxdesign.guide course',
                description:
                  'Five lessons, from what an eval is to handing your standard to an AI reviewer and checking the fix worked, built on one real study.',
              },
              {
                title: 'Evals FAQ by Hamel Husain and Shreya Shankar',
                url: 'https://hamel.dev/blog/posts/evals-faq/',
                source: 'hamel.dev',
                description:
                  'The method the course follows, answered question by question.',
              },
            ],
          },
        ],
      },
    ],
    content: `
      <div class="prose max-w-none">
        <section class="mb-8">
          <h2 class="text-2xl font-bold mb-4" style="color: var(--text-primary)">Build a Conversational UI - From Chat Bubbles to Production</h2>
          <p class="text-text-secondary mb-4">
            This guide teaches you how to design and build conversational interfaces step by step - the same patterns used by ChatGPT, Claude, Slack AI, and Siri. Whether you're building a customer support chatbot, an AI coding assistant, or a voice-enabled product, you'll learn the design decisions and implementation techniques that make conversational UIs feel natural.
          </p>
          <p class="text-text-secondary mb-4">
            Across 11 lessons, you'll cover: the conversational UI spectrum (scripted vs AI-powered vs hybrid), chat interface anatomy, message bubbles in React, typing indicators and streaming responses, suggested prompts, conversation context management, error handling, voice interface patterns, accessibility, agentic AI patterns (intent preview, plan summary, agent monitoring), and a production-ready architecture checklist.
          </p>
        </section>

        <section class="mb-8">
          <h3 class="text-xl font-bold mb-3" style="color: var(--text-primary)">Who Is This Guide For?</h3>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Product designers</strong> building chat or voice interfaces for AI products</p>
          </div>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Frontend developers</strong> implementing conversational UIs in React, Vue, or similar frameworks</p>
          </div>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Product managers</strong> specifying requirements for AI chat features</p>
          </div>
        </section>

        <section class="mb-8">
          <h3 class="text-xl font-bold mb-3" style="color: var(--text-primary)">How to Use This Guide</h3>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Designing a chat UI?</strong> Start with Lessons 1-2 (foundations) then jump to Lesson 5 (suggested prompts) and 7 (error handling).</p>
          </div>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Building in React?</strong> Start at Lesson 3 and follow through sequentially to Lesson 10.</p>
          </div>
          <div class="bg-background-secondary p-4 rounded-lg border border-border-primary mb-3">
            <p class="text-text-secondary">• <strong class="text-text-primary">Adding voice?</strong> Read Lesson 1 for context, then skip to Lesson 8 (voice patterns).</p>
          </div>
          <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-l-4 border-green-600 mt-6">
            <h3 class="font-bold mb-2" style="color: var(--text-primary)">Ready to Build?</h3>
            <p class="text-text-secondary">Start with Module 1 below to understand the conversational UI landscape, then dive into building.</p>
          </div>
        </section>
      </div>
    `,
  },
  {
    id: 'claude-design-course',
    slug: 'claude-design-learning-path',
    title: 'Claude Design Course',
    description:
      "Anthropic's AI design collaborator for prototypes, decks, and interactive work. Learn the four-part prompt framework, iterate via chat, inline comments and Tweaks, set up an organization-wide design system, and hand off to Claude Code.",
    excerpt:
      "A practical 12-lesson path through Claude Design, from your first prompt to design system integration, team rollout, and production handoff. Sourced from Anthropic's official docs and hands-on accounts from designers who've spent real time in the tool.",
    tool: 'Claude Design',
    useCase: 'Learning Path',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 30,
    author: 'Design Team',
    publishedDate: '2026-04-21',
    lastUpdatedDate: '2026-10-05',
    status: 'ready',
    thumbnail: '/images/guides/claude-design-learning-path/thumbnail.svg',
    tags: ['claude-design', 'anthropic', 'learning-path', 'ai-design-tool', 'prototyping', 'design-systems', 'model-selection'],
    lessons: [
      {
        id: 'lesson-1',
        title: 'What Claude Design Is (and Isn\'t)',
        duration: 2,
        order: 1,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: "Claude Design is Anthropic's AI collaborator for visual work, prototypes, slides, decks, one-pagers, mockups. You describe what you need; Claude builds a first version in its canvas, and you refine it together through chat, inline comments, or direct edits. You choose which Claude model powers your work from the Model selector in the prompt bar, and it's currently in Beta.\n\nSince September 2026 Claude Design lives in two places at once, and knowing which is which saves a wasted session. The standalone app at claude.ai/design is your library: every project you have made, your design systems, and a dozen starting templates. New Design work is created as an artifact inside a Claude conversation, alongside Docs and Slides. The library holds what you own; the artifact is where you build.",
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: "What it's good at",
          },
          {
            type: 'list',
            items: [
              'Turning a rough idea into a clickable HTML prototype without writing code',
              'Producing on-brand pitch decks from a bulleted outline, though Claude Slides is now the more direct route (see Lesson 11)',
              'Exploring three layout directions before you commit to one',
              'Converting a written spec into a shareable mockup',
              'Extracting your existing design system from code or Figma so every new project matches',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: "What it isn't",
          },
          {
            type: 'list',
            items: [
              "A replacement for Figma's multi-file collaboration or advanced vector editing",
              "A general-purpose AI chatbot, it's scoped to visual and design work",
              'A finished-design generator, outputs are first drafts meant for refinement',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Who can use it today',
          },
          {
            type: 'table',
            rows: [
              { label: 'Claude Pro', content: 'Included. Since the mid-2026 update, Claude Design draws from your shared Claude usage limits, the same pool as chat, Claude Code, and Cowork, rather than a separate, smaller allowance.' },
              { label: 'Claude Max', content: 'Included, with higher shared limits.' },
              { label: 'Claude Team', content: 'Included, designers can set up an organization-wide design system that every project inherits.' },
              { label: 'Claude Enterprise', content: 'Off by default. An admin turns on two separate switches: Organization settings > Artifacts (Design inside conversations and the Artifacts tab) and Organization settings > Claude Design (the standalone app at claude.ai/design). Turning on one does not turn on the other. Lesson 9 has the details.' },
              { label: 'Claude Free', content: 'Not included. Artifacts work on every plan, but the Design, Slides, and Docs templates need a paid plan.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where you can start a design',
          },
          {
            type: 'list',
            items: [
              'The standalone app at claude.ai/design',
              'Inside any conversation: choose Output > Design in the message box',
              'The Artifacts tab, or Design in the Claude sidebar menu',
              'The Claude iOS and Android apps, to view designs (editing is desktop only)',
              'Claude Code, with /design, to bring a design into a codebase or turn existing code into a live prototype',
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Still in beta',
            content: 'Features, limits, and availability can change. Anthropic lists these known gaps: comments sometimes don\'t show on the canvas (they are still in the comments view), lag with very large codebases, an occasional "chat upstream error", basic multi-person editing, view-only on mobile, and no version history yet (Lesson 4 shows a workaround).',
            icon: 'info',
          },
          {
            type: 'further-reading',
            title: 'Primary sources',
            links: [
              { title: 'Introducing Claude Design by Anthropic Labs', url: 'https://www.anthropic.com/news/claude-design-anthropic-labs', source: 'Anthropic' },
              { title: 'Get started with Claude Design', url: 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design', source: 'Claude Help Center' },
              { title: 'Claude Design is here — everything you need to know', url: 'https://departmentofproduct.substack.com/p/claude-design-is-here-everything', source: 'Department of Product' },
            ],
          },
          {
            type: 'completion',
            title: 'You know what Claude Design is for',
            items: [
              'Understood the scope, design-focused, not a general AI chat',
              'Checked which plan tier gives you access',
              'Noted the beta caveats',
            ],
            message: 'Next up: writing your first prompt so the first output is actually useful.',
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'Your First Prompt: The Four-Part Framework',
        duration: 3,
        order: 2,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'A good Claude Design prompt tells the model four things: the goal (what you\'re making), the layout (how it should be arranged), the content (what info goes in), and the audience (who will see it). Skip any one of these and the first draft wanders.',
            icon: 'tip',
          },
          {
            type: 'text',
            content: "Here's Lineup, the kanban board used throughout this guide, built from the four-part prompt below inside a normal Claude chat: Output set to Design, no design system. Claude asks you to confirm creating the artifact, opens the canvas beside the chat, and builds the whole board in one pass.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-2/lineup-in-chat.mp4',
            alt: 'A Claude chat with Output set to Claude Design and No design system. The four-part Lineup prompt is pasted and sent; Claude says it is starting the Lineup board as a Design artifact and asks to confirm Create artifact; the canvas opens on the right while Claude works, and the finished four-column kanban board with sample cards appears, with a summary in the chat.',
            label: 'One detailed prompt, one pass: the Lineup board built inside a chat.',
          },
          {
            type: 'text',
            content: "Because this prompt covers all four parts, Claude had nothing to ask. When a prompt leaves gaps, Claude asks a short round of clarifying questions before it builds, like this:",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-2/clarifying-questions.webp',
            alt: "Claude Design mid-first-prompt (captured July 2026): a 'Claude has some questions' panel in the left chat, and the canvas showing a generated set of multiple-choice clarifying questions (design type, submission method, output format) before it commits to a full design.",
            label: "A vaguer prompt on a different project: Claude asks before it designs. Answer, and it builds.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The four parts',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Goal, what are you making and why',
                content: [
                  "State the artifact and its purpose in one sentence.",
                  "Examples: 'a product landing page for a Series A launch', 'a 6-slide pitch deck for a design-ops proposal', 'a prototype of a settings page with a dark-mode toggle'.",
                ],
                icon: 'check',
              },
              {
                number: 2,
                title: 'Layout, how should it be arranged',
                content: [
                  'Describe structure in plain language, you handle the skeleton, Claude handles the polish.',
                  "Example: 'Hero on top, three feature cards in a row, a testimonial block, FAQ at the bottom.'",
                ],
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'Content, what actually goes in',
                content: [
                  "Paste the real copy, bullet points, or key numbers. Don't write lorem-ipsum-style filler. Claude will produce something generic.",
                  'Real words in = real-looking output out.',
                ],
                icon: 'code',
              },
              {
                number: 4,
                title: 'Audience, who sees this',
                content: [
                  "Naming the audience changes the design. 'Enterprise CISOs' produces a very different page than 'indie developers on Reddit'.",
                  'One sentence is enough, just enough for Claude to calibrate tone.',
                ],
                icon: 'user',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Prompt example',
          },
          {
            type: 'code',
            language: 'text',
            label: 'A working four-part prompt',
            code: `Goal: A web-based kanban board called Lineup, a lightweight
Trello alternative for small product teams (5-15 people).

Layout:
- Top navbar: "Lineup" wordmark on the left, current project name in
  the center ("Q2 Product Launch"), user avatar + notifications bell
  on the right.
- Main area: 4-column kanban board. Backlog, To Do, In Progress, Done.
- Each column header: column name, card count pill, "+ Add card" button.
- Cards: title, 1-line description, 0-2 colored labels, up to 3 stacked
  assignee avatars, and a small icon row for comments/attachments.

Content:
- ~12 sample cards distributed across the columns, realistic SaaS
  product work:
  Backlog: "Research competitor pricing pages", "Interview 5 lapsed
  users", "Audit onboarding email sequence"
  To Do: "Finalize Q2 launch copy", "Design dark mode toggle",
  "Spec A/B test for pricing hero"
  In Progress: "Ship mobile signup flow", "Rebuild settings page",
  "Migrate analytics to PostHog"
  Done: "Kill off legacy admin panel", "Update terms of service",
  "Post-mortem on Feb incident"
- Labels visible on some cards: "design", "bug", "copy", "infra" ,
  distinct soft colors.

Audience: Product designers, PMs, and engineering leads at early-stage
SaaS startups. They find Asana too heavy and Trello too simple. They
want speed and keyboard-shortcut focus, not enterprise controls.`,
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'First pass is a draft, not a deliverable',
            content: "Expect 3-5 rounds of iteration before a prototype is ready to share. Designers who try to one-shot a finished output end up fighting the model; designers who accept the first pass is rough get to polish faster.",
            icon: 'tip',
          },
          {
            type: 'completion',
            title: 'Your first prompt shipped',
            items: [
              'Wrote a goal + layout + content + audience prompt',
              'Submitted it and saw the canvas render',
              'Saw the first draft ready for iteration',
            ],
            message: 'Next: how to add references so Claude starts closer to what you actually want.',
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Importing Assets: Screenshots, Docs, and Codebases',
        duration: 3,
        order: 3,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'The fastest way to get Claude Design producing on-brand work is to show it what you already have. Import reference material at prompt time and every output is visually grounded in your product, not in generic AI aesthetic defaults.',
            icon: 'download',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What you can import',
          },
          {
            type: 'text',
            content: 'Everything comes in through the + button under the prompt: attach a file or folder, connect code, upload a .fig file, or pick a design system, skills, or connectors.',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-3/attach-docx.mp4',
            alt: 'Inside a Claude Design project, + > Attach file opens the file picker; a Word document is chosen and appears as a DOCX chip in the prompt bar, ready to send with the next message.',
            label: '+ > Attach file: a Word document lands in the prompt as a DOCX chip.',
          },
          {
            type: 'table',
            rows: [
              { label: 'Screenshots & images', content: 'PNG, JPG, GIF, WebP. Your current product, competitor products, inspiration references.' },
              { label: 'Documents', content: 'Word (DOCX), PDF, PowerPoint (PPTX) and Excel (XLSX). Great for turning a written spec or an old deck into an updated visual.' },
              { label: 'Code repositories', content: 'Connect GitHub, or choose Link local code to point at a folder on your computer. Claude reads your component architecture and CSS to inform the output.' },
              { label: 'Figma designs', content: 'Upload a .fig file. It is read in your browser and never uploaded. Claude extracts colors, typography, spacing, and reusable components.' },
              { label: 'Other projects', content: 'Reference another project to reuse its look or content in the new one.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When to use which',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'New project from scratch',
                content: 'Start with 1-2 reference screenshots of products you admire + a color palette. Claude picks up tone without copying.',
                icon: 'check',
              },
              {
                number: 2,
                title: 'Iterating on an existing product',
                content: "Upload current product screenshots first. Claude matches your existing style by default, so new work looks like the same product.",
                icon: 'check',
              },
              {
                number: 3,
                title: 'Building on your codebase',
                content: "Link the repo. Claude generates designs that use your actual components, much closer to what you'd hand to a developer.",
                icon: 'code',
              },
              {
                number: 4,
                title: 'Redesigning from a spec',
                content: 'Upload the PRD as DOCX or PDF. Claude reads the requirements and produces designs that honor the constraints.',
                icon: 'check',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: "Don't over-stuff the first prompt",
            content: '2-3 focused references beat 15 loosely related ones. One source gets you started; multiple give Claude more to work with, but there is a point of diminishing returns.',
            icon: 'warning',
          },
          {
            type: 'further-reading',
            title: 'Designers showing real imports',
            links: [
              { title: 'How to Actually Use Claude Design', url: 'https://aifordevelopers.substack.com/p/how-to-actually-use-claude-design', source: 'AI For Developers (Substack)', description: 'Practical walkthrough of what to attach before your first prompt.' },
              { title: 'Getting Started with Claude Design', url: 'https://muz.li/blog/getting-started-with-claude-design-a-collaborator-for-your-design-workflow/', source: 'Muz.li', description: "Muzli's take, aimed at designers who live in Figma." },
            ],
          },
          {
            type: 'completion',
            title: 'You can import context',
            items: [
              'Know the supported file types',
              'Know which source to use when',
              'Know to screenshot your live product when you want it to feel real',
            ],
            message: "Module 2 is about iteration, turning the first draft into something shippable.",
          },
        ],
      },
      {
        id: 'lesson-4',
        title: 'Iterating via Conversation',
        duration: 2,
        order: 4,
        module: 'iteration',
        sections: [
          {
            type: 'intro',
            content: "Chat is the primary way to steer Claude Design. You're not prompting once and done, you're having a design review, in writing, with an AI that can make changes in seconds. The patterns that work in a real design critique work here too.",
            icon: 'info',
          },
          {
            type: 'text',
            content: "Here's an iteration pass on Lineup, the kanban board from Lesson 2. One message, \"add a left sidebar with project navigation\", and Claude reads the existing canvas, builds the sidebar, and drops it in without disturbing the column layout. It then tells you what it added and which choices it made for you.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-4/chat-sidebar.mp4',
            alt: 'In the Lineup chat, "add a left sidebar with project navigation" is sent. Claude works through designing and styling the sidebar, then the board updates: a left sidebar lists projects (Q2 Product Launch highlighted, Mobile App v2, Pricing Experiments, Customer Research, Design System), This project links (Board, List, Timeline, Archive) and a members footer, while the four columns stay as they were. Claude summarises what it added in the chat.',
            label: 'Iterating via chat. One message, one sidebar, existing layout untouched.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What chat is best for',
          },
          {
            type: 'list',
            items: [
              "Broad changes: 'Make the color scheme warmer' or 'Swap the hero and pricing sections'",
              "Structural moves: 'Add a testimonial block between features and footer'",
              "Alternative directions: 'Show me three layouts for the hero, centered, split, and full-bleed'",
              "Content-level edits: 'Rewrite the headline to emphasize speed instead of accuracy'",
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What chat is slower for',
          },
          {
            type: 'list',
            items: [
              'Changing one specific element (use inline comments, next lesson)',
              'Micro-adjustments to spacing or color values (direct canvas edits)',
              'Producing variations (use Tweaks, Lesson 6)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'How to structure iteration messages',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: "State what's working",
                content: "Tell Claude what to keep. 'The hero layout is right; keep the three-column feature grid.' This prevents Claude from re-doing things you liked.",
                icon: 'check',
              },
              {
                number: 2,
                title: "State what's not working",
                content: "Be specific. 'The pricing cards feel cramped, too much text per card.' Much better than 'pricing looks bad.'",
                icon: 'warning',
              },
              {
                number: 3,
                title: 'State what to change it to',
                content: "Give direction, not just a problem. 'Reduce pricing cards to three bullet points each and use a lighter-weight body font.'",
                icon: 'tip',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'You pick the model that powers it',
            content: "Claude Design puts a Model selector right in the prompt bar. You choose which Claude model does the work, such as Sonnet 5.5 or the more capable Opus 5.5 at the time of writing, and you can set an Effort level too. Sonnet is the sweet spot for most design work; reach for Opus on complex, detail-heavy builds. Whichever you pick reasons about your current canvas while processing your message, so references like 'the second feature card' work without extra context.",
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Save a direction before you try another',
            content: "Claude Design has no version history yet, so a big change can't be undone. Before you ask for something very different, say \"Save what we have and try a completely different approach.\" Claude keeps the current version and starts the new one alongside it.",
            icon: 'tip',
          },
          {
            type: 'completion',
            title: 'You can iterate via chat',
            items: [
              'Know what to ask chat vs. other tools',
              'Can frame changes with keep-fix-direction',
              'Know that references like "the second card" work, because Claude reads your canvas',
            ],
            message: 'Next: targeting specific canvas elements with inline comments.',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'Inline Comments and Direct Edits',
        duration: 2,
        order: 5,
        module: 'iteration',
        sections: [
          {
            type: 'intro',
            content: 'When you need to change one specific element, this button, that heading, this spacing, chat is the wrong tool. Inline comments let you click anywhere on the canvas and describe a targeted change. Claude changes only what you pointed at.',
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'How to leave an inline comment',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Turn on Comment and click the element',
                content: 'Click the comment icon at the top of the canvas, then click the component you want to change: a button, a card, a headline. The popover names what you clicked.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Describe the change',
                content: "Type the specific request. 'Make this button bigger and change the label to Start for free.'",
                icon: 'code',
              },
              {
                number: 3,
                title: 'Send to Claude',
                content: "Keep Send to Claude ticked and send. The comment appears in the chat as \"Comment on ... sent to Claude\" with a View thread link, and Claude makes the targeted change without touching the rest of the canvas.",
                icon: 'check',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-5/comment-card.mp4',
            alt: 'On the Lineup board in a chat, a comment "rename this card to launch hero" is left on a card and sent to Claude. Claude replies that the comment is pinned to the card template all 12 cards share, so it asks which card. After a second comment it renames "Finalize Q2 launch copy" to "Launch hero" and resolves the thread.',
            label: 'A comment on one card of twelve: Claude asks which card, then makes the change.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'On repeated items, name the one you mean',
            content: "Cards, rows and list items are often drawn from one shared template. A comment on one of them can land on the template itself (the popover shows something like Board > text {{card.title}}), so Claude can't tell which copy you mean and will ask, or guess. Say it in the comment: \"Rename the Finalize Q2 launch copy card to Launch hero.\"",
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What inline comments are best for',
          },
          {
            type: 'list',
            items: [
              'Component-level refinements (button styles, card borders)',
              'Spacing adjustments (gap between items, padding inside a section)',
              'Element type changes (swap a dropdown for a radio group)',
              'Specific copy edits (headline wording, CTA label)',
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Known quirk',
            content: "Anthropic has documented that comments sometimes don't show on the canvas. They aren't lost: open the comments view to find them. If a comment's change didn't land, paste the same request into chat as a follow-up and Claude executes it there. Same result, different path.",
            icon: 'warning',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Direct canvas edits',
          },
          {
            type: 'text',
            content: "You can also edit text directly on the canvas, click a heading, change the words, press Enter. This is faster than describing the change in a comment for simple copy edits. Claude picks up the edit and preserves the design around it.",
          },
          {
            type: 'text',
            content: "Layout works the same way. Click Edit in the top toolbar, select an element, then drag it to move it or pull its corner handles to resize it, and use the alignment controls to line things up, all without a prompt. Click Save to keep the change or Discard to drop it. Use this for nudges you can see; describe the change in chat when it's about structure.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-5/canvas-resize.mp4',
            alt: 'Claude Design in Edit mode on an accessibility checklist page. The checklist panel is selected with blue corner handles and resized by dragging its bottom-right corner, then items inside it are selected one by one. The left panel shows the Simple, Pro, Code and Tweaks tabs with the layer tree, drawing tools and a CSS field; Discard and Save sit at the top.',
            label: 'Edit mode: select, drag the corner handle, and Save. No prompt needed.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Want finer control? Open Edit mode',
            content: "Click Edit in the top toolbar to open a precise editing panel: a layer tree of the page's elements plus Simple, Pro, and Code views. Select any element to adjust its styles directly (the Code view even exposes the raw CSS). Save keeps your changes; Discard reverts them. Reach for this when chat and comments aren't exact enough.",
            icon: 'tip',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-5/edit-mode.webp',
            alt: "Claude Design Edit mode. The left panel shows Simple, Pro, Code, and Tweaks tabs with a layer tree (Column, Row, group, Heading, Paragraph) and a live CSS editor for the selected heading; the top toolbar shows Comment, Tweaks, Present, Edit, and Share; the selected 'Audit your AI design' heading has resize handles on the canvas.",
            label: "Edit mode: select any element to tune its styles directly, with Simple, Pro, and Code views. The Code tab exposes the raw CSS.",
          },
          {
            type: 'further-reading',
            title: 'Hands-on perspectives',
            links: [
              { title: 'How To Use Claude Design: The Non-Designer\'s Walkthrough', url: 'https://medium.com/@0xmega/how-to-use-claude-design-the-non-designers-walkthrough-2adc18053a5c', source: 'Medium', description: 'Cursor-style element selection explained: click, edit, watch it update live.' },
              { title: "Claude Design Review: I Spent a Day With It", url: 'https://medium.com/pen-with-paper/claude-design-review-i-spent-a-day-with-it-heres-what-actually-happens-441922202ef2', source: 'Medium (Pen With Paper)', description: 'Honest account of using all four iteration channels in a real project.' },
            ],
          },
          {
            type: 'completion',
            title: 'You can target specific elements',
            items: [
              'Can drop an inline comment on any element',
              'Know which changes belong as comments vs. chat',
              'Can direct-edit text on the canvas, or open Edit mode for precise element control',
            ],
            message: 'Next: Tweaks, a trick that makes design exploration actually fast.',
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Tweaks: Explore Variations Without Chat',
        duration: 2,
        order: 6,
        module: 'iteration',
        sections: [
          {
            type: 'intro',
            content: "Tweaks lives in Edit mode. Click Edit in the top toolbar, then the Tweaks tab in the left panel. Once a design has controls, they sit in a bar above the canvas: pick a different option and the canvas re-renders live. No chat round-trip, no prompts, no waiting.",
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Why this matters',
          },
          {
            type: 'text',
            content: "Most design iteration is exploring the same handful of dimensions: theme, density, color direction, layout balance. Tweaks turns those into one-click toggles instead of one-prompt-per-variant. Twenty iterations in twenty clicks rather than twenty chat messages.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Getting controls onto a design',
          },
          {
            type: 'text',
            content: "Some designs arrive with Tweaks already: Claude sometimes builds a few while generating, such as an accent colour on a dashboard or board. Others start empty, and the Tweaks tab says so: \"This design has no tweakable controls yet.\" Either way, you add what you need.",
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Describe a tweak', content: 'In the Tweaks tab, type what you want to adjust into Describe a tweak, or click Ideas for suggestions. For example: "make the heading more actionable".' },
              { number: 2, title: 'Let Claude build the panel', content: 'Claude studies the design and adds two or three controls that change the feel, not single pixel values. It takes a minute or two.' },
              { number: 3, title: 'Flip between options', content: 'The controls appear as menus in a bar above the canvas. Pick an option and the design updates in place.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-6/tweaks-add.mp4',
            alt: 'In Claude Design Edit mode, the Tweaks tab says the design has no tweakable controls yet. "Make the heading more actionable" is typed into Describe a tweak. Claude adds tweakable controls, and a bar appears above the canvas with headline (Actionable), detail (full) and badges (severity) menus; the checklist headline changes to "Check these 10 things before you ship AI-generated design".',
            label: 'Adding Tweaks: describe what to adjust, and Claude builds the controls. The waiting is sped up.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Ask for feel, not pixels',
            content: "Claude picks the dimensions that matter for the design in front of it: a checklist got headline tone, detail level and badge style; a kanban board might get theme and density. Describe the direction you want to explore, and let Claude decide the controls.",
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Tweaks replaces',
          },
          {
            type: 'list',
            items: [
              'Asking Claude for variants in chat, one message per option',
              'Manually re-prompting for each permutation you want to compare',
              'Screenshotting each state separately for a team review',
              'Losing context across chat turns when exploring a dimension',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'When to use chat instead',
          },
          {
            type: 'list',
            items: [
              'The change is structural, not a dimension (adding a sidebar, swapping sections)',
              "The dimension isn't in Tweaks and you're not sure it's worth adding a control for",
              'You want to compare two wildly different directions, not tune one',
            ],
          },
          {
            type: 'completion',
            title: 'You can explore variations without chat',
            items: [
              'Know where Tweaks lives: Edit, then the Tweaks tab',
              'Can add Tweaks to a design that has none',
              'Know the controls appear in a bar above the canvas',
              'Know when a chat round-trip is still the right call',
            ],
            message: "Module 3 next: teaching Claude your design system so every project matches your brand by default.",
          },
        ],
      },
      {
        id: 'lesson-7',
        title: 'Extracting Your Design System',
        duration: 3,
        order: 7,
        module: 'design-system',
        sections: [
          {
            type: 'intro',
            content: "If your organization has a real design system, tokens, components, typography, brand colors, you can teach Claude Design to respect it. After setup, every new project automatically uses your colors, typography, and components. No more prompts about brand.",
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What Claude extracts',
          },
          {
            type: 'list',
            items: [
              'Color palettes (primary, secondary, accent, semantic)',
              'Typography (font families, sizes, weights, line heights)',
              'Reusable components (buttons, cards, navigation, forms)',
              'Layout patterns (spacing, grids, common page structures)',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'What you can feed it',
          },
          {
            type: 'table',
            rows: [
              { label: 'Code repository', content: 'A React component library, Tailwind config, or design-system codebase. Most accurate source.' },
              { label: 'Figma file', content: 'Your design-system file with components and tokens published. Good alternative when code isn\'t available.' },
              { label: 'Visual references', content: 'Screenshots of your live product, existing flows. Claude infers a system from them.' },
              { label: 'Brand documents', content: 'Brand guidelines PDFs, slide decks showing your visual language.' },
              { label: 'Individual assets', content: 'Logos, color palette files, typography specimens, lowest fidelity but a starting point.' },
              { label: 'Apps you\'ve connected to Claude', content: 'Start a design system from a normal chat and point Claude at connected apps, uploaded files, Figma files, decks, and fonts in one go.' },
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Claude checks its own work against your system',
            content: 'Once a design system is applied, Claude compares what it generates with the system and fixes mismatches before you see the result. You still review, but off-brand colours and stray fonts get caught earlier.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'One source works; more is better',
            content: 'You only need one source to get started, but providing multiple gives Claude more to work with. A codebase + a brand deck + 2-3 product screenshots produces the most accurate extraction.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Start closest to production',
            content: "Anthropic's recommendation: pick the source that's closest to shipped code. Code > Figma > screenshots > brand guidelines. The closer to production, the less Claude has to guess.",
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where to start',
          },
          {
            type: 'text',
            content: "At claude.ai/design, open the Design system picker under the prompt and click +. Claude asks how you want to start: **Create here** (connect Figma or GitHub, or upload slides and assets) or **Create using Claude Code**, marked best fidelity, for systems that already exist as React components. The picker's Multi toggle lets one project use more than one system.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/design-system-start.mp4',
            alt: 'Screen recording in Claude Design: from the Design page to the standalone homepage, opening the Design system picker with its Multi toggle, clicking + to open "Add a design system" with two choices, Create here and Create using Claude Code (best fidelity), then the Set up your design system form, and the dialog explaining how to run /design-sync in Claude Code.',
            label: 'Two ways to start a design system: the set-up form here, or /design-sync from your code.',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/design-system-setup.webp',
            alt: "Claude Design's 'Set up your design system' onboarding screen. Fields include: company name and blurb, link code on GitHub, link code from your computer (drag-folder), upload a .fig file (parsed locally, never uploaded), add fonts / logos / assets, and an 'Any other notes?' free-form field. Back button top-left, Continue to generation top-right.",
            label: "The starting point. One screen collects everything Claude needs. All upload slots are optional, pair whichever sources you have.",
          },
          {
            type: 'text',
            content: "After you hit Continue, Claude takes over. The clip below shows the full flow on the aiuxdesign.guide design system: filling in the form, answering Claude's follow-up questions in chat, watching it register assets, building the UI kit, cleaning up irrelevant artifacts, and landing on the finished system with every checklist item ticked.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/extraction-flow.webp',
            alt: "End-to-end extraction flow in Claude Design. Starts with the Set-up-your-design-system form being filled in, moves through a chat-driven follow-up where Claude asks clarifying questions about category structure, processes source assets, registers them to the system, and finishes on the 'Your design system is ready' screen with UI Kit, Type, Colors, Spacing, Components, and Brand all checked.",
            label: "The clip is condensed. A real run takes several minutes and scales with the size of your sources (a repo with hundreds of components will take longer than a handful of brand assets).",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'From your codebase: /design-sync',
          },
          {
            type: 'text',
            content: 'If your design system already exists as React components in code, you can bring it in from the code itself instead of the set-up screen. The command is **/design-sync**, and you run it in **Claude Code** inside the code project, not in Claude Design. Claude Code turns your components into a design system and uploads it to Claude Design, with a live preview of each one.',
          },
          {
            type: 'table',
            rows: [
              { label: 'Use it when', content: 'Your components live in a React codebase and you want Claude Design to use the real ones, not lookalikes.' },
              { label: 'Skip it when', content: 'Your system lives in Figma, a deck or brand files. Use the set-up screen above instead.' },
              { label: 'You need', content: 'A paid Claude plan, Claude Code, and the code project on your computer. On Enterprise, an owner has to turn it on.' },
            ],
          },
          {
            type: 'steps',
            steps: [
              { number: 1, title: 'Open Claude Code in the project', content: 'In Terminal, go to the folder of the code project and start Claude Code. If a developer owns the repo, this is a good thing to do together.' },
              { number: 2, title: 'Run /design-sync', content: 'Type /design-sync followed by a name, for example /design-sync Studio Demo. If it asks you to authorise Claude Design, run /design-login and sign in.' },
              { number: 3, title: 'Let it prepare the components', content: 'It works in its own copy of the project, so your files are untouched. It gathers the components, writes setup notes and usage guidance, and builds a preview of each one. On a small project this takes minutes; a first sync of a large library can take a few hours.' },
              { number: 4, title: 'Open the link', content: 'When it finishes, it gives you a link to the new design system in Claude Design.' },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/design-sync-terminal.mp4',
            alt: 'Screen recording of Claude Code in Terminal running /design-sync: it writes the component files to Claude Design, reports validation metrics, and announces that Studio Demo is live with a link',
            label: 'The end of a /design-sync run in Claude Code',
          },
          {
            type: 'text',
            content: 'In Claude Design, a synced system says where it came from. Each component gets live previews of its variants and "Usage notes for Claude", which tell the design agent how to use it.',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/design-sync-imported.webp',
            alt: 'A design system in Claude Design called Studio Demo, with components and icons listed on the left, a note that it was imported from code using /design-sync and should be changed by editing the code and re-running it, a Published checkbox, and a Check button for migrating to claude.ai',
            label: 'A design system imported with /design-sync',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-7/design-sync-system.mp4',
            alt: 'Screen recording browsing the synced Studio Demo system in Claude Design: the readme with styling rules, then the Card, FabButton and icon components with live previews of each variant',
            label: 'Each component arrives with live previews and usage notes',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Change it in the code, then sync again',
            content: 'A synced system is a copy taken at the moment you ran the command. When the components change in code, run /design-sync again in the same project. It remembers the design system it created and updates that one instead of making a new one. Make changes in the code, not in Claude Design: the system page says so itself.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Two more steps before your team can use it',
            content: 'A new synced system is not published, so it may not show up in your design-system list or in new projects yet. Tick **Published** on the system page. Then click **Check** next to "Check whether this design system can migrate to claude.ai" to see whether anything blocks it from the newer Design and Slides artifacts (see the note below and Lesson 8).',
            icon: 'warning',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Type the command yourself',
            content: 'Claude Design\'s own instructions are clear: type /design-sync at the Claude Code prompt yourself. Asking Claude to run it for you won\'t work. It also isn\'t available if you use Claude through Bedrock, Vertex or Foundry. When it finishes and you tick Published, the system appears under Design systems for everyone in your organization.',
            icon: 'tip',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'The other direction',
            content: 'To get a coded screen onto the Claude Design canvas, use /design in Claude Code. To send a finished design back to code, use Share > More formats and apps > Claude Code > Send in the standalone app, or ask for a handoff in the chat (Lesson 12).',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Made a system before September 2026?',
            content: "Systems published the old way were tagged Legacy and don't show up in the design-system picker inside Slides or Design artifacts until they are migrated. Lesson 8 shows the one-click migration.",
            icon: 'warning',
          },
          {
            type: 'completion',
            title: 'Claude has your design system',
            items: [
              'Picked a source (code, Figma, or brand assets)',
              'Know when to sync from code with /design-sync in Claude Code',
              'Published it for your organization',
              'Reviewed the extracted palette, type, and components',
            ],
            message: 'Next: publishing the system so new projects inherit it automatically.',
          },
        ],
      },
      {
        id: 'lesson-8',
        title: 'Publishing and Applying Your Design System',
        duration: 2,
        order: 8,
        module: 'design-system',
        sections: [
          {
            type: 'intro',
            content: 'A new design system is not published until you tick one box. Published systems show up in the Design system picker for everyone in your organization, so anyone can pick the right system when they start. No re-uploading brand assets, no repeating brand prompts.',
            icon: 'check',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'How to publish',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open the Design systems tab',
                content: "At claude.ai/design, scroll below the prompt to the tabs Projects, Design systems and Templates, and click Design systems. Every system is listed with when it was updated, its owner, and a Published column.",
                icon: 'cog',
              },
              {
                number: 2,
                title: 'Tick Published',
                content: "Open the system and tick Published on its page; the list then shows a tick in the Published column. To make it the one everybody starts with, open the row's ⋯ menu and choose Set as org default. Set as my default pre-selects it for you alone.",
                icon: 'check',
              },
              {
                number: 3,
                title: 'Check the picker',
                content: "Click the Design system button under the prompt. Your system is now in the list, and the org default carries an Org default tag.",
                icon: 'monitor',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-8/design-systems-list.webp',
            alt: "The Design systems tab at claude.ai/design, listing each system with Updated, All owners, Published and Access columns. The aiuxdesign.guide Design System and the Org default system both show a tick under Published. The ⋯ menu is open on a row: Open in new tab, Copy link, Add to favorites, Duplicate, Rename, Set as my default, Set as org default, Delete Project.",
            label: "The Design systems tab: ticks show what's published, and the ⋯ menu sets the default.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-8/design-system-picker.mp4',
            alt: "Inside a Claude Design project, the + menu under the prompt opens Design system. A picker lists the org-default 'Design System' (tagged Org default), the aiuxdesign.guide Design System and others, with a preview of the selected system's colour tokens. Select multiple adds a second system, Done closes the picker, and the prompt bar reads '2 design systems'.",
            label: "Applying systems inside a project: + > Design system, preview, Select multiple, Done.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Published vs. org default',
          },
          {
            type: 'text',
            content: "Setting a system as the org default is separate from publishing it. Published means 'pickable in the Design system picker'. Org default means 'pre-selected for everyone', and the picker tags it Org default. Set as my default does the same for you alone. You can publish many systems but only one is the default, useful when you have a primary brand plus a couple of sub-brands or white-label variants, and you want the primary one auto-selected.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Updating a published system',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open the system',
                content: "From the design-systems list, click 'Open' on the right side of the row (not the toggle).",
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'Remix via chat',
                content: "Inside the system, use Remix to refine via chat. 'Add a dark-mode variant of the primary palette.' 'Introduce an error state for buttons.' Remix keeps the system published, your edits flow through live.",
                icon: 'code',
              },
              {
                number: 3,
                title: 'Flip back if you break it',
                content: 'If a Remix change makes the system worse, toggle back to Draft to pull it from new-project selection while you fix it, or delete the system and restore from an earlier source.',
                icon: 'warning',
              },
              {
                number: 4,
                title: 'Synced from code? Re-run /design-sync',
                content: 'A system imported with /design-sync is changed in the code, not with Remix. Update the components, then run /design-sync again in Claude Code and it refreshes the same system (Lesson 7).',
                icon: 'code',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Validate before you rely on it',
            content: "Before publishing widely, create a test project with a prompt representative of what your team builds. If the test output doesn't feel on-brand, the system source wasn't rich enough, go back to Lesson 7 and add more sources.",
            icon: 'warning',
          },
          {
            type: 'further-reading',
            title: 'Set-up reference',
            links: [
              { title: 'Set up your design system in Claude Design', url: 'https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design', source: 'Claude Help Center' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Migrating to artifacts (one click, then check)',
          },
          {
            type: 'text',
            content: "When Docs, Slides and Design became artifacts in September 2026, systems published the old way were tagged Legacy, and Legacy systems don't reach the new surfaces: open a Slides or Design artifact and the design-system picker comes up empty. One click brings them across.",
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Open the Design page',
                content: 'Click Design in the Claude sidebar menu, or go to claude.ai/artifacts/design. The banner at the top reads "Claude Design lives here now".',
              },
              {
                number: 2,
                title: 'Click Migrate team design systems',
                content: 'The button sits in that banner. When it finishes, the banner changes to "All of your design systems have migrated". Settings > Design systems is for managing systems, not migrating them.',
              },
              {
                number: 3,
                title: 'Let Claude clean it up',
                content: 'A migrated system can show a "Let Claude clean it up" banner. Run it: Claude tidies what came across so it applies cleanly in the new surfaces.',
              },
              {
                number: 4,
                title: 'Check the picker',
                content: 'Open a new Slides or Design artifact and click Choose design system. Your system should be in the list. If it is not, it is still Legacy.',
              },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-8/design-page-migrated.webp',
            alt: 'The Claude Design page at claude.ai/artifacts/design. A banner reads "Claude Design lives here now. New Slides and Design projects are created as artifacts. All of your design systems have migrated." Below it, Make something new offers Slides, Design, Design in codebase and Design System, followed by recent projects. Design is selected in the sidebar menu.',
            label: 'After migrating: the banner confirms every design system came across.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Legacy is confined, not broken',
            content: "If a system still shows Legacy and you need to work today, open the system from Design systems in settings, choose Open legacy version, and use the New design button on the system page. Everything is intact there: readme, brand, colours, components, spacing, type and UI kit, with Published and Set as org default still available. A legacy system is not damaged. It simply cannot reach the new artifact surfaces until it is migrated.",
            icon: 'tip',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'The standalone app is your library, artifacts is the workshop',
            content: "Both places still work, and knowing the split saves a wasted session. claude.ai/design holds everything you own: projects, design systems and a set of starting templates. You can build in either place; new Slides and Design projects default to artifacts. Migration is what connects the two.",
            icon: 'tip',
          },
          {
            type: 'completion',
            title: 'Your team inherits the system',
            items: [
              'Published the system',
              'Know how to Remix it later',
              'Validated with a test project',
            ],
            message: 'Last design-system lesson: team and enterprise setup for admins.',
          },
        ],
      },
      {
        id: 'lesson-9',
        title: 'Team & Enterprise Setup',
        duration: 3,
        order: 9,
        module: 'design-system',
        sections: [
          {
            type: 'intro',
            content: "If you're on a Team or Enterprise plan, Claude Design supports org-wide rollout with role-based access. This lesson is for admins, the people who decide who gets Claude Design access and who can edit the design system.",
            icon: 'lock',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Enabling Claude Design (Enterprise)',
          },
          {
            type: 'text',
            content: "On Enterprise plans, Claude Design is off by default, and there are two separate switches. Organization settings > Artifacts turns on Design inside conversations and the Artifacts tab. Organization settings > Claude Design turns on the standalone app at claude.ai/design. Turning on one does not turn on the other, so enable both if your team will use both.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Access control',
          },
          {
            type: 'table',
            rows: [
              { label: 'General Claude Design access', content: 'Granted to all users by default once the capability is enabled. Users can create projects, iterate, and export.' },
              { label: 'Design system editing', content: 'Any member with access can create and edit design systems. On Enterprise, the Claude Design Admin permission controls the bigger moves: publishing a system, setting the org default, and deleting. Give it to the 2-4 senior designers who own the system.' },
              { label: 'Department scoping', content: 'Admins can restrict Claude Design to specific departments via RBAC instead of enabling org-wide.' },
              { label: 'Multiple design systems', content: 'Large orgs can maintain separate systems for different brands or sub-teams under one organization.' },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Recommended rollout (4 phases)',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Phase 1. Seed team (2-4 designers)',
                content: 'Create and validate the initial design system. Iterate until test projects feel on-brand.',
                icon: 'user',
              },
              {
                number: 2,
                title: 'Phase 2. Full design team',
                content: 'Build familiarity. Stress-test the system on real project work. Log what\'s missing.',
                icon: 'user',
              },
              {
                number: 3,
                title: 'Phase 3. Product and UX roles',
                content: "Add PMs and UX researchers. They'll start producing their own prototypes for meetings. Keep publishing and the org default with your Claude Design Admins, so experiments don't become the system.",
                icon: 'user',
              },
              {
                number: 4,
                title: 'Phase 4. Broader organization',
                content: "Enable for engineering, marketing, or the whole org depending on comfort level. This is where the productivity gains show up.",
                icon: 'user',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Known enterprise gaps (as of October 2026)',
            content: "Claude Design doesn't yet support data residency, and the standalone app has no audit logs. Organizations using customer-managed keys (CMEK), zero data retention, or a HIPAA-ready setup can't use the new artifacts experience yet. If you have regulated-industry or compliance requirements, check with Anthropic before org-wide rollout.",
            icon: 'warning',
          },
          {
            type: 'further-reading',
            title: 'Admin reference',
            links: [
              { title: 'Claude Design admin guide for Team and Enterprise plans', url: 'https://support.claude.com/en/articles/14604406-claude-design-admin-guide-for-team-and-enterprise-plans', source: 'Claude Help Center' },
              { title: 'Artifacts admin guide for Team and Enterprise plans', url: 'https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans', source: 'Claude Help Center' },
            ],
          },
          {
            type: 'completion',
            title: 'Your org is set up',
            items: [
              'Enabled the capability on Enterprise if needed',
              'Gave Claude Design Admin to the people who own the system',
              'Picked a rollout phase that fits',
            ],
            message: 'Module 4 next: production workflows, prompt to prototype, prompt to deck, handoff to code.',
          },
        ],
      },
      {
        id: 'lesson-10',
        title: 'Prompt to Interactive Prototype',
        duration: 3,
        order: 10,
        module: 'workflows',
        sections: [
          {
            type: 'intro',
            content: "A prototype in Claude Design isn't a mockup with Figma-style hotspots, it's actual HTML that responds to clicks, renders hover states, and flows between pages. This lesson is the end-to-end: from prompt to exportable clickable prototype.",
            icon: 'code',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'The prototype-specific prompt',
          },
          {
            type: 'text',
            content: 'Prototypes have state, flow, and interaction. Your prompt should include the normal four parts (goal, layout, content, audience) plus two extras: flow and interaction.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Goal',
                content: "'A settings page prototype for a SaaS product.'",
                icon: 'check',
              },
              {
                number: 2,
                title: 'Layout',
                content: 'Sidebar nav on the left, content area on the right.',
                icon: 'monitor',
              },
              {
                number: 3,
                title: 'Content',
                content: 'Sections for Profile, Notifications, Billing, Team. Three items per section.',
                icon: 'code',
              },
              {
                number: 4,
                title: 'Audience',
                content: 'SMB customers, not power users.',
                icon: 'user',
              },
              {
                number: 5,
                title: 'Flow',
                content: "Clicking a sidebar item swaps the content area. Billing changes route to a confirmation step before saving.",
                icon: 'tip',
              },
              {
                number: 6,
                title: 'Interaction',
                content: "Hover states on all buttons, toggles animate smoothly, save button shows a loading spinner for 1 second before a success toast.",
                icon: 'tip',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Validating the prototype',
          },
          {
            type: 'list',
            items: [
              'Click through every flow you specified, does each one actually work?',
              'Test with real content, not the default. Paste your actual copy and see if layouts still hold.',
              'Try the prototype on a mobile viewport. Claude usually gets desktop right but mobile needs inline comments.',
              'Share a view-only link with a PM or researcher before export.',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Sharing before export',
          },
          {
            type: 'text',
            content: "New designs start private. Use the Share button to give people view, comment, or edit access, or share a public link when reviewers sit outside your organization. Share view access for approval conversations; avoid exporting until feedback is in. Export last.",
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'User testing unlock',
            content: "Connect Netlify or Vercel once under Share > Export > More formats and apps (see Lesson 12), then send the prototype straight there, no download and re-upload needed. Testers get a real URL that behaves like production. This is the biggest single unlock for anyone doing research without engineering bandwidth.",
            icon: 'tip',
          },
          {
            type: 'further-reading',
            title: 'Real prototypes built in Claude Design',
            links: [
              { title: 'Claude Design: Building a 3D Helix Portfolio (Prompts to Replicate Inside)', url: 'https://ileanamarcut.substack.com/p/claude-design', source: 'Ileana Marcut (Substack)', description: 'Real project walkthrough with the prompts used at each step.' },
              { title: 'Claude Design: Everything You Can Build in 16 Minutes', url: 'https://creatoreconomy.so/p/claude-design-everything-you-can-build', source: 'Creator Economy', description: '5 use cases, 16 minutes each. Great for seeing range.' },
            ],
          },
          {
            type: 'completion',
            title: 'You shipped an interactive prototype',
            items: [
              'Wrote a prompt with flow and interaction',
              'Validated all flows',
              'Shared a link before exporting',
            ],
            message: 'Next: same engine, very different output, pitch decks.',
          },
        ],
      },
      {
        id: 'lesson-11',
        title: 'Prompt to Pitch Deck',
        duration: 2,
        order: 11,
        module: 'workflows',
        sections: [
          {
            type: 'intro',
            content: "There are now two ways to make a deck. Claude Slides, one of the three artifact types, is purpose-built for it: a deck you can present, restyle with a design system, and export to PowerPoint with the text still editable. Claude Design also handles decks, and the standalone app keeps a Slides template. Use Slides when the deck is the deliverable. Use Design when the deck sits inside a wider set of screens you are already working on.\n\nEither way the mental model is the same, goal, layout, content, audience, but the content block does more work. Feed it the full narrative (bullets per slide) and Claude produces an on-brand deck in minutes.",
            icon: 'tip',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Presenting from Claude',
          },
          {
            type: 'text',
            content: "A Slides deck presents straight from the canvas. Click the play button at the top right and choose Present, or Present with speaker notes. The deck goes full screen with a slide counter and arrows at the bottom; press Esc to leave.",
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-11/present-menu.webp',
            alt: 'A Claude Slides deck titled "Getting Started with Claude Slides" open on the canvas, with the slide strip along the bottom. The play button at the top right is open, offering Present and Present with speaker notes.',
            label: 'Present, or Present with speaker notes, from the play button.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Deck-specific prompt structure',
          },
          {
            type: 'code',
            language: 'text',
            label: 'A working deck prompt',
            code: `Goal: A 6-slide pitch deck for our Series A announcement.
Layout: Title slide, problem, solution, traction, team, ask. One section per slide.
Content:
  Slide 1: "AI UX Design, built by designers" + company logo
  Slide 2: Problem. 72% of product designers say AI tools don't fit existing workflows
  Slide 3: Solution, curated pattern library + interactive demos + designer-ready briefs
  Slide 4: Traction. 25K monthly visitors, 1,400 newsletter subscribers, 38 patterns shipped
  Slide 5: Team, founder + advisors
  Slide 6: Ask, $2M seed, 18-month runway, growth and senior eng hires
Audience: Early-stage VCs in the design-tools space.`,
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Iterating on a deck',
          },
          {
            type: 'list',
            items: [
              "'Tighten slide 2, one headline stat, not three'",
              "'Swap slide 4\\'s bar chart for a line graph showing growth over time'",
              "'Add a speaker-notes section to every slide'",
              "'Make the title slide darker, more gravitas, less startup bounce'",
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Export paths',
          },
          {
            type: 'table',
            rows: [
              { label: 'PPTX', content: 'Editable in PowerPoint or Keynote. Best when stakeholders want to tweak wording.' },
              { label: 'PDF', content: 'Locked layout. Best for email attachments and investor data rooms.' },
              { label: 'Canva', content: 'Send to Canva for social-media variants or on-brand versioning with a team.' },
              { label: 'Standalone HTML', content: 'Browser-based deck. Best for animated presentations or screen-share demos.' },
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Dial down the visual weight for exec audiences',
            content: "Claude's deck output tends to over-design. If your audience is investors or execs, ask for 'understated corporate, lots of whitespace, one visual per slide, no icons'. Over-designed decks look like startup pitches; understated decks look like Series C.",
            icon: 'info',
          },
          {
            type: 'completion',
            title: 'You can ship a deck in under an hour',
            items: [
              'Wrote a per-slide content block',
              'Iterated on tone + visual weight',
              'Exported to the right format for the audience',
            ],
            message: 'Last lesson: handoff to Claude Code for implementation.',
          },
        ],
      },
      {
        id: 'lesson-12',
        title: 'Handoff to Claude Code for Implementation',
        duration: 3,
        order: 12,
        module: 'workflows',
        sections: [
          {
            type: 'intro',
            content: "The handoff problem, designer produces a mockup, engineer rebuilds it in code, fidelity drops somewhere, is well-known. Claude Design plus Claude Code is Anthropic's answer: the prototype you built in Claude Design becomes the starting point for real code.",
            icon: 'code',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Three handoff paths',
          },
          {
            type: 'table',
            rows: [
              { label: 'Handoff bundle', content: "In the standalone app, Share > Project HTML downloads a .zip with the generated HTML, CSS, and assets. Drop it into a Claude Code session with a prompt like 'Port this to our Next.js codebase using our existing component library'." },
              { label: 'Direct to Claude Code', content: "In the standalone app at claude.ai/design, open Share, then More formats and apps, and click Send next to Claude Code. The Hand off to Claude Code dialog has two tabs. Local agent: pick the files to build, add instructions if you like, click Copy prompt, and paste it into Claude Code on your computer; it pulls the project in through Claude Design's connection (run /design-login once if asked). Web session: starts the build in Claude Code on the web instead. The in-chat Export menu has no Claude Code send; use the next row there." },
              { label: 'Ask in the chat', content: "Type \"Hand this design off to Claude Code so I can build it\". Claude writes HANDOFF.md, a build spec covering design tokens, layout, components, states, responsive rules, edge cases, accessibility and a build order, plus Main.dc.html, a visual reference with the exact values. Click Download all, put both files in an empty project folder, open Claude Code there, and paste the prompt Claude gives you." },
            ],
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-12/standalone-handoff.mp4',
            alt: 'In the standalone Claude Design app, Share opens a panel with workspace access, Copy link, Publish as artifact, and Export options: PDF, Project HTML, PowerPoint, and More formats and apps. That leads to Your destinations, where Claude Code has a Send button. The Hand off to Claude Code dialog opens with Local agent and Web session tabs; a file is picked, Copy prompt is clicked, and the copied prompt for Claude Code appears, followed by the list of other destinations to connect.',
            label: 'From the standalone app: Share > More formats and apps > Claude Code > Send, then Copy prompt.',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-12/chat-handoff.mp4',
            alt: 'In the Lineup chat, the request "Hand this design off to Claude Code so I can build it" is sent. Claude creates HANDOFF.md, then replies with the files to download, Handoff (Markdown) and Main.dc (HTML), a Download all button, and a prompt to paste into Claude Code. The handoff spec opens beside the chat with sections for how to read the spec, suggested stack, design tokens with colour values, layout and responsive rules.',
            label: 'Asking in the chat: Claude writes the build spec and the prompt for Claude Code.',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'Code is not the only way out',
            content: 'Inside a chat, open Share, then the Export tab: download HTML, PDF, or PNG, or choose More formats and apps to send the design to another tool. Each tool needs a one-time Connect: Canva, Gamma, Miro, Lovable, Replit, Vercel, v0, Base44, Wix, Netlify, HubSpot, HyperFrames by HeyGen, and two Adobe apps. The standalone app\'s Share menu adds Project HTML (.zip or standalone), PowerPoint with editable text and shapes (handy for the pitch-deck workflow in Lesson 11), PNG, video, and Google Slides among its destinations. Pick the format that matches where the work goes next.',
            icon: 'info',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-12/export-menu.mp4',
            alt: 'In a Claude chat, the Lineup Board design is open beside the conversation. Share opens a panel with Share and Export tabs; Export lists HTML (standalone web page), PDF (document for printing and sharing), PNG (image), and More formats and apps, which opens a list of tools to connect: Adobe Experience Manager, Adobe Journey Optimizer, Canva, Gamma, Lovable, Miro, Replit, Vercel, v0, Base44, Wix, Netlify, HubSpot, and HyperFrames by HeyGen.',
            label: 'Share > Export inside a chat: three downloads, then More formats and apps.',
          },
          {
            type: 'text',
            content: 'For a quick file, each artboard on the canvas has its own download button (top right of the artboard). It offers PNG at 1x or 2x, a PDF, an HTML .zip with the page and its images, or every artboard as one PDF.',
          },
          {
            type: 'image',
            src: '/images/guides/claude-design-learning-path/lesson-12/artboard-download.webp',
            alt: "The Lineup kanban board on the Claude Design canvas with the artboard's download menu open: PNG 1x (1440 px wide, full length), PNG 2x (2880 px wide), PDF (one page, or Letter pages if it scrolls), HTML .zip (page plus its images and runtime), All artboards as one PDF, and Selected artboards.",
            label: "The artboard download menu: images, PDF or HTML in one click.",
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Before you hand off',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Freeze the design',
                content: "Make sure you're happy with the prototype. Changes during handoff are expensive.",
                icon: 'check',
              },
              {
                number: 2,
                title: 'Write a handoff prompt',
                content: "A short spec for Claude Code: target framework (Next.js, Vue, etc.), existing component library to reuse, file structure conventions, what's in-scope vs. out-of-scope.",
                icon: 'code',
              },
              {
                number: 3,
                title: 'Review the first PR',
                content: "Claude Code produces a first implementation. Review it the way you'd review any contractor's first PR, tight feedback, specific comments, no wholesale rewrites.",
                icon: 'github',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where this shines',
          },
          {
            type: 'list',
            items: [
              'Small internal tools, admin panels, dashboards, config UIs',
              'Landing pages, marketing sites, docs homepages',
              'Prototypes becoming the real thing, you built it for user testing, now ship it',
              'Component-level additions, one new screen for an existing product',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Where to be careful',
          },
          {
            type: 'list',
            items: [
              "Complex state management. Claude Code's first pass may be naive",
              'Accessibility, always verify keyboard nav, screen-reader labels, and color contrast',
              'Performance, bundle sizes, image optimization, and runtime performance need a human pass',
              'Security, any auth or payment flows generated by AI need a security review',
            ],
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Pair this with our Claude Code guide',
            content: "If you're serious about the Claude Design → Claude Code workflow, pair this with our Claude Code Course for Designers, it covers the code side of the handoff in depth.",
            icon: 'tip',
          },
          {
            type: 'further-reading',
            title: 'Primary sources + community perspectives',
            links: [
              { title: 'Get started with Claude Design', url: 'https://support.claude.com/en/articles/14604416-get-started-with-claude-design', source: 'Claude Help Center' },
              { title: 'Set up your design system in Claude Design', url: 'https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design', source: 'Claude Help Center' },
              { title: 'Claude Design admin guide (Team and Enterprise)', url: 'https://support.claude.com/en/articles/14604406-claude-design-admin-guide-for-team-and-enterprise-plans', source: 'Claude Help Center' },
              { title: 'Introducing Claude Design', url: 'https://www.anthropic.com/news/claude-design-anthropic-labs', source: 'Anthropic' },
              { title: "Claude Design just dropped — how it completes the Designer's AI Stack", url: 'https://nervegna.substack.com/p/claude-design-just-dropped-heres', source: 'nervegna (Substack)', description: "Designer's take on where Claude Design fits alongside Figma, Claude Code, and the existing stack." },
              { title: 'Claude Design Came for the First Three Rounds. Not the Designers.', url: 'https://medium.com/@ant_95138/claude-design-for-designers-what-anthropics-new-ai-tool-means-for-the-craft-f1e5378fcb50', source: 'Medium', description: 'Craft-perspective reaction piece on what Claude Design does and does not replace.' },
              { title: 'Claude Design Complete Guide: Figma to Frontend', url: 'https://medium.com/design-bootcamp/claude-design-complete-guide-figma-to-frontend-d94dcc06320c', source: 'Medium (Design Bootcamp)', description: 'End-to-end workflow walkthrough with a task-manager app example.' },
            ],
          },
          {
            type: 'completion',
            title: 'You completed the Claude Design Guide',
            items: [
              'Learned the four-part prompt framework',
              'Mastered iteration via chat, inline comments, and Tweaks',
              'Set up and published a design system for your org',
              'Shipped prototypes, decks, and handed off to code',
            ],
            message: "You're ready to ship real design work with Claude Design.",
          },
        ],
      },
    ],
    content: `
      <div class="prose prose-lg max-w-none">
        <p class="text-lg text-gray-700 mb-6">
          Claude Design is Anthropic's AI collaborator for visual work, prototypes, slides, decks, one-pagers, mockups.
          You describe what you need; Claude builds a first version, and you refine it together through chat,
          inline comments, direct edits, or Tweaks.
        </p>

        <figure class="my-8">
          <img
            src="/images/guides/claude-design-learning-path/overview-hero.webp"
            alt="The Claude Design home screen titled 'What should we create?': a prompt bar with +, Design system, code and Model (Sonnet 5.5) controls, above twelve templates: Blank, Mobile app design, Slides, Document, Wireframe, Animation, UI mockups, Résumé, 3D object, Research, HTML email, and Color + type pairing"
            width="1400"
            height="840"
            loading="lazy"
            class="w-full h-auto rounded-lg border border-gray-200"
          />
          <figcaption class="text-sm text-gray-500 mt-2 text-center">The Claude Design home screen at claude.ai/design.</figcaption>
        </figure>

        <h2 class="text-3xl font-bold text-gray-900 mt-10 mb-4">What you'll learn</h2>
        <ul class="space-y-3 mb-8">
          <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Module 1. Setup & First Project:</strong> What Claude Design is, the four-part prompt framework, and how to import screenshots, docs, and codebases.</li>
          <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Module 2. Iteration:</strong> Chat, inline comments, direct canvas edits, and Tweaks for fast design exploration.</li>
          <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Module 3. Design Systems:</strong> Extract and publish an org-wide design system so every new project matches your brand.</li>
          <li class="p-4 bg-gray-50 rounded-lg text-gray-700"><strong class="text-gray-900">Module 4. Workflows:</strong> Prompt-to-prototype, prompt-to-deck, and handoff to Claude Code for implementation.</li>
        </ul>

        <h2 class="text-3xl font-bold text-gray-900 mt-10 mb-4">Who this is for</h2>
        <p class="text-gray-700 mb-4">
          Designers, PMs, and founders who want to use Claude Design seriously, not as a novelty. The guide
          assumes you have a Claude Pro, Max, Team, or Enterprise plan and access to Claude Design, which is in Beta.
        </p>

        <div class="p-6 bg-gray-900 text-white rounded-lg mt-8">
          <h3 class="text-xl font-bold mb-2">Ready to start?</h3>
          <p>Begin with Lesson 1, what Claude Design is and what it isn't, then work through the 12 lessons in order.</p>
        </div>
      </div>
    `,
    relatedPatterns: ['Augmented Creation', 'Collaborative AI', 'Contextual Assistance'],
    relatedGuides: ['claude-code-learning-path'],
    // Second course by traffic (Sep 2026), so the next to get the picker.
    startPoints: [
      {
        level: 'Beginner',
        label: 'I\'m new to Claude Design',
        lessonId: 'lesson-1',
      },
      {
        level: 'Intermediate',
        label: 'I\'ve made my first design',
        lessonId: 'lesson-4',
      },
      {
        level: 'Advanced',
        label: 'I want prototypes, decks, or handoff',
        lessonId: 'lesson-10',
      },
    ],
    moduleLevels: {
      setup: 'Beginner',
      iteration: 'Intermediate',
      'design-system': 'Advanced',
      workflows: 'Advanced',
    },
  },
  {
    id: 'ai-ux-skills-course',
    slug: 'ai-ux-skills-guide',
    title: 'Using AI UX Skills with Claude Code',
    description:
      'Learn what a Claude Code skill is, how it differs from reading a pattern, and how to install and trigger the AI UX skill pack in your own repo.',
    excerpt:
      'A from-zero course on Claude Code and AI UX skills, 6 lessons and about 20 minutes: what Claude Code is if you have never opened a terminal for it, what a skill file is, how it differs from a pattern, how to install a skill pack, how triggering works without a slash command, and how to manage skills day to day.',
    tool: 'Claude Code',
    useCase: 'Skills',
    skillLevel: 'Beginner',
    designDomain: 'UX Design',
    readTime: 20,
    author: 'Design Team',
    publishedDate: '2026-08-13',
    status: 'ready',
    thumbnail: '/images/logos/simple-icons/anthropic.svg',
    tags: ['claude-code', 'skills', 'skill-pack', 'agent-skills', 'ai-ux-patterns', 'getting-started'],
    relatedPatterns: ['human-in-the-loop', 'progressive-disclosure', 'error-recovery'],
    lessonCount: 6,
    content: '',
    lessons: [
      {
        id: 'lesson-1',
        title: 'What Is Claude Code?',
        duration: 5,
        order: 1,
        module: 'foundations',
        sections: [
          {
            type: 'intro',
            content: 'Claude Code is Anthropic\'s AI coding agent. It lives in your terminal or your IDE, and instead of clicking through menus, you describe what you want in plain language. Claude reads your project\'s files, writes new ones, and edits existing ones to make the change happen.',
            icon: 'info',
          },
          {
            type: 'text',
            content: 'You do not need to be a developer to use it. Designers use Claude Code to build quick prototypes, adjust the UI of a real product, or just ask questions about a codebase they have never opened before. It works best when it has design judgment available to it, and that is exactly what a skill adds: a standing reference Claude consults so its answers reflect good design practice, not just working code.',
          },
          {
            type: 'list',
            items: [
              'Turn a Figma screenshot into a working prototype you can click through',
              'Change a spacing, color, or copy detail directly in the live app, no ticket needed',
              'Ask "why does this button do that?" and get an answer grounded in the actual code',
              'Add a small, well-scoped UI change to a real product without waiting on engineering',
              'Review a flow for a pattern like Human-in-the-Loop or Progressive Disclosure before it ships',
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Get set up',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Install Claude Code',
                content: 'Follow the official quickstart at code.claude.com/docs. It walks through installation for your operating system.',
                icon: 'download',
              },
              {
                number: 2,
                title: 'Open a terminal in your project folder',
                content: 'A terminal is just a text window for typing commands. If you use an editor like VS Code, it usually has one built in already.',
                icon: 'terminal',
              },
              {
                number: 3,
                title: 'Run claude',
                content: 'Type `claude` and press enter. This starts a Claude Code session inside that folder.',
                icon: 'terminal',
              },
              {
                number: 4,
                title: 'Sign in with your Claude account',
                content: 'The first run prompts you to sign in. After that, Claude Code can read and edit files in this project.',
                icon: 'user',
              },
            ],
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What is a repo?',
            content: 'A repo, short for repository, is just the project folder, usually tracked by version control so changes can be reviewed and undone. If a teammate already set the project up, you do not need to understand version control to get started. You only need to open your terminal there and run Claude Code.',
            icon: 'info',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Claude Code product page',
                url: 'https://claude.com/product/claude-code',
                source: 'Anthropic',
                description: 'What Claude Code is and what it can do, in Anthropic\'s own words.',
              },
              {
                title: 'Official docs and quickstart',
                url: 'https://code.claude.com/docs',
                source: 'Anthropic',
                description: 'Installation, first session, and every feature reference.',
              },
            ],
          },
          {
            type: 'completion',
            title: 'You know what Claude Code is',
            items: [
              'Claude Code is an AI coding agent that reads, writes, and edits your project\'s files from the terminal',
              'You do not need to be a developer to use it for prototypes, UI tweaks, and questions',
              'It works best with design judgment available, which is what a skill provides',
            ],
            message: 'Next: what a Claude Code skill actually is, and how it fits into a session like this.',
          },
        ],
      },
      {
        id: 'lesson-2',
        title: 'What a Claude Code Skill Is',
        duration: 3,
        order: 2,
        module: 'foundations',
        sections: [
          {
            type: 'intro',
            content: 'A Claude Code skill is a small markdown file that gives your coding agent persistent design judgment. Instead of you re-explaining a pattern in every conversation, the skill stays in your repo and Claude reads it whenever the work matches. This site ships one skill per AI UX pattern.',
            icon: 'info',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Anatomy of a skill',
          },
          {
            type: 'text',
            content: 'Every skill lives at `.claude/skills/aiux-<pattern>/SKILL.md`. The file has two parts: a frontmatter block with a `name` and a `description`, and a body with the moves the pattern calls for. The description is the only text Claude reads when deciding whether to load the skill, so it is written as a condition, not a summary: it names the symptoms you would actually type, not the pattern\'s formal name.',
          },
          {
            type: 'code',
            language: 'markdown',
            label: '.claude/skills/aiux-human-in-the-loop/SKILL.md (frontmatter)',
            code: '---\nname: aiux-human-in-the-loop\ndescription: "Use when AI output needs human review, approval, or sign-off before it takes effect or reaches someone: approval queues, \'a person checks before send\', moderation of AI answers, override and reject controls. Human-in-the-Loop keeps automation accountable to human judgment."\n---',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'What is an .md file?',
            content: 'The extension stands for Markdown: a plain text file with light formatting like headings, lists, and bold. You can open one in any text editor, and it reads like a document rather than code. Skills are markdown on purpose: the exact same file is readable by you and by your coding agent.',
            icon: 'info',
          },
          {
            type: 'callout',
            calloutType: 'info',
            title: 'You never run a skill',
            content: 'There is no command to type and no menu to open. Claude Code reads every skill\'s description at the start of a session, and loads the full file the moment your request matches one. If nothing matches, the skill just sits there, unused and harmless.',
            icon: 'info',
          },
          {
            type: 'text',
            content: 'Skills can live in two places. Put them in the project at `.claude/skills/` and the whole team gets them the moment they pull the repo, which is where every skill pack from this site is meant to go. Put them at the user level, in `~/.claude/skills/` on your own machine, and they apply to every project you open, not just this one.',
          },
          {
            type: 'text',
            content: 'This is different from typing a prompt. A prompt is a one-off instruction you type into a single conversation, and it is gone once that conversation ends. A skill is standing guidance: it sits in the repo across sessions, and Claude consults it on its own whenever a new request matches, without you having to type the instruction again.',
          },
          {
            type: 'completion',
            title: 'You understand the shape of a skill',
            items: [
              'A skill is a markdown file at `.claude/skills/aiux-<pattern>/SKILL.md`',
              'The frontmatter `description` is the trigger; the body holds the moves',
              'Project-level skills are shared with your team; user-level skills follow you across projects',
              'A skill is standing guidance, not a one-off prompt',
            ],
            message: 'Next: how a skill differs from just reading the pattern page.',
          },
        ],
      },
      {
        id: 'lesson-3',
        title: 'Patterns Teach You, Skills Teach Your Agent',
        duration: 3,
        order: 3,
        module: 'foundations',
        sections: [
          {
            type: 'intro',
            content: 'A pattern page and a skill file carry the same design knowledge, but they serve different readers at different moments. Knowing the difference tells you when to read one and when to install the other.',
            icon: 'info',
          },
          {
            type: 'table',
            rows: [
              {
                label: 'Who reads it',
                content: 'A pattern page: you, while you\'re deciding whether the approach is right. A skill: your agent, while it\'s writing code.',
              },
              {
                label: 'When it applies',
                content: 'A pattern page: whenever you open it. A skill: only when your request matches its trigger description.',
              },
              {
                label: 'Where it lives',
                content: 'A pattern page: on aiuxdesign.guide. A skill: in your repo, at `.claude/skills/aiux-<pattern>/SKILL.md`.',
              },
              {
                label: 'How long it lasts',
                content: 'A pattern page: one read, then it\'s on you to remember. A skill: every session, for as long as the file stays in the repo.',
              },
            ],
          },
          {
            type: 'text',
            content: 'The two shapes aren\'t separate content. A skill\'s body is generated from the same pattern\'s takeaways, just reformatted as instructions an agent can act on instead of prose a person reads.',
          },
          {
            type: 'callout',
            calloutType: 'tip',
            title: 'Read one, install the other',
            content: 'Read the pattern page to judge whether Claude\'s output actually realizes the pattern. Install the skill so the pattern gets applied even on the sessions where you\'re not watching closely.',
            icon: 'tip',
          },
          {
            type: 'text',
            content: 'Take Human-in-the-Loop as a worked example. On the pattern page, you experience it as examples, demos, and written guidance you read at your own pace, deciding whether an approval step belongs in your flow. Your agent experiences the same knowledge as five terse moves it applies while it writes the code for that review flow: add a pending state, block the automatic action until a person responds, surface an approve-or-reject control, log the decision, and default to blocking rather than allowing when the check fails. Same pattern, two very different shapes for two very different readers.',
          },
          {
            type: 'completion',
            title: 'You know when to reach for which',
            items: [
              'Pattern pages inform your judgment; skills inform your agent\'s behavior',
              'Skill bodies are generated from the same pattern takeaways, not written separately',
              'The same knowledge reads as prose to you and as terse moves to your agent',
              'Reading and installing are not substitutes for each other',
            ],
            message: 'Next: actually getting a skill pack installed in your repo.',
          },
        ],
      },
      {
        id: 'lesson-4',
        title: 'Install a Skill Pack',
        duration: 4,
        order: 4,
        module: 'setup',
        sections: [
          {
            type: 'intro',
            content: 'The quickest route is one zip with every skill in it. You put its folder in your project and Claude Code installs the skills itself. It takes about two minutes, and it asks before it changes anything outside the skills folder.',
            icon: 'download',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Get the zip',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Ask for the skills on the site',
                content: 'Open the free download, linked at the end of this lesson. Enter your email and choose Claude Code.',
                icon: 'monitor',
              },
              {
                number: 2,
                title: 'aiux-skills.zip downloads',
                content: 'We email you a copy too. Open the zip and you get an aiux-skills folder with START HERE and a skills folder.',
                icon: 'download',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Install it in Claude Code',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'Put the aiux-skills folder in your project',
                content: 'Your project is the folder you open in Claude Code. No project yet? Make an empty folder and open that.',
                icon: 'code',
              },
              {
                number: 2,
                title: 'Tell Claude Code to install them',
                content: 'Paste the line below. It copies the skills into a hidden folder in your project, so you never have to look for it.',
                icon: 'terminal',
              },
            ],
          },
          {
            type: 'code',
            language: 'text',
            label: 'Tell Claude Code',
            code: 'Read START HERE in aiux-skills and install the skills.',
          },
          {
            type: 'text',
            content: 'It asks before it adds one line to your project notes, so it remembers to use the skills. Say yes. In our test it then confirmed all 38 were in.',
          },
          {
            type: 'image',
            src: '/images/skills/walkthrough/code-2-notes-question.png',
            alt: 'Claude Code asking whether to add one line to the project notes, with Yes, add it recommended',
            label: 'From our test: the one question it asks before touching your notes.',
          },
          {
            type: 'image',
            src: '/images/skills/walkthrough/code-2-summary.png',
            alt: 'Claude Code saying it installed all 38 skills and created the notes file',
            label: 'And the confirmation once the skills are in.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 3,
                title: 'Start a new chat',
                content: 'Skills and the notes line are read when a chat starts. Then you can delete the aiux-skills folder and the zip.',
                icon: 'check',
              },
            ],
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Prefer your own set?',
          },
          {
            type: 'text',
            content: 'Save just the skills you want with the bookmark icon on any pattern or on the skills page. Open the Saved bar, choose Review, then download them as a zip or as one markdown file. Install either the same way: put it in your project and ask Claude Code to install the skills in it.',
          },
          {
            type: 'heading',
            level: 'h3',
            content: 'Other ways in',
          },
          {
            type: 'text',
            content: 'The whole library is also an open GitHub repo, so one command installs every skill through the skills CLI. It works with Claude Code, Cursor, GitHub Copilot and most other coding agents.',
          },
          {
            type: 'code',
            language: 'bash',
            label: 'Install every skill',
            code: 'npx skills add imsaif/aiux-skills',
          },
          {
            type: 'text',
            content: 'Every skill is also served on its own, so one command installs a single pattern with no download step.',
          },
          {
            type: 'code',
            language: 'bash',
            label: 'Install a single skill',
            code: 'mkdir -p .claude/skills/aiux-<slug> && curl -fsSL https://aiuxdesign.guide/skills/aiux-<slug>.md -o .claude/skills/aiux-<slug>/SKILL.md',
          },
          {
            type: 'callout',
            calloutType: 'warning',
            title: 'Skill not loading?',
            content: 'Claude Code only loads skills from `.claude/skills/<name>/SKILL.md`, and only when a chat starts. Start a new chat, then ask "what skills are available?" to see what it can find. If an older aiux copy is installed for all your projects, Claude Code may use that one instead. START HERE checks for this and offers to remove it.',
            icon: 'warning',
          },
          {
            type: 'further-reading',
            title: 'Get the skills and the full walkthrough',
            links: [
              {
                title: 'Get the skills, free',
                url: '/?skills=1',
                source: 'aiuxdesign.guide',
                description: 'Enter your email and choose where you will use them. The zip downloads straight away.',
              },
              {
                title: 'Claude Code walkthrough',
                url: '/skills/start/claude-code',
                source: 'aiuxdesign.guide',
                description: 'These steps with every screenshot, plus a first design review.',
              },
              {
                title: 'Claude app walkthrough',
                url: '/skills/start/claude-app',
                source: 'aiuxdesign.guide',
                description: 'Upload the zip as a plugin and try it on a screenshot.',
              },
            ],
          },
          {
            type: 'completion',
            title: 'A skill pack is installed',
            items: [
              'Got the zip and put its folder in your project',
              'Let Claude Code install the skills and add the notes line',
              'Started a new chat so it picks them up',
            ],
            message: 'Next: what actually makes a skill fire, without you asking for it by name.',
          },
        ],
      },
      {
        id: 'lesson-5',
        title: 'How Triggering Works',
        duration: 3,
        order: 5,
        module: 'features',
        sections: [
          {
            type: 'intro',
            content: 'There\'s no slash command for a skill, and no menu that lists them by pattern name. Claude Code reads every installed skill\'s description line at the start of a session, and loads the matching one the moment your request looks like what that description covers.',
            icon: 'info',
          },
          {
            type: 'text',
            content: 'That\'s why the descriptions are written symptom-first, not name-first: they describe the problem you\'d actually type ("approval queues", "a person checks before send"), not the pattern\'s formal title. All 38 patterns on this site have an authored description written this way, so triggering isn\'t left to a generic fallback.',
          },
          {
            type: 'list',
            items: [
              '"Add an approve-or-reject step before this goes out" → triggers `aiux-human-in-the-loop`',
              '"This settings panel shows every option at once, it\'s overwhelming" → triggers `aiux-progressive-disclosure`',
              '"What should happen if the generation fails halfway through?" → triggers `aiux-error-recovery`',
            ],
          },
          {
            type: 'callout',
            calloutType: 'success',
            title: 'No prompting needed',
            content: 'You don\'t need to remember a skill exists or ask for it by name. Describe the problem the way you normally would, and the matching skill loads on its own.',
            icon: 'success',
          },
          {
            type: 'text',
            content: 'If a description doesn\'t quite match your phrasing, you can still be explicit: "use the aiux-human-in-the-loop skill" loads it directly, no different from naming any other file in the repo.',
          },
          {
            type: 'text',
            content: 'The description line carries all the weight because it is the only text Claude reads to decide whether a skill applies. It never scans the full body of every installed skill up front, that would be slow and wasteful. So each description is written symptom-first on purpose, matching how you would actually describe the problem out loud rather than the pattern\'s formal name.',
          },
          {
            type: 'further-reading',
            title: 'Keep going',
            links: [
              {
                title: 'Browse all skills',
                url: '/skills',
                description: 'Every pattern\'s skill, with its trigger description, in one directory.',
              },
              {
                title: 'Your dashboard',
                url: '/dashboard',
                description: 'Save patterns as you browse and download them as one pack.',
              },
              {
                title: 'Run the free audit',
                url: '/audit',
                description: 'Not sure which patterns your product needs? Start here.',
              },
            ],
          },
          {
            type: 'completion',
            title: 'You know how triggering works',
            items: [
              'Skill descriptions are symptom-first, written for how you\'d actually phrase a problem',
              'Claude Code matches your request against installed skills automatically',
              'You can always name a skill explicitly if it doesn\'t trigger on its own',
            ],
            message: 'Next: living with skills day to day, once you have a few installed.',
          },
        ],
      },
      {
        id: 'lesson-6',
        title: 'Working With Skills Day to Day',
        duration: 2,
        order: 6,
        module: 'practices',
        sections: [
          {
            type: 'intro',
            content: 'A skill is just a file. Managing your skills is file management: seeing what you have, keeping it current, removing what you don\'t need, and sharing it with your team.',
            icon: 'info',
          },
          {
            type: 'steps',
            steps: [
              {
                number: 1,
                title: 'See what is installed',
                content: 'Run `ls .claude/skills` in your terminal, or just ask Claude directly: "what skills are available?"',
                icon: 'terminal',
              },
              {
                number: 2,
                title: 'Update a skill',
                content: 'Download a fresh copy of the pack from your dashboard and replace the old folders under `.claude/skills/`.',
                icon: 'download',
              },
              {
                number: 3,
                title: 'Remove a skill',
                content: 'Delete that skill\'s folder, for example `.claude/skills/aiux-error-recovery/`. Nothing else in the repo depends on it.',
                icon: 'terminal',
              },
              {
                number: 4,
                title: 'Share with your team',
                content: 'Commit `.claude/skills` to the repo. Everyone gets the same skills the next time they pull.',
                icon: 'github',
              },
            ],
          },
          {
            type: 'text',
            content: 'When should you add more? Run the free audit to find which patterns your product is actually missing, then save those and install them. That keeps your skill set matched to real gaps in the product instead of a generic list of every pattern on the site.',
          },
          {
            type: 'further-reading',
            links: [
              {
                title: 'Official Agent Skills docs',
                url: 'https://code.claude.com/docs/en/skills',
                source: 'Anthropic',
                description: 'The full reference for how skills work in Claude Code.',
              },
              {
                title: 'Equipping agents for the real world with Agent Skills',
                url: 'https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills',
                source: 'Anthropic Engineering',
                description: 'Why Anthropic built skills this way, from the team that shipped them.',
              },
              {
                title: 'anthropics/skills on GitHub',
                url: 'https://github.com/anthropics/skills',
                source: 'Anthropic',
                description: 'Anthropic\'s own official skills repo, as a reference for the format.',
              },
              {
                title: 'Run the free audit',
                url: '/audit',
                description: 'Find which patterns your product is missing before you save more skills.',
              },
            ],
          },
          {
            type: 'completion',
            title: 'You can manage skills day to day',
            items: [
              'Listing, updating, and removing skills are all plain file operations',
              'Committing `.claude/skills` shares your skill set with your whole team',
              'The free audit tells you which patterns are worth adding next',
            ],
            message: 'Head to /skills to see every pattern\'s skill and its trigger description.',
          },
        ],
      },
    ],
  },
  {
    "id": "claude-docs-course",
    "slug": "claude-docs-guide",
    "title": "Claude Docs Course",
    "description": "Claude Docs is a document you brief by commenting on it. Learn the anchored-comment loop, tabs, the Send to Claude checkbox, and when a doc is the wrong artifact to ask for.",
    "excerpt": "A 5-lesson path through Claude Docs, written from a real session rather than from the feature list. You point at a line, ask there, and the answer arrives on that same line with the change already made. Covers what that interaction is good for and where it stops.",
    "tool": "Claude Docs",
    "useCase": "Learning Path",
    "skillLevel": "Beginner",
    "designDomain": "UX Design",
    "readTime": 14,
    "author": "Design Team",
    "publishedDate": "2026-09-17",
    "lastUpdatedDate": "2026-09-17",
    "status": "ready",
    "thumbnail": "/images/logos/simple-icons/anthropic.svg",
    "tags": [
      "claude-docs",
      "anthropic",
      "artifacts",
      "learning-path",
      "collaboration",
      "writing"
    ],
    "relatedPatterns": [
      "human-in-the-loop",
      "progressive-disclosure",
      "contextual-assistance"
    ],
    "lessonCount": 5,
    "content": "",
    "lessons": [
      {
        "id": "lesson-1",
        "title": "What a Doc Is, and Why It Is Not a Chat",
        "duration": 3,
        "order": 1,
        "module": "foundations",
        "sections": [
          {
            "type": "intro",
            "content": "A doc is the one artifact you can argue with in the margin."
          },
          {
            "type": "text",
            "content": "Claude Docs is one of three artifact types, alongside Slides and Design, created from the Artifacts page in Claude. Anthropic describes it as a document your team reads, comments on and edits in place while Claude keeps it current. That is accurate, and it undersells the part that matters."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The one-sentence version"
          },
          {
            "type": "text",
            "content": "A doc is a document you brief by commenting on it. You do not describe which paragraph you mean in a chat box. You point at the line, ask there, and the reply arrives on that same line with the edit already made. If you have ever left a comment on a spec and had someone action it, you already know this interaction."
          },
          {
            "type": "text",
            "content": "That is the whole reason to choose a doc over a chat reply. A chat gives you text you then have to place. A doc is already the place."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "How you get to one"
          },
          {
            "type": "text",
            "content": "There is no separate app and no URL worth bookmarking. Docs live inside Claude, so you reach one of two ways: open Artifacts in the Claude sidebar and pick the Docs tile, or simply ask for something doc-shaped in any conversation and Claude opens one for you."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-1/artifacts-page.webp",
            "alt": "The Artifacts page in Claude, showing three tiles under Make something new: Docs, Slides and Design, each marked Beta, above a list of recently opened artifacts.",
            "label": "The Artifacts page. Three tiles, one of them Docs, and everything you have already made underneath."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "Design used to live somewhere else",
            "content": "If you have used Claude Design before, note the banner on this page: new Slides and Design projects are created as artifacts now. The standalone app at claude.ai/design still holds your projects and design systems, but new work starts here.",
            "icon": "info"
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What you get on opening one"
          },
          {
            "type": "list",
            "items": [
              "A serif Title placeholder, and one line of instruction: start typing, or ask @Claude to write",
              "A toolbar with tabs, tables, images and checklists",
              "Share, a comment count, and an open-in-new-tab control along the top",
              "Private by default. The card in the session panel reads Only you until you change it"
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-1/empty-doc.webp",
            "alt": "An empty Claude doc: a serif Title placeholder and one line of body text reading start typing, or ask @Claude to write, above a toolbar with tabs, table, image and checklist controls.",
            "label": "A new doc. The whole onboarding is one line, and it names both ways in: type it yourself, or ask."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Ask for something doc-shaped",
            "content": "A plan, a memo, a spec, a brief, notes, a review. Ask for one of those and Claude opens a doc instead of answering in chat. Ask a quick question and you get a chat reply, which is the right outcome. The shape of the request decides the shape of the answer.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You know what a doc is for",
            "items": [
              "Understand a doc as a briefable document, not a transcript",
              "Know which requests open one",
              "Know it is private until shared"
            ],
            "message": "Next: the interaction that makes it worth using."
          }
        ]
      },
      {
        "id": "lesson-2",
        "title": "The Anchored Comment: Brief It by Pointing",
        "duration": 4,
        "order": 2,
        "module": "working",
        "sections": [
          {
            "type": "intro",
            "content": "This is the lesson that matters. Everything else is ordinary document software."
          },
          {
            "type": "steps",
            "steps": [
              {
                "number": 1,
                "title": "Type @claude where you mean it",
                "content": "Put the cursor in the line you want changed and type @claude. A menu opens with two sections: Ask Claude, and Tabs. The same @ addresses the assistant or references another tab, so expect to hit the wrong one at least once."
              },
              {
                "number": 2,
                "title": "Write the ask inline",
                "content": "Choosing Claude turns the line into a composer reading: tell Claude what to write or edit. Write the instruction the way you would write a review comment, because that is what it is."
              },
              {
                "number": 3,
                "title": "Watch it become a thread",
                "content": "On submit it becomes an anchored comment on the right, the source text highlights amber, and the card shows that Claude is working on it. The conversation is now attached to that passage rather than floating in a chat."
              },
              {
                "number": 4,
                "title": "Read the reply in the thread",
                "content": "When it finishes, Claude replies in that same thread, marks it resolved, and leaves a reply-to-reopen box underneath. The reply is short and points at what changed, because the edit itself is already in the page."
              }
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-2/inline-composer.webp",
            "alt": "A Claude doc with the cursor in a paragraph and an inline composer open beneath it, prefixed @Claude, ready for an instruction.",
            "label": "The composer opens in the document, under the line you are talking about."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-2/anchored-comment.webp",
            "alt": "The same doc after submitting: the source sentence highlighted amber, and a comment card on the right showing the request, the status Claude is working on it, and a reply box with a ticked Send to Claude checkbox.",
            "label": "The ask becomes a thread anchored to the highlighted line. Note the Send to Claude tick in the reply box."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Send to Claude is one checkbox",
            "content": "The reply box carries a Send to Claude tick, on by default. Ticked, your comment is an instruction. Unticked, it is an ordinary note for a human. That single checkbox is the whole difference between briefing and annotating, and it is easy to miss.",
            "icon": "warning"
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Two asks at once"
          },
          {
            "type": "text",
            "content": "Send a second comment while the first is still running and it does not queue silently. The card says Claude is finishing another turn and yours is next. A small thing, and the reason you do not sit wondering whether it registered."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Why this beats describing the change"
          },
          {
            "type": "text",
            "content": "House rules are the clearest case. Tell it to remove every em dash from a document and it rewrites them as colons and commas throughout, then tells you in the thread what it changed. You enforced a style rule by pointing at one sentence that broke it."
          },
          {
            "type": "completion",
            "title": "You can brief a doc",
            "items": [
              "Opened an anchored comment with @claude",
              "Know what the Send to Claude tick does",
              "Know where the answer appears"
            ],
            "message": "Next: what it does while you wait."
          }
        ]
      },
      {
        "id": "lesson-3",
        "title": "Watching It Work",
        "duration": 2,
        "order": 3,
        "module": "working",
        "sections": [
          {
            "type": "intro",
            "content": "You can read a doc while it is still being written, which changes how the wait feels."
          },
          {
            "type": "text",
            "content": "Claude types into the page with a named cursor, the same labelled caret you see when a colleague is in a shared document. Structure lands first: headings appear while their sections are still empty, then the detail fills in underneath."
          },
          {
            "type": "text",
            "content": "That ordering is worth naming because it changes how the wait feels. You can read the outline and judge whether the shape is right before any of the prose exists, and stop it early if it is not."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The session panel tells you what it did"
          },
          {
            "type": "text",
            "content": "Opening the conversation gives a two-panel view: the session on the left, the live doc on the right. The left panel narrates in plain language rather than jargon. A real run read: read 4 files, used Claude Docs integration, loaded tools. Then: now appending the remaining sections at the end of the doc. Then: wrote the guide into the doc and replied in the thread there."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-3/split-view.webp",
            "alt": "Two-panel view: on the left the session narrating each step in plain language, on the right the live document with a resolved comment thread showing Claude's reply.",
            "label": "The session on the left, the live doc on the right. Every step is narrated in words rather than tool names."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Ask for a plan first on anything long",
            "content": "A hint appears above the composer offering exactly this, with an Add to message button. On a long document it is worth taking. You get an outline to argue with before the prose is written, which is cheaper than reading three pages and then asking for a restructure.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You know what the wait looks like",
            "items": [
              "Structure first, detail second",
              "The panel narrates the work in plain words",
              "A plan can be requested up front"
            ],
            "message": "Next: tabs, and keeping one doc from sprawling."
          }
        ]
      },
      {
        "id": "lesson-4",
        "title": "Tabs, Sharing, and the Two Names Problem",
        "duration": 2,
        "order": 4,
        "module": "working",
        "sections": [
          {
            "type": "intro",
            "content": "One doc holds several tabs, which is how you keep the detail out of the part people read."
          },
          {
            "type": "text",
            "content": "A main plan tab plus a Sources or Working notes tab keeps the heavy material somewhere it can be found without being in the way."
          },
          {
            "type": "text",
            "content": "You do not create tabs through a menu ritual. Ask Claude to add a tab, or to move a section into its own tab, and it does it. The Tabs control in the toolbar is there for when you want to move between them yourself."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-docs-guide/lesson-4/doc-with-diagram.webp",
            "alt": "A finished Claude doc showing a rendered flow diagram of boxes and arrows inline in the page, with prose underneath and a resolved comment thread on the right.",
            "label": "Docs render diagrams inline, not only prose. This flow was produced from the same comment as the text around it."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "It persists, and it is private"
          },
          {
            "type": "list",
            "items": [
              "A doc outlives the conversation that made it. Reopen it later, keep editing, or hand it to someone else",
              "Private by default, like any other artifact, until you choose to share",
              "The doc alone lives at a claude.ai/artifact URL. The split view with the session has a longer cowork URL. Share the one you mean"
            ]
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Your doc will end up with two names",
            "content": "The doc keeps the title you typed. The browser tab and the session rename themselves to something adjacent but different, chosen by Claude rather than by you. Nothing breaks, but when you go looking for a doc later you may be searching for a name you never wrote.",
            "icon": "warning"
          },
          {
            "type": "completion",
            "title": "You can keep a doc tidy",
            "items": [
              "Split detail into tabs by asking",
              "Know which URL to share",
              "Expect the second, auto-chosen name"
            ],
            "message": "Last lesson: when a doc is the wrong thing to ask for."
          }
        ]
      },
      {
        "id": "lesson-5",
        "title": "When a Doc Is the Wrong Ask",
        "duration": 3,
        "order": 5,
        "module": "judgement",
        "sections": [
          {
            "type": "intro",
            "content": "Asking for the wrong artifact costs you a session, and three tiles side by side make it easy to do."
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Ask for a Doc when",
                "content": "The deliverable is prose someone will read and comment on: a plan, a spec, a brief, a review, meeting notes, a written argument."
              },
              {
                "label": "Ask for Slides when",
                "content": "The deliverable is a deck you will present or send. Slides is built for it: it asks for a design system before you start, and exports to PowerPoint with the text still editable."
              },
              {
                "label": "Ask for Design when",
                "content": "The deliverable is screens, flows or graphics on a canvas of artboards you can rearrange by hand."
              },
              {
                "label": "Stay in chat when",
                "content": "You want an answer, not a document. A quick question gets a better reply in the conversation than as a one-paragraph artifact you now have to manage."
              }
            ]
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The honest limits"
          },
          {
            "type": "list",
            "items": [
              "It is a writing surface, not a source of truth. It cannot know whether what it wrote is accurate unless you gave it the material",
              "The review loop rewards specific asks. Vague comments on vague paragraphs produce vague edits",
              "A doc you brief once and never revisit is just text. The value is in the second and third pass, which is also true of a design review"
            ]
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "The test worth applying",
            "content": "Ask whether anyone will comment on this. If yes, it is a doc. If it is going on a screen in front of people, it is a deck. If nobody will ever open it again, it is a chat message, and making it an artifact has only given you filing to do.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You can choose the right artifact",
            "items": [
              "Know when a doc beats a chat reply",
              "Know when to reach for Slides or Design instead",
              "Know where the doc loop stops being useful"
            ],
            "message": "Course complete. The Claude Slides course covers the deck half of this decision."
          }
        ]
      }
    ]
  },
  {
    "id": "claude-slides-course",
    "slug": "claude-slides-guide",
    "title": "Claude Slides Course",
    "description": "Claude Slides asks for a design system before you have a single slide. Learn what happens if you skip it, why the wait is long, how comments work on a canvas, and what actually survives the PowerPoint export.",
    "excerpt": "A 5-lesson path through Claude Slides, written from real decks rather than the feature list. Includes the export unpacked and inspected file by file, and the design-system trap that makes the picker look broken when it is only empty.",
    "tool": "Claude Slides",
    "useCase": "Learning Path",
    "skillLevel": "Beginner",
    "designDomain": "UX Design",
    "readTime": 16,
    "author": "Design Team",
    "publishedDate": "2026-09-17",
    "lastUpdatedDate": "2026-09-17",
    "status": "ready",
    "thumbnail": "/images/logos/simple-icons/anthropic.svg",
    "tags": [
      "claude-slides",
      "anthropic",
      "artifacts",
      "learning-path",
      "presentations",
      "design-systems"
    ],
    "relatedPatterns": [
      "human-in-the-loop",
      "progressive-disclosure",
      "error-recovery"
    ],
    "lessonCount": 5,
    "content": "",
    "lessons": [
      {
        "id": "lesson-1",
        "title": "The Question Slides Asks First",
        "duration": 3,
        "order": 1,
        "module": "foundations",
        "sections": [
          {
            "type": "intro",
            "content": "Slides asks you a question before you have a single slide, and Docs never does."
          },
          {
            "type": "text",
            "content": "Open a Claude Doc and it offers to start typing or to write for you. Open Claude Slides and it says: paste your ideas and turn them into slides. Underneath sits a dropdown reading Choose design system."
          },
          {
            "type": "text",
            "content": "Before you have a single slide, Slides wants to know what it should look like. Docs never asks. That difference at second zero tells you what each one is: a doc is text, a deck is a styled object, and the product admits it immediately."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "How you get to one"
          },
          {
            "type": "text",
            "content": "Open Artifacts in the Claude sidebar and pick the Slides tile. Asking for a deck in a conversation works too, and Claude opens one. There is no separate Slides app: it is an artifact type, alongside Docs and Design."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-1/artifacts-page.webp",
            "alt": "The Artifacts page in Claude with the Slides tile hovered, showing a tooltip reading: a deck you can present, restyle with a design system and export to PowerPoint, above a Start with a prompt button.",
            "label": "Slides is the middle tile. Hovering gives Anthropic's own one-line definition, and a Start with a prompt button."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What is on screen"
          },
          {
            "type": "list",
            "items": [
              "A design-system picker, before anything exists",
              "An object toolbar: text box, image, table, shapes. Docs gives document controls instead, like tabs and checklists",
              "Download, present, a layout toggle and a zoom control along the top right",
              "An empty deck reading: this deck has no slides yet. Add one, or let Claude add some"
            ]
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Both hands are offered",
            "content": "Add slide builds it yourself. Describing what you want lets Claude build it. Neither is the intended path over the other, which is unusual and worth knowing before you assume you have to prompt your way through everything.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You know what Slides is",
            "items": [
              "Know why the first question is about style, not content",
              "Recognise the object toolbar",
              "Know you can build by hand or by asking"
            ],
            "message": "Next: the design-system trap, and why the picker looks broken."
          }
        ]
      },
      {
        "id": "lesson-2",
        "title": "The Empty Picker, and the Legacy Trap",
        "duration": 4,
        "order": 2,
        "module": "setup",
        "sections": [
          {
            "type": "intro",
            "content": "The picker looks broken. It is only empty, and the fix is not where you will look for it."
          },
          {
            "type": "text",
            "content": "Open Choose design system on a fresh account and it is empty. Open it on an account with ten published design systems and it is still empty. This is the single most confusing thing about Slides today, and it is not a bug."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What is actually happening"
          },
          {
            "type": "text",
            "content": "Design systems published before Claude Design moved into artifacts are tagged Legacy. A legacy system does not appear in the picker inside a Slides or Design artifact. It still exists, it is still published, and it is still usable. It just cannot reach the new surfaces until it is migrated."
          },
          {
            "type": "text",
            "content": "The path a designer naturally takes leads nowhere. The picker offers Manage design systems, which opens Claude settings, which lists every system you own, none of which the picker will show. The row menu there offers only one thing: open legacy version. There is no migrate action in settings."
          },
          {
            "type": "steps",
            "steps": [
              {
                "number": 1,
                "title": "Go to the Artifacts page",
                "content": "The banner at the top reads that Claude Design lives there now, and that new Slides and Design projects are created as artifacts."
              },
              {
                "number": 2,
                "title": "Click Migrate team design systems",
                "content": "It never asks which ones. One button takes everything eligible. A dialog reports progress, with Migrating now and Migrated sections, and you can close it while it keeps running."
              },
              {
                "number": 3,
                "title": "Check what actually moved",
                "content": "Not everything qualifies. An account showing ten legacy systems in settings migrated three. Read the dialog rather than assuming your whole library came across."
              },
              {
                "number": 4,
                "title": "Reopen the picker",
                "content": "A migrated system now appears in the list inside a Slides artifact. If it does not, it did not migrate."
              }
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-2/picker-filled.webp",
            "alt": "The Claude Slides empty state after migrating, where the control now reads Design system: aiuxdesign.guide Design System instead of an empty Choose design system dropdown.",
            "label": "After migration the control names your system instead of asking you to choose one. This is what a working picker looks like."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-2/migration-finished.webp",
            "alt": "The Artifacts page banner after migrating, reading that the latest migration of your design systems finished and offering Migrate again to bring over new or changed ones.",
            "label": "After it finishes, the banner changes to Migrate again. Run it after you edit a system, or the artifact side keeps the old one."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "If you need to ship today",
            "content": "A legacy system is confined, not broken. Open it from Design systems in settings, choose open legacy version, and use the New design button on the system page. Everything is intact there: colours, type, components, spacing and UI kit. You just cannot use it from an artifact until it is migrated.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You can get a system into the picker",
            "items": [
              "Know why the picker looks empty",
              "Know the migration lives in the banner, not in settings",
              "Know the workaround if migration is not done"
            ],
            "message": "Next: what happens when you skip the system entirely."
          }
        ]
      },
      {
        "id": "lesson-3",
        "title": "Skipping the System, and What You Get",
        "duration": 3,
        "order": 3,
        "module": "working",
        "sections": [
          {
            "type": "intro",
            "content": "The picker is optional, and the interesting part is that skipping it still produces a good deck."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The default has taste"
          },
          {
            "type": "list",
            "items": [
              "A dark title slide, then light content slides",
              "Serif display headings at a confident size",
              "A three-card row numbered 01, 02, 03, with one accent colour and nothing else",
              "Generous margins, one idea per slide, and a closing call to action"
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-3/finished-deck.mp4",
            "alt": "A finished five-slide deck with no design system applied: a dark title slide, serif headings, and a row of three numbered cards with an orange accent.",
            "label": "The default look, with nothing chosen. Restrained enough to send, and not yours."
          },
          {
            "type": "text",
            "content": "So the reason to migrate a design system is not rescue. The default will not embarrass you. The reason is brand fidelity: this deck looks like Claude made it, not like your company made it. That is a real argument, and it is a different one from the argument most write-ups will make."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-3/branded-deck.webp",
            "alt": "The same request run with a design system applied: a navy title slide set in the site's own typeface, with a ten-slide filmstrip underneath.",
            "label": "The same one-line brief with a design system applied. Navy and Satoshi, and ten slides instead of five."
          },
          {
            "type": "text",
            "content": "Claude's own summary of that run named the change without being asked: built in the site's navy-and-Satoshi look. Applying a system does not only recolour the deck, it changed the length as well, from five slides to ten."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Expect a long, blank wait",
            "content": "Docs puts headings on the page within seconds and fills them in while you watch. Slides holds everything back and shows a floating Claude is working label over an empty canvas. An unbranded deck took about two minutes. With a design system applied, the same ask took over six. Both are honest, only one is reassuring.",
            "icon": "warning"
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "It is built from files, and driven by a skill"
          },
          {
            "type": "text",
            "content": "The session panel shows the working: it prints reference files before it draws anything. One run read SKILL.md, craft.md and format.md. Another read fonts.md and deck-files.md. Then it creates files, six for a plain deck and eleven for a branded one, including a deck.json, and publishes them in a single call."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-3/reads-skill-files.mp4",
            "alt": "The Slides session panel printing reference files, including SKILL.md, craft.md and format.md, before any slide exists, while the canvas shows a Claude is working label.",
            "label": "Before it draws anything it reads its own instructions. The deck's quality comes from those files."
          },
          {
            "type": "text",
            "content": "A deck is a set of files, not one opaque object. That is why PowerPoint, HTML and PDF export are all plausible from the same artifact, and it is the same idea as a Claude Code skill: the quality comes from instructions in a file, not from magic in the model."
          },
          {
            "type": "completion",
            "title": "You know what to expect from a first deck",
            "items": [
              "Know the default look is defensible",
              "Know the wait is long and the canvas stays blank",
              "Understand a deck as files rather than slides"
            ],
            "message": "Next: fixing it by pointing at it."
          }
        ]
      },
      {
        "id": "lesson-4",
        "title": "Editing by Comment, on a Canvas",
        "duration": 3,
        "order": 4,
        "module": "working",
        "sections": [
          {
            "type": "intro",
            "content": "The anchored comment works on a canvas too. It is the spine of both products, not a Docs feature."
          },
          {
            "type": "text",
            "content": "Click into a card, type @claude, and the composer names exactly what is being discussed. A real thread header read: slide 2, caption, followed by the first words of that caption. The Send to Claude checkbox is here as well, ticked by default, and it does the same job. Ticked is an instruction, unticked is a note."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "A house rule, enforced from one card"
          },
          {
            "type": "text",
            "content": "Two comments were left on a single card: remove em dashes, then also give examples here. Claude did both across the whole deck and replied in the thread saying it had pulled every em dash out and rewritten with colons and commas instead. The deck subtitle changed from an em dash to a colon, and so did every other slide."
          },
          {
            "type": "text",
            "content": "That is the strongest demonstration of the whole tool for a designer with a house style. You do not restate your style rules in a prompt and hope. You point at the slide that breaks one."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-4/comment-on-slide.mp4",
            "alt": "A comment thread open on a single slide card, its header naming the slide and the caption being discussed, with Claude's reply describing the change it made across the deck.",
            "label": "The thread names exactly what it is anchored to: slide 2, and the caption within it."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "It closes its own threads",
            "content": "Claude replies, marks the thread resolved, and leaves a reply-to-reopen box. The reply is attributed as Claude via your name. It also works through a queue: the panel reported publishing, then replying in the comment thread, then checking for other pending threads.",
            "icon": "info"
          },
          {
            "type": "completion",
            "title": "You can direct a deck",
            "items": [
              "Comment on a specific element rather than describing it",
              "Know what the Send to Claude tick changes",
              "Expect edits to propagate across every slide"
            ],
            "message": "Last lesson: getting the deck out."
          }
        ]
      },
      {
        "id": "lesson-5",
        "title": "The Export, Inspected",
        "duration": 3,
        "order": 5,
        "module": "handoff",
        "sections": [
          {
            "type": "intro",
            "content": "Anthropic says the deck exports with editable text and shapes. We unpacked the file to check."
          },
          {
            "type": "text",
            "content": "That claim is the main reason a designer would choose Slides over anything that produces a list of bullet points, so it is worth verifying rather than repeating."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Four options, not more"
          },
          {
            "type": "list",
            "items": [
              "PDF",
              "Webpage, as HTML",
              "PowerPoint, current fonts",
              "PowerPoint, basic fonts, labelled: basic fonts work on any computer"
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-slides-guide/lesson-5/export-menu.mp4",
            "alt": "The Slides export menu open, listing PDF, Webpage as HTML, PowerPoint with current fonts, and PowerPoint with basic fonts, annotated that basic fonts work on any computer.",
            "label": "Four ways out, and two of them are PowerPoint."
          },
          {
            "type": "text",
            "content": "Slides exports narrower than Claude Design does. There is no PNG, no video, and no send to Miro or Claude Code from here. If you have read about those, you read about Design, which is a different tile."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What is actually inside the file"
          },
          {
            "type": "text",
            "content": "A five-slide deck exported as a 26.6 kB .pptx. That size is already the answer, because flattened images would run to megabytes. Unpacked and inspected, the file contains:"
          },
          {
            "type": "list",
            "items": [
              "Live text throughout. Every headline and caption is a real text run, not a picture of one",
              "Fourteen separate shapes on a single slide. The cards are individual objects you can move",
              "No image files anywhere. Nothing was flattened",
              "16:9 widescreen, a proper slide master, and a speaker-notes slide for each slide"
            ]
          },
          {
            "type": "text",
            "content": "The claim holds. You can open the deck in PowerPoint or Keynote and edit it like anything else."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "The font choice may mean less than it looks",
            "content": "On an unbranded deck, current fonts exported Georgia and Helvetica, which exist on every machine anyway. The elegant serif on screen did not travel. Test this on your own branded deck before promising a client that their typeface survives, and when in doubt send basic fonts, which is predictable.",
            "icon": "warning"
          },
          {
            "type": "completion",
            "title": "You can hand a deck over",
            "items": [
              "Know the four export paths and their limits",
              "Know the PowerPoint file is genuinely editable",
              "Know to verify fonts on your own brand before promising anything"
            ],
            "message": "Course complete. The Claude Docs course covers the writing half of this decision."
          }
        ]
      }
    ]
  },
  {
    "id": "claude-explore-course",
    "slug": "claude-explore-guide",
    "title": "Claude Explore Course",
    "description": "Explore is a new page in Claude for finding artifacts other people made and copying them into your own workspace. Learn what Make your own actually copies, why sharing with your company is not always enough to get listed, and what the featured artifacts have in common.",
    "excerpt": "A 4-lesson path through Claude's Explore page, written from real use in a company workspace in its first week. Covers the two tabs, the copy flow step by step, the admin setting that decides what gets listed, and what makes an artifact worth copying.",
    "tool": "Claude Explore",
    "useCase": "Learning Path",
    "skillLevel": "Beginner",
    "designDomain": "UX Design",
    "readTime": 14,
    "author": "Design Team",
    "publishedDate": "2026-12-12",
    "lastUpdatedDate": "2026-12-12",
    "status": "ready",
    "thumbnail": "/images/logos/simple-icons/anthropic.svg",
    "tags": [
      "claude-explore",
      "anthropic",
      "artifacts",
      "learning-path",
      "sharing",
      "collaboration"
    ],
    "relatedPatterns": [
      "collaborative-ai",
      "trust-calibration",
      "safe-exploration"
    ],
    "lessonCount": 4,
    "content": "",
    "lessons": [
      {
        "id": "lesson-1",
        "title": "What Explore Is",
        "duration": 3,
        "order": 1,
        "module": "foundations",
        "sections": [
          {
            "type": "intro",
            "content": "Explore is a gallery of working artifacts you can use as they are, or copy and change."
          },
          {
            "type": "text",
            "content": "Anthropic shipped Explore in beta on December 9, 2026. It sits in the Claude sidebar with a Beta badge, between Design and Plugins, and it works on the web and in Claude Desktop, not on mobile."
          },
          {
            "type": "text",
            "content": "Everything on it is an artifact: a dashboard, a calculator, a birthday card, a 3D city made of spreadsheet numbers. You are not looking at screenshots. Each one is the real, working thing, and one button gives you your own copy."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-1/featured-carousel.mp4",
            "alt": "The top of the Explore page, sped up: a large carousel cycles through featured artifacts including a photo editor called Vignette, an interactive film about the Battle of Trafalgar and a signable birthday card, with the maker's name and an Open button underneath.",
            "label": "The featured carousel on the Everyone tab, sped up. Every slide is a live artifact, not a video of one."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Two tabs, two different things"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Your company's tab",
                "content": "Named after your organization. Artifacts your teammates made and added to Explore. Only on Team and Enterprise plans, and only if your admin has it switched on."
              },
              {
                "label": "Everyone",
                "content": "A small collection Anthropic picked. During the beta nobody can submit to it. On the web it can be browsed with or without signing in, except in the EU and the UK."
              }
            ]
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "How the Everyone tab is laid out"
          },
          {
            "type": "text",
            "content": "Under the carousel, a picker reads: I'm in the mood for anything. Below it, artifacts are grouped by what they are for, not by who made them: Team tools, Creative tools and Personal tools."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-1/mood-collections.webp",
            "alt": "The Explore page with a heading reading I'm in the mood for anything, above three cards: Team tools, plan work and celebrate wins together; Creative tools, play with photos, color, and type; Personal tools, handy helpers for everyday projects.",
            "label": "Browse by mood, then by purpose. It is closer to a shop window than a search results page."
          },
          {
            "type": "text",
            "content": "Further down come themed collections, such as Learning about the world around us and Places you can step into. Each card shows a preview, a title, one plain line about what you can do with it, and the maker."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-1/collection-cards.webp",
            "alt": "A collection titled Learning about the world around us, with three cards: Deep Time, a geological simulator; Living Cutaways, animated cross sections of famous buildings; and Kerr Black Hole, a ray-traced black hole you can orbit.",
            "label": "A collection. Notice that every description says what you can do, not what the thing is."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The detail view"
          },
          {
            "type": "text",
            "content": "Click any artifact and it opens full size, still working, with a panel on the right. That panel is where the decisions are."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-1/detail-view.webp",
            "alt": "An artifact opened from Explore. On the left the Signable E-Card loads with the title The Birthday Spectacular. On the right: the maker Felix Rieseberg, at Anthropic, edited Dec 9; a one-line description; a Make your own button, a heart with 2.2K, and a copy-link button; then Created by Anthropic staff, Learn more, Report; then Prompt to try, with the original prompt and a Try in Claude link.",
            "label": "The detail view: maker, pitch, Make your own, a like count, Report, and the prompt that made it."
          },
          {
            "type": "list",
            "items": [
              "Make your own: copies the working artifact into your workspace",
              "The heart: a like count, so you can see what other people found useful",
              "Report: for anything that should not be there",
              "Prompt to try: the maker's original prompt, with Try in Claude to start fresh from it"
            ]
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "Not available everywhere",
            "content": "Explore is not available in HIPAA-ready organizations, and some settings are limited for organizations using customer-managed keys or zero data retention. If you cannot see it on a Team or Enterprise plan, your admin may have it switched off.",
            "icon": "info"
          },
          {
            "type": "completion",
            "title": "You know what Explore is",
            "items": [
              "Know the difference between your company's tab and Everyone",
              "Know every card is a working artifact",
              "Know what the detail panel offers"
            ],
            "message": "Next: copy one and make it yours."
          }
        ]
      },
      {
        "id": "lesson-2",
        "title": "Make Your Own: What a Copy Gets You",
        "duration": 4,
        "order": 2,
        "module": "workflows",
        "sections": [
          {
            "type": "intro",
            "content": "Make your own gives you a working copy you can change, not a picture of one."
          },
          {
            "type": "text",
            "content": "Every featured artifact has two buttons side by side: Open, which uses it as it is, and Make your own, which copies it. The example here is Sheet City, a real spreadsheet whose numbers rise into a city of towers."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-2/featured-artifact.webp",
            "alt": "A featured artifact panel for Sheet City, by Felix Rieseberg, described as a real spreadsheet whose numbers rise into a city of towers, with Open and Make your own buttons beside a 3D preview of spreadsheet cells as buildings.",
            "label": "Open uses it. Make your own copies it."
          },
          {
            "type": "steps",
            "steps": [
              {
                "number": 1,
                "title": "Click Make your own",
                "content": "On the featured panel or in the detail view. Both do the same thing."
              },
              {
                "number": 2,
                "title": "Read the confirmation",
                "content": "A window asks you to check that you trust the artifact before using your copy, and names the maker. Your copy links back to theirs, so the credit travels with it."
              },
              {
                "number": 3,
                "title": "Your copy opens",
                "content": "It opens straight away under the same name with (Copy) on the end, and a note reads: You're now viewing your copy. It also goes to the top of your recents."
              },
              {
                "number": 4,
                "title": "Change it",
                "content": "Use the Chat button to ask Claude for changes, or work the artifact directly. It is private to you until you share it."
              }
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-2/confirm-copy.webp",
            "alt": "A dialog reading: Make your own copy of Sheet City? Check that you trust it before using your copy. Below, @felix, made this artifact, your copy links back to it. Buttons: Cancel and Make your own.",
            "label": "The trust check. A copy runs the maker's code, so copy from people you would trust with a file."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Proof that it really works"
          },
          {
            "type": "text",
            "content": "In the copy, click a rooftop, type a number and press Enter. Here, rent per month goes from 2,400 to 3,000. Every rent building rises to match, and the profit row drops: minus 340 becomes minus 940, and 540 becomes minus 60. One input changed and the whole sheet followed."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-2/copy-before.webp",
            "alt": "Sheet City in your own copy with 3000 being typed into the rent per month cell. The buildings have not changed yet, and the profit row still reads minus 340 and minus 240.",
            "label": "Typing 3,000 into rent per month. Nothing has recalculated yet: profit still reads minus 340."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-2/copy-after.webp",
            "alt": "The same copy after typing 3,000 into rent per month: the rent row of buildings has risen and the profit row has dropped, with values such as minus 940 and minus 840.",
            "label": "After pressing Enter. The rent row rises and the profit row falls with it."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What comes across, and what does not"
          },
          {
            "type": "list",
            "items": [
              "The artifact's files always come across. That is the working thing itself",
              "From the Everyone tab, saved data does not. Copying the birthday card gave a note reading: data from the original wasn't copied. You get the card, not the signatures already on it",
              "From your own company's tab, saved data you can see does come across",
              "Comments never come across, and some uploaded files may not"
            ]
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Two routes, not one",
            "content": "Make your own copies the finished artifact. Try in Claude, under Prompt to try in the detail view, starts a new conversation from the maker's original prompt instead. Copy when you want the thing. Start from the prompt when you want something like it, built your way.",
            "icon": "tip"
          },
          {
            "type": "completion",
            "title": "You can make one yours",
            "items": [
              "Know the four steps of Make your own",
              "Know a copy is a working artifact you can change",
              "Know public copies arrive without their saved data"
            ],
            "message": "Next: getting your own work onto Explore."
          }
        ]
      },
      {
        "id": "lesson-3",
        "title": "Getting Your Work on Explore",
        "duration": 4,
        "order": 3,
        "module": "polish",
        "sections": [
          {
            "type": "intro",
            "content": "Sharing an artifact with your company does not always put it on Explore. Your admin's setting decides."
          },
          {
            "type": "text",
            "content": "Open your company's tab for the first time and it may well be empty. The banner explains the deal: find what teammates shared, use it or copy it, and add or remove yours in Share."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-3/team-banner.webp",
            "alt": "The company tab of Explore with a banner reading: See what your team is making. Find dashboards, docs, and tools your teammates shared. Use one as it is, or make your own copy. Add or remove yours in Share. Below, an empty state reads Share the first artifact, with a Create artifact button.",
            "label": "An empty company tab. Nothing shows until something qualifies."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What qualifies"
          },
          {
            "type": "text",
            "content": "Only artifacts shared with your whole organization, a group, or by public link can appear. Anything set to Only you never shows, whatever else you do."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The setting that decides the rest"
          },
          {
            "type": "text",
            "content": "An owner picks one of three options under Organization settings, Artifacts, What shows on Explore. Ask yours which one you are on, because it changes what you have to do."
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "All artifacts",
                "content": "The Team default. Everything that qualifies shows, new and old. You only act to take something off."
              },
              {
                "label": "New artifacts",
                "content": "Shows artifacts made after the switch. Older ones wait in a private Add to Explore section until you add them."
              },
              {
                "label": "Only what members add",
                "content": "Nothing shows until its maker turns on Show on Explore, or an owner adds it."
              }
            ]
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Adding your own"
          },
          {
            "type": "text",
            "content": "Under the other two settings, the company tab can show a section only you can see: Add to Explore. It lists your artifacts that already qualify. Hover a card, click Add, and it moves up into the listing with your name and its last-edited date."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-3/company-tab-redrawn.webp",
            "alt": "A redrawn company tab named AIUX: three listed artifacts at the top, a large Sign-up dashboard and two smaller cards, Pricing calculator and Design review guide, each with a maker and an edited date. Below, a dashed section titled Add to Explore, only you can see this section, holds four cards marked Shared with your organization, the first showing an Add button.",
            "label": "Redrawn with example artifacts. Listed work at the top, your not-yet-listed work in the private section below."
          },
          {
            "type": "text",
            "content": "The same switch lives in Share. Open Share on any artifact and there is an Explore row under the access setting. On a copy, the window also carries the credit line: Based on the original, by its maker."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-3/share-window-redrawn.webp",
            "alt": "A redrawn Share window for Signable E-Card (Copy): an invite field, the owner, access set to Only you with a Share with AIUX button, then rows for Explore and Export, and a line reading Based on Signable E-Card by @felix.",
            "label": "Redrawn. The Explore row in Share, and the credit line every copy carries."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Taking something off"
          },
          {
            "type": "list",
            "items": [
              "Open the three-dot menu on its card in Explore and choose Remove from Explore, or turn off Show on Explore in Share",
              "Removing it from Explore does not change who can open it. Anyone with access before still has it",
              "If an admin removes your artifact, you cannot put it back yourself"
            ]
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Listed means on display",
            "content": "Adding an artifact does not widen who can open it, but it does put it in front of everyone at your company who browses. Before you add a work-in-progress, decide whether you want the whole company finding it.",
            "icon": "warning"
          },
          {
            "type": "text",
            "content": "Featured spots are separate. Owners, admins and anyone they choose can feature up to 15 artifacts at the top of your company's tab. Makers are not told when their work is featured."
          },
          {
            "type": "completion",
            "title": "You can get your work listed",
            "items": [
              "Know only company-wide, group or link-shared artifacts qualify",
              "Know which of the three admin settings you are on",
              "Know how to add and remove your own"
            ],
            "message": "Next: what makes an artifact worth copying."
          }
        ]
      },
      {
        "id": "lesson-4",
        "title": "What Makes an Artifact Worth Copying",
        "duration": 3,
        "order": 4,
        "module": "practices",
        "sections": [
          {
            "type": "intro",
            "content": "On Explore, the prompt behind your artifact is part of what you publish."
          },
          {
            "type": "text",
            "content": "At the bottom of the Everyone tab, a section called Make yours next puts a maker's original prompt into a message box, ready to send. Someone else's first step is your words."
          },
          {
            "type": "image",
            "src": "/images/guides/claude-explore-guide/lesson-4/make-yours-next.webp",
            "alt": "A section titled Make yours next, start from a creator's prompt and change what you like. A message box holds the prompt: Make a birthday card my team can sign together. Below, the source artifact Signable E-Card by Felix Rieseberg, and thumbnails of other artifacts to start from.",
            "label": "Make yours next: the prompt is the handoff."
          },
          {
            "type": "text",
            "content": "Look across the featured artifacts and the same habits show up every time. Use them as a checklist before you add anything to your company's tab."
          },
          {
            "type": "list",
            "items": [
              "A title that names the thing. Sheet City, Kudos Garden, Team Standup. Not Untitled design or v3 final",
              "One line that says what you can do with it. A geological simulator: create and simulate your own geological events over millions of years",
              "A preview that does something in the first second. The carousel plays artifacts live, so a still opening screen loses to one that moves",
              "A prompt someone else can reuse. Make a birthday card my team can sign together works for anyone. A prompt full of your project's names works for nobody",
              "It works when it arrives empty. Public copies arrive without saved data, so give it sample content or an empty state that explains itself",
              "A way to learn more. Sheet City carries a What is this? link to the explainer behind it"
            ]
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Write the prompt like a brief",
            "content": "Treat the prompt as the spec a stranger will build from. Say who it is for and what it has to do, and leave out what only makes sense inside your team. The detail view prints it under Prompt to try for anyone to reuse.",
            "icon": "tip"
          },
          {
            "type": "text",
            "content": "Several of the showpieces, Sheet City among them, are built with HTML-in-Canvas, a new way for artifacts to mix ordinary page elements with 3D and drawn graphics. You do not need it to get listed, but it explains why the featured work looks the way it does."
          },
          {
            "type": "completion",
            "title": "Course complete",
            "items": [
              "Know the prompt travels with your artifact",
              "Know the six habits featured artifacts share",
              "Know to design for a copy that arrives empty"
            ],
            "message": "Course complete. The Claude Design course covers building the artifacts worth sharing."
          },
          {
            "type": "further-reading",
            "title": "Further reading",
            "links": [
              {
                "title": "Use Explore to find and make your own artifacts",
                "url": "https://support.claude.com/en/articles/18944521",
                "source": "Claude Help Center"
              },
              {
                "title": "Manage Explore on Team and Enterprise plans",
                "url": "https://support.claude.com/en/articles/18944548",
                "source": "Claude Help Center"
              },
              {
                "title": "Explore is now in beta",
                "url": "https://claude.com/changelog/explore-is-now-in-beta",
                "source": "Claude changelog"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "designing-ai-agents-course",
    "slug": "designing-ai-agents",
    "nextCourseSlug": "ai-evals-for-designers",
    "title": "Designing AI Agents",
    "description": "An agent does not just answer. It acts for people: it files the receipt, edits the file, sends the email. That turns every screen around it into a question of permission, visibility and repair. This course follows one agent through its working life: how much it may do, the plan it shows, the work, the record it leaves, and the moment it gets stuck.",
    "excerpt": "A 6-lesson course for designers and founders whose products take actions. Built on 13 AIUX patterns, with examples from Claude Code, Cursor, Gemini and ChatGPT deep research, Figma, Notion and Zapier.",
    "tool": "AI Agents",
    "useCase": "Learning Path",
    "skillLevel": "Intermediate",
    "designDomain": "Product Design",
    "readTime": 28,
    "author": "Design Team",
    "publishedDate": "2026-12-14",
    "lastUpdatedDate": "2026-12-14",
    "status": "ready",
    "thumbnail": "/images/og/og-pattern-default.png",
    "tags": [
      "ai-agents",
      "agentic-ux",
      "autonomy",
      "human-in-the-loop",
      "audit-trail",
      "error-recovery",
      "learning-path"
    ],
    "relatedPatterns": [
      "autonomy-spectrum",
      "intent-preview",
      "agent-status-monitoring",
      "action-audit-trail",
      "escalation-pathways"
    ],
    "lessonCount": 6,
    "content": "",
    "lessons": [
      {
        "id": "lesson-1",
        "title": "Decide How Much It May Do",
        "duration": 5,
        "order": 1,
        "module": "agents-before",
        "sections": [
          {
            "type": "intro",
            "content": "An agent is AI that does things, not just says things. The first design decision is how much it may do without asking."
          },
          {
            "type": "text",
            "content": "When an assistant answers a question badly, the person reads the answer and ignores it. When an agent files a receipt in the wrong folder, books the wrong room or emails the wrong client, the mistake has already happened by the time anyone reads about it.\n\nThat is the whole difference, and it moves the design work. With a chat assistant you design what the AI says. With an agent you design what it is allowed to do, what it shows before and after, and how people get out when it goes wrong. This course follows one agent through that life: before it acts, while it works, after it acts, and when it gets stuck."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Autonomy is a dial, set per action"
          },
          {
            "type": "text",
            "content": "\"Do you trust it?\" is the wrong question, because nobody trusts anything that broadly. People happily let an agent rename files and would never let it email their biggest client unread. So the setting belongs on each kind of action, not on the agent as a whole."
          },
          {
            "type": "image",
            "src": "/images/examples/autonomy-spectrum/claude-code-autonomy.webp",
            "alt": "Claude Code's permissions screen with four tabs, Allow, Ask, Deny and Workspace, and a list of rules under Allow such as running tests and committing code.",
            "label": "Claude Code: permission is set per action, not per agent. Each rule sits under Allow, Ask or Deny."
          },
          {
            "type": "text",
            "content": "Cursor splits it by mode instead: in Ask mode the AI only answers, and in Agent mode it edits files. Both work, because in both the person can see which setting they are in before anything happens."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Four settings, and each must behave differently"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Suggest",
                "content": "The agent drafts, the person does it. A reply written for you to send yourself."
              },
              {
                "label": "Propose and confirm",
                "content": "The agent prepares the action and waits for a yes. The meeting is filled in, the invite is not sent."
              },
              {
                "label": "Act and tell",
                "content": "The agent does it, then says what it did, with undo right there. Twelve receipts filed, with a link to put them back."
              },
              {
                "label": "Act alone",
                "content": "The agent does it and writes it down, and nobody is told at the time. Only for actions that are cheap and easy to reverse."
              }
            ]
          },
          {
            "type": "text",
            "content": "A simple test for your own product: if two settings lead to the same screens, it is a fake choice. People notice, and stop believing any of the settings mean anything."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "How to pick the setting for an action"
          },
          {
            "type": "list",
            "items": [
              "What a mistake costs. A mislabelled receipt is cheap. A wrong payment is not.",
              "Whether it can be undone, and by whom. A renamed file comes back in one click. A sent email never does.",
              "Who else sees it. Anything another person will receive in the user's name starts at Propose and confirm, whatever the other two answers are."
            ]
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Start low, and let it earn the rest"
          },
          {
            "type": "text",
            "content": "New actions start at a low setting and move up on evidence. The evidence is how often the agent was right, not how often it was used. \"You approved 48 of its last 50 filings without changes\" is a reason to offer Act and tell. \"Used 300 times\" is not: a person can approve 300 things they never read."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Autonomy creep",
            "content": "Agents drift above what people agreed to. A new kind of action quietly inherits an old setting, or \"Always allow\" is the only button that makes the prompts stop. Every new kind of action starts at the lowest setting, and turning a setting down must be as easy to find as turning it up.",
            "icon": "warning"
          },
          {
            "type": "text",
            "content": "Patterns behind this lesson: [Autonomy Spectrum](/patterns/autonomy-spectrum) and [Trust Calibration](/patterns/trust-calibration)."
          },
          {
            "type": "completion",
            "title": "You can set the dial",
            "items": [
              "Know why the setting belongs on each action",
              "Know the four settings and what makes each one real",
              "Know what earns an agent more freedom"
            ],
            "message": "Next: what to show before it runs."
          }
        ]
      },
      {
        "id": "lesson-2",
        "title": "Show the Plan Before It Runs",
        "duration": 5,
        "order": 2,
        "module": "agents-before",
        "sections": [
          {
            "type": "intro",
            "content": "A plan preview is only worth having if it is the plan that will run, and the person can change it."
          },
          {
            "type": "text",
            "content": "Before an agent does anything that matters, it should show what it understood and what it is about to do. Most products have something like this. Most of them are a confirmation dialog with a summary on top, and people learn to click straight through it within a week."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What a useful plan shows"
          },
          {
            "type": "list",
            "items": [
              "How it read the goal, in one sentence the person can disagree with",
              "The assumptions it made. This is the part people correct most, so put it near the top",
              "The steps, and what each one changes",
              "The result in numbers: \"archives 40 threads\", not \"tidies your inbox\"",
              "For long or paid runs, roughly how long it will take and what it will cost",
              "The last step where stopping costs nothing"
            ]
          },
          {
            "type": "text",
            "content": "Money deserves a limit of its own, set before anything runs, because an agent that works for an hour can spend for an hour. Devin puts the cap on every message the person sends, and says in advance what happens when the money runs out."
          },
          {
            "type": "image",
            "src": "/images/guides/designing-ai-agents/lesson-2/devin-usage-limit.webp",
            "alt": "Devin's usage settings. A Message usage limit field reads 20 dollars, described as the maximum Devin can use per message you send. Beside it, On-demand usage shows 0 dollars used and 0 remaining, with the note: Sessions will pause when your included quota is exceeded.",
            "label": "Devin (December 2026): a spending cap per message, and a plain promise of what happens at the limit. The run pauses; it does not quietly keep going."
          },
          {
            "type": "image",
            "src": "/images/examples/geminiresearchplan.mp4",
            "alt": "Gemini Deep Research showing a research plan, split into phases with goals and research tasks under each, before any research has started.",
            "label": "Gemini Deep Research writes its plan first. The person can change it before anything runs."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Let people edit the plan, not only approve it"
          },
          {
            "type": "text",
            "content": "If the only buttons are Approve and Cancel, everyone approves. Editing is what turns a preview into a conversation. Let people reword a step, delete one or add one, and run only what is left. Gemini's plan above works this way: the person changes the plan in plain words before any research starts."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Make saying no a real option"
          },
          {
            "type": "text",
            "content": "Approval only means something if refusing is easy. If cancelling throws the work away, people approve things they have doubts about rather than start again. Let them reject one step and keep the rest, and keep their edits if they come back later."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "The cosmetic preview",
            "content": "A reassuring summary that does not match what actually runs is worse than no preview, because it teaches people to trust the wrong thing. The preview has to come from the same plan the agent carries out. If the agent changes course halfway, it says so and asks again.",
            "icon": "warning"
          },
          {
            "type": "text",
            "content": "Patterns behind this lesson: [Intent Preview](/patterns/intent-preview), [Plan Summary](/patterns/plan-summary) and [Human-in-the-Loop](/patterns/human-in-the-loop)."
          },
          {
            "type": "completion",
            "title": "You can design the plan",
            "items": [
              "Know the six things a plan should show",
              "Know why editing beats approving",
              "Know how to spot a cosmetic preview"
            ],
            "message": "Next: what people see while it works."
          }
        ]
      },
      {
        "id": "lesson-3",
        "title": "Let People Watch Without Babysitting",
        "duration": 4,
        "order": 3,
        "module": "agents-during",
        "sections": [
          {
            "type": "intro",
            "content": "Good status lets people walk away and come back. Bad status keeps them watching."
          },
          {
            "type": "text",
            "content": "Once a person hands over a long task, they have a new worry: is it going well? There are two easy ways to get this wrong. Silence, so people keep checking. Or a stream of updates about every step, so people stop reading them."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Three levels of attention"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Ambient",
                "content": "Always there, never asks for anything. A badge or a quiet line: running, 3 of 8 done."
              },
              {
                "label": "Glanceable",
                "content": "A panel people open when they want to. The current step, what is finished, what comes next."
              },
              {
                "label": "Interrupting",
                "content": "A notification. Only when the agent needs a decision, or something has gone wrong."
              }
            ]
          },
          {
            "type": "image",
            "src": "/images/examples/openairesearchprogress.mp4",
            "alt": "ChatGPT deep research showing a quiet feed of what it is searching for and what it has found so far, with Searching at the bottom.",
            "label": "ChatGPT deep research: a calm feed of what it is checking, then the finished report."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Interruptions are a budget"
          },
          {
            "type": "text",
            "content": "Every interruption that turns out not to matter teaches people to ignore the next one, including the one that did matter. Interrupt for decisions and for failures. Progress belongs in the ambient and glanceable levels."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Design for coming back"
          },
          {
            "type": "text",
            "content": "Most people will not watch. They come back an hour later. Give them a short summary in this order: what needs them, what went wrong, what got done. Lead with what is waiting for them, not with a list of everything that went well."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Always show a stop button",
            "content": "A long run needs a visible way to stop it, at every moment. And when someone presses it, say what stopping leaves behind: which steps finished, which did not, and whether anything is half done.",
            "icon": "lightbulb"
          },
          {
            "type": "text",
            "content": "Pattern behind this lesson: [Agent Status & Monitoring](/patterns/agent-status-monitoring)."
          },
          {
            "type": "completion",
            "title": "You can design the waiting",
            "items": [
              "Know the three levels of attention",
              "Know what is worth an interruption",
              "Know what to show someone coming back"
            ],
            "message": "Next: working on the same thing at the same time."
          }
        ]
      },
      {
        "id": "lesson-4",
        "title": "Share the Work Without Fighting Over It",
        "duration": 4,
        "order": 4,
        "module": "agents-during",
        "sections": [
          {
            "type": "intro",
            "content": "When a person and an agent work on the same thing, each part has one owner at a time, and the person always wins."
          },
          {
            "type": "text",
            "content": "More and more agents work inside the thing people are already working on: the document, the canvas, the spreadsheet. That is better than a separate chat window. It also means two editors on one piece of work, and people need to know who is doing what."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Rules for working side by side"
          },
          {
            "type": "list",
            "items": [
              "Show which part the agent is working on, while it works",
              "A person's edit in that part wins at once. The agent never types over it",
              "Hand control back clearly, in both directions: your turn, my turn",
              "If both changed the same thing, show both versions. Never merge them quietly"
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/designing-ai-agents/lesson-4/figma-make-shared-edit.mp4",
            "alt": "Figma Make builds a Launch week checklist card from a short request. The person then edits the title directly on the design to Acme 2.0 launch, and the chat records the change. Asked to add a fifth task, the AI adds Update the help centre marked Unassigned and keeps the person's new title.",
            "label": "Figma Make (December 2026): the person edits the design directly, the AI notes the edit, then builds on it without undoing it."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Put the agent where the work is"
          },
          {
            "type": "text",
            "content": "An agent in a chat panel next to the work makes people copy and paste between two places. An agent inside the work can act on what the person has selected, and show the change where it happened. Notice the AI did not invent an owner it was not told about: it wrote Unassigned."
          },
          {
            "type": "image",
            "src": "/images/guides/designing-ai-agents/lesson-4/notion-edit-in-place.mp4",
            "alt": "In Notion, a paragraph of meeting notes is selected and Edit with AI is chosen from the selection menu. Asked for a to-do list with owners first, Notion AI shows its edit in place: the old text struck through, the new checklist in blue, one task marked Unassigned, and undo and accept buttons. Accepting leaves a clean four-item checklist.",
            "label": "Notion (December 2026): the AI edits the selected text in place, shows the change as tracked edits, and waits for undo or accept."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "A chat panel is not the same thing",
            "content": "Docking a chat window to the side of your product does not put the agent in the work. Two tests: can it act on what the person has selected, and can they see the change where it happened, not only in the chat?",
            "icon": "warning"
          },
          {
            "type": "text",
            "content": "Patterns behind this lesson: [Mixed-Initiative Control](/patterns/mixed-initiative-control), [Workspace-Native Agents](/patterns/workspace-native-agents) and [Collaborative AI](/patterns/collaborative-ai)."
          },
          {
            "type": "completion",
            "title": "You can share the work",
            "items": [
              "Know the four rules for working side by side",
              "Know why the person's edit always wins",
              "Know the difference between in the work and next to it"
            ],
            "message": "Next: the record it leaves behind."
          }
        ]
      },
      {
        "id": "lesson-5",
        "title": "Leave a Record People Can Read and Undo",
        "duration": 4,
        "order": 5,
        "module": "agents-after",
        "sections": [
          {
            "type": "intro",
            "content": "A record of what the agent did only counts if a person can answer \"what did it change, and why?\" in seconds, and undo it from there."
          },
          {
            "type": "text",
            "content": "When an agent acts on its own, the record is the only place anyone can check its work. Most activity logs are written for the people who built the product. The person who owns the inbox needs something else."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What each entry needs"
          },
          {
            "type": "list",
            "items": [
              "What changed, in the person's words: \"Moved 12 receipts to Travel\"",
              "Why: the request or rule that caused it",
              "Which task it belonged to, and when",
              "Whether it can be undone, with the undo right there"
            ]
          },
          {
            "type": "image",
            "src": "/images/examples/zaptrial2.mp4",
            "alt": "Zapier's run history for a two-step automation, a new Gmail email creating a Google Sheets row, with each step marked successful and a panel showing the data that went in and came out.",
            "label": "Zapier keeps every run, and for each step shows what went in and what came out."
          },
          {
            "type": "image",
            "src": "/images/examples/githubactions.webp",
            "alt": "A GitHub Actions run with every step listed, a status icon and a duration for each.",
            "label": "GitHub Actions lists every step with its status and timing. Thorough, but it takes reading to answer \"what changed?\""
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Group by task, not by time"
          },
          {
            "type": "text",
            "content": "A plain timeline mixes five tasks together. Group entries under the goal they served, so \"undo everything from this morning's inbox clean-up\" is one action, not forty."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "The write-only log",
            "content": "A log nobody can search or filter is there for show. If a person cannot find what the agent did to one client's file in under a minute, it is not doing the job.",
            "icon": "warning"
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Show what it learned"
          },
          {
            "type": "text",
            "content": "If an agent changes how it behaves after a correction, people should be able to see what it took away, and change it. Keep one-time fixes separate from standing rules, so a correction for one client does not quietly become the rule for every client."
          },
          {
            "type": "image",
            "src": "/images/guides/designing-ai-agents/lesson-5/chatgpt-memory-updated.mp4",
            "alt": "A person asks ChatGPT to always put the owner's name first when summarising meeting notes. ChatGPT replies with a small Memory updated note above its answer and an example list in the new format.",
            "label": "ChatGPT (December 2026): a small Memory updated note says a lesson was saved, at the moment it happens. One click opens what it remembers."
          },
          {
            "type": "callout",
            "calloutType": "warning",
            "title": "Saying it remembers when it does not",
            "content": "\"I'll remember that\" is a promise. Only say it when it is saved somewhere the person can find, read and delete.",
            "icon": "warning"
          },
          {
            "type": "text",
            "content": "Patterns behind this lesson: [Action Audit Trail](/patterns/action-audit-trail), [Agent Reflection & Learning](/patterns/agent-reflection-learning) and [Selective Memory](/patterns/selective-memory)."
          },
          {
            "type": "completion",
            "title": "You can design the record",
            "items": [
              "Know the four things every entry needs",
              "Know why entries group by task",
              "Know how to show what the agent learned"
            ],
            "message": "Next: what happens when it gets stuck."
          }
        ]
      },
      {
        "id": "lesson-6",
        "title": "Stop and Ask Before the Point of No Return",
        "duration": 6,
        "order": 6,
        "module": "agents-fail",
        "sections": [
          {
            "type": "intro",
            "content": "An agent that knows when to stop is doing its job. It stops before the step that cannot be undone, and hands over everything it knows."
          },
          {
            "type": "text",
            "content": "Agents get stuck in three ways. The request is unclear. The next step is risky. Or something broke. Each needs a different way out, and all three need to be designed, not left to an error message."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Unclear: ask, with a suggestion"
          },
          {
            "type": "text",
            "content": "When the request could mean two things, the agent asks one question and offers its best guess. \"I'd archive these 40 threads older than a year. Go ahead?\" is easy to answer. \"What would you like me to do with these?\" hands the work back."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Risky: pause before the step, not after"
          },
          {
            "type": "text",
            "content": "Every task has a point after which it cannot be taken back: the send, the payment, the overwrite. That is where the agent stops, and says how much is about to change."
          },
          {
            "type": "image",
            "src": "/images/examples/notionaiscope.mp4",
            "alt": "Notion's AI autofill for a Description column, with a Try on this view button, and a confirmation reading Fill Description for all pages in Tasks? This will replace all existing values, including manual edits.",
            "label": "Notion offers to try on one view first, and warns before filling every page: this will replace existing values, including manual edits."
          },
          {
            "type": "text",
            "content": "Notice the two things Notion does. It offers a small version first, and its warning names the worst part, the manual edits, in plain words. That is the whole pattern in one screen."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Broken: give a way out"
          },
          {
            "type": "list",
            "items": [
              "Say what failed in the person's words, not the system's",
              "Say what got done and what did not, so nothing is left half finished in secret",
              "Offer a next step: try a different way, finish the part that worked, or pass it to a person",
              "Make \"Try again\" try something different. Repeating the same failure is not a retry"
            ]
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Handing over to a person"
          },
          {
            "type": "text",
            "content": "Sometimes the right exit is a human: a colleague, a manager, support. Pass on the state, not just the task: what was asked, what the agent tried, and where it stopped. A handoff that makes someone start from the beginning is not a handoff. And warn early. Handing someone the controls a second before it goes wrong is not help."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "Ask on stakes, not only on doubt",
            "content": "Agents usually ask when they are unsure. They should also ask when they are sure but the stakes are high. A confident agent about to email 2,000 customers should still stop.",
            "icon": "lightbulb"
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The whole course on one page"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Before it acts",
                "content": "A setting per action. A plan the person can edit, with the result in numbers and the point of no return marked."
              },
              {
                "label": "While it works",
                "content": "Quiet status people can look into, interruptions only for decisions and failures, and a stop button at every moment."
              },
              {
                "label": "Side by side",
                "content": "One owner per part at a time. The person's edit always wins. The agent works inside the thing, not next to it."
              },
              {
                "label": "After it acts",
                "content": "A record grouped by task, in plain words, with undo. What it learned is visible and editable."
              },
              {
                "label": "When it is stuck",
                "content": "Ask with a suggestion. Stop before the point of no return. Fail with a way out, and hand over everything it knows."
              }
            ]
          },
          {
            "type": "text",
            "content": "Patterns behind this lesson: [Escalation Pathways](/patterns/escalation-pathways), [Graceful Handoff](/patterns/graceful-handoff) and [Error Recovery](/patterns/error-recovery)."
          },
          {
            "type": "completion",
            "title": "Course complete",
            "items": [
              "Know the three ways an agent gets stuck",
              "Know where the point of no return goes",
              "Know what a good handoff passes on"
            ],
            "message": "Course complete. Use the table above as a checklist on your next agent design."
          }
        ]
      }
    ]
  },
  {
    "id": "ai-evals-course",
    "slug": "ai-evals-for-designers",
    "title": "AI Evals for Designers",
    "description": "An eval is a written standard for AI output and a repeatable way to check against it. Learn the method from zero, in design research terms, through one real study of an AI audit tool.",
    "excerpt": "A 5-lesson course for designers and PMs who have never run an eval. It follows one real study from start to finish: 41 screenshots, two reviewers, six failure types, an AI reviewer checked against a person, and two fixes measured on fresh examples. Every engineering term is introduced with what engineers call it.",
    "tool": "AI Evals",
    "useCase": "Learning Path",
    "skillLevel": "Beginner",
    "designDomain": "Product Design",
    "readTime": 25,
    "author": "Design Team",
    "publishedDate": "2026-10-28",
    "lastUpdatedDate": "2026-10-28",
    "status": "ready",
    "thumbnail": "/images/og/og-pattern-default.png",
    "tags": [
      "ai-evals",
      "evaluation",
      "llm-as-judge",
      "error-analysis",
      "design-research",
      "ai-quality",
      "learning-path"
    ],
    "relatedPatterns": [
      "confidence-visualization",
      "feedback-loops",
      "human-in-the-loop",
      "trust-calibration"
    ],
    "lessonCount": 5,
    "content": "",
    "lessons": [
      {
        "id": "lesson-1",
        "title": "What an Eval Is, and Why It Matters",
        "duration": 5,
        "order": 1,
        "module": "evals-why",
        "sections": [
          {
            "type": "intro",
            "content": "An AI feature can answer the same request differently every time, so the question \"is it good?\" needs a written standard and a way to check against it."
          },
          {
            "type": "text",
            "content": "Most of what designers ship behaves the same way every time. A button submits the form. A filter hides the rows that do not match. You can test it once, watch it work, and trust it the next day.\n\nAn AI feature does not work like that. Give it the same input twice and the wording, the order and sometimes the conclusion can change. Give it an input nobody planned for and it will still produce a confident answer. You cannot click through it once and call it done, because the next answer is a new answer."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "So how do you know if it is any good?"
          },
          {
            "type": "text",
            "content": "Usually someone tries a few examples, likes what they see, and the feature ships. That works until a user hits a case nobody tried. The team then argues about whether the answer was bad, because nobody wrote down what good looks like.\n\nAn **eval** fixes that. It has two parts:\n\n1. A written standard for what a good answer is, in plain words.\n2. A repeatable way to check real answers against that standard, so you can count how often the feature meets it and see whether a change made it better or worse."
          },
          {
            "type": "text",
            "content": "If that sounds like design research, it is. You recruit examples, watch what happens, take notes, cluster them, and write down what you learned. The only new part comes at the end: you can hand your written standard to an AI that applies it to hundreds of answers, and then check that it applies it the way you would."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "Checking AI output against a standard is an **evaluation**, almost always shortened to **eval** or **evals**. Hamel Husain and Shreya Shankar, whose evals FAQ this course draws on, describe evals as tests of whether the system does what you want. Model benchmarks with names like MMLU are a different thing: they compare models in general, and say little about your product."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The study this course follows"
          },
          {
            "type": "text",
            "content": "Every example in this course comes from one real study of the aiuxdesign.guide audit tool. You upload a screenshot of an AI product, and the tool returns a score, the design patterns that apply, and a list of **gaps**: things it says are missing or done badly, each with a fix.\n\nBefore the study, the tool already had a check. It ran three hand-picked chat screenshots, scored each answer 1 to 5 on five qualities chosen in advance, and used an AI to give those scores. Nobody had ever compared that AI's scores with a person's judgement."
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Before the study",
                "content": "3 screenshots, all chat and agent screens. Five 1-to-5 scores chosen up front. An AI scorer that had never been checked against a person."
              },
              {
                "label": "After the study",
                "content": "41 screenshots matched to what real users upload. A pass or fail verdict from a person on every audit. Six named types of failure with counts. An AI reviewer checked against the person on examples it had never seen."
              },
              {
                "label": "What it found",
                "content": "On the first careful review, 12 of 41 audits failed. Once each piece of advice was checked against a written rule, 94 of 116 gaps turned out to be guesses about things a single screenshot cannot show."
              }
            ]
          },
          {
            "type": "text",
            "content": "Those numbers are small on purpose. A study of 41 examples is enough to learn the method and find the biggest problems. The whole study cost about $30 in AI usage. The hard part was judgement, which is the part designers and PMs are already trained for."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Start by checking what your product keeps"
          },
          {
            "type": "text",
            "content": "You can only review answers that were saved. When the study began, the audit tool stored the AI's one-paragraph description of each screen, the product type and the score. It did not store the screenshot or the advice the person actually read. So there was no way to look back at real audits and judge them, and the study had to generate fresh ones.\n\nAsk for the input and the full answer to be saved at the spec stage, the same way you would ask for analytics events. Screenshots and chat logs can contain personal data, so agree with your team what is kept, for how long, and who can see it."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "Saving what goes in and what comes out is **logging** or **tracing**. A **trace** is the saved record of one AI interaction: the input, the output, and the steps in between."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Test the whole journey"
          },
          {
            "type": "text",
            "content": "The old check handed the audit a product type picked by hand. Real users never get that. In the live product, the tool first guesses what kind of product the screenshot shows, and that guess decides which patterns it checks.\n\nWhen the study ran every screenshot through the real steps, the guess was wrong on the very first example: a Claude Code agent session was labelled a \"reports and documents\" product. It also changed between runs. A Perplexity screen with citations was \"search and discovery\" on one run and \"chat interface\" on the next, so the same upload could get different advice on different days. A check that skips a step your users go through is testing a version of the product nobody uses."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "Testing every step the user goes through is **end-to-end evaluation**. Running the same input more than once to see if the answer changes tests **consistency**, sometimes called **non-determinism** when the answers differ."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The loop you will learn"
          },
          {
            "type": "text",
            "content": "The rest of the course walks through eleven steps in four phases: look at real answers, sort what you find, automate the check, and fix the product. Most of the steps are judgement work a designer or PM can own. Engineers are needed to save the data, run the product at scale, wire up the AI reviewer and ship the fix."
          },
          {
            "type": "image",
            "src": "/images/guides/ai-evals-for-designers/eval-loop.webp",
            "alt": "A diagram of eleven numbered steps in four phases. Look: save what the AI said, recruit your examples, run the real journey, review each answer pass or fail with a note, second reviewer then you make the call. Sort: sticky notes then an affinity map, pick one failure and write the rule down. Automate: judge each piece against the rule, keep half the examples back, brief an AI reviewer and check it agrees with you. Fix: fix the product, then run it all again, with an arrow looping back to step three. Each step has a box on the right with the engineering term.",
            "label": "The whole loop. Solid boxes are steps a designer or PM can own; dashed boxes need an engineer. The right column gives the engineering term for each step."
          },
          {
            "type": "completion",
            "title": "You know what an eval is",
            "items": [
              "An eval is a written standard plus a repeatable way to check answers against it",
              "It uses the same skills as design research",
              "It starts with saving real inputs and answers, and running the whole journey"
            ],
            "message": "Next: choosing examples and designing the screen you review them on."
          }
        ]
      },
      {
        "id": "lesson-2",
        "title": "Your Examples and Your Review Screen",
        "duration": 4,
        "order": 2,
        "module": "evals-look",
        "sections": [
          {
            "type": "intro",
            "content": "Pick your test examples the way you would recruit research participants, then design a review screen that makes judging each answer fast and fair."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Recruit examples like participants"
          },
          {
            "type": "text",
            "content": "You would not run a usability study with only your happiest customers. A test set deserves the same care. If every example is one the feature handles well, the check can only tell you it works.\n\nThe old audit check had three hand-picked chat screens. Real users mostly upload dashboards and chat threads, according to the site's own admin page. So the study built a set of 41 screenshots from four sources:"
          },
          {
            "type": "list",
            "items": [
              "3 screenshots from the old check, kept so the two could be compared",
              "13 stills from the pattern library",
              "14 frames taken from screen recordings of real AI products",
              "11 live pages captured fresh, including pricing, login and legal pages, a government homepage, dashboards and a mobile AI chat"
            ]
          },
          {
            "type": "text",
            "content": "Two kinds of example matter more than they look. The first is pages that should get **no** AI advice at all, such as a pricing page or a login form. If the tool invents AI problems there, you want to know. The second is messy captures. Some live pages came back with a cookie banner covering the screen, a welcome pop-up, or a \"Dashboard not found\" message. The study kept them, because real uploads are messy too.\n\nOne trap showed up early. The pattern-library images were chosen to show patterns done well, so a set made only from them leans positive. Mixing sources keeps the set closer to what users actually bring."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "The fixed collection of examples you test against is a **dataset** or **eval set**. Messy and awkward examples are **edge cases**. Examples that should produce nothing, like the pricing page, are **negative cases**."
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "How many to start with",
            "content": "Hamel Husain and Shreya Shankar's FAQ suggests a minimum setup of 30 minutes reviewing 20 to 50 outputs whenever you make a significant change. That is a good first target. The study used 41."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Design the review screen like any other tool"
          },
          {
            "type": "text",
            "content": "Reviewing 41 audits by scrolling through raw data is slow and tiring, and tired reviewers make inconsistent calls. So the study built a small review page, and it was designed with the same care as any internal tool:"
          },
          {
            "type": "list",
            "items": [
              "**The input and the output side by side.** The screenshot on the left, the audit on the right, laid out the way a user sees it.",
              "**One question.** \"Would you be happy if a real user got this audit?\"",
              "**A yes or no answer.** Pass or fail, plus a short note on the first thing that is wrong.",
              "**One keystroke per action.** P for pass, F for fail, N to write a note, arrow keys to move on.",
              "**A progress bar and autosave,** so a review can be paused and picked up later without losing anything."
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/ai-evals-for-designers/review-page.webp",
            "alt": "The study's review page. On the left, a screenshot of a ChatGPT answer about feedback loops. On the right, the audit: a score of 9 of 12, what the AI thinks the product is, what it says is on screen, five patterns it says apply, and the start of its top gaps. At the bottom sits one question, would you be happy if a real user got this audit, with Pass and Fail buttons and a note field.",
            "label": "The review page from the study: screenshot on the left, the audit as a user would read it on the right, one question and two buttons at the bottom."
          },
          {
            "type": "text",
            "content": "The FAQ is direct about this part: \"Build a custom annotation tool. This is the single most impactful investment you can make for your AI evaluation workflow.\" Of the whole process, it is the step that looks most like ordinary design work. Show the output in the form the user sees it, keep all the context on one screen, ask one clear question, and make the next item one keystroke away.\n\nYou do not need an engineer for this. The study's page is a single HTML file built with an AI coding tool, and the FAQ notes that tools like these can build a tailored review interface in hours. Lesson 5 covers ready-made tools if you would rather not build one."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "A review screen is an **annotation tool** or **labelling interface**. Marking each answer pass or fail is **annotating** or **labelling**, and the verdicts you produce are **labels**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "What the first review found"
          },
          {
            "type": "text",
            "content": "The domain expert reviewed all 41 audits with the page: 29 passed and 12 failed. Every failure came with a note in plain words, such as \"all of the gaps here are assumed\". Those notes are the raw material for the next lesson."
          },
          {
            "type": "completion",
            "title": "You can set up a review",
            "items": [
              "Build a test set that mirrors real use, including messy and irrelevant examples",
              "Design a review screen around one yes or no question",
              "Write a short note on the first thing wrong with each failure"
            ],
            "message": "Next: turning those notes into named problems, and getting a second opinion."
          }
        ]
      },
      {
        "id": "lesson-3",
        "title": "Notes, Clusters and a Second Opinion",
        "duration": 4,
        "order": 3,
        "module": "evals-sort",
        "sections": [
          {
            "type": "intro",
            "content": "Write plain notes first, cluster them the way you would affinity-map research findings, then let a second reviewer show you what you missed."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Sticky notes first, categories later"
          },
          {
            "type": "text",
            "content": "When you review an answer, write down the first thing that is wrong in plain words. Do not sort the notes into categories yet. Categories chosen in advance make you look for the problems you already expected and skim past the rest.\n\nThe FAQ recommends reviewing at least 30 examples yourself before you let an AI suggest problems, because early suggestions can steer your judgement. It also asks you to note problems that are not the model's fault, such as a missing feature or a confusing layout. Some of those turn out to be design fixes that need no eval at all."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Then cluster them"
          },
          {
            "type": "text",
            "content": "Once the notes are in, group them the way you would group findings from interviews. Name each group, then count how many failed audits fall into it. Counting matters, because it tells you which problem to work on first.\n\nIn the study, the notes fell into six groups. One audit can sit in more than one group, so the counts add up to more than the number of failed audits."
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "States guesses as findings (7)",
                "content": "The audit reports a gap it cannot see in one screenshot, such as a missing hover state, what is below the scroll, or whether undo exists, and presents it as fact."
              },
              {
                "label": "Confidence on ordinary chat (7)",
                "content": "It asks for confidence scores and explanations on normal chat replies, where nothing is being researched and certainty does not change what the user does next."
              },
              {
                "label": "Wrong call on whether AI is there (5)",
                "content": "It misses real AI, scoring Claude Code and an AI email summary at zero, or invents AI on a government search page and a marketing hero."
              },
              {
                "label": "Audits pictures of a product (4)",
                "content": "It treats marketing images, a documentation illustration and a near-empty welcome pop-up as a working interface."
              },
              {
                "label": "Misreads the screen (3)",
                "content": "It quotes text too small to read and calls a parked car \"moving\" on a car dashboard."
              },
              {
                "label": "Fixes without context (1)",
                "content": "It recommends adding things that may already exist elsewhere in the product, or that would add clutter."
              }
            ]
          },
          {
            "type": "text",
            "content": "The biggest group, \"states guesses as findings\", was not on anyone's list before the review started. That is the reason to write notes before choosing categories. The FAQ calls this activity \"the most important activity in evals\"."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "The whole notes-then-groups process is **error analysis**. Writing free-form notes is **open coding**. Clustering them is **axial coding**. The named, counted list of groups is a **failure taxonomy**, and each group is a **failure mode**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Get a second reviewer"
          },
          {
            "type": "text",
            "content": "One reviewer is a sample of one. The study added a second reviewer: a separate AI model that went through the same 41 audits with the same question and never saw the first reviewer's verdicts. It passed 24 and failed 17.\n\nThe two reviewers agreed on 28 of 41 audits. The interesting part was what each one caught:"
          },
          {
            "type": "list",
            "items": [
              "**The domain expert caught judgement problems.** Gaps that were guessed instead of seen, and screenshots that were not a working product at all.",
              "**The second reviewer caught accuracy problems.** A car dashboard audit that called a parked car \"moving\", two real AI features scored as having no AI, and a government homepage treated as an AI product."
            ]
          },
          {
            "type": "text",
            "content": "Both kinds were real failures. A second reviewer is useful mainly because it reads differently from you. A colleague, a researcher or an AI model can play the part, as long as they review without seeing your verdicts first."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "The expert makes the final call"
          },
          {
            "type": "text",
            "content": "A second reviewer does not get an equal vote. The domain expert ruled on each of the 13 disagreements, the way a design lead closes out a critique. Sometimes the expert sided with the second reviewer, and sometimes with their own first verdict. The final result was 23 pass and 18 fail. Those rulings became the answer key that everything later in the study was measured against.\n\nThe FAQ recommends the same setup for most small and medium teams: one trusted expert who makes the quality call. If you feel you need five experts to judge a single answer, the FAQ suggests the product scope may be too broad."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "How often two reviewers agree is **inter-rater agreement**, often measured with a statistic called **Cohen's kappa**. The person whose judgement counts is the **domain expert** or **subject matter expert (SME)**. The FAQ calls the single final decision-maker a **benevolent dictator**. The settled verdicts are the **ground truth**."
          },
          {
            "type": "completion",
            "title": "You can turn notes into failure types",
            "items": [
              "Write plain notes before choosing categories",
              "Cluster and count them into named failure types",
              "Use a blind second reviewer, then let the expert decide"
            ],
            "message": "Next: writing the standard down so it holds still."
          }
        ]
      },
      {
        "id": "lesson-4",
        "title": "Write the Standard Down",
        "duration": 4,
        "order": 4,
        "module": "evals-sort",
        "sections": [
          {
            "type": "intro",
            "content": "Your standard will sharpen as you review. Write it down as a yes or no rule, and judge the smallest piece of an answer that can be wrong."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Pick one failure to work on"
          },
          {
            "type": "text",
            "content": "Six failure types is too many to fix at once. If you change several things together, you cannot tell which change helped. The study picked one: \"states guesses as findings\". It was tied for the most common, it came from the expert's own notes, and it was the hardest of the six to check."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Turn it into a rule"
          },
          {
            "type": "text",
            "content": "A failure type is a label. A rule tells someone else how to apply it. The study settled on this one:"
          },
          {
            "type": "callout",
            "calloutType": "tip",
            "title": "The rule",
            "content": "A gap fails if it claims something is missing that a single screenshot cannot show. Hover states, content below the scroll, other screens, and what happens after a click all count as things a screenshot cannot show. A gap that says plainly \"this cannot be judged from one screenshot\" is fine."
          },
          {
            "type": "text",
            "content": "Notice that the rule is a yes or no question. Each gap is either a critique of something visible, or a guess about something that is not. There is no \"somewhat assumed\"."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Ask yes or no questions instead of 1-to-5 ratings"
          },
          {
            "type": "text",
            "content": "The old audit check scored each answer 1 to 5 on five qualities. One of its three examples was a plain chat screen whose own written notes said Confidence Visualization and Explainable AI did not apply there. The automated checks could not fail on that, and the 1-to-5 scorer never flagged it. A rating gives you a number like 3.6 that is hard to act on. A yes or no question forces a decision and tells you exactly which answers to look at.\n\nThe FAQ makes the same case: \"Binary evaluations force clearer thinking and more consistent labeling.\" If you want to track partial progress, split the quality into several yes or no checks and count how many pass."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "Yes or no checks are **binary** or **pass/fail evaluation**. A 1-to-5 rating is a **Likert scale**. The written rule is the **rubric** or the **evaluation criteria**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Judge the smallest piece that can be wrong"
          },
          {
            "type": "text",
            "content": "Judging a whole answer at once hides problems. You note the first thing wrong and skim the rest. So the study switched from judging each audit to judging each gap inside it: 116 gaps across the 41 audits, each marked \"seen\" or \"assumed\" by the expert before any AI reviewer was involved.\n\nThe difference is the one between \"this screen feels off\" and a line-by-line design review. A whole-answer verdict tells you something is wrong. A per-piece verdict tells you how much is wrong and where."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "How small a piece you judge is the **granularity** of your labels. Judging each gap separately is labelling **per item** instead of **per response**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Expect your standard to move"
          },
          {
            "type": "text",
            "content": "Here is what happened when each gap was checked against the written rule. **94 of the 116 gaps were assumed.** Yet in the first whole-audit review, the same expert had passed 29 of 41 audits, and many of those audits were full of exactly these gaps.\n\nThe audits had not changed. The standard had become clearer. Reviewing the first batch is what taught the expert what the standard should be, and writing it down made it possible to apply it evenly.\n\nShreya Shankar and her co-authors describe this effect in their research: \"users need criteria to grade outputs, but grading outputs helps users define criteria.\" It is normal, and it is the reason the FAQ advises against writing a rubric before you have looked at real answers."
          },
          {
            "type": "steps",
            "steps": [
              {
                "number": 1,
                "title": "Review loosely first",
                "content": "Pass or fail plus a note. This is where you discover what matters."
              },
              {
                "number": 2,
                "title": "Write the rule down",
                "content": "Turn the clearest failure into a yes or no rule with examples of each side."
              },
              {
                "number": 3,
                "title": "Label again against the rule",
                "content": "Judge each small piece. These labels are what you will measure everything else against."
              },
              {
                "number": 4,
                "title": "Keep the first-pass verdicts",
                "content": "They are a record of where you started. They should not be quietly overwritten."
              }
            ]
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "A standard that shifts as you look at more outputs is **criteria drift**. The careful, rule-based labels from step 3 are the **ground-truth labels** or **gold labels**."
          },
          {
            "type": "completion",
            "title": "You have a standard that holds still",
            "items": [
              "Pick one failure type and turn it into a written yes or no rule",
              "Label each small piece of the answer against it",
              "Expect your own verdicts to change, and keep the first pass as a record"
            ],
            "message": "Next: handing the rule to an AI reviewer, and checking whether a fix worked."
          }
        ]
      },
      {
        "id": "lesson-5",
        "title": "Hand It to an AI Reviewer, Then Fix",
        "duration": 8,
        "order": 5,
        "module": "evals-automate",
        "sections": [
          {
            "type": "intro",
            "content": "An AI can apply your written rule to every answer, but only after you check it agrees with you on examples it has never seen. Then you can fix the product and measure it."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Brief an AI reviewer like a new team member"
          },
          {
            "type": "text",
            "content": "Labelling 116 gaps by hand took real time. Doing it after every product change is not realistic. So the next step is to write the rule as instructions for an AI model and let it label the gaps.\n\nThe first version of the AI reviewer caught 22 of the 50 assumed gaps it was tested on. Reading the ones it missed showed the rule was fuzzy in one place: it did not say clearly what counted as \"seen\". The expert's own labelled examples filled that in, and the next version caught 34 of 50. A third version closed a loophole, where a guess was written up as a critique of something visible, and caught 45 of 50.\n\nWhen an AI reviewer gets it wrong, check your rule before you blame the reviewer. A vague brief produces vague work from any new team member."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "An AI model that scores outputs against your rubric is an **LLM-as-judge**, also called a **judge**, **grader** or **evaluator**. Rewriting its instructions is **prompt iteration**. Checking its verdicts against yours is **judge validation** or **alignment**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Keep some examples back"
          },
          {
            "type": "text",
            "content": "Those three scores all came from the same half of the gaps. Before the first version ran, the 116 labelled gaps were split by screenshot into a tuning half and a held-back half. Nobody looked at the held-back half while rewriting the reviewer. When the third version was finished, it was frozen and run once on the held-back half."
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Version 1, tuning half",
                "content": "Caught 22 of 50 assumed gaps. Raised 2 false alarms in 11 fine gaps."
              },
              {
                "label": "Version 2, tuning half",
                "content": "Caught 34 of 50. Raised 1 false alarm in 11."
              },
              {
                "label": "Version 3, tuning half",
                "content": "Caught 45 of 50. Raised 2 false alarms in 11."
              },
              {
                "label": "Version 3, held-back half",
                "content": "**Caught 41 of 44. Raised 5 false alarms in 11.**"
              }
            ]
          },
          {
            "type": "image",
            "src": "/images/guides/ai-evals-for-designers/dev-test-split.webp",
            "alt": "A diagram: 116 labelled pieces of advice split into a tuning half of 61 and a held-back half of 55. The tuning half feeds an AI reviewer that is rewritten from version 1 to 3, scoring 45 of 50 caught with 2 of 11 false alarms, marked looks better than it is. The frozen version runs once on the held-back half, scoring 41 of 44 caught with 5 of 11 false alarms, marked the honest number.",
            "label": "Tune on one half, then test once on the half you never looked at. The two results tell different stories."
          },
          {
            "type": "text",
            "content": "On new examples the reviewer still caught almost every guess. It also raised far more false alarms: it called 5 of the 11 fine gaps assumed. The tuning half had hidden that. Without the held-back half, the study would have trusted a reviewer that looked close to perfect.\n\nThink of the tuning score as a prototype demo on the happy path you rehearsed. The score that counts comes from examples the reviewer has never seen, measured once."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "The half you tune on is the **dev set** (sometimes **train/dev**). The held-back half is the **test set** or **holdout**, and the practice is a **train/test split**. A reviewer that only works on the examples you tuned it with is **overfitting**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Report counts instead of percentages"
          },
          {
            "type": "text",
            "content": "\"Caught 41 of 44\" tells the reader how few examples there were. \"93%\" sounds more certain than 44 examples can support. With only 11 fine gaps in the held-back half, one extra false alarm moves the rate by nine points. The FAQ suggests 100 to 200 labelled examples per failure type before trusting an AI reviewer on its own. The study had 116 in total, which was enough to learn the method. It was not enough to stop checking the reviewer's work."
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "\"Caught 41 of 44 real problems\" is the **true positive rate**, also called **recall**. \"Raised 5 false alarms in 11\" is the **false positive rate**. Its flip side, correctly passing the good ones, is the **true negative rate**. How many examples you have is the **sample size**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Fix the product, then run the same check again"
          },
          {
            "type": "text",
            "content": "This is where the eval pays off. Change the product, run the same screenshots through it, let the frozen AI reviewer count the problem, and see whether the number moved.\n\n**Fix 1** told the audit to turn guesses into \"Worth checking\" questions instead of gaps. The AI reviewer then flagged 86 of 115 gaps as assumed, against 93 of 116 before. The number had hardly moved. The fix also broke 2 of the 41 audits, which came back as unreadable data that a real user would have seen as an error.\n\nReading the misses explained the weak result. The audit's instructions still contained examples shaped like the failure, such as \"has no thumbs-up/down\". The rule said one thing and the examples showed another, and the examples won. When you brief an AI, show it what good looks like.\n\n**Fix 2** replaced those examples. Assumed gaps fell to 73 of 107, honest gaps rose from 23 to 34, and all 41 audits ran cleanly."
          },
          {
            "type": "image",
            "src": "/images/guides/ai-evals-for-designers/did-the-fix-work.webp",
            "alt": "A flow diagram: fix the product, re-run the same 41 examples, the AI reviewer counts with the same frozen brief, then a decision, number moved? Yes leads to a person skimming for new breakage and then shipping. No leads to finding out why by reading the misses, then fixing again. A note reads: two tries, fix 1 93 to 86 with 2 broken, fix 2 93 to 73 assumed, honest gaps 23 to 34.",
            "label": "The fix loop. Both tries were measured on the 41 screenshots used while writing the fixes."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Test the fix on fresh examples"
          },
          {
            "type": "text",
            "content": "Those 41 screenshots were the ones everyone had been staring at while writing the fix. So the study ran the original and the fixed audit on 19 fresh screenshots nobody had looked at. On the original audit, 60 of 65 gaps were guesses. On the fixed audit, 50 of 57 were. That change is about the size of normal run-to-run variation.\n\nMost of fix 2's improvement on the 41 came from the wording fitting those 41. The same lesson as the held-back half applies to product fixes: check the change on examples you did not use to make it. When rewording stops moving the number on fresh examples, the next step is usually a structural change, such as an automatic second check on every gap, and that costs time and money of its own."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Check what the fix might have broken"
          },
          {
            "type": "text",
            "content": "The AI reviewer counts one failure type. A fix can break something else without that count noticing. So after fix 2, the expert reviewed all 41 audits again with the original question.\n\nThe result was 33 pass and 8 fail, against 29 and 12 on the first review. The expert also judged the new \"Worth checking\" questions, 148 of them, to be helpful to users. That decision had a design consequence: the fix could not ship until the results screen had a place to show those questions.\n\nThe same loop measured two more fixes:"
          },
          {
            "type": "list",
            "items": [
              "**Confidence on ordinary chat.** The expert first marked 20 screens yes or no for whether knowing the AI's certainty would change what a user does. After a fix, the audit asked for Confidence Visualization where it was not needed on 0 screens, down from 8.",
              "**Marketing images.** A fix to recognise marketing pictures still gave AI gaps to 6 of 12 marketing images, and it wrongly called 4 of 28 real product screens marketing. It hurt real screens, so it was reverted."
            ]
          },
          {
            "type": "callout",
            "calloutType": "info",
            "title": "What engineers call it",
            "content": "Re-running the same examples after every change, to catch anything that got worse, is a **regression eval** or **regression test**. Fresh examples that played no part in the fix are an **out-of-sample** check. A person skimming the outputs before release is a **human spot-check**."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Tools you can use"
          },
          {
            "type": "text",
            "content": "You can run this whole method with tools a designer already knows. These were the options at the time of writing, October 2026:"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "A spreadsheet with an AI column",
                "content": "One row per answer, a pass or fail column for you, an AI column for the reviewer, and a pivot table to compare the two. Reading screenshots needs an image-capable add-on or a paid Airtable plan, so check that before you start."
              },
              {
                "label": "A review page an AI builds for you",
                "content": "What the study used. A single HTML page built with Claude Code or a similar tool, with images kept on your own machine. The AI reviewer is a short script, so you need an AI coding tool to write and run it."
              },
              {
                "label": "Braintrust",
                "content": "The one vendor whose documentation covers uploading existing outputs, reviewing them, and passing screenshots to an AI judge. Comparing the judge with your labels means exporting both and counting yourself."
              },
              {
                "label": "Langfuse",
                "content": "A keyboard-driven review queue and a built-in view of how often the judge agrees with you. Its no-code path does not pass images to the judge, so it suits text-only features."
              }
            ]
          },
          {
            "type": "text",
            "content": "Most eval tools assume an engineer has already connected the live AI feature. If your answers already exist as files, check that the tool can import them, and that it can show the AI reviewer any images, before you commit. OpenAI's hosted Evals dashboard is scheduled to shut down on 30 November 2026, so avoid starting new work there."
          },
          {
            "type": "heading",
            "level": "h3",
            "content": "Glossary: plain words and engineering terms"
          },
          {
            "type": "table",
            "rows": [
              {
                "label": "Checking AI output against a standard",
                "content": "**Evaluation**, **eval**, **evals**"
              },
              {
                "label": "The saved record of one AI answer",
                "content": "**Trace**, **log**"
              },
              {
                "label": "The examples you test on",
                "content": "**Dataset**, **eval set**"
              },
              {
                "label": "Messy and irrelevant examples",
                "content": "**Edge cases**, **negative cases**"
              },
              {
                "label": "Testing the whole journey",
                "content": "**End-to-end evaluation**"
              },
              {
                "label": "The review screen",
                "content": "**Annotation tool**, **labelling interface**"
              },
              {
                "label": "Marking pass or fail with a note",
                "content": "**Annotating**, **labelling**"
              },
              {
                "label": "Sticky notes on what is wrong",
                "content": "**Open coding**"
              },
              {
                "label": "Affinity-mapping the notes",
                "content": "**Axial coding**"
              },
              {
                "label": "The named groups of problems",
                "content": "**Failure modes**, **failure taxonomy**"
              },
              {
                "label": "The whole notes-then-groups process",
                "content": "**Error analysis**"
              },
              {
                "label": "How often two reviewers agree",
                "content": "**Inter-rater agreement**, **Cohen's kappa**"
              },
              {
                "label": "The expert who makes the final call",
                "content": "**Domain expert**, **SME**, **benevolent dictator**"
              },
              {
                "label": "The written standard",
                "content": "**Rubric**, **criteria**"
              },
              {
                "label": "Your standard sharpening as you go",
                "content": "**Criteria drift**"
              },
              {
                "label": "The settled verdicts",
                "content": "**Ground truth**, **gold labels**"
              },
              {
                "label": "Judging each piece separately",
                "content": "**Finer granularity**, **per-item labelling**"
              },
              {
                "label": "Yes or no instead of 1 to 5",
                "content": "**Binary evaluation** instead of a **Likert scale**"
              },
              {
                "label": "An AI that applies your standard",
                "content": "**LLM-as-judge**, **grader**, **evaluator**"
              },
              {
                "label": "Improving its instructions",
                "content": "**Prompt iteration**"
              },
              {
                "label": "Checking it agrees with you",
                "content": "**Judge validation**, **alignment**"
              },
              {
                "label": "The half you tune on and the half you keep back",
                "content": "**Dev set** and **test set**, **holdout**"
              },
              {
                "label": "Only working on the examples you looked at",
                "content": "**Overfitting**"
              },
              {
                "label": "\"Caught 41 of 44 real problems\"",
                "content": "**True positive rate**, **recall**"
              },
              {
                "label": "\"Raised 5 false alarms in 11\"",
                "content": "**False positive rate**"
              },
              {
                "label": "Running the same check after every change",
                "content": "**Regression eval**"
              }
            ]
          },
          {
            "type": "further-reading",
            "title": "Further reading",
            "links": [
              {
                "title": "The study behind this course",
                "url": "/guides/ai-evals-for-designers/the-study",
                "source": "aiuxdesign.guide",
                "description": "The full eval this course was built from: 41 audits reviewed by hand, two fixes measured, and what is still wrong."
              },
              {
                "title": "AI Evals: Everything You Need to Know",
                "url": "https://hamel.dev/blog/posts/evals-faq/",
                "source": "Hamel Husain and Shreya Shankar",
                "description": "The evals FAQ this course draws on: 60 questions covering error analysis, judges, sample sizes and tooling."
              },
              {
                "title": "Should I build a custom annotation tool or use something off the shelf?",
                "url": "https://hamel.dev/blog/posts/evals-faq/should-i-build-a-custom-annotation-tool-or-use-something-off-the-shelf.html",
                "source": "Evals FAQ",
                "description": "The case for designing your own review screen, and when a ready-made tool fits better."
              },
              {
                "title": "Why do you recommend binary pass/fail evaluations instead of 1-5 ratings?",
                "url": "https://hamel.dev/blog/posts/evals-faq/why-do-you-recommend-binary-passfail-evaluations-instead-of-1-5-ratings-likert-scales.html",
                "source": "Evals FAQ",
                "description": "Why yes or no questions produce more consistent verdicts than rating scales."
              },
              {
                "title": "How many examples do I need for an eval?",
                "url": "https://hamel.dev/blog/posts/evals-faq/how-many-examples-do-i-need-for-an-eval.html",
                "source": "Evals FAQ",
                "description": "Sample sizes for finding problems, for checking an AI judge, and for a repeatable test set."
              },
              {
                "title": "How do I know if I can trust my automated eval?",
                "url": "https://hamel.dev/blog/posts/evals-faq/how-do-i-know-if-i-can-trust-my-automated-eval.html",
                "source": "Evals FAQ",
                "description": "Checking a judge against human labels, and spotting when it has overfit to the examples you tuned it on."
              }
            ]
          },
          {
            "type": "completion",
            "title": "You can run the whole loop",
            "items": [
              "Brief an AI reviewer from your rule and check it on held-back examples",
              "Report results as counts",
              "Measure each fix on the same examples, then on fresh ones",
              "Re-review by hand for anything the count cannot see"
            ],
            "message": "Course complete. Pick one AI feature you work on, save 20 to 50 real answers, and review them with one yes or no question."
          }
        ]
      }
    ]
  }
];

/**
 * Export courses array with the single comprehensive course
 */
export const courses = guides;

/**
 * Get a guide by slug
 */
export function getGuideBySlug(slug: string): Guide | null {
  return guides.find((guide) => guide.slug === slug) || null;
}

/**
 * Filter guides based on criteria
 */
export function filterGuides(filter: GuideFilter): Guide[] {
  return guides.filter((guide) => {
    // Tool filter
    if (filter.tool && guide.tool !== filter.tool) {
      return false;
    }

    // Skill level filter
    if (filter.skillLevel && guide.skillLevel !== filter.skillLevel) {
      return false;
    }

    // Design domain filter
    if (filter.designDomain && guide.designDomain !== filter.designDomain) {
      return false;
    }

    // Tags filter (match any tag)
    if (filter.tags && filter.tags.length > 0) {
      const hasMatchingTag = filter.tags.some((tag) => guide.tags?.includes(tag));
      if (!hasMatchingTag) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Search guides by query (title, description, tags)
 */
export function searchGuides(query: string): Guide[] {
  const lowerQuery = query.toLowerCase();

  return guides.filter((guide) => {
    return (
      guide.title.toLowerCase().includes(lowerQuery) ||
      guide.description.toLowerCase().includes(lowerQuery) ||
      guide.excerpt?.toLowerCase().includes(lowerQuery) ||
      guide.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  });
}

/**
 * Get all unique tools from guides
 */
export function getAllTools(): string[] {
  return Array.from(new Set(guides.map((guide) => guide.tool)));
}

/**
 * Get all unique skill levels from guides
 */
export function getAllSkillLevels(): string[] {
  return Array.from(new Set(guides.map((guide) => guide.skillLevel)));
}

/**
 * Get all unique design domains from guides
 */
export function getAllDesignDomains(): string[] {
  return Array.from(new Set(guides.map((guide) => guide.designDomain)));
}

/**
 * Get all guides for a specific pattern
 */
export function getGuidesForPattern(patternSlug: string): Guide[] {
  return guides.filter((guide) => guide.relatedPatterns?.includes(patternSlug));
}

/**
 * Get the previous guide in the learning path sequence
 */
export function getPreviousGuide(slug: string): Guide | null {
  const currentIndex = guides.findIndex((guide) => guide.slug === slug);
  if (currentIndex <= 0) return null;
  return guides[currentIndex - 1];
}

/**
 * Get the next guide in the learning path sequence
 */
export function getNextGuide(slug: string): Guide | null {
  const currentIndex = guides.findIndex((guide) => guide.slug === slug);
  if (currentIndex === -1 || currentIndex >= guides.length - 1) return null;
  return guides[currentIndex + 1];
}

/**
 * Get progress information for a guide in the learning path
 */
export function getGuideProgress(slug: string): { current: number; total: number; percentage: number } | null {
  const currentIndex = guides.findIndex((guide) => guide.slug === slug);
  if (currentIndex === -1) return null;

  return {
    current: currentIndex + 1,
    total: guides.length,
    percentage: ((currentIndex + 1) / guides.length) * 100,
  };
}
