import { StyleSheet, Text, View, Image,TextInput, Pressable, ScrollView, ImageBackground } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LoginGraphic, Info, HeaderL,HeaderS } from '../../../../assets/icons'
const Login = ({navigation}) => {
    const [isFocused, setIsFocused] = useState({email:false, pass:false});
    const [formData,setFormData] = useState({email:'', password:''})
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.header}>
            <HeaderL style={styles.bgImage}   width="100%" height="100%"  preserveAspectRatio="none" />
            <Text style={styles.headerText}>Login</Text>
        </View>
        <View style={styles.body}>
             <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.formContainer}>
            <LoginGraphic style={styles.loginLogo}/>
            <View>
                <Text style={styles.inputLabel}>Email Address</Text>
                <TextInput style={[styles.inputComp,{borderBottomWidth:1,borderBottomColor: isFocused.email ? '#7a3288':'#000'}]}
                placeholder='Type your email address' 
                value={formData.email}
                onChangeText={(text)=>setFormData((prev)=>({...prev,email:text}))}
                onFocus={()=> setIsFocused((prev)=>({...prev,email:true}))}
                onBlur={()=> setIsFocused((prev)=>({...prev,email:false}))}
                />
            </View>
            <View>
                <Text style={styles.inputLabel}>Password</Text>
               <TextInput style={[styles.inputComp,{borderBottomWidth:1,borderBottomColor: isFocused.pass ? '#7a3288':'#000'}]} 
                placeholder='Type your password' 
                secureTextEntry
                value={formData.password}
                onChangeText={(text)=>setFormData((prev)=>({...prev,password:text}))}
                onFocus={()=> setIsFocused((prev)=>({...prev,pass:true}))}
                onBlur={()=> setIsFocused((prev)=>({...prev,pass:false}))}
                />
            </View>
                
                
                <Pressable style={styles.linkBtn} onPress={()=>navigation.navigate('Forgot')}>
                <Text  style={styles.linkBtnOuterTxt}>
                    <Text style={styles.linkBtnInnerTxt}>Forgot Password?</Text>
                    <Text style={styles.clickHere}> Click Here</Text>
                </Text>
                </Pressable>

                <Pressable style={styles.fullBtn}>
                    <Text style={styles.fullBtnTxt}>LOGIN</Text>
                </Pressable>

                 <View style={styles.footer}>
            <Pressable style={styles.helpBtn}>
                <Info />
                <Text style={styles.helpBtnTxt}>Help</Text>
            </Pressable>
             <Pressable style={styles.linkBtn} onPress={()=>navigation.navigate('Signup')}>
            <Text  style={styles.linkBtnOuterTxt}>
                    <Text style={styles.linkBtnInnerTxt}>Not a Member?</Text>
                    <Text style={styles.clickHere}> Join Us</Text>
                </Text>
            </Pressable>

        </View>
        </ScrollView>
        </View>
       
    </SafeAreaView>
  )
}

export default Login

const styles = StyleSheet.create({
    container:{
        backgroundColor:'#FFF',
        flex:1
    },
    body:{
        flex:1,
        backgroundColor: "#FFF2FB",
        marginTop: -70,
        borderTopLeftRadius: 50,
    },
    header:{
        height:220,
        justifyContent:'center',
        alignItems:'center',
        position:'relative'
    },
    bgImage:{
        position:'absolute',
        top:0,
         left:0,
       right:0,
       bottom:0,
        backgroundColor:'#7a3288',
        
    },
     headerText:{
        textAlign:'center',
        fontSize:24,
        fontWeight:'bold',
        color:'#F9D45C',
        zIndex:1,
        marginTop:-70
    },
    // scrollContainer:{
    //      backgroundColor:'#FFF2FB',
    //      height:'100%',
    //      marginTop:-70,
    //      borderTopLeftRadius:50,
        
    // },
    formContainer:{
        // flex:1,
            paddingHorizontal:20,
            paddingVertical:18,
            gap:18,
            flexGrow:1
    },

   
    loginLogo:{
        width:'100%',
        alignSelf:'center',
        marginBottom:4
    },
    inputLabel:{
        textAlign:'center',
         fontSize:16
    },
    inputComp:{
       width:'100%'
    },
   linkBtnOuterTxt: {
    color: "gray", 
    fontSize: 14,
    textAlign:'center'
  },
  linkBtnInnerTxt: {
    color: "#444344",
    fontWeight: "500",
  },
  clickHere: {
    color: "#7a3288",
    fontWeight: "600",
   
  },
    fullBtn:{
        width:'100%',
        backgroundColor:'#7a3288',
        padding:12,
        borderRadius:6
    },
    fullBtnTxt:{
        textAlign:'center',
        color:"#fbde8c",
        fontSize:16
    },
    footer:{
       paddingHorizontal: 20,
  paddingBottom: 20,
  alignItems: "center",
  justifyContent: "center",

  backgroundColor: "#FFF2FB", 
    },
    helpBtn:{
        justifyContent:'center',
        alignItems:'center',
        gap:4,
        flexDirection:"row"
    },
    helpBtnTxt:{
        color:'#7a3288',
        fontSize:14
    }
})