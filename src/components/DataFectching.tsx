import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

interface DataProps {
  id: number;
  title: string;
  body: string;
}

const DataFetching = () => {
  const [data, setData] = useState([]);
  //* using useEffect with empty dependency array to call it only on first mount
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
      );
      const result = await response.json();
      setData(result);
      // console.log(result);
    };

    try {
      fetchData();
    } catch (error) {
      console.error(error);
    }
  }, []);

  return (
    <View>
      {data.length ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }: { item: DataProps }) => (
            <View>
              <Text>{item.id}</Text>
              <Text>{item.title}</Text>
            </View>
          )}
        />
      ) : (
        <Text>Loading...</Text>
      )}
    </View>
  );
};

export default DataFetching;
