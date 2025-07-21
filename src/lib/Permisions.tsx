import { PermissionsAndroid,Platform } from 'react-native'


export const AllowPermission=async()=>{
  const permission = [ PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE, PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE, ];   
  const granted = await PermissionsAndroid.requestMultiple(permission); 
  console.log(granted);
}

