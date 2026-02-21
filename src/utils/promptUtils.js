// src/utils/promptUtils.js

import DOMPurify from "dompurify";
import { marked } from "marked";
import hljs from "highlight.js";

// ---------------------------
// 1. User Input Preprocessing
// ---------------------------

/**
 * Trim extra spaces
 */
function trimInput(input) {
  return input.trim();
}

/**
 * Sanitize input to prevent XSS
 */
function sanitizeInput(input) {
  return DOMPurify.sanitize(input);
}

/**
 * Main function for user input preprocessing
 */
export function preprocessUserInput(input) {
  return sanitizeInput(trimInput(input));
}

// ---------------------------
// 2. LLM Response Postprocessing
// ---------------------------

/**
 * Convert Markdown to HTML
 */
function formatMarkdown(response) {
  return marked.parse(response);
}

/**
 * Highlight all code blocks
 */
function highlightCodeBlocks(responseElement) {
  responseElement.querySelectorAll("pre code").forEach((block) => {
    hljs.highlightElement(block);
  });
}

/**
 * Ensure links open in a new tab
 */
function formatLinks(responseElement) {
  responseElement.querySelectorAll("a").forEach((link) => {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Main function for processing LLM response
 */
export function postprocessLLMResponse(rawResponse) {
  const html = formatMarkdown(rawResponse);
  const container = document.createElement("div");
  container.innerHTML = html;

  highlightCodeBlocks(container);
  formatLinks(container);

  return container.innerHTML;
}

// ---------------------------
// 3. Context Window
// ---------------------------

/**
 * Keep only the last N messages for API efficiency
 */
export function getContextWindow(messages, limit = 20) {
  return messages.slice(-limit);
}
