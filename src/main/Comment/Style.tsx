import { StyleSheet } from "react-native";
import { responsiveFontSize, responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";
import COLORS from "../../component/Colors";


export const commentStyle=StyleSheet.create({
   body:{
    flex:1,
    paddingVertical:7,
    paddingHorizontal:7
   },commentMessage:{
      flexDirection:'row',
       width:'96%',
      justifyContent:'space-between',
   },UserName:{
     flexDirection:'column',
     width:'72%',
   },nametitle:{
      fontSize:responsiveFontSize(1.5),
      fontWeight:'700',
      color:COLORS.black,
      paddingBottom:responsiveFontSize(0.4),
   },commentMessageText:{
      fontSize:responsiveFontSize(1.8),
      fontWeight:'400',
      color:COLORS.black,
      paddingBottom:responsiveFontSize(0.6),
   },commentReply:{
      fontSize:responsiveFontSize(1.3),
      fontWeight:'500',
      color:COLORS.black
   },commentLike:{
      justifyContent:'center',
      alignItems:'center'
   },commentLikeCount:{
      paddingTop:responsiveFontSize(0.3),
      fontSize:responsiveFontSize(1.7),
      fontWeight:'500',
      color:COLORS.black,
   },commentBox:{
      justifyContent:'space-around',
      alignItems:'center',
      flexDirection:'row',
      width:responsiveWidth(100),
      padding:responsiveWidth(2),
   },
   deleteComment:{
     flexDirection:'row' ,
     alignItems:'center'
   },
   trash:{
      marginLeft:responsiveWidth(2),
      marginBottom:responsiveHeight(0.2)
   },
   commentInput:{
    borderRadius:responsiveFontSize(1),  
    padding:responsiveHeight(1.2),
    width:responsiveWidth(71),
    color:'gray',
    textAlignVertical: 'top',
    backgroundColor:'white',
    borderColor:COLORS.black,
    borderWidth:1,
},
sendButton:{
   padding:responsiveFontSize(1)
},avatar:{
   paddingRight:responsiveFontSize(1)
},avatarImg:{
      width: 50,
      height: 50,
      borderRadius: 30,
},separator:{
   marginTop:responsiveHeight(1.5),
}
})