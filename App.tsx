import { useLayoutEffect } from 'react'
import { Text, View } from 'react-native'

let nextTree = 1

export default function App() {
  useLayoutEffect(() => {
    const tree = nextTree++
    console.log(`mount ${tree}`)
    return () => console.log(`unmount ${tree}`)
  }, [])

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Change Display size and come back</Text>
    </View>
  )
}
