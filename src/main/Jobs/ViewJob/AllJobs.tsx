import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import LinearGradient from 'react-native-linear-gradient';
import COLORS from '../../../component/Colors';
import Header from '../../../component/Header';
import TopTabs from './TopTabs';
import {getData} from '../../../lib/axios';
import {showSuccess} from '../../../component/showMessage';
import Loader from '../../../component/Loader';
import NoData from '../../../component/NoData';
import JobCardSkeleton from './JobCardSkeleton';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';

const AllJobs = ({navigation, pageIndex}) => {
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [footerLoad, setFooterLoad] = useState(false);
  const [categories, setCategories] = useState([]);
  const [catLoad, setCatLoad] = useState(true);
  const [selectedId, setSelectedId] = useState(10);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [load, setLoad] = useState(false);

  const GetAllJobs = async (reset = false, page) => {
    if (!hasMore && !reset) return;
    //if (page === 1) setLoading(true);
    else setFooterLoad(true);
    try {
      let result = await getData(`all-jobs?page=${page}&role_id=${selectedId}`);
      const jobs = result?.data?.data ?? [];

      if (reset) {
        setAllJobs(jobs);
      } else {
        setAllJobs(prev => [...prev, ...jobs]);
      }
      if (jobs?.length === 0) {
        setHasMore(false);
      }
    } catch (err) {
      console.log('error occured in getting job', err);
    } finally {
      setLoading(false);
      setFooterLoad(false);
    }
  };

  async function getUserTitle() {
    try {
      const getUserTitle = await getData('user-title');
      setCategories(getUserTitle.data);
    } catch (e) {
      console.log('error fetching categories', e);
    } finally {
      setCatLoad(false);
    }
  }

  useEffect(() => {
    setCatLoad(true);
    getUserTitle();
  }, []);

  useEffect(() => {
    setLoading(true);
    if (pageIndex === 2) {
      setPage(1);
      setHasMore(true);
      GetAllJobs(true, 1);
    }
  }, [pageIndex, selectedId]);

  useEffect(() => {
    if (page > 1) {
      GetAllJobs(false, page);
    }
  }, [page]);

  const handleApply = async id => {
    setLoad(true);
    try {
      let result = await getData(`apply-job/${id}`);
      showSuccess(result?.message);

      setAllJobs(prev =>
        prev.map(job => (job.id === id ? {...job, is_applied: true} : job)),
      );
    } catch (err) {
      console.log('error on applying job', err);
    } finally {
      setLoad(false);
    }
  };

  const loadMore = () => {
    if (!footerLoad && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderItem = ({item}) => {
    return (
      <View style={styles.card}>
        <TouchableOpacity
          onPress={() => navigation.navigate('JobDetails', {id: item?.id})}>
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
                  optionsContainer: styles.optioncontainer,
                  optionWrapper: {
                    justifyContent: 'center',
                  },
                }}>
                <MenuOption
                  onSelect={() => showSuccess('Job Saved Successfully!')}>
                  <View>
                    <Text style={{color: COLORS.grey, fontWeight: 'bold'}}>
                      Save Job
                    </Text>
                  </View>
                </MenuOption>

                <MenuOption
                  onSelect={() =>
                    showSuccess('Request submitted successfully!')
                  }>
                  <View>
                    <Text style={{color: COLORS.grey}}>Report</Text>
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
              Posted by: {item?.users?.posted_by || 'John Doe'}
            </Text>
            <Text style={styles.metaText}>
              📅 {item?.created_at.split('T')[0]}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.metaText}>
              ⏳ Last Date To Apply: {item?.lastdate_to_apply}
            </Text>
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.stats}>
              👥 Applicants: {item?.applicantcount_count || '0'}
            </Text>
            <Text style={styles.stats}>🛠 Roles: {item?.no_of_seat || '1'}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleApply(item?.id)}
          disabled={item?.is_applied}>
          <LinearGradient
            style={styles.applyButton}
            colors={COLORS.homeGradient}>
            {item?.is_applied ? (
              <Text style={styles.applyText}>Applied</Text>
            ) : (
              <Text style={styles.applyText}>Apply Now</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  };

  const renderFooter = () =>
    footerLoad ? (
      <View style={{height: responsiveHeight(10)}}>
        <ActivityIndicator size="large" style={{margin: 10}} />
      </View>
    ) : null;

  return (
    <View style={styles.container}>
      <Header name="All Jobs" search back />
      <TopTabs
        categories={categories}
        setSelectedId={setSelectedId}
        selectedId={selectedId}
        setPage={setPage}
        catLoad={catLoad}
      />
      {loading ? (
        <FlatList
          data={[...Array(5).keys()]}
          keyExtractor={i => String(i)}
          renderItem={() => <JobCardSkeleton />}
          contentContainerStyle={{padding: 15}}
        />
      ) : allJobs?.length === 0 ? (
        <NoData />
      ) : (
        <FlatList
          data={allJobs}
          keyExtractor={item => String(item.id)}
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

export default AllJobs;

// ... styles remain the same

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
  optioncontainer: {
    width: responsiveWidth(40),
    height: responsiveHeight(10),
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#fff',
    marginLeft: responsiveWidth(-3),
    marginTop: responsiveHeight(2),
  },
});
