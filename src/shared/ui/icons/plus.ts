import { svg } from 'lit';
import { createIcon } from './icon-base';

export const plusIcon = createIcon(svg`
  <path d="M5 12h14" />
  <path d="M12 5v14" />
`);
