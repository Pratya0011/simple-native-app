import { Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import AllItem from './AllItem';
import LowStock from './LowStock';
import Create from './Create';

const HomeScreen = () => {
  const [view, setView] = useState<number>(0);
  const [data, setData] = useState<any>([
    { id: 1, name: 'wheat', stock: 5, unit: 'Kg' },
    { id: 2, name: 'Rice', stock: 12, unit: 'Kg' },
    { id: 3, name: 'Sugar', stock: 0, unit: 'Kg' },
    { id: 4, name: 'Salt', stock: 8, unit: 'Kg' },
    { id: 5, name: 'Oil', stock: 25, unit: 'Kg' },
    { id: 6, name: 'Milk', stock: 50, unit: 'Kg' },
    { id: 7, name: 'Eggs', stock: 18, unit: 'Kg' },
    { id: 8, name: 'Pulses', stock: 30, unit: 'Kg' },
    { id: 9, name: 'Bread', stock: 3, unit: 'Kg' },
    { id: 10, name: 'Butter', stock: 10, unit: 'Kg' },
  ]);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable
          style={[
            styles.button,
            view === 0 ? { backgroundColor: '#000' } : null,
          ]}
          onPress={() => setView(0)}
        >
          <Text
            style={[
              styles.buttonText,
              view === 0 ? { color: '#fff' } : { color: '#000' },
            ]}
          >
            All Items
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            view === 1 ? { backgroundColor: '#000' } : null,
          ]}
          onPress={() => setView(1)}
        >
          <Text
            style={[
              styles.buttonText,
              view === 1 ? { color: '#fff' } : { color: '#000' },
            ]}
          >
            Low Stock
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.button,
            view === 2 ? { backgroundColor: '#000' } : null,
          ]}
          onPress={() => setView(2)}
        >
          <Text
            style={[
              styles.buttonText,
              view === 2 ? { color: '#fff' } : { color: '#000' },
            ]}
          >
            Create
          </Text>
        </Pressable>
      </View>
      {view === 0 ? (
        <AllItem data={data} />
      ) : view === 1 ? (
        <LowStock data={data} />
      ) : (
        <Create data={data} setData={setData} />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ffff',
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 10,
  },
  button: {
    paddingVertical: 3.5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderColor: '##000',
    borderWidth: 1,
  },
  buttonText: {
    fontSize: 12,
  },
});
