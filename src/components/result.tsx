import { Button, Text, View } from "react-native";

export interface ResultVideoProps {
  onBack(): void;
  words: string[];

}

export default function ResultVideo({ onBack, words }: ResultVideoProps) {
  // ======================================================
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 }}>

      <Text style={{ fontSize: 30, textAlign: 'center' }}>RESULTADO</Text>
      <Text style={{ fontSize: 15, textAlign: 'center' }}>Palavras encontradas no vídeo: </Text>
      <Text style={{ marginVertical: 20, fontSize: 30, textAlign: 'center', fontWeight: 'bold' }}>{words.join(', ')}</Text>

      <Text style={{ marginVertical: 30, fontSize: 20, textAlign: 'center' }}>Clique no botão abaixo para reiniciar o processo</Text>
      <Button title="Reiniciar" onPress={onBack} />

    </View>

  );
}

