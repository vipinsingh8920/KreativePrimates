import axios from 'react-native-axios';
import {AsyncGet} from './AsyncGetSet';
import {userSignUp} from './firebase';
import auth from '@react-native-firebase/auth';

const url = 'https://kreativonetwork.com/appApi/api/';
export const WESITE_URL = 'https://kreativonetwork.com/';

export const getData = async (api: string) => {
  try {
    const result = await axios.get(url + api, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
      },
    });
    return result.data;
  } catch (error) {
    console.log(error);
  }
};

export const postData = async (api: string, body: any) => {
  try {
    const res = await axios.post(url + api, body, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
      },
    });
    return res.data;
  } catch (error) {
    return error;
  }
};

export const loginUser = async (api: string, body: any) => {
  try {
    const res = await axios.post(url + api, body);
    if (res.data.status) {
      const userCredentials = await auth().signInWithEmailAndPassword(
        body.email,
        body.password,
      );
      await axios.post(`${url}firebasedetail`, {
        userId: res.data.user.id,
        firebase_user_id: await userCredentials.user.uid,
      });
    }
    return res.data;
  } catch (error) {
    return error;
  }
};

export const SignUpUser = async (api: string, body: any) => {
  try {
    const res = await axios.post(url + api, body);
    let data = {
      id: res?.data?.user_id,
      profile: 'https://kreativeprimates.com/app_file/profileImg/profile.png',
      email: body?.email,
      mobile: body?.mobile,
      name: body?.name,
      password: body?.password,
      status: 'online',
    };
    await userSignUp(data);
    return res?.data;
  } catch (error) {
    return error;
  }
};

export const putData = async (api: string, body: any) => {
  axios
    .put(url + api, body, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
      },
    })
    .then(function (response: any) {})
    .catch(function (error: any) {
      console.log(error);
    });
};

export const deleteData = async (api: string, body: any) => {
  axios
    .put(url + api, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
      },
    })
    .then(function (response: any) {
      console.log(response);
    })
    .catch(function (error: any) {
      console.log(error);
    });
};
export const DocumentUplod = async (imgUri: string, type: string) => {
  if (type == 'video') {
    let formdata = new FormData();
    formdata.append(`image`, {
      uri: imgUri,
      name: 'video.mp4',
      type: 'video/mp4',
    });
    formdata.append(`type`, type);

    const res = await axios.post(`${url}uploadData`, formdata, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  } else {
    let formdata = new FormData();
    formdata.append(`image`, {
      uri: imgUri,
      name: 'image.jpg',
      type: 'image/jpeg',
    });
    formdata.append(`type`, type);

    const res = await axios.post(`${url}uploadData`, formdata, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  }
};
