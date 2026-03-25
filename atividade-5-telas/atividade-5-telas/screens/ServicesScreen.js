import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function AssetExample() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.paragraph1}>
        Serviços
      </Text>
      <Text style={styles.paragraph}>
        Essa é a tela de Serviços, a tela que fala sobre os serviços que a empresa oferece
      </Text>
    
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Contact")}>
      <Text style={styles.btnText}> Ir para Contato </Text>
       </TouchableOpacity>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: "#60F0A3",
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
    fontSize: 70,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  btnText: {
    color: "white"
  },

  btn: {
    padding: 12,
    borderRadius: 5,
    backgroundColor: "#157D31"

  }
});