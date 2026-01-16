/** @jsxImportSource nativewind */
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { Tabs } from 'expo-router';
import { Image, Text, View } from 'react-native';

// Componente simples para o ícone da tab
function TabIcon({
  focused,
  icon,
  title,
}: {
  focused: boolean;
  icon: any;
  title: string;
}) {
  // Se a tab está selecionada, mostra com fundo e texto
  if (focused) {
    return (
      <View className="flex-row mt-4">
        <Image
          source={images.highlight}
          className="absolute top-0 left-0 right-0 bottom-0 w-full h-full rounded-3xl"
          resizeMode="stretch"
        />
        <View className="flex-row items-center z-10">
          <Image source={icon} tintColor="#151312" className="w-4 h-4 ml-4" />
          <Text className="text-secondary text-sm font-semibold ml-2">
            {title}
          </Text>
        </View>
      </View>
    );
  }

  // Se não está selecionada, mostra só o ícone
  return (
    <View className="w-full h-full justify-center items-center mt-4">
      <Image source={icon} tintColor="#A8B5DB" className="w-4 h-4" />
    </View>
  );
}

// Configuração das tabs
const tabBarConfig = {
  tabBarShowLabel: false,
  tabBarItemStyle: {
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  tabBarStyle: {
    backgroundColor: '#0F0D23',
    borderRadius: 50,
    marginHorizontal: 20,
    marginBottom: 36,
    height: 56,
    position: 'absolute' as const,
    overflow: 'visible' as const,
    borderWidth: 1,
    borderColor: '#0F0D23',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
};

// Lista de tabs do app
const tabs = [
  { name: 'index', icon: icons.home, title: 'Home' },
  { name: 'search', icon: icons.search, title: 'Search' },
  { name: 'saved', icon: icons.save, title: 'Save' },
  { name: 'profile', icon: icons.person, title: 'Profile' },
];

export default function TabsLayout() {
  return (
    <Tabs screenOptions={tabBarConfig}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused} icon={tab.icon} title={tab.title} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
