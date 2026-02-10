import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';

/* =======================
   STORIES
======================= */
const stories = [
  { id: 's1', name: 'คุณ', avatar: 'https://i.pinimg.com/originals/5d/7a/75/5d7a75bb7642fee8829179513b6cfb7d.jpg', isAdd: true },
  { id: 's2', name: 'joy', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyhk1v4M7Ij2-tMp-hp-uGYy3yyTBE0Th7tQ&s', online: true },
  { id: 's3', name: 'sky', avatar: 'https://us-fbcloud.net/picpost/data/254/254201-52b468529daa2.jpg', online: true },
  { id: 's4', name: 'Best se', avatar: 'https://s.isanook.com/ca/0/ui/278/1390805/2dbc17c528d5fd20203298c9f31d5302_1530174043.jpg', online: true },
  { id: 's5', name: 'อยยากรู้หรอคค้าบบ', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9SOSqKwkQv1RPUoX1CXnfBamFZ_V5-YFLxQ&s', online: true },
];

/* =======================
   CHATS  (ครบเหมือนเดิม)
======================= */
const chats = [
  { id: '1', name: 'Best se', lastMessage: 'คิดถึงง่ะะ', avatar: 'https://i.scdn.co/image/ab67616100005174df183b7c4eeed1340fe8b766' },
  { id: '2', name: 'Bob', lastMessage: 'ไปกินข้าวยัง', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxsAUynBURKg-joqehZLRqLTzwC0mBAebSsg&s' },
  { id: '3', name: 'สัุกที่รุด', lastMessage: 'มาหาเค้ามั้ยเตงง', avatar: 'https://www.innnews.co.th/wp-content/uploads/2025/07/488192191_18496589713036211_6803482218079654960_n-819x1024.jpg' },
  { id: '4', name: 'joy', lastMessage: 'คิดถึงเหนืออะเพื่อนน', avatar: 'https://us-fbcloud.net/picpost/data/191/191641-qghbto-12.n.jpg' },
  { id: '5', name: 'Sky', lastMessage: 'ไปเที่ยวกันมั้ยยยย', avatar: 'https://static.thairath.co.th/media/Dtbezn3nNUxytg04OKXz9pekui541G0WRBlelJ9YvyGqZ6.jpg' },
  { id: '6', name: 'ไม่บอกอย่าหลอกถาม', lastMessage: 'มาๆๆ เล่นนุ๊กกๆๆ', avatar: 'https://img.kapook.com/u/2016/thachapol/zzzz99999/f180.jpg' },
  { id: '7', name: 'โสดโปรดจีบ', lastMessage: 'เหงาว่ะเพื่อนน อยากมีผัวว', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-M5k_Fc5Zdv582v6Dqpt8ogYNcckvBRgOJQ&s' },
  { id: '8', name: 'กิ๊ก1', lastMessage: 'ที่รักเค้าคิดถึงง', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZwxQBWVQnh2IO1X-s5WkQVjwC5a__SZmG-Q&s' },
  { id: '9', name: 'กิ๊ก2', lastMessage: 'มาหาเค้าหน่อยย', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkoqiOXGnL_bClqsThOfac77Nof8Xi75g81w&s' },
  { id: '10', name: 'กิ๊ก3', lastMessage: 'เบ้บเดะเค้าไปรับน้าาา', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrsruBzFxcpGj_Bviy6sdGejYgH-Wz59ZoKw&s' },
];

export default function HomeScreen() {
  const router = useRouter();

  const StoryHeader = () => (
    <View style={styles.storyWrapper}>
      <FlatList
        data={stories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        renderItem={({ item }) => (
          <View style={styles.storyItem}>
            <View>
              <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
              {item.online && <View style={styles.onlineDot} />}
              {item.isAdd && (
                <View style={styles.addBtn}>
                  <Text style={{ color: '#fff', fontSize: 18 }}>+</Text>
                </View>
              )}
            </View>
            <Text style={styles.storyName}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={StoryHeader}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatItem}

            /* ✅ แก้แค่บรรทัดนี้ */
            onPress={() => router.push('/(tabs)/id')}
          >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.textContainer}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>{item.lastMessage}</Text>
            </View>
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
  container: { flex: 1, backgroundColor: '#fff' },

  storyWrapper: {
    paddingTop: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  storyItem: { alignItems: 'center', marginRight: 14, width: 70 },

  storyAvatar: { width: 64, height: 64, borderRadius: 32 },

  storyName: { fontSize: 12, marginTop: 6 },

  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#00C851',
    borderWidth: 2,
    borderColor: '#fff',
  },

  addBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0084ff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#f2f2f2',
  },

  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 12 },

  textContainer: { flex: 1 },

  name: { fontWeight: 'bold', fontSize: 16 },

  message: { color: '#666', marginTop: 4 },
});
