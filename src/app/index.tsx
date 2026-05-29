import praia from "@/assets/praia.jpg";
import { Link } from 'expo-router';
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [nome, setNome] = useState<string>("");

  return (
    <View style={styles.container}>

      <Link href="/aluno">
        <Text>Clique aqui para ir até Aluno</Text>
      </Link>

      <Link href="/professor">
        <Text>Clique aqui para ir até Professor</Text>
      </Link>


      <TextInput 
        style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8
        }}
        onChangeText={setNome} // o que acontece quando o valor é atualizado
        value={nome} // valor associado ao TextInput
      />

      <Pressable
        onLongPress={() => { alert("Segurou o botão") }}
        delayLongPress={5500}
        style={{
          backgroundColor: "#02a8be",
          width: "40%",
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 10,
          paddingRight: 10,
          borderRadius: 8
        }}
      >
        <Text style={{ 
          color: "#fff", alignContent: "center",
          textAlign: "center"
         }}>Clique aqui</Text>
      </Pressable>

      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Text> Este é um exemplo de texto </Text>

      <View>
        <Image
          style={{
            width: 200,
            height: 200
          }}
          source={{
            uri: 'https://blog.triiio.com.br/wp-content/uploads/2023/08/casa-na-praia-1000x635.jpg'

          }}
        />

        <Image
          style={{
            width: 200,
            height: 200,
            borderRadius: 10
          }}
          source={praia}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});