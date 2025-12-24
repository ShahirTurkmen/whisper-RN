import { ThemedText } from "@/components/themed-text";
import { useWhisperModels } from "@/hooks/useWhisperModels";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";

export default function HomeScreen() {
  const {
    whisperContext,
    vadContext,
    isInitializingModel,
    isDownloading,
    downloadProgress,
    currentModelId,
    modelFiles,
    initializeWhisperModel,
    resetWhisperContext,
    getCurrentModel,
    getDownloadProgress,
    getModelById,
    deleteModel,
  } = useWhisperModels();

  const initializeModel = async (modelId: string = "base") => {
    try {
      await initializeWhisperModel(modelId);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    initializeModel();
  }, []);

  const activeModelLabel = getCurrentModel()?.label || "Model";
  const downloadPercentage = getDownloadProgress(currentModelId || "base") ?? 0;
  const whisperStatusText = isDownloading
    ? `Downloading ${activeModelLabel} · ${(downloadPercentage * 100).toFixed(
        0
      )}%`
    : isInitializingModel
    ? "Initializing…"
    : whisperContext
    ? `Ready · ${activeModelLabel}`
    : "Not initialized";
  // const realtimeStatusText = isRealtimeActive ? "Listening" : "Idle";
  // const transcriptionStatusText = isTranscribing
  //   ? "Processing sample…"
  //   : "Idle";
  const storedModels = Object.entries(modelFiles);
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ flex: 1 }}
    >
      <ThemedText style={styles.text}>Status: {whisperStatusText}</ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
