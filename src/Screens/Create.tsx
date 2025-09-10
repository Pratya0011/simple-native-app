import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';

const Create = ({ data, setData }: any) => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [editId, setEditId] = useState<any>(null);
  const [formData, setFormData] = useState<any>({
    name: '',
    amount: '',
  });

  const addToStock = () => {
    if (!isEdit) {
      const newData = {
        id: Date.now(),
        name: formData.name,
        stock: formData.amount,
        unit: 'Kg',
      };
      setData([...data, newData]);
    } else {
      const newData = data?.map((item: any) => ({
        id: item.id,
        name: editId === item?.id ? formData?.name : item?.name,
        stock: editId === item?.id ? formData?.amount : item?.stock,
        unit: 'Kg',
      }));
      setData(newData);
      setEditId(null);
      setIsEdit(false);
    }
    setFormData({
      name: '',
      amount: '',
    });
  };

  const handelEditItem = (item: any) => {
    setFormData((prev: any) => ({
      ...prev,
      name: item?.name,
    }));
    setIsEdit(true);
    setEditId(item.id);
  };

  const handelDeleteItem = (item: any) => {
    const filteredData = data.filter((ele: any) => ele.id !== item.id);
    setData(filteredData);
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter an item name..."
          placeholderTextColor="#999"
          style={styles.inputField}
          value={formData?.name}
          onChangeText={item => {
            setFormData((prev: any) => ({
              ...prev,
              name: item,
            }));
          }}
        />
        <TextInput
          placeholder="Enter stock amount..."
          placeholderTextColor="#999"
          style={styles.inputField}
          value={formData?.amount}
          onChangeText={item => {
            setFormData((prev: any) => ({
              ...prev,
              amount: item,
            }));
          }}
        />
        <Pressable style={styles.button} onPress={addToStock}>
          <Text style={styles.buttonText}>Add Item In Stock</Text>
        </Pressable>
      </View>
      <Text>All items in stock</Text>
      <FlatList
        data={data}
        keyExtractor={(item: any) => item?.id}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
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
            <View style={styles.actionContainer}>
              <Text style={styles.itemText}>
                {item.stock + ' ' + item.unit}
              </Text>
              <Text
                style={styles.actionText}
                onPress={() => {
                  handelEditItem(item);
                }}
              >
                Edit
              </Text>
              <Text
                style={styles.actionText}
                onPress={() => {
                  handelDeleteItem(item);
                }}
              >
                Delete
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 20,
    gap: 10,
  },
  inputField: {
    paddingVertical: 4,
    paddingHorizontal: 4,
    // borderWidth: 0.5,
    // borderColor: '#000',
    borderRadius: 5,
    height: 35,
    boxShadow: 'rgba(0, 0, 0, 0.16) 0px 1px 4px',
  },
  button: {
    marginVertical: 10,
    backgroundColor: '#CABFEEFF',
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: 500,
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
    textAlign: 'center',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  actionText: {
    cursor: 'pointer',
    color: 'blue',
  },
});
