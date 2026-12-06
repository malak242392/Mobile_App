import { FlatList, Pressable, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Button } from '@/shared/components/Button';
import { usePropertyMap } from '../../viewmodel/usePropertyMap';

// Map tab: the chosen property on a Google map, and buttons that open Google Maps
export default function MapScreen() {
  const { properties, selected, html, error, select, showMapError, onMapMessage, openInGoogleMaps, openDirections } =
    usePropertyMap();

  return (
    <View className="flex-1 bg-bg">
      <FlatList
        horizontal
        data={properties}
        keyExtractor={(p) => p.id}
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-2 p-3"
        className="max-h-16 flex-grow-0"
        renderItem={({ item }) => (
          <Pressable
            onPress={() => select(item.id)}
            className={`rounded-full border px-4 py-2 active:opacity-70 ${selected?.id === item.id ? 'border-primary bg-primary' : 'border-border bg-card'}`}
            accessibilityRole="button"
            accessibilityState={{ selected: selected?.id === item.id }}
          >
            <Text className={selected?.id === item.id ? 'font-semibold text-white' : 'text-text'}>
              {item.emoji} {item.title}
            </Text>
          </Pressable>
        )}
      />

      <View className="mx-3 flex-1 overflow-hidden rounded-xl border border-border bg-card">
        <WebView
          originWhitelist={['*']}
          source={{ html }}
          onError={showMapError}
          onHttpError={showMapError}
          onMessage={(event) => onMapMessage(event.nativeEvent.data)}
          accessibilityLabel="Google map"
        />
      </View>

      <View className="gap-2 p-3">
        {selected && (
          <Text className="font-semibold text-text" numberOfLines={1}>
            {selected.title} · {selected.compound !== '' ? `${selected.compound}, ` : ''}
            {selected.location}
          </Text>
        )}
        {error && <Text className="text-danger">{error}</Text>}
        <View className="flex-row gap-2">
          <View className="flex-1">
            <Button title="Open in Google Maps" onPress={openInGoogleMaps} />
          </View>
          <View className="flex-1">
            <Button title="Directions" onPress={openDirections} />
          </View>
        </View>
      </View>
    </View>
  );
}
