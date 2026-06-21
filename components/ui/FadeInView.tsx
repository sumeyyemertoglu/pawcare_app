import { PropsWithChildren } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type FadeInViewProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function FadeInView({ children, style }: FadeInViewProps) {
  return (
    <Animated.View entering={FadeIn.duration(320)} style={style}>
      {children}
    </Animated.View>
  );
}
