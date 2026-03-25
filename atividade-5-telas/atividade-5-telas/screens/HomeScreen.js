import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function AssetExample() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.paragraph1}>
        Home
      </Text>
      <Text style={styles.paragraph}>
      Éssa é a home, tela inicial da minha página
      </Text>
    
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("About")}>
      <Text style={styles.btnText}> Ir para sobre</Text>
       </TouchableOpacity>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: "#FF4F4F",
    height: "100%",
  },
  
  paragraph: {
    margin: 24,
    marginTop: 0,
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'justify',

  },

    paragraph1: {
    margin: 24,
    marginTop: 0,
    fontSize: 100,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  btnText: {
    color: "white"
  },

  btn: {
    padding: 12,
    borderRadius: 5,
    backgroundColor: "#940000"

  }
});