import React, { useEffect, useRef, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';


export interface RecordVideoProps {
  onRecordingFinished: (video: any) => void;
}

export default function RecordVideo({ onRecordingFinished }: RecordVideoProps) {
  const device = useCameraDevice('front');
  const camera = useRef<Camera>(null)
  const [countdown, setCountdown] = useState(30);
  const [recording, setRecording] = useState(false);
  const { hasPermission, requestPermission } = useCameraPermission()
  // ========================================================

  const record = async () => {
    setRecording(true);
    const intervalId = setInterval(() => {
      setCountdown((countdown) => countdown - 1);
    }, 1000);


    camera.current.startRecording({
      onRecordingFinished: (video) => {
        onRecordingFinished(video);

        setCountdown(30);
        console.log(video)
        setRecording(false);
        clearInterval(intervalId);
      },

      onRecordingError: (error) => console.error(error),
      fileType: 'mp4'
    })

  }
  // ---------------------------------------------
  useEffect(() => {
    if (!hasPermission) {
      requestPermission()
    }
  }, [hasPermission])
  // ---------------------------------------------
  useEffect(() => {
    if (recording && countdown === 0) {
      camera.current.stopRecording();
      setRecording(false);
      setCountdown(30);
    }
  }, [countdown])


  // ======================================================
  return (
    <View style={{ flex: 1, padding: 20 }}>

      {!hasPermission && <Text>Libere a Permissão da Camera</Text>}

      {hasPermission && <>
        <Camera
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          device={device}
          video={true}
          ref={camera}
          audio={false}
          isActive={true}
          pixelFormat="yuv" // Formato eficiente para ML
        />

        <View style={{ backgroundColor: 'rgba(255,255,255,0.5)', padding: 5 }}>
          <Text style={{ fontSize: 30, textAlign: 'center' }}>Libras AI</Text>
          <Text style={{ textAlign: 'center', fontSize: 20 }}>Tempo restante de vídeo: <Text style={{ textDecorationLine: 'underline' }}>{countdown}</Text> segundos</Text>
          {recording && <Text style={{ textAlign: 'center', fontSize: 20 }}>Gravando...</Text>}
        </View>



        <Button
          title={recording ? 'Parar gravação' : 'Iniciar gravação'} onPress={() => {
            if (camera.current) {
              if (recording) {
                camera.current.stopRecording();
              } else {
                record();
              }
            }
          }} />

      </>}
    </View>

  );
}

