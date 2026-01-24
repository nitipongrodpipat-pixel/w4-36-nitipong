import { View,Text,TextInput,TouchableOpacity,StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { use, useEffect, useState } from 'react';

export default  function Home() {
    
    const [text,setText] = useState("")
    const [fruit,setFruit] = useState("")

    useEffect(()=>{
        loadFruit()
    },[])

    async function loadFruit(){
        const data = await AsyncStorage.getItem("fruit")
        if(data != ""){
            setFruit(data!.toString())
        }
    }

    async function saveFruit(){
        await AsyncStorage.setItem("fruit",text);
        setFruit(text)
        setText("")
    }
    async function removeFruit(){
        await AsyncStorage.removeItem("fruit");
        setFruit("nothing")
    }
    
    

    return (
        <View style={mystyles.container}>
            <Text>#Fruit :{fruit}</Text>

            <TextInput
            style={mystyles.input} value={text} onChangeText={setText}
            />
<Text>_________________________</Text>
            <TouchableOpacity onPress={saveFruit}>
                <Text style={mystyles.g}>     [บันทึก]     </Text>
            </TouchableOpacity>
 <Text>_________________________</Text>

            <TouchableOpacity onPress={removeFruit}>
                <Text style={mystyles.g}>    [ลบ]    </Text>
            </TouchableOpacity>
 v           
        
        </View>

        

    );
}
const mystyles = StyleSheet.create({
            container:{
                flex:1,
                justifyContent:"center",
                alignItems:"center",
                backgroundColor:"skyblue" 
            },
            input:{
                borderWidth:1,
                width:"75%",
                borderRadius:5,
                fontSize:20
            },
            g:{
            borderWidth:1,
            backgroundColor:'white',
            borderRadius:5,
            fontSize:20
            }
        });