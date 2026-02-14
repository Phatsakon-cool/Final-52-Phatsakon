import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image} from 'react-native'


export default function Add(){
    
    const [name, setName] = useState("")
    const [genre, setGenre] = useState("")
    const [desc, setDesc] = useState("")
    const [allGame, setAllGame] = useState("")
    const [img, setImg] = useState("") 
    

    useEffect(() => {
        loadGame()
    }, [allGame])

    async function loadGame() {
        const data = await AsyncStorage.getItem("game")
        if(data != null)
        setAllGame(JSON.parse(data))
    }
    async function addGame() {
        // prepare data.
        const game = {
            gameName : name,
            gameGenre : genre,
            gameDesc: desc,
            gameImg: img
        }
        // show snack.
        console.log(game)

        const newGame = [...allGame, game]
        // JSON.stringify turn text into string before being saved.
        await AsyncStorage.setItem("game", JSON.stringify(newGame))
        setName("")
        setGenre("")
        setDesc("")
        setImg("")

        
    }
    return(
        <View style={myStyle.container}>
            <View style={myStyle.innerC}>
                <Text style={{fontSize:20, fontWeight:"600", }}>เพิ่มข้อมูลเกมใน Roblox</Text>
                <Text style={{fontSize:20, fontWeight:"600", }}>ข้อมูล:  {name} | {genre} | {desc} </Text>
                
                <Text style={{fontSize:18, fontWeight:"600",  marginRight:300}}>ชื่อเกม</Text>
                <TextInput style={myStyle.in} value={name} onChangeText={setName}/>

                <Text style={{fontSize:18, fontWeight:"600",  marginRight:260}}>หมวดหมู่เกม</Text>
                <View style={{flexDirection:"row", gap:5,flexWrap:"wrap",justifyContent:"center"}}>
                    <TouchableOpacity onPress={() => setGenre("Horror")} style={myStyle.hButton}>
                        <Text style={{fontWeight:"600", color:"white"}} >Horror</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setGenre("Fighting")} style={myStyle.fButton}>
                        <Text style={{fontWeight:"600", color:"white"}} >Fighting</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setGenre("Strategy")} style={myStyle.sButton}>
                        <Text style={{fontWeight:"600", color:"white"}} >Strategy</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setGenre("Parkour")} style={myStyle.pButton}>
                        <Text style={{fontWeight:"600", color:"#333333"}} >Parkour</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setGenre("OpenWorld")} style={myStyle.oButton}>
                        <Text style={{fontWeight:"600", color:"white"}} >OpenWorld</Text>
                    </TouchableOpacity>
                </View>
                <Text style={{fontSize:18, fontWeight:"600",  marginRight:255}}>คำอธิบายเกม</Text>
                <TextInput style={myStyle.in} value={desc} onChangeText={setDesc}/>
                <Text style={{fontSize:18, fontWeight:"600",  marginRight:275}}>รูปภาพเกม</Text>
                <TextInput style={myStyle.in} value={img} onChangeText={setImg}/>  

                <TouchableOpacity onPress={addGame} style={myStyle.button}>
                    <Text style={{fontWeight:"600",color:"white"}}>บันทึกข้อมูลเกม</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const myStyle = StyleSheet.create({
    in:{
        width:"80%",
        borderWidth:3,
        borderColor:"black",
        borderRadius:4,
        marginTop:10,
        color:"black"
    },
    container:{
        backgroundColor:'#f2f2f2',
        height:"100%",
        alignItems:"center"
    },
    innerC:{
        backgroundColor:'##f2f2f2',
        alignItems:'center',
        width:'95%',
        padding:5,
        marginTop:100,
        borderColor:"black",
        borderWidth:3
    },
    button:{
        borderWidth:3,
        borderColor:"black",
        borderRadius:5,
        padding:7,
        paddingLeft:20,
        paddingRight:20,
        marginTop:10,
        backgroundColor:"green"
    },
    hButton:{
        borderWidth:3,
        borderColor:"black",
        backgroundColor:"#9b111e",
        borderRadius:5,
        padding:7,
        paddingLeft:7,
        paddingRight:7,
        marginTop:10,
    },
    fButton:{
        borderWidth:3,
        borderColor:"black",
        backgroundColor:"#ff5722",
        borderRadius:5,
        padding:7,
        paddingLeft:7,
        paddingRight:7,
        marginTop:10,
    },
    sButton:{
        borderWidth:3,
        borderColor:"#708090",
        backgroundColor:"#004b6e",
        borderRadius:5,
        padding:7,
        paddingLeft:7,
        paddingRight:7,
        marginTop:10,
    },
    pButton:{
        borderWidth:3,
        borderColor:"#4c4f56",
        backgroundColor:"#87ceeb",
        borderRadius:5,
        padding:7,
        paddingLeft:7,
        paddingRight:7,
        marginTop:10,
    },
    oButton:{
        borderWidth:3,
        borderColor:"#8b5e3c",
        backgroundColor:"#3e8e41",
        borderRadius:5,
        padding:7,
        paddingLeft:7,
        paddingRight:7,
        marginTop:10,
    },
})