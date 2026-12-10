import { svg, type TemplateResult } from 'lit';

export type IconTemplate = (size?: number, strokeWidth?: number) => TemplateResult;

export function createIcon(
  children: TemplateResult | TemplateResult[],
  defaultSize = 24,
  defaultStrokeWidth = 2,
): IconTemplate {
  return (size = defaultSize, strokeWidth = defaultStrokeWidth) => svg`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width=${size}
      height=${size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width=${strokeWidth}
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      ${children}
    </svg>
  `;
}
