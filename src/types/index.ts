// ============================================================================
// Core AI Design Patterns Type Definitions
// ============================================================================
// Consolidated from src/types/index.ts and src/data/patterns/types.ts
// 
// PRD COMPLIANCE STATUS: ✅ EXCEEDS REQUIREMENTS
// - All PRD-required fields implemented: id, title, category, description, 
//   examples, codeExamples, status, priority, complexity, relatedPatterns
// - Enhanced with practical additions: slug, thumbnail, tags, nested content structure
// - Uses PatternCategory type enum for type safety as specified in PRD
// - Backward compatible with existing implementations

/**
 * Represents a visual example for a pattern with flexible image handling
 * Supports both image path variants from existing codebase
 */
export interface Example {
  title: string;
  description: string;
  // Support both naming conventions for backward compatibility
  image?: string;           // Used in src/types/index.ts
  imagePath?: string;       // Used in src/data/patterns/types.ts
  altText?: string;         // Accessibility support
  imageCredit?: string;     // Attribution support
  url?: string;             // Optional link to live example
}

/**
 * Represents a code example with syntax highlighting and component integration
 */
export interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: string;
  componentId?: string;     // For React component integration
}

/**
 * Represents a Figma Make prompt with customization tips for designers
 */
export interface FigmaPrompt {
  prompt: string;           // Complete pattern prompt for Figma Make design tool
  figmaFileUrl?: string;    // Optional download link for .fig file
  tips: string[];           // Customization tips based on pattern guidelines
}

/**
 * Editorial "when to use this pattern — and when it backfires" block.
 * Replaces the generic AI Design Prompt with prescriptive judgment.
 * Optional: only the patterns that have opinionated guidance populate this.
 */
export interface JudgmentCall {
  explainWhen: string[];   // Conditions under which the pattern earns its cost
  dontWhen: string[];      // Conditions where applying it is friction, theater, or harm
  trap: string;            // The single most common misuse — one paragraph
}

/**
 * One ordered move a builder should make to apply the pattern in their product.
 * Replaces the unranked guidelines/considerations bullets.
 */
export interface Takeaway {
  heading: string;   // Short imperative — "Show the real drivers, ranked"
  body: string;      // One short paragraph that argues the rule and its exception
}

/**
 * Represents a design resource for implementing a pattern
 */
export interface DesignResource {
  title: string;            // Resource title
  description: string;      // Brief description of the resource
  type: 'article' | 'video' | 'tool' | 'library' | 'documentation' | 'case-study' | 'template';
  url: string;              // Link to the resource
  author?: string;          // Optional author/creator
  platform?: string;        // Optional platform (e.g., "Medium", "YouTube", "GitHub")
}

/**
 * Comprehensive pattern content structure supporting both simplified and detailed formats
 */
export interface PatternContent {
  problem: string;
  solution: string;
  overview?: string;        // Additional context from patterns/types.ts
  whenToUse?: string[];     // Use case guidance
  benefits?: string[];      // Value proposition
  usedBy?: string[];        // Systems/products using this pattern
  guidelines: string[];
  considerations: string[];
  examples: Example[];
  codeExamples: CodeExample[];
  relatedPatterns: string[];
  figmaPrompt?: FigmaPrompt; // Optional Figma AI prompt for designers
  designResources?: DesignResource[]; // Optional design resources for implementation
  judgmentCall?: JudgmentCall;  // Opinionated when-to-use; if present, replaces figmaPrompt rendering
  takeaways?: Takeaway[];       // Ordered moves; if present, replaces guidelines/considerations rendering
  installPrompt?: string;       // Paste-ready Claude Code / Cursor prompt that installs THIS pattern into the reader's own codebase
  skillDescription?: string;    // Hand-tuned trigger line for the generated Claude Code skill; overrides the line derived from `description`
}

/**
 * Core Pattern interface compliant with PRD specifications
 * Enhanced beyond PRD requirements with additional practical fields
 * PRD fields are optional for backward compatibility during migration
 */
export interface Pattern {
  // Core identification
  id: string;
  title: string;
  slug: string;
  description: string;

  // Categorization and metadata - PRD compliance
  category: PatternCategory;  // Updated to use PatternCategory type per PRD
  tags?: string[];            // Optional tagging system (enhancement)

  // Visual representation (enhancement)
  thumbnail?: string;         // Optional thumbnail for listings

  // PRD-required fields for project management (optional during migration)
  status?: 'implemented' | 'planned' | 'in-progress';
  priority?: 'high' | 'medium' | 'low';
  complexity?: number;        // 1-10 scale

  // SEO and content enhancements (added for search optimization)
  introduction?: string;      // "What is..." introductory paragraph (150-250 words)
  datePublished?: string;     // ISO 8601 date string (e.g., "2024-01-15")
  dateModified?: string;      // ISO 8601 date string for last update

  // Content structure (enhanced organization beyond flat PRD structure)
  content: PatternContent;

  // Per-pattern overrides
  hideFAQ?: boolean;          // Suppress the visible FAQ block AND the FAQ JSON-LD on this page
}

/**
 * Category interface for organizing patterns
 */
export interface Category {
  id: string;
  title: string;
  description: string;
  slug: string;
  color: string;
  image: string;
  icon?: string; // Optional Lucide icon name
}

/**
 * Pattern category enumeration for type safety
 */
export type PatternCategory =
  | 'Adaptive & Intelligent Systems'
  | 'Human-AI Collaboration'
  | 'Trustworthy & Reliable AI'
  | 'Natural Interaction'
  | 'Performance & Efficiency'
  | 'Privacy & Control'
  | 'Accessibility & Inclusion'
  | 'Safety & Harm Prevention';

/**
 * Pattern status enumeration for project tracking
 */
export type PatternStatus = 'implemented' | 'planned' | 'in-progress';

/**
 * Priority level enumeration
 */
export type PatternPriority = 'high' | 'medium' | 'low';

/**
 * Utility type for pattern filtering and searching
 */
export interface PatternFilter {
  category?: string;
  status?: PatternStatus;
  priority?: PatternPriority;
  tags?: string[];
  complexityRange?: [number, number];
}

/**
 * Pattern loading and data management interfaces
 */
export interface PatternData {
  patterns: Pattern[];
  categories: Category[];
  lastUpdated: string;
}

/**
 * React context types for pattern data management
 */
export interface PatternContextType {
  patterns: Pattern[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  getPattern: (slug: string) => Pattern | null;
  getPatternsByCategory: (category: string) => Pattern[];
  filterPatterns: (filter: PatternFilter) => Pattern[];
}

/**
 * Lightweight pattern summary for listing pages (homepage, search results).
 * Excludes heavy content (code examples, guidelines, figma prompts) to reduce client bundle size.
 */
export interface PatternSummary {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: PatternCategory;
  tags?: string[];
  thumbnail?: string;
  products: string[];
  industries: string[];
}

// Re-export for backward compatibility and convenience
export type { Pattern as AIPattern, CodeExample as PatternCodeExample, Example as PatternExample };

// ============================================================================
// Designer Guides Type Definitions
// ============================================================================
// Guides for designers to understand how to use AI tools in their workflow

/**
 * Represents a single lesson within a guide
 */
export interface GuideLesson {
  id: string;
  title: string;
  content?: string; // HTML or Markdown content for the lesson (legacy)
  sections?: any[]; // Structured lesson sections for new renderer (LessonSection[])
  duration: number; // in minutes
  order: number; // Lesson sequence number
  module?: string; // Module grouping: "setup" | "prototype" | "github" | "practices"
  iconType?: string; // Icon identifier for visual representation
}

/**
 * Represents a course with sequential lessons (like Uxcel's course structure)
 */
export interface Course {
  // Core identification
  id: string;
  title: string;
  slug: string;
  description: string;
  excerpt?: string;

  // Categorization and metadata
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  designDomain: string;

  // Content metadata
  totalDuration: number; // in minutes (sum of all lesson durations)
  author?: string;
  publishedDate: string; // ISO date string
  lastUpdatedDate?: string; // ISO date string

  // Visual representation
  thumbnail?: string;
  tags?: string[];

  // Lesson structure - all lessons in one course
  lessons: GuideLesson[]; // All course lessons

  // Content
  content: string; // Markdown content with course overview

  // Relations
  relatedPatterns?: string[]; // Pattern slugs
}

/**
 * Guide tool types for organizing guides
 */
export type GuideTool = 'Claude Code' | 'Claude Design' | 'Claude Docs' | 'Claude Slides' | 'Claude Explore' | 'Cursor' | 'GitHub' | 'GitHub Copilot' | 'Replit AI' | 'V0 by Vercel' | 'Figma' | 'Conversational UI' | 'AI Evals' | 'AI Agents' | 'Other';
export type GuideSkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

/**
 * Represents a designer guide for using AI tools (legacy - kept for backward compatibility)
 */
export interface Guide {
  // Core identification
  id: string;
  /**
   * Course to continue with after this one's last lesson. Fills the empty
   * "Up next" slot on the final lesson. Adds a link only; titles, slugs and
   * metadata are untouched.
   */
  nextCourseSlug?: string;
  title: string;
  slug: string;
  description: string;
  excerpt?: string;

  // Categorization and metadata
  tool: GuideTool;
  useCase: string; // e.g., "Prototyping", "Design Systems", "Collaboration"
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  designDomain: string; // e.g., "UX Design", "UI Design", "Product Design"

  // Content metadata
  readTime: number; // in minutes
  author?: string;
  publishedDate: string; // ISO date string
  status: 'ready' | 'work-in-progress'; // Guide readiness status
  lastUpdatedDate?: string; // ISO date string

  // Visual representation
  thumbnail?: string;
  tags?: string[];

  // Lesson structure (new gamification feature)
  lessons?: GuideLesson[]; // Optional lesson breakdown for gamified learning
  lessonCount?: number; // Cached lesson count for quick access

  // Content
  content: string; // Markdown content

  // Relations
  relatedPatterns?: string[]; // Pattern slugs
  relatedGuides?: string[]; // Guide slugs

  // "Where are you starting?" picker on the course page. Only courses that
  // define these show the picker and the per-module level tags.
  startPoints?: GuideStartPoint[];
  moduleLevels?: Record<string, GuideLevel>; // module key → level tag
}

export type GuideLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface GuideStartPoint {
  level: GuideLevel;
  label: string; // first person, e.g. "I'm new to Claude Code"
  lessonId: string; // the GuideLesson.id this choice jumps to
}

/**
 * Utility type for guide filtering and searching
 */
export interface GuideFilter {
  tool?: GuideTool;
  skillLevel?: GuideSkillLevel;
  designDomain?: string;
  tags?: string[];
  searchQuery?: string;
}

/**
 * Guide loading and data management interfaces
 */
export interface GuideData {
  guides: Guide[];
  lastUpdated: string;
}

/**
 * React context types for guide data management
 */
export interface GuideContextType {
  guides: Guide[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  getGuide: (slug: string) => Guide | null;
  filterGuides: (filter: GuideFilter) => Guide[];
  searchGuides: (query: string) => Guide[];
}

// ============================================================================
// Newsletter Archive Type Definitions
// ============================================================================

/**
 * Represents a tag for categorizing newsletters
 */
export interface NewsletterTag {
  id: string;
  name: string;
  slug: string;
}

/**
 * Represents a newsletter issue
 */
export interface Newsletter {
  id: string;
  title: string;
  slug: string;
  summary: string;
  /**
   * Full rendered HTML. Optional because the /news LIST does not fetch it — it
   * is the heaviest column on that query (~18KB/row) and everything the list
   * needed from it is precomputed into `readMinutes`. Detail pages still load it.
   */
  content?: string;
  publishedAt: Date | string;
  published: boolean;
  tags: NewsletterTag[];
  type?: 'daily' | 'weekly';
  /** Product filter chips, derived at write time by src/lib/newsletter/products.ts. */
  products?: string[];
  /** Whole minutes; 0 means empty content (a quiet-day entry). */
  readMinutes?: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

/**
 * Filter options for newsletter queries
 */
export interface NewsletterFilter {
  tags?: string[];
  searchQuery?: string;
}

/**
 * Response structure for newsletter list queries
 */
export interface NewsletterListResponse {
  newsletters: Newsletter[];
  totalCount: number;
  tags: NewsletterTag[];
}

