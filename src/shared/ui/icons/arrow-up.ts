import { svg } from 'lit';
import { createIcon } from './icon-base';

export const arrowUpIcon = createIcon(svg`
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
`);
