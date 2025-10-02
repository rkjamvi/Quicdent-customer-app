import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { Info, HeaderS } from '../../../../assets/icons';
import { InputField } from '../../../components/InputField';

const Signup = ({ navigation }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    licenseNumber: '',
    mobileNumber: '',
    password: '',
    confirmPass: '',
     corporate: '',
  contractImg: ''
  });
  const [isFocused, setIsFocused] = useState({ email: false, pass: false,business:false,license:false,phone:false,
    confirmPass:false ,companyReg: false,companyAddress: false
   });
  const [selectedTab, setSelectedTab] = useState({
    private: true,
    corporate: false,
  });
  const commonFields = [
  { key: "businessName", label: "Business Name" },
  { key: "email", label: "Email" },
  { key: "licenseNumber", label: "License number" },
  { key: "mobileNumber", label: "Mobile number" },
  { key: "password", label: "Password", secure: true },
  { key: "confirmPass", label: "Confirm Password", secure: true },
];

const corporateExtraFields = [
  { key: "companyReg", label: "Corporate" },
  { key: "companyAddress", label: "Contract Image" },
];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
           <HeaderS style={styles.bgImage}   width="100%" height="100%"  preserveAspectRatio="none" />
        <Text style={styles.headerText}>Get Registered</Text>
      </View>
      <ScrollView scrollEnabled style={styles.scrollContainer}>

        {/* Tab Section */}
        <View style={styles.tabBtnContainer}>
          <Pressable
            style={[
              styles.tabBtn,
              selectedTab.private ? styles.activeTab : styles.inactiveTab,
            ]}
            onPress={() => setSelectedTab({ private: true, corporate: false })}
          >
            <Text
              style={[
                styles.tabBtnTxt,
                { color: selectedTab.private ? '#7a3288' : '#000' },
              ]}
            >
              Private Practice
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.tabBtn,
              selectedTab.corporate ? styles.activeTab : styles.inactiveTab,
            ]}
            onPress={() => setSelectedTab({ private: false, corporate: true })}
          >
            <Text
              style={[
                styles.tabBtnTxt,
                { color: selectedTab.corporate ? '#7a3288' : '#000' },
              ]}
            >
              Corporate Office
            </Text>
          </Pressable>
        </View>
        {/* Tab Section Close */}

        <View style={styles.formContainer}>
          <View>
            <Text style={styles.inputLabel}>Business Name</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.email ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Type Business Name"
              value={formData.businessName}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, businessName: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, business: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, business: false }))}
            />
          </View>
          {
            selectedTab.corporate === true && (
               <View>
            <Text style={styles.inputLabel}>Corporate</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Select Corporate"
            
              value={formData.email}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, email: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, email: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, email: false }))}
            />
          </View>
            )
          }
           {
            selectedTab.corporate === true && (
               <View>
            <Text style={styles.inputLabel}>Contract Image</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Select Corporate"
            
              value={formData.email}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, email: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, email: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, email: false }))}
            />
            <Text style={{textAlign:'right',fontSize:12, marginVertical:4, color:'#7a3288'}}>*Download form fill out and upload</Text>
          </View>
            )
          }

             <View>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Type your email"
            
              value={formData.email}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, email: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, email: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, email: false }))}
            />
          </View>

             <View>
            <Text style={styles.inputLabel}>License Number</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Type license number"
            
              value={formData.licenseNumber}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, licenseNumber: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, license: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, license: false }))}
            />
          </View>

             <View>
            <Text style={styles.inputLabel}>Mobile Number</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Type mobile number"
              inputMode='decimal'
    
              value={formData.mobileNumber}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, mobileNumber: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, phone: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, phone: false }))}
            />
          </View>

             <View>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Type your password"
              secureTextEntry
              value={formData.password}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, password: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, pass: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, pass: false }))}
            />
          </View>
          <View>
            <Text style={styles.inputLabel}>Confirm Password</Text>
            <TextInput
              style={[
                styles.inputComp,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: isFocused.pass ? '#7a3288' : '#000',
                },
              ]}
              placeholder="Confirm your password"
              secureTextEntry
              value={formData.confirmPass}
              onChangeText={text =>
                setFormData(prev => ({ ...prev, confirmPass: text }))
              }
              onFocus={() => setIsFocused(prev => ({ ...prev, confirmPass: true }))}
              onBlur={() => setIsFocused(prev => ({ ...prev, confirmPass: false }))}
            />
          </View>
     
            <Text style={styles.linkBtnOuterTxt}>
                <Text>I agree to all </Text>
            <Text style={styles.clickHere}>Terms & Conditions</Text>
            </Text>
            <View>
              <Text>I consent to receive SMS messages from Quicdent 
                for verification purposes and understand that message and data rates may apply.</Text>
            </View>
  
         
         {/* Submit */}
{(selectedTab.private || selectedTab.corporate) && (
  <Pressable style={styles.fullBtn}>
    <Text style={styles.fullBtnTxt}>Get Started</Text>
  </Pressable>
)}
   
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Signup;

const styles = StyleSheet.create({
    container:{
        backgroundColor:'#FFF',
        flex:1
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
  scrollContainer: {
    backgroundColor: '#FFF2FB',
    height: '100%',
    marginTop: -70,
    borderTopLeftRadius: 50,
  },
  tabBtnContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 40,
  },
  activeTab: {
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 0,
    borderColor: '#ccc',
    // backgroundColor: '#fff',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  inactiveTab: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  tabBtn: {
    padding: 12,
    
  },
  tabBtnTxt: {
    fontSize: 16,
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 18,
  },

  loginLogo: {
    width: '100%',
    alignSelf: 'center',
    marginBottom: 4,
  },
  inputLabel: {
    textAlign: 'center',
    fontSize:16
  },
  inputComp: {
    width: '100%',
  },
  linkBtnOuterTxt: {
    color: 'gray',
    fontSize: 14,
    textAlign: 'center',
  },
  linkBtnInnerTxt: {
    color: '#444344',
    fontWeight: '500',
  },
  clickHere: {
    color: '#7a3288',
    fontWeight: '600',
  },
  fullBtn: {
    width: '100%',
    backgroundColor: '#7a3288',
    padding: 12,
    borderRadius: 6,
  },
  fullBtnTxt: {
    textAlign: 'center',
    color: '#fbde8c',
    fontSize: 16,
  },
  footer: {
    paddingHorizontal: 20,
  },
  helpBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    flexDirection: 'row',
  },
  helpBtnTxt: {
    color: '#7a3288',
    fontSize: 14,
  },
});
