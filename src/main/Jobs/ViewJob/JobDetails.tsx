import React from 'react';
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

const JobDetails = ({route, navigation}) => {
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

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{paddingBottom: responsiveHeight(12)}}
        showsVerticalScrollIndicator={false}>
        {/* Top Banner */}
        <LinearGradient colors={COLORS.homeGradient} style={styles.banner}>
            <View style={{alignItems:"center",marginTop:60}}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}>
            <Icon name="arrow-back" size={22} color={COLORS.white} />
          </TouchableOpacity>
          <Image source={{uri: job.logo}} style={styles.logo} />
          <Text style={styles.jobTitle}>{job.title}</Text>
          <Text style={styles.company}>{job.company}</Text>
          </View>
        </LinearGradient>

        
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Job Overview</Text>
          <Text style={styles.detail}>📍 Location: {job.location}</Text>
          <Text style={styles.detail}>💰 Salary: {job.salary}</Text>
          <Text style={styles.detail}>👤 Posted By: {job.postedBy}</Text>
          <Text style={styles.detail}>📅 Posted On: {job.postedDate}</Text>
          <Text style={styles.detail}>👥 Applicants: {job.applicants}</Text>
          <Text style={styles.detail}>🛠 Roles Available: {job.roles}</Text>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={[styles.detail, {marginTop: 10, marginBottom: -10}]}>
              ⏰ Last Date To Apply: 
            </Text>
            <Text style={[styles.detail, {marginTop: 10, marginBottom: -10}]}>
              {job.lastdatetoapply}
            </Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descCard}>
          <Text style={styles.sectionTitle}>Job Description</Text>
          <Text style={styles.description}>{job.description}</Text>
        </View>
      </ScrollView>
      {/* Apply Button */}
      <LinearGradient colors={COLORS.homeGradient} style={styles.applyButton}>
        <Text style={styles.applyText}>Apply Now</Text>
      </LinearGradient>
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
    //paddingVertical: 20,
    //alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  backBtn: {
    position: 'absolute',
    //top: 15,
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
    bottom:Platform.OS=='ios'?responsiveHeight(4):responsiveHeight(2),
    left: responsiveWidth(4),
    right: responsiveWidth(4),
    //paddingVertical: responsiveHeight(1.5),
    height:responsiveHeight(5),
    borderRadius: 10,
    alignItems: 'center',
    justifyContent:"center"
  },
  applyText: {
    color: COLORS.white,
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
  },
});
