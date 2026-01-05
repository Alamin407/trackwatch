import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Text, View } from 'react-native'

const QuickState = ({icon, title, value, bg, color}: any) => {
  return (
    <View className={`p-5 ${bg} rounded-lg my-2`}>
      <View className='flex flex-row justify-between items-center'>
        <View className='flex flex-row gap-2 w-[70%]'>
            <Ionicons name={icon} size={20} color={color} />
            <Text className='text-sm font-medium w-full text-darkgray'>{title}</Text>
        </View>
        <View className='flex flex-row w-[30%] justify-end'>
            <Text>{value}</Text>
        </View>
      </View>
    </View>
  )
}

export default QuickState