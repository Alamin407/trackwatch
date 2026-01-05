import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Text, View } from 'react-native'

const Card = ({bg, title, number, icon, subtitle, iconColor, textColor}: any) => {
  return (
    <View className={`p-5 ${bg} rounded-lg`}>
      <View className='flex flex-row justify-between items-center'>
        <View className='w-[70%] flex flex-col gap-3'>
            <Text className={`${textColor} text-sm/5 font-medium`}>{title}</Text>
            <Text className={`${textColor} text-3xl/9 font-bold`}>{number}</Text>
            <Text className={`${textColor} text-xs font-normal`}>{subtitle}</Text>
        </View>
        <View className='w-[30%] items-end'>
            <View className='w-16 h-16 rounded-lg bg-white flex flex-col justify-center items-center'>
                <Ionicons name={icon} size={35} color={iconColor} />
            </View>
        </View>
      </View>
    </View>
  )
}

export default Card