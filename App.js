import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        
        <Image
          source={require('./assets/EMSI.png')} 
          style={styles.photo}
          
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
        <View style={styles.info}>
        <Text style={styles.label}>Nom : <Text
          style={styles.value}>Jaabouk</Text></Text>
        <Text style={styles.label}>Prénom : <Text
          style={styles.value}>Yassine</Text></Text>
        <Text style={styles.label}>Année universitaire : <Text
          style={styles.value}>2025 / 2026</Text></Text>
        </View>
        </View>
      <StatusBar style="auto" />
      
    </View>
    
    
    
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', 
    alignItems: 'center',       
    justifyContent: 'center',   
  },
  box: {
    width: 310,                 
    height: 210,                
    backgroundColor: '#ebececff', 
    borderRadius: 10,           
    borderWidth: 2,             
    borderColor: '#000000ff',        
  },
  photo: {
  width: 115,       
  height: 60,      
  resizeMode: 'contain', 
  position: 'absolute',
  top: 0,      
  left: 0,
  flexDirection: 'row',
 justifyContent: 'space-around',
  
},
  schoolName: {
 fontSize: 22,
 fontWeight: 'bold',
 color: '#1f2937',
 marginTop: 15, 
 letterSpacing: 1,
 marginLeft: 140,
},
info: {
  marginTop: 40,
  marginLeft: 25,
  gap: 8,
 },
 label: {
 fontSize: 14,
 color: '#6b7280',
 fontWeight: '500',
 },
 value: {
 fontSize: 14,
 color: '#111827',
 fontWeight: 'bold',
 },

});