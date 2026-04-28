import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fs from 'fs/promises';

export class SupabaseService {
  private client: SupabaseClient;

  constructor() {
    this.client = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_KEY!
    );
  }

  // Upload de vídeo final
  async uploadVideo(
    filePath: string,
    jobId: string,
    userId: string
  ): Promise<string> {
    const fileBuffer = await fs.readFile(filePath);
    const fileName = `${userId}/${jobId}.mp4`;

    const { data, error } = await this.client.storage
      .from('videos')
      .upload(fileName, fileBuffer, {
        contentType: 'video/mp4',
        upsert: true,
      });

    if (error) throw new Error(`Upload failed: ${error.message}`);

    // URL pública
    const { data: urlData } = this.client.storage
      .from('videos')
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  }

  // Upload de áudio temporário
  async uploadTempAudio(
    filePath: string,
    jobId: string,
    userId: string,
    sceneIndex: number
  ): Promise<string> {
    const fileBuffer = await fs.readFile(filePath);
    const fileName = `${userId}/${jobId}/scene-${sceneIndex}.mp3`;

    const { error } = await this.client.storage
      .from('temp-audio')
      .upload(fileName, fileBuffer, {
        contentType: 'audio/mpeg',
      });

    if (error) throw new Error(`Audio upload failed: ${error.message}`);

    // URL privada com signed URL (24h)
    const { data } = await this.client.storage
      .from('temp-audio')
      .createSignedUrl(fileName, 86400); // 24h

    if (!data) throw new Error('Failed to create signed URL');

    return data.signedUrl;
  }

  // Criar job no database
  async createJob(userId: string, data: {
    inputText: string;
    duration: number;
    language: string;
  }): Promise<string> {
    const { data: job, error } = await this.client
      .from('video_jobs')
      .insert({
        user_id: userId,
        status: 'processing',
        progress: 0,
        input_text: data.inputText,
        duration: data.duration,
        language: data.language,
      })
      .select('id')
      .single();

    if (error) throw new Error(`Job creation failed: ${error.message}`);
    return job.id;
  }

  // Atualizar job
  async updateJob(jobId: string, updates: Partial<{
    status: string;
    progress: number;
    current_step: string;
    video_url: string;
    video_filename: string;
    error_message: string;
    script_data: any;
  }>): Promise<void> {
    const { error } = await this.client
      .from('video_jobs')
      .update(updates)
      .eq('id', jobId);

    if (error) throw new Error(`Job update failed: ${error.message}`);
  }

  // Buscar job
  async getJob(jobId: string, userId: string): Promise<any> {
    const { data, error } = await this.client
      .from('video_jobs')
      .select('*')
      .eq('id', jobId)
      .eq('user_id', userId)
      .single();

    if (error) throw new Error(`Job not found: ${error.message}`);
    return data;
  }

  // Listar jobs do usuário
  async listUserJobs(userId: string, limit = 50): Promise<any[]> {
    const { data, error } = await this.client
      .from('video_jobs')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw new Error(`Failed to list jobs: ${error.message}`);
    return data || [];
  }
}

