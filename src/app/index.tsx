import axios from 'axios';
import React, { useState } from 'react';
import { Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProcessVideo from '../components/process';
import RecordVideo from '../components/record';
import ResultVideo from '../components/result';

export default function App() {

  const [step, setStep] = useState<'record' | 'process' | 'result'>('record');
  const [words, setWords] = useState<string[]>([]);
  // ======================================================================================
  // ---------------------------------------------
  const onRecordingFinished = async (video: any) => {
    console.log(video.path);
    setStep('process');
    await uploadVideo(video.path);
  }
  // ---------------------------------------------
  const uploadVideo = async (videoPath: any) => {
    const formData = new FormData();


    formData.append('video', {
      uri: Platform.OS === 'ios' ? videoPath : `file://${videoPath}`,
      name: 'video.mp4', // OBRIGATÓRIO: Não pode ser null ou vazio
      type: 'video/mp4'  // OBRIGATÓRIO: Deve ser um mime type válido
    });

    console.log(formData);

    try {
      const response = await axios.post(`${process.env.EXPO_PUBLIC_API_TRANSLATE_URL}/translate`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        transformRequest: (data, headers) => {
          return data;
        },
      });

      console.log('Upload concluído:', response.data);
      setWords(response.data.words);
      setStep('result');

    } catch (error) {
      console.error('Erro no upload:', error);
      Alert.alert('Erro', 'Erro ao processar o vídeo');
      setStep('record');
    }
  }

  // ======================================================================================
  return (
    <SafeAreaView style={{ flex: 1 }}>

      {step == 'record' && <RecordVideo onRecordingFinished={onRecordingFinished} />}
      {step == 'process' && <ProcessVideo onCancel={() => setStep('record')} />}
      {step == 'result' && <ResultVideo words={words} onBack={() => setStep('record')} />}

    </SafeAreaView>

  );
}

