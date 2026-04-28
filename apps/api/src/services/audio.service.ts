import { ElevenLabsClient } from 'elevenlabs';
import fs from 'fs/promises';
import path from 'path';
import ffmpeg from 'fluent-ffmpeg';
import type { Scene } from './script.service.js';

export interface AudioFile {
  path: string;
  duration: number;
}

export class AudioService {
  private client: ElevenLabsClient;

  constructor() {
    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY não configurada');
    }

    this.client = new ElevenLabsClient({
      apiKey: process.env.ELEVENLABS_API_KEY,
    });
  }

  async generateNarration(
    scenes: Scene[],
    language: string,
    jobId: string
  ): Promise<AudioFile[]> {
    const audioDir = path.join(process.cwd(), 'storage', 'temp', jobId, 'audio');
    await fs.mkdir(audioDir, { recursive: true });

    const voiceId = this.getVoiceIdForLanguage(language);
    const audioFiles: AudioFile[] = [];

    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i];
      const outputPath = path.join(audioDir, `scene-${i}.mp3`);

      console.log(`🎙️  Gerando áudio ${i + 1}/${scenes.length}: "${scene.text.substring(0, 50)}..."`);

      // Gerar áudio com ElevenLabs
      const audio = await this.client.textToSpeech.convert(voiceId, {
        text: scene.text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      });

      // Converter stream para buffer e salvar
      const chunks: Buffer[] = [];
      for await (const chunk of audio) {
        chunks.push(chunk);
      }
      const buffer = Buffer.concat(chunks);
      await fs.writeFile(outputPath, buffer);

      // Obter duração real do áudio
      const duration = await this.getAudioDuration(outputPath);

      audioFiles.push({
        path: outputPath,
        duration,
      });

      console.log(`✅ Áudio ${i + 1} gerado: ${duration.toFixed(2)}s`);
    }

    return audioFiles;
  }

  private getVoiceIdForLanguage(language: string): string {
    // IDs de vozes do ElevenLabs
    const voices: Record<string, string> = {
      'pt-BR': 'pNInz6obpgDQGcFmaJgB', // Adam (multilingual)
      'en-US': 'pNInz6obpgDQGcFmaJgB', // Adam
      'es-ES': 'pNInz6obpgDQGcFmaJgB', // Adam
    };
    return voices[language] || voices['en-US'];
  }

  private async getAudioDuration(filePath: string): Promise<number> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(filePath, (err, metadata) => {
        if (err) {
          reject(new Error(`Erro ao analisar áudio: ${err.message}`));
          return;
        }
        const duration = metadata.format.duration || 0;
        resolve(duration);
      });
    });
  }
}

