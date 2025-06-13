import { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Image } from "react-native";
import BottomNavigation, { TabKey } from "./BottomNavigation";
import { styled } from "nativewind";
import Svg, { Circle, Circle as AnimatedCircle } from "react-native-svg";
import Animated, { useAnimatedProps, useSharedValue, withTiming, Easing } from 'react-native-reanimated';


const StyledView = styled(View);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledScrollView = styled(ScrollView);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledImage = styled(Image);

interface Props {
  /** 0-100 */
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  backgroundColor?: string; // bg is deprecated, use backgroundColor instead
  children?: React.ReactNode;
}

// Smooth Circular Progress Component using border styling
const CircularProgress = ({
  percentage,
  size = 140,
  strokeWidth = 10,
  color = '#3B82F6',
  backgroundColor = '#F3F4F6',
  children,
}: Props) => {
  const radius = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * radius;

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(percentage, {
      duration: 650,
      easing: Easing.out(Easing.cubic),
    });
  }, [percentage]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circ * (1 - progress.value / 100),
  }));

  return (
    <Animated.View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} >
        {/* background track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* animated progress */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circ} ${circ}`}
          {...animatedProps}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      {/* children rendered above the svg */}
      <Animated.View
        style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </Animated.View>
    </Animated.View>
  );
};

const DashboardScreen = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('Home');
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);

  // Mock data - replace with real data from your state management
  const todaysSkinScore = 78;
  const yesterdaysSkinScore = 72;
  const streakCount = 7;
  const weeklyImprovement = 12;
  const routineAdherence = 85;
  const productUsage = 92;
  const hydrationLevel = 68;

  const weekDays = [
    { day: 'S', date: '29', completed: true },
    { day: 'M', date: '30', completed: true },
    { day: 'T', date: '31', completed: true },
    { day: 'W', date: '1', completed: true },
    { day: 'T', date: '2', completed: true },
    { day: 'F', date: '3', completed: true },
    { day: 'S', date: '4', completed: false, isToday: true }
  ];

  const recentActivities = [
    { type: 'scan', time: '2 hours ago', result: 'Good progress' },
    { type: 'routine', time: '8 hours ago', routine: 'Morning routine' },
    { type: 'product', time: '1 day ago', product: 'Cleanser added' }
  ];

  // Additional data for new features
  const achievements = [
    { id: 1, name: '7-Day Streak', icon: '🔥', earned: true },
    { id: 2, name: 'Scan Expert', icon: '📸', earned: true },
    { id: 3, name: 'Product Pro', icon: '🛒', earned: false },
    { id: 4, name: 'Clear Skin', icon: '✨', earned: false }
  ];

  const nextMilestone = {
    name: '14-Day Streak',
    progress: 7,
    target: 14,
    daysLeft: 7
  };

  const educationalTips = [
    {
      title: 'Morning Routine',
      content: 'Gentle cleansing removes overnight buildup without stripping natural oils.',
      category: 'routine'
    },
    {
      title: 'Ingredient Focus',
      content: 'Salicylic acid helps unclog pores and reduce blackheads effectively.',
      category: 'ingredients'
    },
    {
      title: 'Lifestyle Tip',
      content: 'Clean pillowcases weekly to reduce bacteria transfer to your skin.',
      category: 'lifestyle'
    }
  ];

  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const personalizedReminders = [
    { text: 'Evening routine in 2 hours', icon: '🌙', urgent: true },
    { text: 'Time for your weekly scan', icon: '📸', urgent: false },
    { text: 'Hydration check: 6/8 glasses today', icon: '💧', urgent: false }
  ];

  // Carousel data
  const carouselPages = [
    {
      id: 'skin-score',
      title: 'Skin Score',
      mainValue: todaysSkinScore,
      mainLabel: 'Overall Score',
      change: `+${todaysSkinScore - yesterdaysSkinScore} vs yesterday`,
      color: '#3B82F6',
      bgColor: '#F3F4F6',
      icon: '✨',
      supportingCards: [
        { label: 'Weekly Improvement', value: `${weeklyImprovement}%`, icon: '📈', color: '#10B981' },
        { label: 'Best This Month', value: '82', icon: '🏆', color: '#F59E0B' },
        { label: 'Days Tracked', value: '23', icon: '📅', color: '#8B5CF6' },
      ]
    },
    {
      id: 'routine',
      title: 'Routine Adherence',
      mainValue: routineAdherence,
      mainLabel: 'Completion Rate',
      change: 'On track this week',
      color: '#EF4444',
      bgColor: '#FEE2E2',
      icon: '🧴',
      supportingCards: [
        { label: 'Morning Routine', value: '92%', icon: '🌅', color: '#F59E0B' },
        { label: 'Evening Routine', value: '78%', icon: '🌙', color: '#6366F1' },
        { label: 'Weekly Average', value: '85%', icon: '📊', color: '#10B981' },
      ]
    }
  ];

  const handleCarouselScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(scrollPosition / (event.nativeEvent.layoutMeasurement.width * 0.9));
    setCurrentCarouselIndex(pageIndex);
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StyledScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <StyledView className="flex-row justify-between items-center px-4 pt-4 pb-6">
          <StyledView className="flex-1 flex-row justify-start items-center">
            <StyledImage
              source={require('../../assets/logo.png')}
              className="w-[149px] h-[44px]"
              resizeMode="contain"
            />
          </StyledView>
          <StyledView className="flex-row items-center bg-white rounded-full px-4 py-2 shadow-sm border-2 border-gray-200">
            <StyledText className="text-orange-500 text-xl mr-1">🔥</StyledText>
            <StyledText className="text-black font-bold text-lg">{streakCount}</StyledText>
          </StyledView>
        </StyledView>

        {/* Weekly Calendar */}
        <StyledView className="flex-row justify-center px-4 mb-4">
          {weekDays.map((day, index) => (
            <StyledView key={index} className="items-center flex-1">
              <StyledView className={`w-10 h-10 rounded-full border-2 justify-center items-center mb-1 ${day.isToday
                ? 'border-blue-600 bg-blue-50'
                : day.completed
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-300'
                }`}>
                <StyledText className={`font-medium ${day.isToday ? 'text-blue-600' : day.completed ? 'text-green-600' : 'text-gray-400'
                  }`}>
                  {day.day}
                </StyledText>
              </StyledView>
              <StyledText className={`text-lg font-bold ${day.isToday ? 'text-blue-600' : 'text-gray-800'
                }`}>
                {day.date}
              </StyledText>
            </StyledView>
          ))}
        </StyledView>

        {/* Metrics Carousel */}
        <StyledView className="mb-4">
          <StyledScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleCarouselScroll}
            decelerationRate="fast"
            snapToInterval={340} // Adjust based on card width + margin
            snapToAlignment="start"
            contentInsetAdjustmentBehavior="never"
          >
            {carouselPages.map((page, index) => (
              <StyledView key={page.id} className="mx-4" style={{ width: 320 }}>
                {/* Main Metric Card */}
                <StyledView className="bg-white rounded-2xl p-4 shadow-lg items-center border-2 border-gray-200 mb-3"
                  style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 }}>
                  <StyledText className="text-lg font-bold text-gray-800 mb-2">{page.title}</StyledText>
                  <CircularProgress
                    percentage={page.mainValue}
                    size={120}
                    strokeWidth={8}
                    color={page.color}
                    backgroundColor={page.bgColor}
                  >
                    <StyledView className="items-center">
                      <StyledText className="text-3xl font-bold text-gray-800">{page.mainValue}</StyledText>
                      <StyledText className="text-gray-600 font-medium text-xs">{page.mainLabel}</StyledText>
                    </StyledView>
                  </CircularProgress>
                  <StyledView className="flex-row items-center mt-2">
                    <StyledText className="text-green-600 text-sm font-medium">
                      {page.change}
                    </StyledText>
                  </StyledView>
                </StyledView>

                {/* Supporting Cards */}
                <StyledView className="flex-row justify-between">
                  <StyledView className="flex-1 bg-white rounded-xl p-3 mx-0.5 items-center shadow-md border-2 border-gray-200"
                    style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
                    <CircularProgress
                      percentage={productUsage}
                      size={70}
                      strokeWidth={5}
                      color="#F97316"
                      backgroundColor="#FED7AA"
                    >
                      <StyledText className="text-lg">✨</StyledText>
                    </CircularProgress>
                    <StyledText className="text-base font-bold text-gray-800 mt-1">{productUsage}%</StyledText>
                    <StyledText className="text-gray-600 text-xs font-medium text-center leading-tight">
                      Product{'\n'}Usage
                    </StyledText>
                  </StyledView>
                  <StyledView className="flex-1 bg-white rounded-xl p-3 mx-0.5 items-center shadow-md border-2 border-gray-200" 
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
              <CircularProgress 
                percentage={productUsage} 
                size={70} 
                strokeWidth={5} 
                color="#F97316"
                backgroundColor="#FED7AA"
              >
                <StyledText className="text-lg">✨</StyledText>
              </CircularProgress>
              <StyledText className="text-base font-bold text-gray-800 mt-1">{productUsage}%</StyledText>
              <StyledText className="text-gray-600 text-xs font-medium text-center leading-tight">
                Product{'\n'}Usage
              </StyledText>
            </StyledView>

  <StyledView className="flex-1 bg-white rounded-xl p-3 mx-0.5 items-center shadow-md border-2 border-gray-200" 
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
              <CircularProgress 
                percentage={productUsage} 
                size={70} 
                strokeWidth={5} 
                color="#F97316"
                backgroundColor="#FED7AA"
              >
                <StyledText className="text-lg">✨</StyledText>
              </CircularProgress>
              <StyledText className="text-base font-bold text-gray-800 mt-1">{productUsage}%</StyledText>
              <StyledText className="text-gray-600 text-xs font-medium text-center leading-tight">
                Product{'\n'}Usage
              </StyledText>
            </StyledView>

                </StyledView>
              </StyledView>
            ))}
          </StyledScrollView>

          {/* Pagination Dots */}
          <StyledView className="flex-row justify-center mt-3">
            {carouselPages.map((_, index) => (
              <StyledView
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${index === currentCarouselIndex ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
              />
            ))}
          </StyledView>
        </StyledView>

        {/* Before/After Comparison & Milestone Progress */}
        <StyledView className="px-4 mb-4">
          <StyledView className="flex-row">
            {/* Before/After Comparison */}
            <StyledView className="flex-1 bg-white rounded-xl p-3 mr-1.5 shadow-md border-2 border-gray-200"
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
              <StyledText className="font-bold text-gray-800 mb-2 text-xs">Progress Snapshot</StyledText>
              <StyledView className="flex-row items-center justify-between">
                <StyledView className="items-center">
                  <StyledView className="w-12 h-12 bg-gray-200 rounded-lg mb-1 justify-center items-center">
                    <StyledText className="text-xs text-gray-600">Jan 1</StyledText>
                  </StyledView>
                  <StyledText className="text-xs text-gray-600">Before</StyledText>
                </StyledView>
                <StyledText className="text-lg text-green-600">→</StyledText>
                <StyledView className="items-center">
                  <StyledView className="w-12 h-12 bg-green-100 rounded-lg mb-1 justify-center items-center">
                    <StyledText className="text-xs text-gray-600">Today</StyledText>
                  </StyledView>
                  <StyledText className="text-xs text-gray-600">After</StyledText>
                </StyledView>
              </StyledView>
              <StyledText className="text-green-600 font-medium text-center mt-2 text-xs">+{weeklyImprovement}% improvement</StyledText>
            </StyledView>

            {/* Next Milestone with Circular Progress */}
            <StyledView className="flex-1 bg-white rounded-xl p-3 ml-1.5 items-center shadow-md border-2 border-gray-200"
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
              <StyledText className="font-bold text-gray-800 mb-2 text-xs">Next Milestone</StyledText>
              <CircularProgress
                percentage={(nextMilestone.progress / nextMilestone.target) * 100}
                size={50}
                strokeWidth={4}
                color="#8B5CF6"
                backgroundColor="#E9D5FF"
              >
                <StyledText className="text-xs font-bold text-purple-600">
                  {nextMilestone.progress}/{nextMilestone.target}
                </StyledText>
              </CircularProgress>
              <StyledText className="text-xs font-bold text-purple-600 mt-1 text-center">{nextMilestone.name}</StyledText>
              <StyledText className="text-xs text-gray-600">{nextMilestone.daysLeft} days left</StyledText>
            </StyledView>
          </StyledView>
        </StyledView>

        {/* Achievement Badges */}
        <StyledView className="px-4 mb-4">
          <StyledText className="text-lg font-bold text-gray-800 mb-3">Achievement Badges</StyledText>
          <StyledView className="bg-white rounded-xl p-4 shadow-md"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
            <StyledView className="flex-row justify-between">
              {achievements.map((achievement) => (
                <StyledView key={achievement.id} className="items-center flex-1 mx-1">
                  <StyledView className={`w-12 h-12 rounded-full justify-center items-center mb-1.5 ${achievement.earned ? 'bg-yellow-100 border-2 border-yellow-400' : 'bg-gray-100 border-2 border-gray-300'
                    }`}>
                    <StyledText className={`text-lg ${achievement.earned ? 'opacity-100' : 'opacity-40'}`}>
                      {achievement.icon}
                    </StyledText>
                  </StyledView>
                  <StyledText className={`text-xs text-center font-medium leading-tight ${achievement.earned ? 'text-gray-800' : 'text-gray-400'
                    }`} numberOfLines={2}>
                    {achievement.name}
                  </StyledText>
                </StyledView>
              ))}
            </StyledView>
          </StyledView>
        </StyledView>

        {/* Quick Actions */}
        <StyledView className="px-4 mb-4">
          <StyledText className="text-lg font-bold text-gray-800 mb-3">Quick Actions</StyledText>
          <StyledView className="flex-row flex-wrap justify-between">
            <StyledTouchableOpacity className="w-[48%] bg-blue-600 rounded-xl p-3 mb-2 items-center">
              <StyledText className="text-xl mb-1">📸</StyledText>
              <StyledText className="text-white font-bold text-sm">Scan Now</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity className="w-[48%] bg-green-600 rounded-xl p-3 mb-2 items-center">
              <StyledText className="text-xl mb-1">✅</StyledText>
              <StyledText className="text-white font-bold text-sm">Log Routine</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity className="w-[48%] bg-purple-600 rounded-xl p-3 mb-2 items-center">
              <StyledText className="text-xl mb-1">🛒</StyledText>
              <StyledText className="text-white font-bold text-sm">Add Product</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity className="w-[48%] bg-orange-600 rounded-xl p-3 mb-2 items-center">
              <StyledText className="text-xl mb-1">📊</StyledText>
              <StyledText className="text-white font-bold text-sm">View Progress</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>

        {/* Recent Activities */}
        <StyledView className="px-4 mb-4">
          <StyledText className="text-lg font-bold text-gray-800 mb-3">Recent Activities</StyledText>
          {recentActivities.map((activity, index) => (
            <StyledView key={index} className="bg-white rounded-xl p-3 mb-2 flex-row items-center shadow-md"
              style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
              <StyledView className="w-10 h-10 rounded-full bg-gray-100 justify-center items-center mr-3">
                <StyledText className="text-base">
                  {activity.type === 'scan' ? '📸' : activity.type === 'routine' ? '🧴' : '🛒'}
                </StyledText>
              </StyledView>
              <StyledView className="flex-1">
                <StyledText className="font-medium text-gray-800 text-sm">
                  {activity.type === 'scan' ? activity.result :
                    activity.type === 'routine' ? activity.routine : activity.product}
                </StyledText>
                <StyledText className="text-gray-500 text-xs">{activity.time}</StyledText>
              </StyledView>
            </StyledView>
          ))}
        </StyledView>

        {/* Daily Insights */}
        <StyledView className="px-4 mb-4">
          <StyledText className="text-lg font-bold text-gray-800 mb-3">Today's Insights</StyledText>

          {/* Personalized Reminders */}
          <StyledView className="mb-4">
            <StyledText className="font-bold text-gray-800 mb-2 text-sm">Personalized Reminders</StyledText>
            {personalizedReminders.map((reminder, index) => (
              <StyledView key={index} className={`bg-white rounded-xl p-3 mb-2 flex-row items-center shadow-md ${reminder.urgent ? 'border-l-4 border-orange-500' : ''
                }`} style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
                <StyledText className="text-base mr-3">{reminder.icon}</StyledText>
                <StyledText className={`flex-1 text-sm ${reminder.urgent ? 'font-medium text-orange-700' : 'text-gray-700'}`}>
                  {reminder.text}
                </StyledText>
                {reminder.urgent && (
                  <StyledView className="bg-orange-100 px-2 py-1 rounded-full">
                    <StyledText className="text-orange-600 text-xs font-bold">URGENT</StyledText>
                  </StyledView>
                )}
              </StyledView>
            ))}
          </StyledView>

          {/* Educational Content Carousel */}
          <StyledView className="mb-4">
            <StyledView className="flex-row justify-between items-center mb-2">
              <StyledText className="font-bold text-gray-800 text-sm">Educational Tips</StyledText>
              <StyledView className="flex-row">
                {educationalTips.map((_, index) => (
                  <StyledView
                    key={index}
                    className={`w-2 h-2 rounded-full mx-1 ${index === currentTipIndex ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </StyledView>
            </StyledView>
            <StyledTouchableOpacity
              className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4"
              onPress={() => setCurrentTipIndex((prev) => (prev + 1) % educationalTips.length)}
            >
              <StyledView className="flex-row items-center mb-2">
                <StyledView className="bg-white bg-opacity-20 rounded-full px-2 py-1 mr-2">
                  <StyledText className="text-white text-xs font-bold uppercase">
                    {educationalTips[currentTipIndex].category}
                  </StyledText>
                </StyledView>
              </StyledView>
              <StyledText className="text-white font-bold text-base mb-2">
                {educationalTips[currentTipIndex].title}
              </StyledText>
              <StyledText className="text-white opacity-90 text-sm">
                {educationalTips[currentTipIndex].content}
              </StyledText>
              <StyledText className="text-white text-xs mt-2 opacity-75">
                Tap to see next tip →
              </StyledText>
            </StyledTouchableOpacity>
          </StyledView>

          <StyledView className="bg-white rounded-xl p-3 shadow-md"
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
            <StyledView className="flex-row items-center mb-2">
              <StyledText className="text-base mr-2">🌤️</StyledText>
              <StyledText className="font-bold text-gray-800 text-sm">Weather Impact</StyledText>
            </StyledView>
            <StyledText className="text-gray-600 text-sm">
              Low humidity today. Consider using extra moisturizer and drink more water.
            </StyledText>
          </StyledView>
        </StyledView>

        {/* Bottom spacing for navigation */}
        <StyledView className="h-16" />
      </StyledScrollView>

      {/* Bottom Navigation – always visible */}
      <BottomNavigation activeTab={activeTab} onTabPress={setActiveTab} />
    </StyledSafeAreaView>
  );
};

export default DashboardScreen;