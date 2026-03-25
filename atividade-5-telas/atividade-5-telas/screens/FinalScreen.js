import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function AssetExample() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.paragraph1}>
        Final
      </Text>
      <Text style={styles.paragraph}>
        Tudo na vida tem um fim, até a nossa página, fim...
      </Text>
    
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Home")}>
      <Text style={styles.btnText}> Ir para Início </Text>
       </TouchableOpacity>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: "#000000",
    height: "100%",
  },
  paragraph: {
     color: "white",
    margin: 24,
    marginTop: 0,
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',

  },

    paragraph1: {
    color: "white",
    margin: 24,
    marginTop: 0,
    fontSize: 100,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  btnText: {
    color: "#000000"
  },

  btn: {
    padding: 12,
    borderRadius: 5,
    backgroundColor: "#FFFFFF"

  }
});