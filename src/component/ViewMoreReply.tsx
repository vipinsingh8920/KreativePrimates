import {Text, View,TouchableOpacity,Image,StyleSheet } from 'react-native'
import React,{FC, memo, useCallback, useState} from 'react'
import { commentStyle } from '../main/Comment/Style'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign'
import COLORS from './Colors'
import { responsiveFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
import moment from 'moment'
import { getData,postData } from '../lib/axios'

type ViewMoreReplyProps={
    post_user_id:string,
    index:number,
    item:any,
    commentLikeOrNot:boolean,
    user_id:number,
    user_name:string,
    setComment : (e : any) => void,
    setCommentId : (e : any) => void,
    setReplyingUserId : (e : any) => void,
    removeCommentChild : (e : any) => void,
    setIsLoading : (e : any) => void,
    
}

const ViewMoreReply:FC<ViewMoreReplyProps> = ({post_user_id,
    item,
    commentLikeOrNot,
    user_id,
    user_name,
    setComment,
    setCommentId,
    setReplyingUserId,
    removeCommentChild,
    setIsLoading}) => {

  const[fetchMore,setFetchMore]=useState([]);
  const[commentLike,setCommentLike]=useState(commentLikeOrNot)
  const[likes_all_count,setLikes_All_Count]=useState(item.likes_count)
 
  const childRemove =async(id:number)=>{
    setIsLoading(true)
    try {
      await getData(`comment-delete?id=${id}`);
      let removeData = fetchMore.filter((val:any,i)=>{
        if(val.id !==id){
          return val;
        }
    })
    setFetchMore(removeData)
    setIsLoading(false)
    } catch (error) {
      console.log(error);
      setIsLoading(false)
    }
  }

  const GetLikeStatus=useCallback(()=>
    {
      if(commentLike){
        return <>
            <AntDesign name='heart' style={{color:COLORS.red, fontSize: 25}}   />
              <Text style={commentStyle.commentLikeCount}>{likes_all_count}</Text>
             </>
      }
      else{
        return <>
             <AntDesign name='hearto' style={{color: COLORS.black, fontSize: 25}}   />
             <Text style={commentStyle.commentLikeCount}>{likes_all_count}</Text>
            </>
      }
    },[commentLike]);

  const fetchMoreComment = async(reply_id:number)=>{
    setIsLoading(true)
    let query = `?id=${user_id}&reply_id=${reply_id}`;
    try{
    const comment_result = await getData(`view-more-comment${query}`);
    setFetchMore(comment_result.data.data)
    setIsLoading(false)
    }catch(error){
      setIsLoading(false)
      console.log(error); 
    }
  } 

    const commentReply=()=>{
      setComment(`@${item.users.name?item.users.name:`Doemakersinc`} `)
      setCommentId(item.id)
      setReplyingUserId(`${item.users.name?item.users.name:`Doemakersinc`} `)
    }
    const likeComment=async(id:number)=>{
      setIsLoading(true)
      try {
       let bodyData = {user_id:user_id,comment_id:id,post_user_id:post_user_id,post_id:item.post_id,notification:`${user_name} like you comment`}
        await postData('comment-like',bodyData) 
       if(commentLike){
        setLikes_All_Count(parseInt(likes_all_count)-1)
       }else{
        setLikes_All_Count(parseInt(likes_all_count)+1)
       }
      setCommentLike(!commentLike)
       setIsLoading(false)
      } catch (error) {
       setIsLoading(false)
      }
    }


    // const removeComment=async(id)=>{
    //   let removeData = fetchMore.filter((val,i)=>{
    //       if(val.id ==id){
    //         alert(val.id);
    //         return val;
    //       }
    //   })
    //   setFetchMore(removeData)
    //   // setIsLoading(true)
    //   // try {
    //   //   const deleteComment = await getData(`comment-delete?id=${id}`);
    //   //   setIsLoading(false)
    //   //   console.log(deleteComment)
    //   // } catch (error) {
    //   //   console.log(error);
    //   // }
    //  }
    
    let profileImage = `https://kreativeprimates.com/public/app_file/profile.png`;
  return(
    <>
    <View style={commentStyle.commentMessage}>

        <View style={styles.container}>
			<Image style={styles.image} source={{uri:`${profileImage}` }}
            />
		</View>

      <View style={commentStyle.UserName}>
        <View style={commentStyle.deleteComment}>
        <Text style={commentStyle.nametitle}>
          {item.users.name?item.users.name:`Doemakersinc`}
          {' '}
          {moment.utc(item.created_at).local().startOf('seconds').fromNow()}
        </Text>
        {item.user_id==user_id&&
        <TouchableOpacity onPress={()=>removeCommentChild(item.id)} style={commentStyle.trash}>
        <FontAwesome name="trash" size={responsiveFontSize(1.4)} color={COLORS.black} />
        </TouchableOpacity>}
        </View>
        <Text style={commentStyle.commentMessageText}>
         {item.comment}
        </Text>
        <TouchableOpacity style={{width:40}} onPress={()=>commentReply()}>
        <Text style={commentStyle.commentReply}>
          Reply
        </Text>
        </TouchableOpacity>
         {item.replies_count>0&&
          <TouchableOpacity style={{marginLeft:52}} onPress={()=>fetchMoreComment(item.id)}>
          <Text style={commentStyle.commentReply}>
            {`View ${item.replies_count} more reply`}
          </Text>
          </TouchableOpacity>
         }
      </View>
      <TouchableOpacity onPress={()=>likeComment(item.id)} style={commentStyle.commentLike}>
        <GetLikeStatus />
      </TouchableOpacity>
    </View>
        
      <View style={{paddingLeft:20,paddingTop:7}}>
      {fetchMore?.map((ele:any,index)=>{
      return <ViewMoreReply key={ele.id}  index={index} post_user_id={post_user_id} item={ele} commentLikeOrNot={ele?.comment_likes?.comment_id===ele.id?true:false} user_id={user_id} user_name={user_name} setComment={setComment} setCommentId={setCommentId} setReplyingUserId={setReplyingUserId} removeCommentChild={childRemove} setIsLoading={setIsLoading} />
      })}
      </View> 
    </>
    )
}

export default memo(ViewMoreReply)

const styles = StyleSheet.create({
    container:{
        width:  responsiveWidth(10),
        height: responsiveWidth(10),
        position:'relative',
    },
    image:{
        width: responsiveWidth(10),
        height: responsiveWidth(10),
        borderRadius: responsiveWidth(5),
        borderColor:'#1777f2',
        }
    });