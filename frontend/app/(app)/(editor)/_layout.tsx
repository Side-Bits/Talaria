import { FooterActions } from '@/components/FooterActions';
import { FooterActionsContext, type FooterActionOptions } from '@/contexts/footerActionsContext';
import { AppLayout } from '@/layouts/AppLayout';
import { useState } from 'react';

export default function EditorLayout() {
  const [footerAction, setFooterAction] = useState<FooterActionOptions | null>(null);
  const footer = footerAction ? footerAction.replacement ?? <FooterActions {...footerAction} /> : null;
  
  return (
    <FooterActionsContext.Provider value={setFooterAction}>
      <AppLayout footer={footer} />
    </FooterActionsContext.Provider>
  );
}
