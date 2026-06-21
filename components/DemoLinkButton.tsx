import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

type DemoLinkButtonProps = {
  href: string;
  label: string;
};

export function DemoLinkButton({ href, label }: DemoLinkButtonProps) {
  return (
    <Link href={href as never} asChild>
      <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: '#e85d24',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
