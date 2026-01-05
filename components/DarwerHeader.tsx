import { images } from '@/constants/images';
import React from 'react';
import { Image, Text, View } from 'react-native';

const DarwerHeader = () => {
  return (
    <View className='flex flex-row gap-3 mb-5 border-b-2 border-gray-100 pb-4'>
        <Image source={images.logo} className='w-12 h-12 rounded-lg' />
        <Text className='text-lg font-bold mt-2'>Track Watch</Text>
    </View>
  );
}

export default DarwerHeader