import React from 'react'
import { Text, View } from 'react-native'
import Profile from './Profile'
import QuickState from './QuickState'

const colors = {
  red: '#EA3C3C',
  yellolight: '#d97706'
}

const DrawerFooter = () => {
  return (
    <View>
      <Text className='text-xs uppercase font-semibold text-lightgray'>Quick Stats</Text>
      <QuickState icon='flag-outline' title='At Risk' value='0' bg='bg-redlight' color={colors.red} />
      <QuickState icon='notifications-outline' title='New Updates' value='0' bg='bg-yellowlight' color={colors.yellolight} />
      <Profile />
    </View>
  )
}

export default DrawerFooter