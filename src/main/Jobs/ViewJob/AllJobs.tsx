import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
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
import TopTabs from './TopTabs';

const jobsData = [
  {
    id: '1',
    title: 'React Native Developer',
    company: 'TechNova Solutions',
    description: 'Build and maintain mobile applications with React Native.',
    postedBy: 'John Doe',
    postedDate: '2025-08-01',
    applicants: 32,
    roles: 2,
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png',
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    company: 'Pixel Perfect Studio',
    description: 'Design modern, user-friendly mobile and web interfaces.',
    postedBy: 'Sarah Lee',
    postedDate: '2025-07-28',
    applicants: 21,
    roles: 1,
    logo: 'https://cdn-icons-png.flaticon.com/512/888/888879.png',
  },
  {
    id: '3',
    title: 'Backend Engineer (Node.js)',
    company: 'CloudWorks Inc.',
    description: 'Develop scalable APIs and manage server infrastructure.',
    postedBy: 'David Kim',
    postedDate: '2025-07-25',
    applicants: 15,
    roles: 3,
    logo: 'https://cdn-icons-png.flaticon.com/512/919/919825.png',
  },
  {
    id: '4',
    title: 'Backend Engineer (Node.js)',
    company: 'CloudWorks Inc.',
    description: 'Develop scalable APIs and manage server infrastructure.',
    postedBy: 'David Kim',
    postedDate: '2025-07-25',
    applicants: 15,
    roles: 3,
    logo: 'https://cdn-icons-png.flaticon.com/512/919/919825.png',
  },
  {
    id: '5',
    title: 'Backend Engineer (Node.js)',
    company: 'CloudWorks Inc.',
    description: 'Develop scalable APIs and manage server infrastructure.',
    postedBy: 'David Kim',
    postedDate: '2025-07-25',
    applicants: 15,
    roles: 3,
    logo: 'https://cdn-icons-png.flaticon.com/512/919/919825.png',
  },
  {
    id: '6',
    title: 'Backend Engineer (Node.js)',
    company: 'CloudWorks Inc.',
    description: 'Develop scalable APIs and manage server infrastructure.',
    postedBy: 'David Kim',
    postedDate: '2025-07-25',
    applicants: 15,
    roles: 3,
    logo: 'https://cdn-icons-png.flaticon.com/512/919/919825.png',
  },
];

const AllJobs = ({navigation}) => {
  const renderItem = ({item}) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => navigation.navigate('JobDetails')}>
        <View style={styles.headerRow}>
          <Image source={{uri: item.logo}} style={styles.logo} />
          <View style={{flex: 1}}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text style={styles.company}>{item.company}</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.metaText}>Posted by: {item.postedBy}</Text>
          <Text style={styles.metaText}>📅 {item.postedDate}</Text>
        </View>

        <View style={styles.statsRow}>
          <Text style={styles.stats}>👥 Applicants: {item.applicants}</Text>
          <Text style={styles.stats}>🛠 Roles: {item.roles}</Text>
        </View>
      </TouchableOpacity>

      <LinearGradient style={styles.applyButton} colors={COLORS.homeGradient}>
        <Text style={styles.applyText}>Apply Now</Text>
      </LinearGradient>

      {/* <Button label="Apply Now" onPress={()=>console.log('object')} height={'small'}/> */}
    </View>
  );



  return (
    <View style={styles.container}>
      <Header name="All Jobs" search back />
     
        <TopTabs />
     
      <FlatList
        data={jobsData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{padding: responsiveWidth(4)}}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={() => {
          return <View style={{height: responsiveHeight(8)}} />;
        }}
      />
    </View>
  );
};

export default AllJobs;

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
    justifyContent:"center",
    height:responsiveHeight(4.7)
  },
  applyText: {
    color: '#fff',
    fontSize: responsiveFontSize(1.9),
    fontWeight: 'bold',
  },
  toptab: {},
});
