import React, { FC } from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import { responsiveWidth } from 'react-native-responsive-dimensions';
type InChatFileTransferProps={
    type:any,
    filePath:any
}
const InChatFileTransfer:FC<InChatFileTransferProps> = ({type,filePath}) => {
  var fileType = '';
  var name = '';
  if(type=="show"){
    var parts = filePath.split('/');
    name = parts.pop();
    fileType = name.split('.').pop();
  }else{
    if (filePath !== undefined) {
      name = filePath[0].name;
      fileType= name.split('.').pop();
     }
  }

  return (
    <View style={styles.container}>
      <View
        style={styles.frame}
      >
         <Image
           resizeMode='contain'
            source={
              fileType === 'pdf'
                ? require('../assets/chat_file.png')
                : require('../assets/unknowFile.png')
            }
            style={{height: 75, width: 100}}
          />
        <View>
          <Text style={styles.text}>
            {name.replace('%20', '').replace(' ', '')}
          </Text>
          <Text style={styles.textType}>{fileType.toUpperCase()}</Text>
        </View>
      </View>
    </View>
  );
};
export default InChatFileTransfer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 5,
    borderRadius: 15,
    padding: 5,
  },
  text: {
    width:150,
    color: 'black',
    marginTop: 10,
    fontSize: 16,
    lineHeight: 20,
    marginLeft: 5,
    marginRight: 5,
  },
  textType: {
    color: 'black',
    marginTop: 5,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  frame: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    borderRadius: 10,
    width:responsiveWidth(70),
    padding: 5,
    marginTop: -4,
  },
});