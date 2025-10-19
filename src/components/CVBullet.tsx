import { StyleSheet, Text } from '@react-pdf/renderer';

export function CVBullet() {
  return <Text style={styles.root}>■</Text>;
}

const styles = StyleSheet.create({
  root: {
    color: '#2196F3',
  },
});
