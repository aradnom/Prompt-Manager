// Single source of truth lives in ./types; re-exported here so existing
// importers of ThinkingLevel from this module keep working.
import type { ThinkingLevel } from "./types";
export type { ThinkingLevel };

export interface ModelInfo {
  /** Display name for the model */
  name: string;
  /** Whether this model supports thinking/reasoning */
  hasThinking?: boolean;
  /** Supported thinking levels for this model */
  thinkingLevels?: ThinkingLevel[];
  /**
   * What to send when the user has thinking turned off, for models that think
   * by default. "none" turns it off; "between_tools" is Claude Sonnet 5.5's
   * equivalent; "minimal"/"low" are the floor for models that can't turn it
   * off. Leave unset when omitting the parameter is already right.
   */
  thinkingOff?: "none" | "between_tools" | "minimal" | "low";
  /** Anthropic only: uses adaptive thinking + effort, not budget_tokens */
  adaptiveThinking?: boolean;
}

export type ModelRegistry = Record<string, ModelInfo>;

// The first entry for each provider is what the account page preselects for a
// user who hasn't picked a model yet, so keep a sensible general-purpose model
// on top. Server-side defaults live in server/src/config.ts.
export const MODELS: Record<string, ModelRegistry> = {
  vertex: {
    "gemini-4-hydrogen": {
      name: "Gemini 4 Hydrogen",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gemini-4-neon": {
      name: "Gemini 4 Neon",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gemini-4-carbon": {
      name: "Gemini 4 Carbon",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gemini-3.8-flash": {
      name: "Gemini 3.8 Flash",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gemini-3.5-flash-lite": {
      name: "Gemini 3.5 Flash Lite",
      hasThinking: true,
      thinkingLevels: ["minimal", "low", "medium", "high"],
      thinkingOff: "minimal",
    },
    "gemini-3.5-flash": {
      name: "Gemini 3.5 Flash",
      hasThinking: true,
      thinkingLevels: ["minimal", "low", "medium", "high"],
      thinkingOff: "minimal",
    },
    "gemini-3.1-pro-preview": {
      name: "Gemini 3.1 Pro Preview",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gemini-3.1-flash-lite": {
      name: "Gemini 3.1 Flash Lite",
      hasThinking: true,
      thinkingLevels: ["minimal", "low", "medium", "high"],
      thinkingOff: "minimal",
    },
  },
  openai: {
    "gpt-6-luna": {
      name: "GPT 6 Luna",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-6.1-terra": {
      name: "GPT 6.1 Terra",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-6.2-sol": {
      name: "GPT 6.2 Sol",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gpt-6.3-astra": {
      name: "GPT 6.3 Astra",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gpt-6.1-sol": {
      name: "GPT 6.1 Sol",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "gpt-5.6-luna": {
      name: "GPT 5.6 Luna",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-5.6-terra": {
      name: "GPT 5.6 Terra",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-5.6-sol": {
      name: "GPT 5.6 Sol",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-5.5": {
      name: "GPT 5.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-5.4": {
      name: "GPT 5.4",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    "gpt-5.4-mini": {
      name: "GPT 5.4 Mini",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
    // Shuts down 2027-04-01
    "gpt-5.4-nano": {
      name: "GPT 5.4 Nano",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
    },
    "gpt-5.2": {
      name: "GPT 5.2",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "none",
    },
  },
  anthropic: {
    "claude-opus-5-5": {
      name: "Claude Opus 5.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "low",
    },
    "claude-fable-5-2": {
      name: "Claude Fable 5.2",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "low",
    },
    "claude-sonnet-5-5": {
      name: "Claude Sonnet 5.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "between_tools",
    },
    "claude-haiku-5-5": {
      name: "Claude Haiku 5.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "none",
    },
    "claude-fable-5-1": {
      name: "Claude Fable 5.1",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "low",
    },
    "claude-opus-5": {
      name: "Claude Opus 5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "none",
    },
    "claude-sonnet-5": {
      name: "Claude Sonnet 5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
      thinkingOff: "none",
    },
    "claude-opus-4-8": {
      name: "Claude Opus 4.8",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
    },
    "claude-opus-4-7": {
      name: "Claude Opus 4.7",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
    },
    "claude-opus-4-6": {
      name: "Claude Opus 4.6",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
    },
    "claude-sonnet-4-6": {
      name: "Claude Sonnet 4.6",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      adaptiveThinking: true,
    },
    "claude-haiku-4-5": {
      name: "Claude Haiku 4.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
    },
  },
  grok: {
    "grok-4.7": {
      name: "Grok 4.7",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "grok-4.6": {
      name: "Grok 4.6",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "grok-4.5": {
      name: "Grok 4.5",
      hasThinking: true,
      thinkingLevels: ["low", "medium", "high"],
      thinkingOff: "low",
    },
    "grok-4.3": {
      name: "Grok 4.3",
      hasThinking: true,
      thinkingLevels: ["low", "medium"],
      thinkingOff: "none",
    },
    "grok-4.20-0309-reasoning": {
      name: "Grok 4.20",
      hasThinking: false,
    },
    "grok-4.20-0309-non-reasoning": {
      name: "Grok 4.20 Non-Reasoning",
      hasThinking: false,
    },
  },
} as const;

// Helper to get model info
export function getModelInfo(
  provider: string,
  modelId: string,
): ModelInfo | undefined {
  return MODELS[provider]?.[modelId];
}

// Helper to check if a model supports a specific thinking level
export function supportsThinkingLevel(
  provider: string,
  modelId: string,
  level: ThinkingLevel,
): boolean {
  const info = getModelInfo(provider, modelId);
  if (!info?.hasThinking || !info.thinkingLevels) return false;
  return info.thinkingLevels.includes(level);
}

// Helper to get the closest supported thinking level
export function getClosestThinkingLevel(
  provider: string,
  modelId: string,
  requestedLevel: ThinkingLevel,
): ThinkingLevel | undefined {
  const info = getModelInfo(provider, modelId);
  if (!info?.hasThinking || !info.thinkingLevels) return undefined;

  if (info.thinkingLevels.includes(requestedLevel)) {
    return requestedLevel;
  }

  // Fall back to closest level
  const levelOrder: ThinkingLevel[] = ["minimal", "low", "medium", "high"];
  const requestedIndex = levelOrder.indexOf(requestedLevel);

  // Try lower levels first, then higher
  for (let i = requestedIndex - 1; i >= 0; i--) {
    if (info.thinkingLevels.includes(levelOrder[i])) {
      return levelOrder[i];
    }
  }
  for (let i = requestedIndex + 1; i < levelOrder.length; i++) {
    if (info.thinkingLevels.includes(levelOrder[i])) {
      return levelOrder[i];
    }
  }

  return info.thinkingLevels[0];
}
