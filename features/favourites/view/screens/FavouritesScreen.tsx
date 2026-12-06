import { FlatList, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useFavourites } from '../../viewmodel/useFavourites';
import { PropertyCard } from '@/features/properties/view/components/PropertyCard';

// Favourites tab (like Lab 2, Task 11.4: the Watchlist page)
export default function FavouritesScreen() {
  const { list, toggle } = useFavourites();

  return (
    <View className="flex-1 bg-bg p-3">
      <Text className="mb-3 text-muted">
        {list.length} {list.length === 1 ? 'saved property' : 'saved properties'}
      </Text>

      <FlatList
        data={list}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            favourite
            onToggle={() => toggle(item.id)}
            onPress={() => router.push(`/advertiser-profile/${item.advertiserId}`)}
          />
        )}
        ListEmptyComponent={
          <Text className="mt-10 text-center text-muted">
            No favourites yet. Tap the heart on a property to save it here.
          </Text>
        }
      />
    </View>
  );
}
