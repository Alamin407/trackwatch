import CustomDrawerContent from '@/components/CustomDrawerContent'
import { Ionicons } from '@expo/vector-icons'
import { Drawer } from 'expo-router/drawer'
import React from 'react'

const _layout = () => {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerActiveTintColor: '#EA3C3C'
      }}
    >
      <Drawer.Screen
        name='index'
        options={{
          title: 'Dashboard',
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size ?? 22} color={color} />
        }}
      />
      <Drawer.Screen
        name='worldmap'
        options={{
          title: 'World Map',
          drawerIcon: ({ color, size }) => <Ionicons name="map-outline" size={size ?? 22} color={color} />
        }}
      />
      <Drawer.Screen
        name='newsfeed'
        options={{
          title: 'News Feed',
          drawerIcon: ({ color, size }) => <Ionicons name="newspaper-outline" size={size ?? 22} color={color} />
        }}
      />
      <Drawer.Screen
        name='trackdatabase'
        options={{
          title: 'Track Database',
          drawerIcon: ({ color, size }) => <Ionicons name="flag-outline" size={size ?? 22} color={color} />
        }}
      />
      <Drawer.Screen
        name='submitnews'
        options={{
          title: 'Submit News',
          drawerIcon: ({ color, size }) => <Ionicons name="trending-up-outline" size={size ?? 22} color={color} />
        }}
      />
    </Drawer>
  )
}

export default _layout