import { StyleSheet, Text, View } from 'react-native';

type ProductDescriptionProps = {
  paragraphs: readonly string[];
};

export function ProductDescription({ paragraphs }: ProductDescriptionProps) {
  return (
    <View>
      <Text accessibilityRole="header" style={styles.heading}>
        DESCRIPTION
      </Text>
      <Text style={styles.paragraph}>
        {paragraphs[0]}
        {paragraphs.length > 1 ? `\n\n${paragraphs.slice(1).join('\n')}` : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: '#5e5e5e',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 18,
  },
  paragraph: {
    color: '#858585',
    fontSize: 12,
    fontWeight: '300',
    lineHeight: 18,
  },
});
