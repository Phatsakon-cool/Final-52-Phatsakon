import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState} from 'react'
import {View, Text, FlatList, TouchableOpacity, StyleSheet, Image} from 'react-native'

type Game = {
    gameName: string,
    gameGenre: string,
    gameDesc: string,
    gameImg: string
}
export default function Home(){
    
    const [allGame, setAllGame] = useState<Game[]>([])
    
    useEffect(() => {
            loadGame()
    }, [allGame])

    async function loadGame() {
        const data = await AsyncStorage.getItem("game")
        if(data != null)
        setAllGame(JSON.parse(data))
    }

    async function removeGame(index : number) {
        const newGame = allGame.filter((_, i) => i != index)
        setAllGame(newGame)
        await AsyncStorage.setItem("game", JSON.stringify(newGame))
    }
    return(
        <View style={Style.container}>
            <View style={Style.Top}>
                <Text style={{fontWeight:"600",fontSize:20, marginLeft:150}}>หน้าแรก</Text>
            </View>

                <FlatList 
                    data={allGame}
                    keyExtractor={(_, i) => i.toString()}
                    renderItem={({ item, index }) => (
                        <View style={Style.Box}>
                            <Image
                            source={{ uri: item.gameImg}}
                            style={Style.img}/>
                            <Text style={Style.Text}>ชื่อ : {item.gameName.toString()}</Text>
                            <Text style={Style.Text}>หมวดหมู่ : {item.gameGenre.toString()}</Text>
                            <Text style={Style.Text}>คำอธิบายของเกม : {item.gameDesc.toString()}</Text>
                            <TouchableOpacity onPress={() => removeGame(index)} style={Style.delBut}>
                                <Text style={{ fontWeight:"700"}}>ลบข้อมูล</Text>
                            </TouchableOpacity>
                            <Text style={Style.Text}>--------------------------------------</Text>
                        </View>
                    )}
                />
        </View>
    )
}
const Style = StyleSheet.create({
    container:{
        backgroundColor:'#f2f2f2',
        height:"100%"
    },
    Top:{
        backgroundColor:"white",
        borderRadius:5,
        padding:20,
        borderColor:"black",
        borderWidth:1
    },
    Box:{
        backgroundColor:"white",
        borderRadius:5,
        padding:20,
        marginTop:5,
        borderColor:"black",
        borderWidth:1
    },
    Text:{
        fontSize:16,
        fontWeight:"500",
        paddingTop:5
    },
    delBut:{
        backgroundColor:"red",
        borderWidth:2,
        borderColor:"black",
        width:100,
        height:30,
        alignItems:"center",
        justifyContent:"center",
        marginTop:10
    },
    img:{
        width:200,
        height:200
    }
})