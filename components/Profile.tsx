import React from 'react'
import { Text, View } from 'react-native'

const Profile = () => {
  return (
    <View className='py-5 mt-8 border-t-2 border-gray-100'>
      <View className='p-5 bg-graylight rounded-lg border-2 border-graybdr flex flex-row items-center gap-4'>
        <View className='w-12 h-12 rounded-full bg-accentColor flex justify-center items-center'>
            <Text className='text-lg font-bold text-white'>U</Text>
        </View>
        <View>
            <Text className='text-lg font-semibold text-primary'>User</Text>
            <Text className='text-sm font-normal text-gray-500'>Motorsport Journalist</Text>
        </View>
      </View>
    </View>
  )
}

export default Profile