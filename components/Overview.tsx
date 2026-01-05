import React from 'react'
import { Text, View } from 'react-native'

const Overview = ({title, subtitle, avater, status, bg, color}: any) => {
  return (
    <View className='p-4 border border-gray-200 rounded-xl bg-gray-50'>
      <View className='flex flex-row justify-between items-center'>
            <View className='flex flex-row justify-center gap-3'>
                <View className='flex flex-col justify-center items-center w-12 h-12 rounded-full bg-accentColor'>
                    <Text className='text-white font-bold shadow-lg'>{avater}</Text>
                </View>
                <View className='flex flex-col'>
                    <Text className='font-semibold text-gray-900'>{title}</Text>
                    <Text className='text-sm text-gray-600'>{subtitle}</Text>
                </View>
            </View>
            <View className='flex flex-col items-end'>
                <Text className={`w-20 p-1 ${bg} text-center rounded-full text-xs font-semibold ${color}`}>{status}</Text>
            </View>
        </View>
    </View>
  )
}

export default Overview