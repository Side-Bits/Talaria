import { createContext, useContext, useEffect, type ReactNode } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { PressableProps } from 'react-native';

export type FooterActionOptions = {
  title: string;
  onPress: NonNullable<PressableProps['onPress']>;
  disabled?: boolean;
  loading?: boolean;
  id?: string;
  replacement?: ReactNode;
};

type FooterActionSetter = Dispatch<SetStateAction<FooterActionOptions | null>>;

export const FooterActionsContext = createContext<FooterActionSetter | null>(null);

export function useFooterAction(action: FooterActionOptions) {
  const setFooterAction = useContext(FooterActionsContext);

  if (!setFooterAction) {
    throw new Error('useFooterAction must be used inside the editor layout');
  }

  const { title, onPress, disabled, loading, id, replacement } = action;

  useEffect(() => {
    setFooterAction({ title, onPress, disabled, loading, id, replacement });
  }, [setFooterAction, title, onPress, disabled, loading, id, replacement]);

  useEffect(() => () => setFooterAction(null), [setFooterAction]);
}
