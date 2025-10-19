import { Page, StyleSheet, View } from '@react-pdf/renderer';
import { ReactNode } from 'react';

interface Props {
  sidebar: ReactNode;
  main: ReactNode;
}

export function CVLayout(props: Props) {
  const { sidebar, main } = props;

  return (
    <Page size="A4" style={styles.root}>
      <View style={styles.sidebar}>{sidebar}</View>
      <View style={styles.main}>{main}</View>
    </Page>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#262626',
    paddingTop: 16,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#333333',
    color: '#ffffff',
    width: 180,
    borderRightWidth: 4,
    borderRightStyle: 'solid',
    borderRightColor: '#666666',
  },
  main: {
    paddingLeft: 200,
    paddingRight: 16,
  },
});
