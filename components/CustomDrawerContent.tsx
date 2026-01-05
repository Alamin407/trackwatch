import React from 'react'
import { View, StyleSheet } from 'react-native'
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer'
import DarwerHeader from './DarwerHeader'
import DrawerFooter from './DrawerFooter'

type Props = any

export default function CustomDrawerContent(props: Props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View>
        <DarwerHeader />
        <DrawerItemList {...props} />
      </View>
      <DrawerFooter />
    </DrawerContentScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between' },
})
