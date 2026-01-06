import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Text, View } from 'react-native'

const Alert = ({title, location, closure, status, bg, color, borderColor}: any) => {
  return (
    <View className='flex flex-col gap-4 p-4 border border-amber-200 rounded-xl bg-white/50'>
      <Text className='font-semibold text-gray-900'>{title}</Text>
      <View className='flex flex-row gap-2 items-center'>
        <Ionicons name='location-outline' size={18} color='#4b5563' />
        <Text className='text-sm text-gray-600'>{location}</Text>
      </View>
      <View className='flex flex-row gap-2 items-center'>
        <Ionicons name='calendar-clear-outline' size={16} color='#4b5563' />
        <Text className='text-sm text-gray-600'>Closure: {closure}</Text>
      </View>
      <Text className={`w-28 text-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${bg} ${color} ${borderColor}`}>{status}</Text>
    </View>
  )
}

export default Alert