import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import COLORS from '../../../component/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import {getData} from '../../../lib/axios';
import {showSuccess} from '../../../component/showMessage';
import {Skeleton} from '@rneui/themed';
import JobDetailsSkeleton from './JobDetailSkeleton';

const JobDetails = ({route, navigation}) => {
  const [jobDetails, setJobDetails] = useState<Job>('');
  const [loading, setLoading] = useState(false);
  const [apply, setApply] = useState(false);

  interface Job {
    id?: number;
    job_title?: string;
    company?: string;
    description?: string;
    postedBy?: string;
    created_at?: string;
    applicants?: number;
    roles?: number;
    location?: string;
    salary?: string;
    logo?: string;
    lastdate_to_apply?: string;
  }

  let jobId = route?.params?.id;
  let page = route?.params?.page;

  const GetJobDetails = async () => {
    setLoading(true);
    try {
      let result = await getData(`view-job/${jobId}`);
      setJobDetails(result?.data);
    } catch (err) {
      console.log('error in getting job details', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetJobDetails();
  }, [jobId]);

  const job = route?.params?.job || {
    title: 'React Native Developer',
    company: 'TechNova Solutions',
    description:
      'We are looking for a skilled React Native developer to build high-quality mobile applications.',
    postedBy: 'John Doe',
    postedDate: '2025-08-01',
    applicants: 32,
    roles: 2,
    location: 'Remote / Worldwide',
    salary: '$60k - $90k per year',
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
    lastdatetoapply: '10/10/2026',
  };

  const handleApply = async () => {
    try {
      let result = await getData(`apply-job/${jobId}`);
      showSuccess(result?.message);
      setApply(true);
    } catch (err) {
      console.log('error on applying job', err);
    }
  };

  const ImageSkeleton = () => {
    return (
      <>
        <Skeleton animation="pulse" style={styles.logo} />
      </>
    );
  };
  console.log('object', jobDetails);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{paddingBottom: responsiveHeight(12)}}
        showsVerticalScrollIndicator={false}>
        <LinearGradient colors={COLORS.homeGradient} style={styles.banner}>
          <View style={{alignItems: 'center', marginTop: 60}}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}>
              <Icon name="arrow-back" size={22} color={COLORS.white} />
            </TouchableOpacity>

            <Image
              source={{
                uri: jobDetails?.company_logo
                  ? jobDetails?.company_logo
                  : 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
              }}
              style={styles.logo}
            />

            <Text style={styles.jobTitle}>{jobDetails?.job_title}</Text>
            <Text style={styles.company}>{jobDetails.company}</Text>
          </View>
        </LinearGradient>

        {loading ? (
          <JobDetailsSkeleton />
        ) : (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Job Overview</Text>
              <Text style={styles.detail}>
                📍 Location: {jobDetails.location}
              </Text>
              <Text style={styles.detail}>💰 Salary: {jobDetails.salary}</Text>
              <Text style={styles.detail}>
                👤 Posted By:{' '}
                {jobDetails.postedBy ? jobDetails.postedBy : 'John Doe'}
              </Text>
              <Text style={styles.detail}>
                📅 Posted On: {jobDetails?.created_at?.split('T')[0]}
              </Text>
              <Text style={styles.detail}>
                👥 Applicants:{' '}
                {jobDetails.applicants ? jobDetails.applicants : job.applicants}
              </Text>
              <Text style={styles.detail}>
                🛠 Roles Available:{' '}
                {jobDetails.roles ? jobDetails.roles : job.roles}
              </Text>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={[styles.detail, {marginTop: 10, marginBottom: -10}]}>
                  ⏰ Last Date To Apply:
                </Text>
                <Text
                  style={[styles.detail, {marginTop: 10, marginBottom: -10}]}>
                  {jobDetails?.lastdate_to_apply}
                </Text>
              </View>
            </View>

            <View style={styles.descCard}>
              <Text style={styles.sectionTitle}>Job Description</Text>
              <Text style={styles.description}>{jobDetails?.description}</Text>
            </View>
          </>
        )}
      </ScrollView>

      {!page && (
        <TouchableOpacity onPress={handleApply}>
          <LinearGradient
            colors={COLORS.homeGradient}
            style={styles.applyButton}>
            {jobDetails?.is_applied || apply ? (
              <Text style={styles.applyText}>Applied</Text>
            ) : (
              <Text style={styles.applyText}>Apply Now</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* <Loader visible={loading} /> */}
    </View>
  );
};

export default JobDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
  },
  banner: {
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  backBtn: {
    position: 'absolute',
    left: 15,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 6,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginTop: 10,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 8,
  },
  company: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.8,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: responsiveWidth(4),
    marginTop: responsiveHeight(2),
    borderRadius: 12,
    padding: responsiveWidth(4),
    shadowColor: COLORS.dark,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  descCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: responsiveWidth(4),
    marginTop: responsiveHeight(2),
    borderRadius: 12,
    padding: responsiveWidth(4),
    shadowColor: COLORS.dark,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    marginBottom: responsiveHeight(1),
    color: '#333',
  },
  detail: {
    fontSize: responsiveFontSize(1.8),
    color: '#555',
    marginBottom: responsiveHeight(0.8),
  },
  description: {
    fontSize: responsiveFontSize(1.8),
    color: '#444',
    lineHeight: responsiveHeight(2.8),
  },
  applyButton: {
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? responsiveHeight(4) : responsiveHeight(2),
    left: responsiveWidth(4),
    right: responsiveWidth(4),
    //paddingVertical: responsiveHeight(1.5),
    height: responsiveHeight(5),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    color: COLORS.white,
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
  },
});
