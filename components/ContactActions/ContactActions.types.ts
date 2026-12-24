import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ContactLinks } from '@src/api/locations';

export type ContactKey = keyof ContactLinks;

export type ContactIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export interface ContactActionsProps {
  links: ContactLinks;
}

export interface ContactActionView {
  icon: ContactIconName;
  key: ContactKey;
  label: string;
  url: string;
}
