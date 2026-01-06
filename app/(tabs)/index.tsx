import Alert from "@/components/Alert";
import Card from "@/components/Card";
import News from "@/components/News";
import Overview from "@/components/Overview";
import QuickActions from "@/components/QuickActions";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

const colors = {
  blue: '#1E40AF',
  amber: '#92400e',
  red: '#991b1b',
  green: '#166534'
}

export default function Index() {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false} contentContainerStyle={{minHeight: "100%", paddingBottom: 10}}>
      <View className="flex flex-col gap-5 bg-white py-5 px-4">
          <View>
              <Text className="text-center text-4xl font-bold text-primary">
                Global Racetrack <Text className="text-accentColor">Monitor</Text>
              </Text>
              <Text className="text-lg leading-6 font-normal text-center text-gray-600 mt-4">Tracking the closure and preservation of motorsport venues worldwide</Text>
          </View>

          <Card title="Total Tracks Monitored" number="3" subtitle="Worldwide database" icon="flag-outline" bg="bg-lightBlue" textColor="text-blue-800" iconColor={colors.blue} />

          <Card title="At Risk" number="1" subtitle="Closure announced" icon="warning-outline" bg="bg-yellowlight" textColor="text-amber-800" iconColor={colors.amber} />

          <Card title="Recently Closed" number="1" subtitle="Permanent closures" icon="trending-down-outline" bg="bg-redlight" textColor="text-red-800" iconColor={colors.red} />

          <Card title="News This Week" number="0" subtitle="Breaking updates" icon="newspaper-outline" bg="bg-greenlight" textColor="text-green-800" iconColor={colors.green} />

          <View className='border border-gray-200/80 rounded-lg shadow-sm bg-white'>
            <View className='flex flex-row p-6 border-b border-gray-200/80 gap-2'>
              <Ionicons name='globe-outline' size={20} color='#EA3C3C' />
              <Text className='text-xl font-semibold text-gray-900'>Global Overview</Text>
            </View>
            <View className="p-6 flex flex-col gap-4">
              <Overview title="United Kingdom" subtitle="1 tracks monitored" avater="U" bg="bg-amber-100" color="text-amber-800" status="1 at risk" />

              <Overview title="United States" subtitle="1 tracks monitored" avater="U" />

              <Overview title="Belgium" subtitle="1 tracks monitored" avater="B" bg="bg-red-100" color="text-red-800" status="1 closed" />
            </View>
          </View>

          <View className="border border-gray-200/80 rounded-lg shadow-sm bg-white">
            <View className='flex flex-row p-6 border-b border-gray-200/80 justify-between items-center'>
              <View className="w-[70%] flex flex-row gap-2 items-center">
                <Ionicons name='newspaper-outline' size={20} color='#EA3C3C' />
                <Text className='text-xl font-semibold text-gray-900'>Latest News</Text>
              </View>
              <View className="flex flex-col items-end w-[30%]">
                <Pressable
                  onPress={() => router.push('/newsfeed')}
                  className="px-3 py-3 bg-white border border-red-200 w-28 rounded-lg hover:bg-red-50"
                >
                  <Text className="text-center font-semibold font-xs text-gray-800">View All</Text>
                </Pressable>
              </View>
            </View>
            <View className="p-6 flex flex-col gap-4">
              <News 
                cat="Critical Impact" 
                status="Breaking" 
                title="Historic Silverstone Classic Track Announces Closure After 76 Years" desc="Silverstone Classic Track faces closure after 76 years due to financial difficulties"
                event="Motorsport Weekly" 
                date="Dec 15, 2024" 
                bgcat="bg-red-100" 
                colorcat="text-red-800" 
                bgstatus="bg-red-100"
                colorstatus="text-red-800" 
              />

              <News 
                cat="high impact" 
                status="analysis" 
                title="Pocono Raceway Ownership Change Sparks Closure Concerns" 
                desc="Ownership changes at Pocono Raceway raise questions about the track's future"
                event="Racing News Today" 
                date="Dec 10, 2024" 
                bgcat="bg-orange-100" 
                colorcat="text-orange-800" 
                bgstatus="bg-purple-100"
                colorstatus="text-purple-800" 
              />

              <News 
                cat="medium impact" 
                status="update" 
                title="Spa-Francorchamps Historic Section Permanently Closed for Safety" 
                desc="Historic section of Spa-Francorchamps closed permanently due to safety concerns"
                event="European Racing Magazine" 
                date="Jan 20, 2024" 
                bgcat="bg-yellow-100" 
                colorcat="text-yellow-800" 
                bgstatus="bg-blue-100"
                colorstatus="text-blue-800" 
              />
            </View>
          </View>
          <View className='border border-gray-200/80 rounded-lg shadow-sm bg-amber-50'>
            <View className='flex flex-row p-6 border-b border-amber-200/80 gap-2'>
              <Ionicons name='warning-outline' size={20} color='#92400e' />
              <Text className='text-xl font-semibold text-amber-800'>Global Overview</Text>
            </View>
            <View className="p-6 flex flex-col gap-4">
              <Alert 
                title="Pocono Raceway East" 
                location="Pennsylvania, USA"
                closure="Jun 15, 2024"
                status="in progress"
                bg="bg-orange-100"
                color="text-orange-800"
                borderColor="border-orange-200"
              />

              <Alert 
                title="Silverstone Classic Track" 
                location="Northamptonshire, England"
                closure="Dec 31, 2025"
                status="announced"
                bg="bg-amber-100"
                color="text-amber-800"
                borderColor="border-amber-200"
              />
            </View>
          </View>
          <View className='border border-red-200/50 rounded-lg shadow-sm bg-red-100'>
            <View className='flex flex-row p-6 border-b border-red-200 gap-2'>
              <Ionicons name='trending-down-outline' size={20} color='#991b1b' />
              <Text className='text-xl font-semibold text-red-800'>Quick Actions</Text>
            </View>
            <View className="p-6 flex flex-col gap-4">
              <QuickActions />
            </View>
          </View>
      </View>
    </ScrollView>
  );
}
