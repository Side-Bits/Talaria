import { Linking } from 'react-native';
import { ThemedText } from '@/components/ThemedText';

export function generateAnchors(text?: string, onLinkError?: () => void) {
  if (!text) {
    return null;
  }

  const regex = /\b((?:https?:\/\/(?:www\.)?|www\.)[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?(?:[\/?#](?:\S*[^\s.,;:!?)\]}'"»])?)?)/i;

  return text.split(regex).map((part, index) => {
    if (!regex.test(part)) {
      return part;
    }

    // Add https
    const url = /^www\./i.test(part) ? `https://${part}` : part;

    return (
      <ThemedText
        key={"url" + index}
        type="link"
        onPress={() => {
          void Linking.openURL(url).catch(() => {
            onLinkError?.();
          });
        }}
      >
        {part}
      </ThemedText>
    );
  });
}