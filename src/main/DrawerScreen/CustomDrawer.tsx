import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import COLORS from '../../component/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';


const CustomDrawer = (props:any) => {
  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{backgroundColor:COLORS.logoColor}}>
    
         <LinearGradient   colors={COLORS.homeGradient}  style={{padding: 20}}>
          
                    <View style={styles.userInfoSection}>
                        <View style={{flexDirection:'row',alignItems:'center'}}>
                           <Image
                                source={{
                                uri: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80',
                                }}
                                style={{height: 80, width: 80, borderRadius: 40, marginBottom: 10}}
                            />
                            <View style={{marginLeft:15, flexDirection:'column'}}>
                                <Text style={styles.title}>John Doe</Text>
                                <Text style={styles.caption}>@j_doe</Text>
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View style={styles.section}>
                                <Text style={[styles.paragraph, styles.caption]}>80</Text>
                                <Text style={styles.caption}>Following</Text>
                            </View>
                            <View style={styles.section}>
                                <Text style={[styles.paragraph, styles.caption]}>100</Text>
                                <Text style={styles.caption}>Followers</Text>
                            </View>
                        </View>
                    </View>
          </LinearGradient>
        <View style={{flex: 1, backgroundColor: '#fff', paddingTop: 10}}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>
      <View style={{padding: 10, borderTopWidth: 1, borderTopColor:COLORS.black}}>
        <TouchableOpacity onPress={() => {}} style={{paddingVertical: 15}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons color={COLORS.black} name="exit-outline" size={22} />
            <Text
              style={{
                fontSize: 15,
                fontFamily: 'Roboto-Medium',
                color:COLORS.black,
                marginLeft: 5,
              }}>
              Sign Out
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
    drawerContent: {
      flex: 1,
    },
    userInfoSection: {
      paddingLeft: 7,
    },
    title: {
      fontSize: responsiveFontSize(2.3),
      marginTop: 3,
      color:COLORS.black,
      fontWeight: 'bold',
    },
    caption: {
      fontSize: responsiveFontSize(2),
      color:COLORS.black,
    },
    row: {
      marginTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },
    section: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 15,
    },
    paragraph: {
      fontWeight: 'bold',
      marginRight: 3,
    },
    drawerSection: {
      marginTop: 15,
    },
    bottomDrawerSection: {
        marginBottom: 15,
        borderTopColor: '#f4f4f4',
        borderTopWidth: 1
    },
    preference: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
  });