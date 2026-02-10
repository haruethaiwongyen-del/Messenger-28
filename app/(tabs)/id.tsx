import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';

type Message = {
  id: string;
  text: string;
};

export default function ChatScreen() {
  const { id } = useLocalSearchParams();

  const [message, setMessage] = useState('');

  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'คิดถึงง่ะะ' },
    { id: '2', text: 'เดะไปรับนะครับบ' },
  ]);

  const flatRef = useRef<FlatList>(null);

  /* ✅ เช็คภาษาอังกฤษ = ขวา */
  const isEnglish = (text: string) =>
    /^[A-Za-z0-9\s.,!?'"-]+$/.test(text);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      text: message,
    };

    setMessages((prev) => [...prev, newMsg]);
    setMessage('');

    // 🔥 เลื่อนลงล่างสุดอัตโนมัติ
    setTimeout(() => {
      flatRef.current?.scrollToEnd({ animated: true });
    }, 50);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        onContentSizeChange={() =>
          flatRef.current?.scrollToEnd({ animated: true })
        }
        renderItem={({ item }) => {
          const right = isEnglish(item.text);

          return (
            <View
              style={[
                styles.bubble,
                right ? styles.myBubble : styles.otherBubble,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  right && { color: '#fff' },
                ]}
              >
                {item.text}
              </Text>
            </View>
          );
        }}
      />

      {/* ===== input row ===== */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="พิมพ์ข้อความ..."
        />

        <TouchableOpacity onPress={sendMessage}>
          <Text style={styles.send}>ส่ง</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  list: {
    padding: 10,
    paddingBottom: 20,
  },

  /* bubble พื้นฐาน */
  bubble: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginVertical: 4,
    maxWidth: '75%',
  },

  /* 👉 ขวา */
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#0084ff',
  },

  /* 👉 ซ้าย */
  otherBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e5ea',
  },

  text: {
    fontSize: 15,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#eee',
    padding: 8,
  },

  input: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 40,
  },

  send: {
    marginLeft: 12,
    color: '#007AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
