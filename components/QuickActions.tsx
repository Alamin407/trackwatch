import { router } from 'expo-router'
import React from 'react'
import { Pressable, Text, View } from 'react-native'

const QuickActions = () => {
  return (
    <View className='flex flex-col gap-4 rounded-xl'>
      <Pressable
        onPress={() => router.push('/submitnews')}
        className='flex items-center justify-center p-4 bg-red-600 rounded-md'
      >
        <Text className='text-white text-sm font-medium text-center'>Submit Breaking News</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push('/worldmap')}
        className='flex items-center justify-center p-4 bg-white rounded-md border border-red-200'
      >
        <Text className='text-red-600 text-sm font-medium text-center'>View World Map</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push('/trackdatabase')}
        className='flex items-center justify-center p-4 bg-white rounded-md border border-red-200'
      >
        <Text className='text-red-600 text-sm font-medium text-center'>Browse All Tracks</Text>
      </Pressable>
    </View>
  )
}

export default QuickActions