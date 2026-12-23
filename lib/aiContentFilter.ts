/**
 * Detects generic AI-generated marketing content
 * Returns true if content appears to be generic marketing template
 */

// Common marketing buzzwords and phrases used in AI-generated content
const MARKETING_BUZZWORDS = [
  'cutting-edge',
  'state-of-the-art',
  'revolutionary',
  'game-changing',
  'unlock',
  'unparalleled',
  'seamless',
  'enterprise-grade',
  'world-class',
  'next-generation',
  'innovative solution',
  'transform your',
  'boost productivity',
  'streamline your',
  'ultimate',
  'powerful',
  'advanced',
  'premium',
  'professional',
  'comprehensive',
  'robust',
  'scalable',
  'flexible',
  'intuitive',
  'user-friendly',
  'feature-rich',
  'all-in-one',
  'one-stop',
  'hassle-free',
  'effortless',
];

// Generic placeholder product names
const GENERIC_NAMES = [
  'test',
  'product',
  'solution',
  'tool',
  'platform',
  'system',
  'service',
  'application',
  'software',
  'digital product',
];

// Promotional phrases that indicate marketing copy
const PROMOTIONAL_PHRASES = [
  'instant digital delivery',
  'money-back guarantee',
  'priority customer support',
  'download today',
  'get started',
  'try it now',
  'limited time',
  'special offer',
  'act now',
  'don\'t miss out',
  'experience',
  'discover',
  'perfect for',
  'ideal for',
  'designed for',
  'key features',
  'what you get',
  'why choose',
];

interface FilterResult {
  isGeneric: boolean;
  reason?: string;
  score: number; // 0-100, higher = more likely to be generic
}

export function detectGenericAIContent(content: string, productName?: string): FilterResult {
  const lower = content.toLowerCase();
  const buzzMatches = MARKETING_BUZZWORDS.filter((w) => lower.includes(w));
  const promoMatches = PROMOTIONAL_PHRASES.filter((p) => lower.includes(p));
  const isGenericName = productName ? GENERIC_NAMES.includes(productName.trim().toLowerCase()) : false;
  const score = Math.min(100, buzzMatches.length * 10 + promoMatches.length * 10 + (isGenericName ? 25 : 0));

  return {
    isGeneric: score >= 60,
    score,
    reason: score >= 60 ? 'Too many generic marketing buzzwords detected.' : undefined,
  };
}

/**
 * Get a user-friendly error message for generic content
 */
export function getGenericContentMessage(result: FilterResult): string {
  if (!result.isGeneric) return '';
  
  return `The AI generated generic marketing content instead of a specific product description. Please provide more details about your product (features, use cases, target audience) and try again. Detected: ${result.reason}`;
}
