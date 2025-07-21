import { StyleSheet, Text, View } from 'react-native'
import React,{useEffect,useState} from 'react'
import Header from '../../component/Header'
import SearchBox from './SearchBox'

const SearchScreen = () => {
  const [search, setSearch] = useState(''); 

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if(search.trim()!=""){
        console.log(search.trim())
      }
    }, 1000)

    return () => clearTimeout(delayDebounceFn)
  }, [search])

  return (
    <View>
      <Header name={"Search user"}/>
      <View style={{padding:20}}>
      <SearchBox search={search} setSearch={setSearch} />
      </View>
    </View>
  )
}

export default SearchScreen

const styles = StyleSheet.create({})