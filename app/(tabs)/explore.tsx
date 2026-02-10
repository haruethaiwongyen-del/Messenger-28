import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 42) / 2; // 2 คอลัมน์ + spacing

/* =======================
   STORIES DATA
======================= */
const stories = [
  {
    id: '1',
    name: 'เพิ่มลงในสตอรี่',
    avatar:
      'https://i.pinimg.com/originals/5d/7a/75/5d7a75bb7642fee8829179513b6cfb7d.jpg',
    isAdd: true,
  },
  {
    id: '2',
    name: 'พี่มาแล้วค้าบบ',
    avatar:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZEsmn4fwyWJrz-_I4vBAkggCNrBO6ERpIlA&s',
  },
  {
    id: '3',
    name: 'ลงเฟี้ยวให้เสี่ยวดู',
    avatar: 'https://i.pinimg.com/736x/bf/2e/d4/bf2ed4b46ff0261c5c573992228de48a.jpg',
  },
    {
    id: '4',
    name: 'ยังไหนจะสู้ยังเจดิวะะ',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn3svirq7SumC4pb9Xp9bdUxgULSVdpglbxQ&s',
  },
     {
    id: '5',
    name: 'สุดหล่อบ่อแตกก',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkoqiOXGnL_bClqsThOfac77Nof8Xi75g81w&s',
  },
     {
    id: '6',
    name: 'บอกแล้วผมล่ออ',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzMJCeOTECMPlESS3X2Ocs6uzhHULoyWRlFg&s',
  },
   {
    id: '7',
    name: 'ที่สุดของทีี่สุดด',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZwxQBWVQnh2IO1X-s5WkQVjwC5a__SZmG-Q&s',
  },
   {
    id: '9',
    name: 'ใหญ่คับบ',
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOBb-MW1mXUPmVt2zOrAREMTy3UeZR0S2qYg&s',
  },
];

/* =======================
   STORY SCREEN (GRID)
======================= */
export default function StoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>สตอรี่</Text>

      <FlatList
        data={stories}
        numColumns={2} // 👈 ทำเป็นช่อง ๆ
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.image} />

            {item.isAdd && (
              <View style={styles.addBtn}>
                <Text style={styles.plus}>+</Text>
              </View>
            )}

            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
  },

  listContent: {
    paddingHorizontal: 14,
  },

  /* 👇 การ์ดแบบ grid */
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.5,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 14,
    justifyContent: 'flex-end',
  },

  image: {
    ...StyleSheet.absoluteFillObject,
  },

  name: {
    color: '#fff',
    fontWeight: 'bold',
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  addBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0084ff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  plus: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
