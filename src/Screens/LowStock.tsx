import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';

const LowStock = ({ data }: any) => {
  return (
    <View>
      <View style={styles.headingContainer}>
        <Text style={styles.headingText}>Items</Text>
        <Text style={styles.headingText}>Quantity</Text>
      </View>
      <FlatList
        data={data?.filter((item: any) => item.stock < 20)}
        keyExtractor={(item: any) => item?.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.itemContainer,
              item?.stock < 20
                ? { backgroundColor: '#ffd8d7' }
                : { backgroundColor: '#e1f8cc' },
            ]}
          >
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>{item.stock + ' ' + item.unit}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default LowStock;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  headingText: {
    fontWeight: 600,
    fontSize: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
  },
  itemText: {
    fontWeight: 500,
    fontSize: 14,
  },
});
