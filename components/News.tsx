import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Text, View } from 'react-native'

const News = ({cat, status, title, desc, event, date, colorcat, bgcat, bgstatus, colorstatus}: any) => {
  return (
    <View className='flex flex-col gap-4 p-4 border border-gray-200 rounded-xl bg-gray-50'>
      <View className='flex flex-row gap-4 items-center'>
        <View className={`w-32 ${bgcat} py-1 rounded-full`}>
            <Text className={`${colorcat} font-semibold text-xs text-center`}>{cat}</Text>
        </View>
        <View className={`w-24 ${bgstatus} py-1 rounded-full`}>
            <Text className={`text-center text-xs font-semibold ${colorstatus}`}>{status}</Text>
        </View>
      </View>
      <View className='flex flex-col gap-2'>
        <Text className='font-semibold line-clamp-2 text-gray-900'>{title}</Text>
        <Text className='text-xs text-gray-600 line-clamp-2 font-normal'>{desc}</Text>
      </View>
      <View className='flex flex-row justify-between items-center'>
        <View className='flex flex-row gap-2 items-center'>
            <Ionicons name='time-outline' size={16} color='#374151' />
            <Text className='text-xs text-gray-500'>{event}</Text>
            <Text className='text-gray-500'>.</Text>
            <Text className='text-xs text-gray-500'>{date}</Text>
        </View>
        <View className='flex flex-row justify-center items-end'>
            <Ionicons name='open-outline' size={16} color='#EA3C3C' />
        </View>
      </View>
    </View>
  )
}

export default News