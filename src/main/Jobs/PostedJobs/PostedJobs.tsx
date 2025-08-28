import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import Button from '../../../component/Button';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../../component/Colors';
import Header from '../../../component/Header';
import TopTabs from '../ViewJob/TopTabs';
import {getData, postData} from '../../../lib/axios';
import {showSuccess} from '../../../component/showMessage';
import Loader from '../../../component/Loader';
import NoData from '../../../component/NoData';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import axios from 'react-native-axios';
import {AsyncGet} from '../../../lib/AsyncGetSet';
import JobCardSkeleton from '../ViewJob/JobCardSkeleton';

const PostedJobs = ({navigation, pageIndex}) => {
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [footerLoad, setFooterLoad] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const GetAllJobs = async (reset = false, page) => {
    if (!hasMore && !reset) return;
    //if (page === 1) setLoading(true);
    else setFooterLoad(true);
    try {
      const result = await getData(`psersonal-job?page=${page}`);
      const jobs = result?.data?.data ?? [];

      if (reset) {
        setAllJobs(jobs);
      } else {
        setAllJobs(prev => [...prev, ...jobs]);
      }

      if (jobs.length === 0) {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Error while fetching jobs:', err);
    } finally {
      setLoading(false);
      setFooterLoad(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    if (pageIndex === 3) {
      setPage(1);
      setHasMore(true);
      GetAllJobs(true, 1);
    }
  }, [pageIndex]);

  useEffect(() => {
    if (page > 1) {
      GetAllJobs(false, page);
    }
  }, [page]);

  const DeleteJob = async id => {
    try {
      let res = await axios.delete(
        `https://kreativonetwork.com/appApi/api/delete-job/${id}`,
        {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${await AsyncGet('access_token', 'string')}`,
          },
        },
      );
      console.log('response...', res?.data?.message);
      showSuccess(`${res?.data?.message}`);
      GetAllJobs(true, 1);
    } catch (err) {
      console.log('error', err);
    }
  };

  const loadMore = () => {
    if (!footerLoad && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderFooter = () =>
    footerLoad ? (
      <View style={{height: responsiveHeight(10)}}>
        <ActivityIndicator size="large" style={{margin: 10}} />
      </View>
    ) : null;

  const renderItem = ({item}) => {
    return (
      <View style={styles.card}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('JobDetails', {id: item?.id, page: 'PostedJob'})
          }>
          <View style={styles.headerRow}>
            <Image
              source={{
                uri: item?.company_logo
                  ? item?.company_logo
                  : 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
              }}
              style={styles.logo}
            />
            <View style={{flex: 1}}>
              <Text style={styles.jobTitle}>{item?.job_title}</Text>
              <Text style={styles.company}>{item?.company}</Text>
            </View>
            <Menu>
              <MenuTrigger>
                <Entypo name="dots-three-vertical" size={20} color="#000" />
              </MenuTrigger>

              <MenuOptions
                customStyles={{
                  optionsContainer: {
                    height: responsiveHeight(5),
                    width: responsiveWidth(40),
                    marginLeft: responsiveWidth(-3),
                    marginTop: responsiveHeight(2),
                    borderRadius: responsiveWidth(2),
                  },
                  optionsWrapper: {
                    justifyContent: 'center',
                    padding: 5,
                  },
                }}>
                <MenuOption
                  onSelect={() => DeleteJob(item.id)}
                  style={styles.option}>
                  <View>
                    <Text style={{color: 'red', fontSize: 16}}>Delete</Text>
                  </View>
                </MenuOption>
              </MenuOptions>
            </Menu>
          </View>

          <Text style={styles.description} numberOfLines={2}>
            {item?.description}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.metaText}>
              Posted by:{' '}
              {item?.users?.posted_by ? item?.users?.posted_by : 'John Doe'}
            </Text>
            <Text style={styles.metaText}>
              📅 {item?.created_at.split('T')[0]}
            </Text>
          </View>

          {/* New Last Date row */}
          <View style={styles.infoRow}>
            <Text style={styles.metaText}>
              ⏳ Last Date To Apply: {item?.lastdate_to_apply}
            </Text>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.stats}>
              👥 Applicants:{' '}
              {item?.applicantcount_count ? item?.applicantcount_count : '0'}
            </Text>
            <Text style={styles.stats}>
              🛠 Roles: {item?.no_of_seat ? item?.no_of_seat : '1'}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('TotalApplicants', {id: item?.id})
          }>
          <LinearGradient
            style={styles.applyButton}
            colors={COLORS.homeGradient}>
            <Text style={styles.applyText}>View Applicants</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header name="Posted Jobs" search back />

      {/* <TopTabs /> */}

      {loading ? (
        <FlatList
          data={[...Array(5).keys()]}
          keyExtractor={i => String(i)}
          renderItem={() => <JobCardSkeleton />}
          contentContainerStyle={{padding: 15}}
        />
      ) : allJobs.length === 0 ? (
        <NoData />
      ) : (
        <FlatList
          data={allJobs}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={{padding: responsiveWidth(4)}}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={renderFooter}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
        />
      )}
    </View>
  );
};

export default PostedJobs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1),
  },
  logo: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    borderRadius: 8,
    marginRight: responsiveWidth(3),
  },
  jobTitle: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: 'bold',
    color: '#222',
  },
  company: {
    fontSize: responsiveFontSize(1.8),
    color: '#666',
  },
  description: {
    fontSize: responsiveFontSize(1.9),
    color: '#444',
    marginVertical: responsiveHeight(1),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(0.5),
  },
  metaText: {
    fontSize: responsiveFontSize(1.6),
    color: '#777',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsiveHeight(1.5),
  },
  stats: {
    fontSize: responsiveFontSize(1.6),
    color: '#555',
    fontWeight: '500',
  },
  applyButton: {
    backgroundColor: '#4CAF50',
    //paddingVertical: responsiveHeight(1.2),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(4.7),
  },
  applyText: {
    color: '#fff',
    fontSize: responsiveFontSize(1.9),
    fontWeight: 'bold',
  },
  toptab: {},
  lastDate: {
    fontSize: responsiveFontSize(1.6),
    color: '#d9534f', // red-ish
    fontWeight: '600',
  },
  option: {
    //height: responsiveHeight(5),
  },
});
